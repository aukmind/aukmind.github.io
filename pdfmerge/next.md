# Next: aukpdf.js after 1.2.0

Updated 2026-12-28. What is left to do on [aukpdf.js](https://github.com/aukmind/aukpdf.js), our fork of pdf.js, now that `pdfmerge/` and `image/` use 1.2.0. Written so that a session on another machine can take over with only the two repositories.

## State
- Fork: everything is on `main`, there is no other branch of ours. Plain pdf.js to compare with: commit `94483ba72`, in the same repository.
- Handled: all pending PRs up to #22865, all pending issues up to #22853, and a review of the whole project (1187 findings, all settled).
- Site: `pdfmerge/` and `image/` use 1.2.0, set in `shared/pdfjs.js` and in the preload of `pdfmerge/index.html`. 1.1.0 was only tagged, without a release. Only the forms and measure browser tests of `pdfmerge/` were run with 1.2.0.

## Rules
- The public API stays the one of pdf.js: only optional additions.
- Nothing is posted on mozilla/pdf.js.
- Prove a bug before fixing it, with a test that fails first. Every failing test is a bug. Simple is faster.
- One commit per cause on `main`, linear, no fixup commits. Our own commits end with `Co-Authored-By: Puffin <puffin@aukmind.com>`, commits by upstream authors don't.
- Push or release only when asked.
- Never run or import `test/test.mjs`: it installs browsers and removes others. Tests with their own runner need a Chromium and the PDFs of `test/pdfs` (the `.link` files are downloads).
- Short command output, short reports.

## To do, in this order
1. **Viewer race, maybe solved** by 0eb64d461 (it passed 8 runs out of 8, 3 to 5 side by side): viewer_spec "URL parameters ... must highlight an area" fails about 1 in 12 with 4 or 5 copies side by side. tracemonkey.pdf, hash `page=2&highlight=10,30,300,320`, then `zoomIn()`. Good: page 2, scale 0.782, scrollTop 1121. Bad after the zoom: page 3, scale 0.9, scrollTop 1910. Waiting for the scroll does not help. Suspects: `_location` and `#staleLocation` (9a45ea91a), `#centerVisiblePages`, app.js applying the initial position again once all pages are loaded. Prove the cause, fix it, then 30 runs, 5 side by side.
2. **Tests of the fork** on the final code: API and types against plain, all unit specs in Chrome and Node.js, all integration specs. Last run, before the last three commits: 8,086 tests, 8 failures. The race above is the only one not fixed. On the code of 1.2.0, display_utils_spec "should follow all the changes of the transform" fails in Chrome (-0 instead of 0), and api_spec has no full run.
3. **Tests of the site** with the new build: copy the site, let `shared/pdfjs.js` and the preloads point to a `minified-legacy` build of the fork (with `cmaps`, `standard_fonts`, `wasm` and `iccs` from `build/generic/web`), then `npm test` in `pdfmerge/` and `image/`, and `npm run test:corpora` in `pdfmerge/` (downloads about 5,100 PDFs).
4. **Page pictures**: first page of every PDF of the test suite, ours against plain. Look at what differs, with poppler (`pdftoppm`) as referee. Known and wanted: thin lines are sharper.
5. **Performance**, see below.
6. **Next release**, when asked: note the files changed since (a line under the license header), keep the README wording ("Handled all pending PRs up to X", "Handled all pending issues up to Y"), tag, attach the build, check the files on jsDelivr, then switch the site and run its tests again.

Known differences from plain, on purpose: the automatic font size of multiline fields is a bit smaller, so two expectations of plain's annotation_spec (1.48 and 1.49 Tf) don't hold. Not done: XFA `matchTemplate` with a minimum of 1, it needs the XFA specification.

## Performance
Goal: nothing slower than plain pdf.js, measured. What is slower gets its cause found and fixed, one commit per cause with the numbers in the message, then measured again. No fix, test or feature is lost for speed.
- **Set up**: Node.js 24, a worktree of `main` and one of `94483ba72`, `npm ci`, then `npx gulp generic` in each, without TESTING (about 10 s). The result is in `build/generic/build`.
- **How**: one page load per timing, both versions in turns, first draw of page 1, once with `disableWorkerRendering: true` and once with false, at least 9 runs, compare medians and minimums. Under 3% is noise until 20 runs say otherwise. One browser at a time. Cloud machines are shared too: repeat what differs.
- **PDFs**: the 62 `test/pdfs/perf_*.pdf` first, then real ones.

First results, 4c5c8f840 against plain, ms, a busy 12 core desktop (main thread / worker):
| PDF | Plain | Ours | Runs |
| --- | --- | --- | --- |
| perf_text_type3_vector | 134 / 134 | 182 / 173 | 9, slower for real, probably several causes (01f5e62a4, halfway: 1.16 times, end: about 1.4) |
| perf_text_type3_bitmap | 192 / 180 | 229 / 246 | 9, slower for real |
| perf_images_flate_predictor | 147 / 163 | 160 / 175 | 9, but its CPU profile shows no slowdown |
| perf_codecs_legacy_filters | 81 / 76 | 94 / 69 | 9, unclear |
| perf_images_16bit, text_render_modes, text_cjk_nonembedded, images_masks, paths_polygons, structure_annotations, images_inline, structure_graphics_states | | | 9, even or unclear |
| perf_structure_transfer_functions, main | 10569 | 138 | 4 |
| perf_transparency_groups, main | 542 | 404 | 4 |
| perf_codecs_jpeg_cmyk | 1256 / 1082 | 1069 / 892 | 4 |
| perf_images_scan_gray | 221 / 267 | 174 / 224 | 4 |

Type 3 after these numbers: one cause fixed in 7d0e22b9f (pushed), clipping to a box with four lines instead of a rectangle. CPU time against plain: vector 1.63 to 1.13, bitmap 1.95 to 1.18 (8 draws). The rest is open, suspects: `rawFillPath`, the state copy on each save, reading the transform.
All 62 together, both modes: 44.0 s against 33.6 s, nearly all of it from the transfer functions page. Size, gzip, not minified: pdf.mjs 183 to 201 KB, pdf.worker.mjs 541 to 577 KB.
Everything but drawing, first 240 PDFs of the suite, 3 runs, busy machine, summed minimums in ms, plain/ours: open 295/290, text 2443/2276, annotations 605/609, operator list 3521/3597, save 772/744, extractPages 1500/1545. To check: operator list of bug1199237 (100/342 warm, but 797/646 with a fresh worker), saving 22060_A1_01_Plans (15/27) and bug1199237 (3.4/15.4), extractPages (5 to 10% in 3 of 4 files), opening tracemonkey by ranges (110/139). Growth of the bundles: annotations and forms 11.5 KB, XFA 10, editors 8, viewer 7, other core 6.6, bounding boxes 4; nothing needless found.
Not measured yet: real PDFs in the viewer (scroll, zoom, thumbnails, find), later pages, redraw after a zoom, XFA alone, memory and leaks, Mozilla's `test/benchmarks`, the other 1200 PDFs.
