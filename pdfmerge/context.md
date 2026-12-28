# PDF Editor — project context

Working knowledge for anyone (human or agent) changing this app. The README covers what the tools do; this file covers how the app is meant to behave, why, and the traps already found.

## What it is

A PDF toolbox served as a static page under `aukmind.github.io/pdfmerge/`. Everything runs in the browser: no upload, no server, no build step. Libraries come from CDNs with pinned versions (see `index.html`); qpdf-wasm is fetched only when a password tool is used.

## Product decisions (from user feedback — keep them)

- **One document, built in memory.** No tabs. The first PDF added becomes the document (`state.doc`); every later PDF is appended at the end as one undoable edit. Organize always shows all of its pages.
- **Documents are edited in place.** Tools that modify the document replace it under the same name. Each edit is undoable (up to 20 versions, `Undo change` in the header, plus a short bottom toast with Undo after each edit). There is no result banner: it was removed as clutter. An edited document shows an amber dot.
- **What you see is what you download.** A tool with work not yet written registers `store.setDraft({ dirty, apply })`; Download, tool switches, rename, close and appends call `flushDraft()` first. New editing tools must register one. `useLeaveGuard` (`/shared/unsaved.js`) asks before leaving with unsaved edits.
- **Files that only restrict editing** (empty open password) are unlocked and added without asking.
- **Locked/damaged files wait** in a notice strip (`PendingFiles`) with "Unlock & add" / "Repair & add"; they never become the document until readable.
- **Dropped images are converted and appended** right away (size of the image, no margin). Image pages carry a `/PdfEditorImage` tag in the page dict (survives `copyPages`); the store keeps the original image per tag so Organize → Image options can rebuild those pages. Only the To PDF tool keeps its own image list (`accepts: 'images'`).
- **Download is a split button**: the main part downloads; the arrow opens a small menu (Download, Sign, Protect with a password). Plain buttons in an `n-popover`, not `n-dropdown`.
- **Image options mode**: while that panel is open, Organize shows only image pages (labelled with their real page numbers), can't reorder or delete, and the selection picks which image pages get the settings (none picked = all).
- **Separate files are downloaded.** Extract pages, To PDF, Protect go straight to Downloads.
- **Options behind a toggle**: `OptionsToggle`/`OptionsPanel` (`components/options.js`) show secondary options only on click; toggles sharing a v-model are exclusive. Organize uses it for Page numbers and Image options.
- **Sign**: Signature only (no separate Initials). Picking a signature arms it; each click on the page places one (~1.5 cm tall, ≤ 5.3 cm wide), clicks on placed elements select them, Esc stops.
- **Opening a document lands in Organize** unless a tool was chosen first (landing card, or a link opened fresh — `state.toolChosen`). The hash also persists the last tool across reloads, so a reload doesn't count as choosing.
- **Page numbers live only in Organize** (the standalone tool was removed; `#numbers` opens Organize with that panel).
- **Fonts**: every text option uses `FontSelect` (`components/fonts.js`): PDF standard fonts, device fonts via `queryLocalFonts()` (Chromium only, permission once; auto-listed when already granted) and added .ttf/.otf files. Registry and bytes in `pdf/fonts.js`; `ops.fontLoader` embeds non-standard fonts as subsets through fontkit (lazy-loaded). Keys look like `device:<family>` / `file:<name>`.
- **Fill form → Preview draws the real output**: `fillForm` runs on a copy and pdf.js renders it (`PageStage`'s `source`), so it can't differ from the download.
- **Undo with unapplied work** writes that work first and then undoes it, so Redo brings it back. Closing a document can be undone with its whole history.
- **To PDF's pictures live in the store** and survive switching tools; leaving the page warns until the PDF is made.
- **Zoom in the page stage** (Crop, Edit, Measure, Sign, Redact): ctrl/⌘ + wheel (trackpad pinch), Safari gesture events, two-finger touch pinch (two fingers also move the zoomed page) and a −/%/+ pill; the page re-renders at the zoomed resolution (capped at 36 MP). Browser zoom is intercepted on the stage because it only stretched a low-res render.
- **A pinch starts as a one-finger drag.** `startDrag` ends with a null point when the second finger lands: put back whatever the drag began (item, undo step, armed tool), and place things on release, not on touch. Ignore pointers that aren't `isPrimary`. `tests/touch.browser.test.mjs` covers every tool with a page stage.
- **Measure keeps measures alive.** They are saved as locked, printing measurement annotations: other readers show them, this tool (and the image toolbox) can change them again. Applying is one document edit; inside the tool every step has its own undo, and once those run out Ctrl+Z undoes the document's last edit. "Draw in for good" flattens them.
- **Measure has a document scale, and pages can have their own.** Changing one recomputes every value. Without a scale values are paper sizes, and the button says "Set scale". Setting it is a mode of its own (no measure tool is active) that ends in Select. Scales are kept as a ratio to paper, so `UserUnit` is counted.
- **Measure units follow the size** (automatic, metric or imperial): a value that isn't zero never shows as 0, and a unit chosen by hand gives way to a smaller one rather than do so. Each annotation's `/Measure` is in the units of its own label. A CSV keeps one unit per column. Ratios take thousands separators ("40.000:1").
- **Measure's keys are Revit's**: two letters (`/shared/measure/keys.js`), shown in the tooltips. With exactly one measure selected in Select mode, typing names it instead; Escape first gives the letters back. Several selected can't share a name, so there the letters work. Delete, Ctrl+D and Ctrl+Z always do.
- **Right click, Enter, Escape and double click end a chain or an area with the points it has**; so does picking another tool.
- **Combined areas follow their sources.** Deleting a source leaves the result as it was. Copying a result gives a fixed shape. Totals are per kind, so an area and the union it's in never add up.
- **Header is one row**: tool icon, name and hint on the left, document on the right; slim 52 px app bar.
- **Compare** compares the document with its version before your changes, or a PDF picked inside the tool (never appended).
- **Tools live in a right rail**, labelled icons, grouped like iLovePDF except Watermark (user wants it under Security): Organize / Edit (Edit, Crop, Page numbers, Fill form) / Convert (Compress, From PDF, To PDF) / Security (Protect, Sign, Redact, Watermark, Compare). Every icon keeps a visible label ("clearer than Adobe").
- **Convert is two tools with a format picker**, not one tool per format. Old hash links (`#to-images`, `#scan`, `#convert`, …) are mapped in `store.js` (`LEGACY`).
- **Crop is page by page**: big current page, small previous/next on the sides; "Crop page N & next" keeps the same box; after the last page (or Crop all) it switches to Organize.
- **Redaction must be real**: boxes render fully black; applying rasterizes redacted pages (or all pages) so text can't be copied. The notice explaining this is always visible in Redact (no layout shift when the first box appears). Black/white boxes drawn in Edit trigger a warning pointing to Redact.
- **Stamps scale with the page**: page-number and watermark sizes are given for the widest page; smaller (cropped) pages get them scaled by width ratio so they look the same everywhere (`stampScale`/`referenceWidth` in `ops.js`).
- **Signatures are remembered only on opt-in** ("Remember on this device", localStorage).
- **Dark mode is real**: colours come only from the tokens in `/shared/theme.css` (PDF pages use `--paper`, white in both modes), naive-ui follows the device (`/shared/theme.js`), and `color-scheme: light dark` stops browsers from force-darkening the page. Never write a raw colour in `styles.css`.
- **Phones and tablets**: tools in a strip at the bottom, + docked in the action bar (phones) or the strip (tablets); `/shared/phone.css` hides what a phone has no room for (hints, sizes, odd/even/invert, the thumbnail size slider).
- **UI must not move under the user**: reserved space for the editor properties panel, fixed rotate-button labels, static redact notice. Treat any layout shift on interaction as a bug.

## Architecture

- `js/main.js` — app shell: landing page (shown when nothing is open), document bar, tool rail, tool header, page viewer, drop overlay, `+` button. `TOOL_VIEWS` maps tool ids to components.
- `js/store.js` — shared state and the only place that mutates documents:
  - `loadFiles` (keeps drop order; runs of images go through `convertImages`) / `append(names)` / `resolvePending` — growing the document; appends keep existing pages' thumbnails and set `state.appended` so Organize can extend an unsaved board.
  - `edit(label, fn, summary)` / `undoEdit` — in-place changes; bump `state.revisions[name]` so views redraw.
  - `output(label, name, fn)` — new file → download.
  - `run(label, fn)` — serialises long operations, busy state, error toasts (translates pdf-lib "cannot encode" font errors).
  - thumbnail queue (`thumb()`), per-file caches keyed by name.
- `js/tools.js` — registry: `group`, `needs` (`doc` | `none`), `accepts: 'images'`, `keepsState` (stay mounted across in-place edits: Organize, Crop, Measure, Protect). The Protect tool's id stays `security` so links keep working; `#protect` maps to it.
- `js/pdf/handler.js` — loads files (status `ok` | `locked` | `broken`), caches the pdf-lib parse (`doc()`, read-only) and pdf.js document, geometry, text runs; `replace()`/`undo()` keep the version stack; `generation` invalidates in-flight thumbnails.
- `js/pdf/ops.js` — pdf-lib operations (compose/merge, stamps, crop, annotations, forms, images → PDF, redact, repair). `geometry.js` maps display coordinates (top-left, /Rotate applied, normalized) to PDF space. `qpdf.js` wraps qpdf-wasm (encrypt/decrypt only).
- `js/components/` — one file per tool; `shared.js` holds the page grid, page stage, selection bar, drag/resize helpers, `useObjectUrls`, `useSortable`.
- `/shared/` at the site root (shared with `/image/`): `icons.js`, `options.js`, `fonts.js` (FontSelect takes the built-ins as a prop; `components/fonts.js` passes the PDF fonts), `zoom.js` (ctrl/⌘ + wheel, Safari gestures, two-finger touch pinch). Deploy `/shared/` before the apps that use it.
- `/shared/measure/` is the Measure tool of both apps; each app's `components/measure.js` only says where measures are kept. `units.js` (scales, text to length and back), `shapes.js` (geometry), `snap.js`, `keys.js`, `colors.js` (the last 10 picked by hand, in localStorage for both apps), `clip.js` (Clipper2, fetched when areas are first combined), `draw.js` (one look for SVG, canvas and PDF), `pdf.js` (read, write, flatten), `editor.js` (Vue: `useMeasures`, layer, panels). Positions are in the page's own units as seen, top-left origin. The model is replaced on every change, never mutated.
- **How a measure is stored**: `Line`, `PolyLine`, `Polygon`, `Square` or `Circle` with `/IT`, `/Measure`, `/Contents`, `/NM` and an appearance. The geometry is read from the standard keys. A private `/AukmindMeasure` dict holds the rest: `V` (version), `Type` (`aukmind/measure_2d_circle` and so on), `Name`, `Size`, `Tag`, `Sources` (their `/NM`) and `Rings` (points per outline; holes and separate parts are joined into the one outline `/Vertices` allows). The page's scale is a `/VP` viewport with the same key (`Own` when it isn't the document's), the document's is `/AukmindMeasure` in the catalog.
- `#import` takes files another app on the site left through `/shared/handoff.js` (e.g. the image toolbox's "Open in PDF Editor") and loads them; hand-offs older than 10 minutes are dropped.
- Tools remount when the document or its revision changes (`viewKey` in `main.js`) unless `keepsState`.

## Traps already hit

- **Measures another version wrote, or damaged ones, are left alone**: `readMeasures` skips them, so they are neither hidden, replaced nor deleted.
- **A document's scale lives in its catalog**, which page copies leave behind: anything that builds a document from pages (append, Redact) must call `keepScales`, `copyDocumentScale` or `copyPageScale`.
- **A duplicated page has annotations with the same `/NM`**: ids are only trusted within a page, `readMeasures` renames the copies.
- **The Measure stage hides saved measures** through pdf.js's annotation storage (`hideAnnotations` in `/shared/pdfjs.js`); a render without `HIDING` shows them.
- **Image options rebuild image pages from the original picture**, so what was drawn or measured on them goes.
- **`dropUnreachable` before `flush()` drops fonts pdf-lib hasn't written yet.**
- **pdf.js takes ownership of the buffer** it is given; always pass a fresh copy and share one load per document (`_pdf()`).
- **pdf-lib `getPage(i)` walks the whole page tree** — O(N). Call `getPages()` once; geometry is cached per document.
- **Reordering edits the original in place** (`structure.js` `rearrange`): a fresh document would lose the form, bookmarks and metadata. pdf-lib writes every object it parsed, so deleted pages must be blanked, unhooked (fields, bookmarks, structure tree) and swept with `dropUnreachable`, or their contents stay in the file.
- **pdf-lib `copyPages` gives links a hidden copy of their target page** and forgets the form: `appendPages` redirects the links and adopts the fields (renamed on a clash).
- **pdf-lib's `form.flatten()` draws hidden fields** (a form's own sums) and fails on fields without a page: use `flattenForm` in `forms.js`.
- **One checkbox field can hold several boxes with different states** (Yes / No), and pdf-lib only knows the first: it lit both and saved "No" as "Yes". Choices go through `describeChoice` / `toggleChoice` / `setChoice` in `forms.js`, keyed by each box's own state; never `isChecked()` / `check()`.
- **Dropdowns store a code and show a label**; pdf-lib writes the label. `setList` puts the code back after the looks are drawn.
- **pdf-lib believes what a file says about itself** and throws, or loses content, where viewers cope: `tidy.js` puts every parsed document in order (page tree, boxes, fields, self-containing drawings, unparsed objects). Parse through `handler.js`, not `PDFDocument.load`, or the fix is missing.
- **pdf.js multiplies sizes by `UserUnit`** (a page's print scale), pdf-lib doesn't: size pages with `viewportOf`, never `page.getViewport`.
- **A stuck page blocks the shared pdf.js worker** for every document: `_withPage` replaces the worker after 90 s and the page shows "No preview".
- **Read the document inside `store.edit` / `store.run`, not before**: operations queue, and pages can be added in between.
- **Tools with `keepsState` outlive page count changes**: compute the count, don't copy it in `setup()`.
- **emscripten's `callMain` changes the array it's given**: pass a copy, or a second run gets broken arguments.
- **Starting a pdf.js worker takes ~0.5 s** and every edit reopens the file: `openPdf` shares one.
- **Always open pdf.js documents with `openPdf`** and close them with `closePdf`: it needs the cmaps for some CJK files and the WASM decoders for scans. The version lives in `/shared/pdfjs.js`, used by the image toolbox too, and in the preload in `index.html`; run `npm run test:corpora` after changing it.
- **pdf.js is our fork, aukpdf.js**: `github.com/aukmind/aukpdf.js`, one branch per fix from upstream master, all on `main` in a linear history, built in its GitHub releases and loaded by tag. Drop a fix once upstream has it.
- **`NeedAppearances` tells viewers to redraw every field**, so `fillForm` draws them all and removes it; it stays when an answer can't be drawn.
- **pdf-lib `copyPages` follows links into other pages**, leaking content of pages that were "removed" or redacted. `copySource` blanks unused pages first; keep using it.
- **pdf-lib "loads" junk without error** (no page tree); `add()` checks `getPageCount()`.
- **The qpdf-wasm build cannot repair damaged files**; Repair uses pdf-lib re-save, then pdf.js rasterization as fallback.
- **Standard PDF fonts only cover WinAnsi**: non-Latin text (and some locales' date digits) can't be drawn with the built-in fonts.
- **Vue reactivity**: mutating the plain object you pushed into a reactive array does not redraw — use the reactive element (`elements.value.at(-1)`). This caused the "redaction drag draws from the previous click" bug.
- **`backdrop-filter` creates a containing block**, breaking `position: fixed` children (the phone action bar); it is disabled on the tool bar under 700px.
- **Don't name a local `ref`** inside `setup()` — it shadows Vue's `ref` and crashes the component (TDZ).
- **The production Vue build hides template warnings** (missing bindings fail silently). Test UI changes with `vue.global.js`, then switch back to `vue.global.prod.js`.
- **ES modules are cached hard**: hard-reload (Ctrl+Shift+R) after edits, or a stale module gets mixed with new ones.
- **A hidden/occluded Chrome window stops painting**, which stalls pdf.js rendering and IntersectionObserver; it is not an app bug. Bring the window forward (or force frames) when testing.
- **`node --check file.js` parses as CommonJS** and accepts a stray top-level `return`; syntax-check with `node --input-type=module --check < file.js`.
- **naive-ui's styles override plain class selectors** (e.g. `n-input` width): scope overrides under a parent class.
- **naive-ui injects its styles at runtime**, after `styles.css`; the few `!important` rules (upload dragger) exist for that reason.

## Running and testing

- Serve the site root so `/shared/` resolves: `cd aukmind.github.io && python3 -m http.server`, open `/pdfmerge/`.
- `npm test` runs unit tests (ranges, geometry, markdown, forms, measures) and headless browser tests (`forms.browser`, `app.browser`, `measure.browser`; helpers in `tests/browser.mjs`, PDFs built in `tests/fixtures.mjs`). `npm run test:unit` skips the browser. A bug fixed here gets a test that fails without the fix.
- `npm run test:corpora` runs public PDF suites (`tests/corpora.mjs`, pinned commits) through `tests/torture-page.js`: open, save, delete, duplicate, append, number, crop, compress, redact, fill, lock, each compared with the original. Don't edit `js/` during a run, the files are served live. Files that fail for a known reason are in `tests/corpora-known.json`; new breakage found there gets a small handmade PDF in `tidy.test.mjs`. No PDF is stored in the repo, and never use personal ones.
- Browser checks are done with the Claude-in-Chrome tools in a dedicated tab (the user may be using another tab of the same window — never drive theirs). Stub `window.saveAs` to capture downloads instead of writing files.

## Conventions

- Comments only for non-obvious *why*; no narration.
- Docs/specs describe shapes and decisions, not full code.
- Commit only when asked; work happens on branch `pdf-toolbox`.
