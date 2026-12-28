// PDFs in (pages become images) and out (pdf-lib, one page per image).

import { loadScript, once } from '/shared/load.js';
import { readMeasures, writeMeasures } from '../../../shared/measure/pdf.js';
import { mapped } from '../../../shared/measure/shapes.js';
import { DEFAULT_SCALE } from '../../../shared/measure/units.js';

const PDFLIB_URL = 'https://unpkg.com/pdf-lib@1.17.1/dist/pdf-lib.min.js';
const PAGE_LONGEST = 3000;

const loadPdfJs = once(() => import('/shared/pdfjs.js'));
const loadPdfLib = () => loadScript(PDFLIB_URL, 'PDFLib');

export const isPdf = (file) => file.type === 'application/pdf' || /\.pdf$/i.test(file.name);

const MEASURES = new Set(['Line', 'PolyLine', 'Polygon', 'Square', 'Circle']);

// Our measures in a PDF, per page, or null. pdf-lib is only fetched when a page has annotations that could be some.
async function measuresIn(file, doc) {
    const geometries = [];
    let some = false;
    for (let i = 1; i <= doc.numPages; i++) {
        const page = await doc.getPage(i);
        const [x0, y0, x1, y1] = page.view;
        const [w, h] = page.rotate % 180 ? [y1 - y0, x1 - x0] : [x1 - x0, y1 - y0];
        geometries.push({ box: { x: x0, y: y0, width: x1 - x0, height: y1 - y0 }, rotation: page.rotate, userUnit: page.userUnit || 1, width: w, height: h });
        some ||= (await page.getAnnotations()).some(a => MEASURES.has(a.subtype));
    }
    if (!some) return null;
    const { PDFDocument } = await loadPdfLib();
    const { scale, pages } = readMeasures(await PDFDocument.load(await file.arrayBuffer(), { updateMetadata: false }), geometries);
    return pages.map((p, i) => ({ ...p, scale: p.scale || scale || DEFAULT_SCALE, geom: geometries[i] }));
}

// Each page as { file, dpi, measure }: a JPEG (longest side ~3000 px) named like "report-page-2.jpg", and the measures
// that were on it as an op, or null.
export async function pdfToImages(file, onProgress = null) {
    const { pdfjs, PDF_OPTIONS, hideAnnotations, HIDING } = await loadPdfJs();
    const doc = await pdfjs.getDocument({ data: new Uint8Array(await file.arrayBuffer()), ...PDF_OPTIONS }).promise.catch((err) => {
        throw err.name === 'PasswordException' ? new Error(`${file.name} is password-protected. Unlock it in the PDF Editor first`) : err;
    });
    const stem = file.name.replace(/\.pdf$/i, '');
    const pages = [];
    try {
        const measures = await measuresIn(file, doc).catch(err => { console.warn('Measures stay part of the picture', err); });
        for (let i = 1; i <= doc.numPages; i++) {
            const page = await doc.getPage(i);
            const base = page.getViewport({ scale: 1 });
            const viewport = page.getViewport({ scale: Math.min(4, PAGE_LONGEST / Math.max(base.width, base.height)) });
            const canvas = document.createElement('canvas');
            canvas.width = Math.ceil(viewport.width);
            canvas.height = Math.ceil(viewport.height);
            const ctx = canvas.getContext('2d');
            ctx.fillStyle = '#fff';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            const live = measures?.[i - 1];
            if (live?.refs.length) hideAnnotations(doc, live.refs);
            await page.render({ canvasContext: ctx, viewport, ...(live?.refs.length ? HIDING : {}) }).promise;
            const { width, height } = canvas;
            const dpi = viewport.scale * 72;
            const blob = await new Promise(r => canvas.toBlob(r, 'image/jpeg', 0.92));
            canvas.width = canvas.height = 0;
            page.cleanup();
            const grow = live && viewport.width / live.geom.width;
            pages.push({
                file: new File([blob], `${stem}-page-${i}.jpg`, { type: 'image/jpeg' }), dpi,
                measure: live?.items.length ? { type: 'measure', width, height, dpi, scale: live.scale, items: live.items.map(m => mapped(m, { map: ([x, y]) => [x * grow, y * grow], grow })) } : null,
            });
            onProgress?.(i / doc.numPages);
        }
    } finally {
        doc.loadingTask.destroy();
    }
    return pages;
}

// A photo's measures on its page of w × h points.
function onPage({ width, dpi, scale, items }, w) {
    const grow = w / width;
    return {
        scale: { ...scale, ratio: scale.ratio && (scale.ratio * 72) / (dpi * grow) },
        items: items.map(m => mapped(m, { map: ([x, y]) => [x * grow, y * grow], grow })),
    };
}

// entries: [{ blob (JPEG or PNG), width, height, measure (op or null) }] → PDF bytes; each page is the image's size at 96 dpi.
export async function imagesToPdf(entries, { creator = null } = {}) {
    const { PDFDocument } = await loadPdfLib();
    const doc = await PDFDocument.create();
    if (creator) {
        doc.setCreator(creator);
        doc.setProducer(creator);
    }
    const pages = [];
    for (const { blob, width, height, measure } of entries) {
        const bytes = new Uint8Array(await blob.arrayBuffer());
        const image = blob.type === 'image/png' ? await doc.embedPng(bytes) : await doc.embedJpg(bytes);
        const w = width * 0.75, h = height * 0.75;
        doc.addPage([w, h]).drawImage(image, { x: 0, y: 0, width: w, height: h });
        pages.push({ geom: { box: { x: 0, y: 0, width: w, height: h }, rotation: 0, userUnit: 1, width: w, height: h }, ...(measure ? onPage(measure, w) : { scale: null, items: [] }) });
    }
    if (pages.some(p => p.scale)) await writeMeasures(doc, pages.map(p => p.geom), { scale: null, pages });
    return doc.save();
}
