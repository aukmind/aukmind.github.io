// Runs in the browser: puts one PDF through the app's own code. Returns what went wrong, as { step: message }.
import { PDFHandler, openPdf, renderPageToCanvas, releaseCanvas } from '../js/pdf/handler.js';
import { composePages, appendDocuments, addPageNumbers, cropPages, redact, repairPdf } from '../js/pdf/ops.js';
import { readFormFields, fillForm, toggleChoice } from '../js/pdf/forms.js';
import { compressPdf } from '../js/pdf/compress.js';
import { decryptPdf } from '../js/pdf/qpdf.js';

const SIDE = 300;
const load = (bytes) => PDFLib.PDFDocument.load(bytes, { updateMetadata: false });

async function draw(pdf, number) {
    const page = await pdf.getPage(number);
    const { width, height } = page.getViewport({ scale: 1 });
    return shoot(await renderPageToCanvas(page, SIDE / Math.max(width, height)));
}

function shoot(canvas) {
    const shot = { w: canvas.width, h: canvas.height, px: canvas.getContext('2d').getImageData(0, 0, canvas.width, canvas.height).data };
    releaseCanvas(canvas);
    return shot;
}

async function withPdf(bytes, fn) {
    const pdf = await openPdf(bytes.slice());
    try { return await fn(pdf); } finally { pdf.destroy(); }
}

// Pages redrawn as pictures blur at the edges: compare averages of 6 x 6 blocks instead of pixels.
function coarse({ w, h, px }) {
    const [cw, ch] = [Math.floor(w / 6), Math.floor(h / 6)];
    const out = new Float32Array(cw * ch * 4);
    for (let y = 0; y < ch * 6; y++) for (let x = 0; x < cw * 6; x++) for (let c = 0; c < 3; c++) out[(Math.floor(y / 6) * cw + Math.floor(x / 6)) * 4 + c] += px[(y * w + x) * 4 + c] / 36;
    return { w: cw, h: ch, px: out };
}

function difference(a, b) {
    if (Math.abs(a.w - b.w) > 1 || Math.abs(a.h - b.h) > 1) return `size ${a.w}x${a.h} became ${b.w}x${b.h}`;
    let changed = 0;
    const [w, h] = [Math.min(a.w, b.w), Math.min(a.h, b.h)];
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const [i, j] = [(y * a.w + x) * 4, (y * b.w + x) * 4];
        if (Math.abs(a.px[i] - b.px[j]) + Math.abs(a.px[i + 1] - b.px[j + 1]) + Math.abs(a.px[i + 2] - b.px[j + 2]) > 150) changed++;
    }
    const share = changed / (w * h);
    return share > 0.01 ? `${(share * 100).toFixed(1)}% of the page looks different` : null;
}

window.torture = async (url, password = '') => {
    const problems = {};
    const info = {};
    const step = async (name, fn) => {
        window.tortureStep = name;
        try {
            const problem = await fn();
            if (problem) problems[name] = problem;
        } catch (err) {
            problems[name] = `threw: ${String(err?.message || err).slice(0, 200)}`;
        }
    };
    const original = new Uint8Array(await (await fetch(url)).arrayBuffer());
    const handler = new PDFHandler();
    let name = await handler.add(new File([original], 'a.pdf', { type: 'application/pdf' }));
    let { status } = handler.info(name);
    info.status = status;
    if (status === 'locked') {
        try {
            await handler.replace(name, await decryptPdf(original, password), { history: false });
            info.status = 'unlocked';
        } catch (err) {
            info.refused = err.message;
            return { info, problems };
        }
    } else if (status === 'broken') {
        try {
            const { bytes, method } = await repairPdf(handler.file(name));
            await handler.replace(name, bytes, { history: false });
            info.status = `repaired (${method})`;
        } catch (err) {
            info.refused = err.message;
            return { info, problems };
        }
    }

    const start = new Uint8Array(await handler.file(name).arrayBuffer());
    const count = handler.info(name).pageCount;
    info.pages = count;
    let before = null;
    await step('open', () => withPdf(start, async (pdf) => {
        if (pdf.numPages !== count) return `pdf.js sees ${pdf.numPages} pages, pdf-lib ${count}`;
        for (let p = 1; p <= Math.min(count, 5); p++) {
            const v = (await pdf.getPage(p)).getViewport({ scale: 1 });
            const g = handler.geometry(name, p);
            if (Math.abs(v.width - g.width) > 1 || Math.abs(v.height - g.height) > 1) return `page ${p} is ${v.width}x${v.height}, the overlay thinks ${g.width}x${g.height}`;
        }
        const g = handler.geometry(name, 1);
        before = shoot(await handler.renderCanvas(name, 1, SIDE / Math.max(g.width, g.height)));
    }));
    if (!before) return { info, problems };
    const same = (bytes, pages = count, view = shot => shot) => withPdf(bytes, async (pdf) => (pdf.numPages !== pages ? `${pages} pages expected, ${pdf.numPages} found` : difference(view(before), view(await draw(pdf, 1)))));
    // Redacted pages are pictures: draw both large and shrink them, or hairlines count as a difference.
    const large = async (bytes) => withPdf(bytes, async (pdf) => {
        const page = await pdf.getPage(1);
        const { width, height } = page.getViewport({ scale: 1 });
        const canvas = await renderPageToCanvas(page, Math.min(2, 2400 / Math.max(width, height)));
        const small = Object.assign(document.createElement('canvas'), { width: Math.max(6, Math.round(canvas.width / 6)), height: Math.max(6, Math.round(canvas.height / 6)) });
        const ctx = small.getContext('2d');
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(canvas, 0, 0, small.width, small.height);
        releaseCanvas(canvas);
        return shoot(small);
    });
    const all = Array.from({ length: count }, (_, index) => ({ index, rotation: 0 }));

    await step('save', async () => same(await composePages(handler, name, all)));
    await step('text', async () => { await handler.allTextItems(name); });
    if (count > 60) return { info, problems };

    if (count > 1) await step('delete', async () => same(await composePages(handler, name, all.slice(0, -1)), count - 1));
    await step('duplicate', async () => same(await composePages(handler, name, [all[0], all[0]]), 2));
    await step('append', async () => {
        const other = await handler.add(new File([start], 'b.pdf', { type: 'application/pdf' }));
        const bytes = await appendDocuments(handler, name, [other]);
        handler.remove(other);
        return (await same(bytes, count * 2)) || withPdf(bytes, async pdf => difference(before, await draw(pdf, count + 1)));
    });
    await step('number', async () => {
        const bytes = await addPageNumbers(await handler.freshDoc(name), { pages: [1], position: 'bottom-center', format: '{n}', start: 1, size: 11, margin: 28, color: '#111827' });
        return withPdf(bytes, async pdf => ((await draw(pdf, 1)) ? null : 'blank'));
    });
    await step('crop', async () => {
        const g = handler.geometry(name, 1);
        const bytes = await cropPages(await handler.freshDoc(name), { x: 0.1, y: 0.2, w: 0.5, h: 0.4 }, [1]);
        return withPdf(bytes, async (pdf) => {
            const v = (await pdf.getPage(1)).getViewport({ scale: 1 });
            return Math.abs(v.width - g.width * 0.5) > 1 || Math.abs(v.height - g.height * 0.4) > 1 ? `cropped to ${v.width}x${v.height} from ${g.width}x${g.height}` : null;
        });
    });
    await step('compress', async () => same(await compressPdf(await handler.freshDoc(name), 'balanced'), count, coarse));
    await step('redact', async () => {
        const bytes = await redact(handler, name, new Map([[1, [{ x: 0, y: 0, w: 0.001, h: 0.001 }]]]));
        return difference(coarse(await large(await composePages(handler, name, all))), coarse(await large(bytes))) || withPdf(bytes, async pdf => ((await (await pdf.getPage(1)).getTextContent()).items.length ? 'text left under the redaction' : null));
    });

    let fields = [];
    await step('fields', async () => {
        fields = readFormFields(handler.doc(name));
        info.fields = fields.length;
    });
    if (!fields.length) return { info, problems };
    const values = {};
    for (const f of fields) {
        if (f.readOnly || !f.places.length || f.name in values) continue;
        if (f.type === 'text') values[f.name] = 'Ab1'.slice(0, f.maxLength ?? 3);
        else if (f.states) values[f.name] = toggleChoice(f, f.value, f.states.length - 1);
        else if (f.type === 'select') values[f.name] = f.options.at(-1)?.value ?? null;
        else if (f.type === 'multiselect') values[f.name] = f.options.slice(-1).map(o => o.value);
    }
    let filled = null;
    await step('fill', async () => {
        filled = await fillForm(await handler.freshDoc(name), { ...values }, false);
        const after = new Map(readFormFields(await load(filled)).map(f => [f.name, f]));
        const wrong = Object.keys(values).filter(k => JSON.stringify(after.get(k)?.value ?? null) !== JSON.stringify(values[k] === '' ? '' : values[k]));
        if (wrong.length) return `${wrong.length} of ${Object.keys(values).length} answers changed, e.g. ${wrong[0]} (${after.get(wrong[0])?.type}): ${JSON.stringify(values[wrong[0]])} became ${JSON.stringify(after.get(wrong[0])?.value)}`;
    });
    if (filled) await step('lock', async () => {
        const locked = await fillForm(await handler.freshDoc(name), { ...values }, true);
        const [a, b] = await Promise.all([filled, locked].map(x => withPdf(x, pdf => draw(pdf, 1))));
        return difference(a, b);
    });
    return { info, problems };
};
window.tortureReady = true;
