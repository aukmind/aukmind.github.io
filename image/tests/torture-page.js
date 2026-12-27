// Runs in the app's page: one file through the app's own store and workers, each result compared with the original.
import { createStore, SOFTWARE } from '/image/js/store.js';
import { isHeif } from '/image/js/img/heif.js';
import { outputGeometry } from '/image/js/img/render.js';
import { readMeta } from '/image/js/img/meta.js';

const TYPES = { jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp', gif: 'image/gif', bmp: 'image/bmp', avif: 'image/avif', heic: 'image/heic', heif: 'image/heif' };
const said = [];
const say = (level) => (text) => { said.push({ level, text }); };
const store = createStore({ success: say('success'), info: say('info'), warning: say('warning'), error: say('error') });
const DEFAULTS = { format: 'original', quality: 90, target: null, highest: false, metaDefault: 'none' };
const SIDE = 64;

// Small RGB copy over white, for comparing pictures whatever their size.
function look(image) {
    const c = new OffscreenCanvas(SIDE, SIDE), ctx = c.getContext('2d', { willReadFrequently: true });
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, SIDE, SIDE);
    ctx.imageSmoothingQuality = 'high';
    // At full size first, so it is scaled in sRGB whatever colour space the file is in.
    const full = new OffscreenCanvas(image.width, image.height);
    full.getContext('2d').drawImage(image, 0, 0);
    ctx.drawImage(full, 0, 0, SIDE, SIDE);
    return ctx.getImageData(0, 0, SIDE, SIDE).data;
}
function difference(a, b) {
    let sum = 0;
    for (let i = 0; i < a.length; i++) if (i % 4 !== 3) sum += Math.abs(a[i] - b[i]);
    return sum / (a.length * 0.75);
}
// Averaged over 8 × 8 blocks: two decoders sharpen detail differently, but the colours must agree.
function coarse(data) {
    const out = new Float32Array(8 * 8 * 4);
    for (let i = 0; i < data.length; i++) {
        const p = i >> 2, x = (p % SIDE) >> 3, y = Math.floor(p / SIDE) >> 3;
        out[(y * 8 + x) * 4 + (i & 3)] += data[i] / 64;
    }
    return out;
}
const tryBitmap = (blob) => createImageBitmap(blob).catch(() => null);

async function ready(item) {
    for (;;) {
        if (item.status === 'ready') return true;
        if (!store.state.images.includes(item)) return false;
        await new Promise(r => setTimeout(r, 10));
    }
}

async function save(item, settings, tool = 'convert') {
    store.state.tool = tool;
    Object.assign(store.state.save, DEFAULTS, settings);
    const [out] = await store.outputs([item]);
    const bitmap = await tryBitmap(out.blob);
    if (!bitmap) throw new Error(`${out.name} can't be opened`);
    return { ...out, bitmap };
}

export async function run(url, name, referenceUrl = null) {
    const problems = [];
    const notes = [];
    const check = async (label, fn) => {
        try {
            const wrong = await fn();
            if (wrong) problems.push(`${label}: ${wrong}`);
        } catch (err) {
            problems.push(`${label}: ${err.message}`);
        }
    };
    said.length = 0;
    const blob = await (await fetch(url)).blob();
    const file = new File([blob], name, { type: TYPES[name.split('.').pop().toLowerCase()] || '' });
    const native = await tryBitmap(file);
    const heif = isHeif(new Uint8Array(await file.slice(0, 256).arrayBuffer()));
    const [item] = await store.addFiles([file]);
    if (!item) return { problems: ['not taken as an image'], notes };
    if (!await ready(item)) {
        const why = said.filter(s => s.level === 'error').map(s => s.text).join('; ');
        if (native || referenceUrl) problems.push(`open: refused a readable file (${why})`);
        else notes.push(`refused: ${why}`);
        return { problems, notes };
    }
    try {
        const picture = native || (referenceUrl && await tryBitmap(await (await fetch(referenceUrl)).blob()));
        const reference = picture && new OffscreenCanvas(picture.width, picture.height);
        reference?.getContext('2d').drawImage(picture, 0, 0);
        const target = reference && look(reference);
        // What the format itself costs (JPEG and WebP blur colours a lot in tiny pictures) isn't the app's doing.
        const loss = async (format) => {
            if (!reference || format === 'png') return 0;
            const c = new OffscreenCanvas(reference.width, reference.height), ctx = c.getContext('2d');
            if (format === 'jpeg') {
                ctx.fillStyle = '#fff';
                ctx.fillRect(0, 0, c.width, c.height);
            }
            ctx.drawImage(reference, 0, 0);
            return difference(look(await createImageBitmap(await c.convertToBlob({ type: `image/${format}`, quality: 0.9 }))), target);
        };
        const close = async (out, limit) => {
            const view = native ? (x) => x : coarse;
            const d = target ? difference(view(look(out.bitmap)), view(target)) - await loss(out.blob.type.split('/')[1]) : 0;
            return d > limit ? `colours are off by ${d.toFixed(1)}` : null;
        };
        const sized = (out, w = item.width, h = item.height) => (out.bitmap.width !== w || out.bitmap.height !== h || out.width !== w || out.height !== h
            ? `is ${out.bitmap.width}×${out.bitmap.height} (says ${out.width}×${out.height}) instead of ${w}×${h}` : null);

        if (native) await check('size', () => (item.width !== native.width || item.height !== native.height ? `${item.width}×${item.height}, the browser says ${native.width}×${native.height}` : null));
        const source = await readMeta(file);

        await check('save as is', async () => {
            const out = await save(item, {});
            const left = await readMeta(out.blob);
            const extra = Object.keys(left?.tags || {}).filter(k => k !== 'Software').concat((left?.other || []).map(([k]) => k).filter(k => /GPS|Serial|Owner|Artist|Creator|XMP|Maker/i.test(k)));
            return sized(out) || await close(out, 1.5) || (extra.length ? `metadata left: ${extra}` : null) || (/jpeg|png/.test(out.blob.type) && left?.tags.Software !== SOFTWARE ? 'no Software tag' : null);
        });
        for (const format of ['jpeg', 'png', 'webp']) await check(`to ${format}`, async () => {
            const out = await save(item, { format });
            return sized(out) || await close(out, 3);
        });
        await check('compress', async () => {
            const kind = store.formatFor(item);
            if (kind !== item.kind) return null;
            const out = await save(item, {}, 'compress');
            return sized(out) || await close(out, 4) || (out.blob.size > file.size + 200 ? `grew from ${file.size} to ${out.blob.size}` : null);
        });
        await check('compress to a size', async () => {
            const kb = Math.max(4, Math.round(file.size * 0.3 / 1024));
            const before = said.length;
            const out = await save(item, { format: 'jpeg', target: kb }, 'compress');
            const warned = said.slice(before).some(s => /still/.test(s.text));
            return out.blob.size > kb * 1024 && !warned ? `${out.blob.size} bytes with a limit of ${kb * 1024}, and no warning` : null;
        });
        await check('keep all metadata', async () => {
            const wanted = { ...source?.tags };
            delete wanted.Software;
            if (!Object.keys(wanted).length) return null;
            const out = await save(item, { format: 'jpeg', metaDefault: 'all' });
            const got = (await readMeta(out.blob))?.tags || {};
            const wrong = Object.keys(wanted).filter(k => (typeof wanted[k] === 'number' ? !(Math.abs(got[k] - wanted[k]) <= Math.max(1e-3, Math.abs(wanted[k]) * 1e-3)) : got[k] !== wanted[k]));
            const badDates = Object.entries(got).filter(([k, v]) => /Date/.test(k) && !/^\d{4}:\d\d:\d\d \d\d:\d\d:\d\d$/.test(v));
            return wrong.length || badDates.length ? wrong.map(k => `${k} ${JSON.stringify(wanted[k])} → ${JSON.stringify(got[k])}`).concat(badDates.map(([k, v]) => `${k} isn't an Exif date: ${v}`)).join(', ') : null;
        });
        await check('edits', async () => {
            store.addOp([item], { type: 'rotate', deg: 90 }, 'x');
            store.addOp([item], { type: 'crop', x: 0.503, y: 0.1, w: 0.497, h: 0.9 }, 'x');
            store.addOp([item], { type: 'flip', axis: 'h' }, 'x');
            const geo = outputGeometry(item.ops, item.width, item.height);
            const out = await save(item, { format: 'png' });
            while (item.ops.length) store.undo();
            if (sized(out, geo.width, geo.height)) return sized(out, geo.width, geo.height);
            if (!reference || Math.min(geo.width, geo.height) < 8) return null;
            const [w, h] = [reference.width, reference.height];
            const c = new OffscreenCanvas(geo.width, geo.height), ctx = c.getContext('2d');
            const x = Math.min(h - geo.width, Math.round(0.503 * h)), y = Math.min(w - geo.height, Math.round(0.1 * w));
            ctx.setTransform(-1, 0, 0, 1, geo.width, 0);
            ctx.translate(-x, -y);
            ctx.transform(0, 1, -1, 0, h, 0);
            if (native) ctx.drawImage(reference, 0, 0);
            else return null;
            const d = difference(look(out.bitmap), look(c));
            return d > 1.5 ? `result differs by ${d.toFixed(1)}` : null;
        });
        if (!target) notes.push('nothing to compare the picture with');
        if (heif) notes.push('heif');
    } finally {
        store.state.images = [];
        store.state.selected = [];
        native?.close();
        while (store.state.undoCount) store.undo();
        store.state.images = [];
    }
    return { problems, notes };
}
