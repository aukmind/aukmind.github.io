# Image Toolbox

Every image tool, private by design: convert (HEIC → JPG included), compress, resize, crop, rotate, adjust, measure, annotate, blur, edit metadata and watermark photos — in the browser, on phones first. Nothing is uploaded.

Served as a static page under `aukmind.github.io/image/`. No build step: Vue 3 + naive-ui from CDNs, ES modules as-is.

## Tools

| Group | Tool | What it does |
|---|---|---|
| Convert | Convert | Same format / JPG / PNG / WEBP / PDF (AVIF where the browser can write it), quality, **Highest resolution** for HEIC |
| | Compress | A quality, or a size every file must stay under (quality search, then shrinking if needed) |
| | Resize | Longest side at most (1080…4K presets, never enlarges), percent, or width × height |
| Edit | Crop | Photo by photo, free or fixed shapes, straighten by up to 15°, "Crop & next", same box for all |
| | Rotate | Turn or mirror one photo or the selection |
| | Adjust | Brightness, contrast, saturation, warmth, black & white — exact live preview |
| | Measure | Set the scale from a known length (or a ratio and the print resolution), then measure distances and areas, combine areas, CSV; two-letter shortcuts as in Revit. Drawn into saved photos, live and editable in a PDF |
| | Annotate | Text, arrows, lines, boxes, circles, drawing, highlighter, device and added fonts |
| Privacy | Blur | Boxes or circles that blur or pixelate |
| | Metadata | View, keep, remove and edit tags (bulk over the selection); a remembered default for unedited photos |
| | Watermark | Text, logo or both; one corner or a repeated pattern with optional grid lines; "Watermark & save all" |

Saving: the header's split button downloads the selection (or everything) in the chosen format; its menu has Share… (send to apps / Save to Photos), ZIP, Make a PDF and Open in PDF Editor. SVG files are opened as PNG (2048 px); animated files keep only their first frame, with a warning, unless a WEBP or PNG is saved as it is. Untouched JPG/PNG/WEBP files are saved losslessly (metadata swapped, pixels untouched). Saved JPG/PNG files carry `Software: https://aukmind.com/image`.

## Running

Serve the **site root** so `/shared/` resolves:

    cd aukmind.github.io && python3 -m http.server 8000

then open `http://localhost:8000/image/`. On an Android phone over USB (secure context, so WebCodecs works): `adb reverse tcp:8000 tcp:8000` and open the same URL in Chrome on the phone.

`bench.html` times every HEIC decode path on your own photos (Copy results to share the numbers).

## Tests

    npm test

Runs everything with Node's built-in runner: the pure modules (HEIF parser, render math, crop math, encoding, metadata) and `app.browser.test.mjs`, which clicks through the app in headless Chromium (uses pdfmerge's Playwright: `npm install` there once; needs network for the CDN libraries). `npm run test:unit` skips the browser. `npm run test:corpora` fetches seven public image sets (about 830 files, 300 MB, kept in `~/.cache/aukmind-image-corpora`) and puts every file through the app; add names to run some: `npm run test:corpora heif png`. HEIC colours are compared with libheif, which needs Python with `pillow_heif`. Fixtures: `tests/fixtures/make-heic.py` and `make-jpeg.py` build the committed synthetic files; personal photos go in `tests/fixtures/private/` (git-ignored) and are picked up by the parser test.

## Libraries (CDN, pinned)

Vue 3.5, naive-ui 2.45, Sortable 1.15; loaded on first use: libheif-js 1.19 (HEIC fallback), exifr 7.1 (reading metadata), pdf.js 6.5 (PDF pages in, from `/shared/pdfjs.js`), pdf-lib 1.17 (PDF out, and measures in), clipper2-ts 3.0 (combining areas), JSZip 3.10.
