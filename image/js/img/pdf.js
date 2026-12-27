// PDFs in (pages become images) and out (pdf-lib, one page per image).

import { loadScript, once } from '/shared/load.js';

const PDFLIB_URL = 'https://unpkg.com/pdf-lib@1.17.1/dist/pdf-lib.min.js';
const PAGE_LONGEST = 3000;

const loadPdfJs = once(() => import('/shared/pdfjs.js'));
const loadPdfLib = () => loadScript(PDFLIB_URL, 'PDFLib');

export const isPdf = (file) => file.type === 'application/pdf' || /\.pdf$/i.test(file.name);

// Each page as a JPEG File (longest side ~3000 px), named like "report-page-2.jpg".
export async function pdfToImages(file, onProgress = null) {
    const { pdfjs, PDF_OPTIONS } = await loadPdfJs();
    const doc = await pdfjs.getDocument({ data: new Uint8Array(await file.arrayBuffer()), ...PDF_OPTIONS }).promise.catch((err) => {
        throw err.name === 'PasswordException' ? new Error(`${file.name} is password-protected. Unlock it in the PDF Editor first`) : err;
    });
    const stem = file.name.replace(/\.pdf$/i, '');
    const pages = [];
    try {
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
            await page.render({ canvasContext: ctx, viewport }).promise;
            const blob = await new Promise(r => canvas.toBlob(r, 'image/jpeg', 0.92));
            canvas.width = canvas.height = 0;
            page.cleanup();
            pages.push(new File([blob], `${stem}-page-${i}.jpg`, { type: 'image/jpeg' }));
            onProgress?.(i / doc.numPages);
        }
    } finally {
        doc.loadingTask.destroy();
    }
    return pages;
}

// entries: [{ blob (JPEG or PNG), width, height }] → PDF bytes; each page is the image's size at 96 dpi.
export async function imagesToPdf(entries, { creator = null } = {}) {
    const { PDFDocument } = await loadPdfLib();
    const doc = await PDFDocument.create();
    if (creator) {
        doc.setCreator(creator);
        doc.setProducer(creator);
    }
    for (const { blob, width, height } of entries) {
        const bytes = new Uint8Array(await blob.arrayBuffer());
        const image = blob.type === 'image/png' ? await doc.embedPng(bytes) : await doc.embedJpg(bytes);
        const w = width * 0.75, h = height * 0.75;
        doc.addPage([w, h]).drawImage(image, { x: 0, y: 0, width: w, height: h });
    }
    return doc.save();
}
