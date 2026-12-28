// aukpdf.js, our fork of pdf.js (github.com/aukmind/aukpdf.js), one version for every app here. Importing this file downloads it, so import() it where it's rarely needed.
const BASE = 'https://cdn.jsdelivr.net/gh/aukmind/aukpdf.js@v1.2.0/';

import * as pdfjs from 'https://cdn.jsdelivr.net/gh/aukmind/aukpdf.js@v1.2.0/legacy/build/pdf.min.mjs';

pdfjs.GlobalWorkerOptions.workerSrc = `${BASE}legacy/build/pdf.worker.min.mjs`;

export { pdfjs };

// What every getDocument() needs: data for files that rely on fonts they don't embed (common in CJK documents) and the
// decoders for scans (JPEG 2000, JBIG2). Pages are drawn on our own canvases, so its rendering worker stays off.
export const PDF_OPTIONS = {
    cMapUrl: `${BASE}cmaps/`, cMapPacked: true, standardFontDataUrl: `${BASE}standard_fonts/`,
    wasmUrl: `${BASE}wasm/`, iccUrl: `${BASE}iccs/`, disableWorkerRendering: true,
};

// Leaves annotations out of the pages drawn with these render() options. refs: as pdf-lib has them.
export const HIDING = { annotationMode: pdfjs.AnnotationMode.ENABLE_STORAGE };
export function hideAnnotations(pdf, refs) {
    for (const { objectNumber: n, generationNumber: g } of refs) if (n) pdf.annotationStorage.setValue(`${n}R${g || ''}`, { noView: true });
}
