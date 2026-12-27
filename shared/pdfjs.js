// pdf.js with our fixes (github.com/aukmind/pdf.js: branch aukmind, built in its releases), one version for every app here. Importing this file downloads it, so import() it where it's rarely needed.
const BASE = 'https://cdn.jsdelivr.net/gh/aukmind/pdf.js@v7.0.0-aukmind.1/';

import * as pdfjs from 'https://cdn.jsdelivr.net/gh/aukmind/pdf.js@v7.0.0-aukmind.1/legacy/build/pdf.min.mjs';

pdfjs.GlobalWorkerOptions.workerSrc = `${BASE}legacy/build/pdf.worker.min.mjs`;

export { pdfjs };

// What every getDocument() needs: data for files that rely on fonts they don't embed (common in CJK documents) and the
// decoders for scans (JPEG 2000, JBIG2). Pages are drawn on our own canvases, so its rendering worker stays off.
export const PDF_OPTIONS = {
    cMapUrl: `${BASE}cmaps/`, cMapPacked: true, standardFontDataUrl: `${BASE}standard_fonts/`,
    wasmUrl: `${BASE}wasm/`, iccUrl: `${BASE}iccs/`, disableWorkerRendering: true,
};
