// Measures in a PDF, as standard measurement annotations (ISO 32000 12.5.6 and 12.9) other readers show, plus one private
// key (KEY) with what those can't hold: on each annotation the type, name, size, label place and sources; on a page's
// viewport whether its scale is its own; in the catalog the document's scale. Needs the global PDFLib when called.
// Anything here with an unknown version or damaged values is left exactly as it is.
import { TYPES, isCombined, corners, dist, ringsOf, newId, valuesOf } from './shapes.js';
import { scaleView, validScale, ratioText, lengthIn, areaIn, mmOf, inFeetInches } from './units.js';
import { layout, boundsOfLayout, summary, sourceIds } from './draw.js';

const KEY = 'AukmindMeasure';
const VERSION = 1;
const SUBTYPES = { line: 'Line', chain: 'PolyLine', rectangle: 'Square', circle: 'Circle' };
const INTENTS = { Line: 'LineDimension', PolyLine: 'PolyLineDimension', Polygon: 'PolygonDimension' };
const PRINT_AND_LOCKED = 4 + 128;
const PT_MM = 25.4 / 72;

const N = (key) => PDFLib.PDFName.of(key);
const round = (v) => Math.round(v * 1e4) / 1e4;
const text = (v) => PDFLib.PDFHexString.fromText(v);
const isDict = (v) => v instanceof PDFLib.PDFDict;
const isArray = (v) => v instanceof PDFLib.PDFArray;
const readText = (v) => v?.decodeText?.() ?? null;
const readNumber = (v) => {
    const n = v?.asNumber?.();
    return Number.isFinite(n) ? n : null;
};
function readNumbers(array, multiple = 1) {
    if (!isArray(array)) return null;
    const list = array.asArray().map((_, i) => readNumber(array.lookup(i)));
    return list.length && list.length % multiple === 0 && !list.includes(null) ? list : null;
}
const pairs = (list) => list.flatMap((v, i) => (i % 2 ? [] : [[v, list[i + 1]]]));

// geom: { box: { x, y, width, height }, rotation, userUnit }. From the page as seen (y down) to PDF space, as [a b c d e f].
export function pageMatrix({ box: { x, y, width: W, height: H }, rotation }) {
    return { 90: [0, 1, 1, 0, x, y], 180: [-1, 0, 0, 1, x + W, y], 270: [0, -1, -1, 0, x + W, y + H] }[rotation] || [1, 0, 0, -1, x, y + H];
}
const apply = ([a, b, c, d, e, f], [x, y]) => [a * x + c * y + e, b * x + d * y + f];
const linear = ([a, b, c, d], v) => apply([a, b, c, d, 0, 0], v);
function inverse([a, b, c, d, e, f]) {
    const det = a * d - b * c;
    return [d / det, -b / det, -c / det, a / det, (c * f - d * e) / det, (b * e - a * f) / det];
}
export const infoOf = (geom) => ({ width: geom.width, height: geom.height, paperMm: PT_MM * (geom.userUnit || 1) });

function boundsOfPoints(points) {
    const xs = points.map(p => p[0]), ys = points.map(p => p[1]);
    return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
}

// --- Scale

function scaleDict(context, scale, extra = {}) {
    const { ratio, unit, precision } = scale;
    return context.obj({ V: VERSION, ...(ratio ? { Ratio: ratio } : {}), Unit: PDFLib.PDFString.of(unit), Precision: precision, ...extra });
}
function readScale(dict) {
    if (!isDict(dict) || readNumber(dict.lookup(N('V'))) !== VERSION) return null;
    return validScale({ ratio: readNumber(dict.lookup(N('Ratio'))), unit: readText(dict.lookup(N('Unit'))), precision: readNumber(dict.lookup(N('Precision'))) });
}
const known = (dict) => isDict(dict) && readNumber(dict.lookup(N('V'))) === VERSION;
const ownScaleOf = (dict) => (isDict(dict) && dict.lookup(N('Own')) === PDFLib.PDFBool.True ? readScale(dict) : null);

// Our viewport on a page: { index, dict } in its /VP, or null.
function viewportOf(node) {
    const list = node.lookup(N('VP'));
    if (!isArray(list)) return null;
    const index = list.asArray().findIndex((_, i) => isDict(list.lookup(i)) && list.lookup(i).get(N(KEY)));
    return index < 0 ? null : { index, dict: list.lookup(index).lookup(N(KEY)) };
}

// The /Measure dictionary: what a length in the page's units becomes. The units are those `length` and `area` (in mm) are
// shown in, so a reader that works a value out itself writes what we wrote.
function measureDict(context, view, ratio, length, area) {
    const format = (unit, factor, digits) => ({ Type: 'NumberFormat', U: text(unit), C: factor, D: 10 ** digits, F: digits ? 'D' : 'R', FD: true });
    const l = lengthIn(length, view), a = areaIn(area ?? length ** 2, view);
    const mm = mmOf(l.unit);
    const lengths = inFeetInches(length, view)
        ? [{ Type: 'NumberFormat', U: text('ft'), C: 304.8 ** -1 * mm, D: 1, F: 'T' }, { Type: 'NumberFormat', U: text('in'), C: 12, D: view.precision, F: view.precision > 1 ? 'F' : 'R', FD: true }]
        : [format(l.unit, 1, l.digits)];
    return context.obj({
        Type: 'Measure', Subtype: 'RL', R: text(ratioText(ratio || 1)),
        X: [format(l.unit, view.k / mm, 4)],
        D: lengths,
        A: [format(`${a.unit}²`, (mm / mmOf(a.unit)) ** 2, a.digits)],
        T: [format('°', 1, 1)],
    });
}

function setViewport(doc, node, geom, scale, own, measure) {
    const { context } = doc;
    const before = viewportOf(node);
    if (before && !known(before.dict)) return;
    const list = node.lookup(N('VP'));
    const others = isArray(list) ? list.asArray().filter((_, i) => i !== before?.index) : [];
    if (measure || own) {
        const { x, y, width, height } = geom.box;
        others.push(context.obj({
            Type: 'Viewport', BBox: [x, y, x + width, y + height].map(round), Name: text(ratioText(scale.ratio)), ...(measure ? { Measure: measure } : {}),
            [KEY]: scaleDict(context, scale, { Own: own }),
        }));
    }
    others.length ? node.set(N('VP'), context.obj(others)) : node.delete(N('VP'));
}

function setDocumentScale(doc, scale) {
    const before = doc.catalog.lookup(N(KEY));
    if (before && !known(before)) return;
    scale ? doc.catalog.set(N(KEY), scaleDict(doc.context, scale)) : doc.catalog.delete(N(KEY));
}
export const documentScale = (doc) => readScale(doc.catalog.lookup(N(KEY)));

// --- Reading

function readMeasure(dict, back) {
    const data = dict.lookup(N(KEY));
    if (!known(data)) return null;
    const type = Object.keys(TYPES).find(t => TYPES[t].id === readText(data.lookup(N('Type'))));
    if (!type || dict.lookup(N('Subtype')) !== N(SUBTYPES[type] || 'Polygon')) return null;
    const numbers = (key, multiple) => readNumbers(dict.lookup(N(key)), multiple);
    const seen = (points) => points.map(p => apply(back, p));
    const m = { type };

    if (type === 'line') {
        const ends = numbers('L', 4);
        if (ends?.length !== 4) return null;
        Object.assign(m, { points: seen(pairs(ends)), off: readNumber(dict.lookup(N('LL'))) ?? 0 });
    } else if (type === 'rectangle' || type === 'circle') {
        const rect = numbers('Rect', 4);
        if (rect?.length !== 4) return null;
        const inset = numbers('RD', 4) || [0, 0, 0, 0];
        const [x0, y0, x1, y1] = boundsOfPoints(pairs(rect));
        const [l, b, r, t] = [x0 + inset[0], y0 + inset[1], x1 - inset[2], y1 - inset[3]];
        if (!(r > l && t > b)) return null;
        if (type === 'rectangle') m.points = seen([[l, b], [r, t]]);
        else {
            const [c] = seen([[(l + r) / 2, (b + t) / 2]]);
            m.points = [c, [c[0] + (r - l + t - b) / 4, c[1]]];
        }
    } else {
        const points = numbers('Vertices', 2);
        if (!points || points.length < (type === 'chain' ? 4 : 6)) return null;
        const all = seen(pairs(points));
        m.points = isCombined(m) ? [] : all;
        if (isCombined(m)) m.rings = splitRings(all, data.lookup(N('Rings')));
        if (isCombined(m) && !m.rings) return null;
    }

    const color = numbers('C', 3);
    const hex = color?.length === 3 && color.every(v => v >= 0 && v <= 1) ? `#${color.map(v => Math.round(v * 255).toString(16).padStart(2, '0')).join('')}` : '#dc2626';
    const size = readNumber(data.lookup(N('Size')));
    const tag = readNumbers(data.lookup(N('Tag')), 2);
    const sources = data.lookup(N('Sources'));
    return {
        ...m, id: readText(dict.lookup(N('NM'))) || newId(), name: readText(data.lookup(N('Name'))) || '', color: hex, size: size > 0 ? size : 9,
        tag: tag ? linear(back, tag) : null,
        ...(isCombined(m) ? { sources: isArray(sources) ? sources.asArray().map((_, i) => readText(sources.lookup(i))).filter(Boolean) : [] } : {}),
    };
}

// A /Polygon has one outline, so holes and separate parts hang from its first point by lines there and back: readers that
// work the area out themselves still get the right one.
function joinRings(rings) {
    if (!rings.length) return [[0, 0], [0, 0], [0, 0]];
    const [first] = rings[0];
    return rings.flatMap((ring, i) => (i ? [...ring, ring[0], first] : [...ring, first]));
}
function splitRings(points, array) {
    if (!isArray(array)) return null;
    const counts = array.size() ? readNumbers(array) || [NaN] : [];
    const rings = [];
    let at = 0;
    for (const [i, n] of counts.entries()) {
        if (!(Number.isInteger(n) && n > 2)) return null;
        rings.push(points.slice(at, at + n));
        at += n + (i ? 2 : 1);
    }
    return at === points.length || !counts.length ? rings : null;
}

// pages: the geometry of each page, in order. Returns { scale (the document's, or null), pages: [{ scale (its own, or null),
// items, refs (their annotations) }] }. A copied page keeps its measures apart from the original's.
export function readMeasures(doc, geometries) {
    const taken = new Set();
    const nodes = doc.getPages().map(p => p.node);
    return {
        scale: documentScale(doc),
        pages: nodes.map((node, i) => {
            const back = inverse(pageMatrix(geometries[i]));
            const found = [];
            const annots = node.lookup(N('Annots'));
            if (isArray(annots)) annots.asArray().forEach((ref, j) => {
                try {
                    const dict = annots.lookup(j);
                    if (!isDict(dict) || !dict.get(N(KEY))) return;
                    const m = readMeasure(dict, back);
                    if (m) found.push([m, ref]);
                } catch (err) {
                    console.warn('A measure could not be read and is left as it is', err);
                }
            });
            const names = new Map();
            for (const [m] of found) {
                const id = taken.has(m.id) ? newId() : m.id;
                if (!names.has(m.id)) names.set(m.id, id);
                taken.add(id);
                m.id = id;
            }
            for (const [m] of found) if (m.sources) {
                const here = m.sources.map(id => names.get(id));
                m.sources = here.every(Boolean) ? here : [];
            }
            const viewport = viewportOf(node);
            return { scale: viewport && ownScaleOf(viewport.dict), items: found.map(([m]) => m), refs: found.map(([, ref]) => ref) };
        }),
    };
}

// --- Writing

// Letters the standard fonts don't have (other alphabets) go in as a picture; without a canvas they show as "?".
async function pictureOf(doc, t) {
    if (typeof document === 'undefined') return null;
    const px = 64, pad = 8;
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const font = `${px}px Helvetica, Arial, sans-serif`;
    ctx.font = font;
    canvas.width = Math.ceil(ctx.measureText(t.text).width) + 2 * pad;
    canvas.height = px * 1.5;
    ctx.font = font;
    ctx.fillStyle = t.color;
    ctx.fillText(t.text, pad, px * 1.1);
    const image = await doc.embedPng(canvas.toDataURL('image/png'));
    const k = t.size / px;
    return { image, width: canvas.width * k, height: canvas.height * k, up: canvas.height * k - px * 1.1 * k };
}

const rgbOf = (hex) => [1, 3, 5].map(i => round(parseInt(hex.slice(i, i + 2), 16) / 255));
const num = (...values) => values.map(v => String(+v.toFixed(4))).join(' ');

async function appearance(doc, shapes, matrix, rect, font) {
    const { context } = doc;
    const states = {}, images = {};
    const out = ['q 1 J 1 j', `${num(...matrix)} cm`];
    for (const p of shapes.paths) {
        out.push('q');
        if (p.fill) {
            const name = `A${Math.round(p.alpha * 100)}`;
            states[name] = { ca: p.alpha };
            out.push(`/${name} gs ${num(...rgbOf(p.fill))} rg`);
        }
        if (p.stroke) out.push(`${num(...rgbOf(p.stroke))} RG ${num(p.width)} w ${p.dash ? `[${num(...p.dash)}] 0 d` : ''}`);
        for (const [op, ...n] of p.d) out.push(op === 'Z' ? 'h' : `${num(...n)} ${op.toLowerCase()}`);
        out.push(p.fill && p.stroke ? 'B*' : p.fill ? 'f*' : 'S', 'Q');
    }
    for (const t of shapes.texts) {
        const [cos, sin] = [Math.cos(t.angle), Math.sin(t.angle)];
        const from = (back) => [t.x - cos * back, t.y - sin * back];
        let shown = t.text, picture = null;
        try {
            font.encodeText(shown);
        } catch {
            picture = await pictureOf(doc, t);
            shown = shown.replace(/[^\x20-\x7e]/gu, '?');
        }
        if (picture) {
            const name = `T${Object.keys(images).length}`;
            images[name] = picture.image.ref;
            const [x, y] = from(picture.width / 2);
            const start = [x - sin * picture.up, y + cos * picture.up];
            out.push(`q ${num(cos * picture.width, sin * picture.width, sin * picture.height, -cos * picture.height, ...start)} cm /${name} Do Q`);
        } else {
            const start = from(font.widthOfTextAtSize(shown, t.size) / 2);
            out.push(`BT /F ${num(t.size)} Tf ${num(...rgbOf(t.color))} rg ${num(cos, sin, sin, -cos, ...start)} Tm ${font.encodeText(shown)} Tj ET`);
        }
    }
    out.push('Q');
    return context.register(context.flateStream(out.join('\n'), {
        Type: 'XObject', Subtype: 'Form', FormType: 1, BBox: rect,
        Resources: { Font: { F: font.ref }, ExtGState: states, XObject: images },
    }));
}

async function annotation(doc, page, m, { matrix, view, measure, font, source }) {
    const { context } = doc;
    const shapes = layout(m, view, { source });
    const b = boundsOfLayout(shapes);
    const box = isFinite(b[0]) ? [[b[0], b[1]], [b[2], b[3]]] : [[0, 0], [0, 0]];
    const rect = boundsOfPoints(box.map(p => apply(matrix, p))).map(round);
    const flat = (points) => points.flatMap(p => apply(matrix, p)).map(round);
    const subtype = SUBTYPES[m.type] || 'Polygon';
    const value = summary(m, view);
    const real = valuesOf(m, view.k);
    const dict = {
        Type: 'Annot', Subtype: subtype, Rect: rect, P: page.ref, F: PRINT_AND_LOCKED,
        NM: text(m.id), Contents: text(m.name ? `${m.name}: ${value}` : value), Subj: text(TYPES[m.type].label),
        C: rgbOf(m.color), BS: { W: round(m.size * 0.11), ...(source ? { S: 'D', D: [3, 2] } : {}) },
        AP: { N: await appearance(doc, shapes, matrix, rect, font) }, Measure: measure(real.length ?? real.perimeter, real.area),
    };
    if (INTENTS[subtype]) dict.IT = INTENTS[subtype];
    const data = { V: VERSION, Type: PDFLib.PDFString.of(TYPES[m.type].id), Size: round(m.size) };
    if (m.name) data.Name = text(m.name);
    if (m.tag) data.Tag = linear(matrix, m.tag).map(round);

    if (m.type === 'line') Object.assign(dict, { L: flat(m.points), LL: round(m.off || 0), LLE: round(m.size * 0.45), LE: ['Slash', 'Slash'], Cap: true, CP: 'Top' });
    else if (m.type === 'chain') Object.assign(dict, { Vertices: flat(m.points), LE: ['Slash', 'Slash'] });
    else if (m.type === 'rectangle' || m.type === 'circle') {
        const r = dist(...m.points), [c] = m.points;
        const own = boundsOfPoints((m.type === 'rectangle' ? corners(m.points) : [[c[0] - r, c[1] - r], [c[0] + r, c[1] + r]]).map(p => apply(matrix, p)));
        dict.RD = [own[0] - rect[0], own[1] - rect[1], rect[2] - own[2], rect[3] - own[3]].map(round);
    } else {
        const rings = ringsOf(m);
        dict.Vertices = flat(isCombined(m) ? joinRings(rings) : m.points);
        if (isCombined(m)) Object.assign(data, { Rings: rings.map(ring => ring.length), Sources: m.sources.map(text) });
    }
    return context.register(context.obj({ ...dict, [KEY]: data }));
}

// Makes the document say exactly this: { scale, pages: [{ scale, items }] }, one entry per page.
export async function writeMeasures(doc, geometries, { scale, pages }) {
    const { context } = doc;
    const before = readMeasures(doc, geometries);
    const font = pages.some(p => p.items.length) ? await doc.embedFont(PDFLib.StandardFonts.Helvetica) : null;
    const shared = new Map(); // the same /Measure is written once
    setDocumentScale(doc, scale);
    for (const [i, page] of doc.getPages().entries()) {
        const { items, scale: own } = pages[i];
        const geom = geometries[i];
        const used = own || scale || validScale(null);
        const view = scaleView(used, infoOf(geom));
        const measure = (length, area) => {
            const dict = measureDict(context, view, used.ratio, length, area);
            const key = dict.toString();
            if (!shared.has(key)) shared.set(key, context.register(dict));
            return shared.get(key);
        };
        setViewport(doc, page.node, geom, used, !!own, used.ratio ? measure(geom.width * view.k) : null);

        const old = new Set(before.pages[i].refs);
        const annots = page.node.lookup(N('Annots'));
        const kept = isArray(annots) ? annots.asArray().filter(ref => !old.has(ref)) : [];
        const sources = sourceIds(items);
        const matrix = pageMatrix(geom);
        const added = [];
        for (const m of items) added.push(await annotation(doc, page, m, { matrix, view, measure, font, source: sources.has(m.id) }));
        if (kept.length || added.length) page.node.set(N('Annots'), context.obj([...kept, ...added]));
        else if (old.size) page.node.delete(N('Annots'));
    }
}

// Turns every measure into plain drawing on its page. The scales stay.
export function flattenMeasures(doc, geometries) {
    const { pushGraphicsState, popGraphicsState, drawObject, concatTransformationMatrix } = PDFLib;
    const { pages } = readMeasures(doc, geometries);
    doc.getPages().forEach((page, i) => {
        const refs = new Set(pages[i].refs);
        if (!refs.size) return;
        for (const ref of refs) {
            const annot = doc.context.lookup(ref);
            const look = annot.lookup(N('AP'))?.get(N('N'));
            const [rect, box] = [annot.lookup(N('Rect')), doc.context.lookup(look)?.dict?.lookup(N('BBox'))].map(v => readNumbers(v, 4));
            if (!rect || !box) continue;
            // Moved in another reader, a look stays drawn at its old place and is shifted to where the annotation is now.
            const shift = concatTransformationMatrix(1, 0, 0, 1, rect[0] - box[0], rect[1] - box[1]);
            page.pushOperators(pushGraphicsState(), shift, drawObject(page.node.newXObject('Measure', look)), popGraphicsState());
        }
        page.node.set(N('Annots'), doc.context.obj(page.node.lookup(N('Annots')).asArray().filter(ref => !refs.has(ref))));
    });
}

// --- Pages moving between documents

const hasMeasures = (node) => {
    const annots = node.lookup(N('Annots'));
    return isArray(annots) && annots.asArray().some((_, i) => isDict(annots.lookup(i)) && annots.lookup(i).get(N(KEY)));
};
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

// Before `src` is appended to `doc`: pages that used their document's scale keep it as their own.
export function keepScales(src, doc) {
    const theirs = documentScale(src), mine = documentScale(doc);
    if (same(theirs, mine)) return;
    for (const { node } of src.getPages()) {
        const viewport = viewportOf(node);
        if (viewport ? !known(viewport.dict) || ownScaleOf(viewport.dict) : !theirs && !hasMeasures(node)) continue;
        if (viewport) viewport.dict.set(N('Own'), PDFLib.PDFBool.True);
        else setViewport(src, node, { box: node.MediaBox().asRectangle() }, theirs || validScale(null), true, null);
    }
}

// `out` was rebuilt page by page from `src`: the document's scale isn't on any page.
export function copyDocumentScale(src, out) {
    const scale = documentScale(src);
    if (scale) setDocumentScale(out, scale);
}
// A page redrawn as a picture (redaction) is still at the same scale: moves its viewport over.
export function copyPageScale(from, geomFrom, to, geomTo) {
    const viewport = viewportOf(from.node);
    const own = viewport && ownScaleOf(viewport.dict);
    if (!own) return;
    const view = scaleView(own, infoOf(geomTo));
    const measure = own.ratio ? measureDict(to.doc.context, view, own.ratio, geomTo.width * view.k) : null;
    setViewport(to.doc, to.node, geomTo, own, true, measure);
}
