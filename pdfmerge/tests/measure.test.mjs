// Measures: sizes, units, snapping, combined areas, and the annotations they become in a PDF.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { load } from './fixtures.mjs';
import * as clipper from 'clipper2-ts';
import { twoLetters } from '../../shared/measure/keys.js';
import { formatLength, formatArea, parseLength, parseRatio, scaleView, validScale, ratioText } from '../../shared/measure/units.js';
import * as S from '../../shared/measure/shapes.js';
import { snap } from '../../shared/measure/snap.js';
import { setClipper, combine, refreshed } from '../../shared/measure/clip.js';
import { readMeasures, writeMeasures, flattenMeasures, keepScales, copyDocumentScale, copyPageScale, documentScale } from '../../shared/measure/pdf.js';
import { layout, boundsOfLayout, summary } from '../../shared/measure/draw.js';
import { geometryOfPage } from '../js/pdf/geometry.js';
import { appendPages, rearrange, dropUnreachable } from '../js/pdf/structure.js';

setClipper(clipper);
const { PDFDocument, PDFName, PDFNumber, PDFString, degrees } = PDFLib;
const N = (key) => PDFName.of(key);
const near = (a, b, by = 1e-3) => assert.ok(Math.abs(a - b) <= by, `${a} != ${b}`);
const PT = 25.4 / 72;
const metres = { ratio: 100, unit: 'm', precision: 2 };
let n = 0;
const make = (type, points, more = {}) => ({ id: `t${n++}`, page: 1, type, points, name: '', color: '#dc2626', size: 9, tag: null, ...more });
const square = (x, y, side) => make('rectangle', [[x, y], [x + side, y + side]]);
const areaOf = (rings) => Math.abs(rings.reduce((sum, r) => sum + S.ringArea(r), 0));

test('a ratio reads paper sizes, print scale included; without one values stay on paper', () => {
    const view = scaleView(metres, { paperMm: PT });
    assert.equal(formatLength(72 * view.k, view), '2.54 m');
    assert.equal(formatLength(72 * scaleView(metres, { paperMm: PT * 2 }).k, view), '5.08 m');
    const paper = scaleView({ ratio: null, unit: 'ft', precision: 2 }, { paperMm: PT });
    assert.equal(formatLength(72 * paper.k, paper), '1.00 in');
    const photo = scaleView(validScale(null), { paperMm: 1, px: true });
    assert.equal(formatLength(345.4 * photo.k, photo), '345 px');
    assert.deepEqual([ratioText(50), ratioText(0.5), ratioText(null)], ['1:50', '2:1', 'no scale']);
});

test('feet and inches round to the fraction asked for and carry over', () => {
    const f = (inches, precision = 8) => formatLength(inches * 25.4, { unit: 'ft-in', precision });
    assert.deepEqual([f(63.5), f(11.99), f(3), f(0.25), f(24), f(36.125)], ['5\' 3 1/2"', '1\' 0"', '3"', '1/4"', '2\' 0"', '3\' 0 1/8"']);
    assert.equal(formatArea(304.8 ** 2 * 12.345, { unit: 'ft-in', precision: 8 }), '12.35 ft²');
});

test('values are shown in the unit that suits them, and never as 0', () => {
    const f = (mm, unit = 'auto', precision = 2) => formatLength(mm, { unit, precision });
    const a = (mm2, unit = 'auto', precision = 2) => formatArea(mm2, { unit, precision });
    assert.deepEqual([f(2.5e6), f(1500), f(350), f(7), f(0.0123), f(4.5e-6), f(1e-9), f(0)], ['2.50 km', '1.50 m', '35.00 cm', '7.00 mm', '12.30 µm', '4.50 nm', '0.0010 nm', '0.00 m']);
    assert.deepEqual([a(3e12), a(2e6), a(2419), a(50), a(1e-4), a(1e-10)], ['3.00 km²', '2.00 m²', '24.19 cm²', '50.00 mm²', '100.00 µm²', '100.00 nm²']);
    const i = (inches) => f(inches * 25.4, 'auto-imperial');
    assert.deepEqual([i(63360), i(18), i(0.5), i(0.02), i(2e-5)], ['1.00 mi', '1.50 ft', '0.50 in', '20.00 mil', '20.00 µin']);
    // A unit chosen by hand stays until it would show nothing.
    assert.deepEqual([f(40, 'm'), f(4, 'm'), a(2419, 'm'), f(5e7, 'cm', 1), f(0.001, 'ft-in', 8), f(0, 'ft-in', 8)], ['0.04 m', '0.40 cm', '24.19 cm²', '5000000.0 cm', '0.04 mil', '0"']);
    for (const ratio of [1 / 40000, 40000]) for (const unit of ['auto', 'auto-imperial', 'm', 'ft-in', 'km', 'mm']) {
        const view = scaleView({ ratio, unit, precision: unit === 'ft-in' ? 8 : 2 }, { paperMm: PT });
        for (const text of [formatLength(10 * view.k, view), formatArea(100 * view.k ** 2, view)]) assert.match(text, /[1-9]/, `${ratio} ${unit}`);
    }
});

test('ratios are read however thousands are written, or refused', () => {
    for (const text of ['40.000:1', '40,000:1', '40 000:1', '40000 : 1', '40\'000:1', '40\u00a0000:1']) near(parseRatio(text), 1 / 40000, 1e-12);
    assert.deepEqual(['1:0.5', '1:0,5', '2:1', '1:50', '50', '1/50', '1:40.000', '1:1.250,5', '1:70.9'].map(parseRatio), [0.5, 0.5, 0.5, 50, 50, 50, 40000, 1250.5, 70.9]);
    assert.deepEqual(['', '0', '1:0', 'x', '1:2:3', '1:-5', '40.00.0', '1:'].map(parseRatio), Array(8).fill(null));
    assert.equal(ratioText(1 / 40000), '40000:1');
});

test('two letters make a shortcut, unless they come far apart', () => {
    let time = 0;
    const type = twoLetters(() => time);
    assert.deepEqual([...'xdiMD'].map(type), [null, null, 'line', null, 'select']);
    type('d');
    time = 5000;
    assert.equal(type('i'), null);
    assert.equal(type('i'), null);
    assert.deepEqual([...'cc'].map(type), [null, 'duplicate']);
});

test('typed lengths are understood in any unit', () => {
    const p = (text, unit = 'm') => parseLength(text, unit);
    near(p('2.5'), 2500);
    near(p('2,5 m'), 2500);
    near(p('250cm'), 2500);
    near(p('5\' 3 1/2"'), 63.5 * 25.4);
    near(p('5ft 3in'), 63 * 25.4);
    near(p('5 3', 'ft-in'), 63 * 25.4);
    near(p('6', 'ft-in'), 72 * 25.4);
    near(p('1/2"'), 12.7);
    near(p('3 um'), 0.003, 1e-9);
    near(p('7', 'µm'), 0.007, 1e-9);
    near(p('7', 'auto-imperial'), 7 * 304.8);
    for (const bad of ['', 'abc', '0', '-3', '3 4 5', '5 3']) assert.equal(p(bad), null, bad);
});

test('every kind of measure has the right size', () => {
    near(S.valuesOf(make('chain', [[0, 0], [3, 4], [3, 14]]), 2).length, 30);
    const rect = S.valuesOf(make('rectangle', [[10, 10], [0, 4]]), 1);
    assert.deepEqual([rect.area, rect.perimeter], [60, 32]);
    near(S.valuesOf(make('circle', [[0, 0], [3, 4]]), 1).area, Math.PI * 25);
    near(areaOf(S.ringsOf(make('circle', [[0, 0], [3, 4]]))), Math.PI * 25);
    assert.ok(S.crossesItself([[0, 0], [4, 4], [4, 0], [0, 4]]));
    assert.ok(!S.crossesItself([[0, 0], [4, 0], [4, 4], [0, 4]]));
});

test('combined areas: overlaps, separate parts and holes', () => {
    const rings = (m) => S.ringsOf(m);
    const [a, b, far, big] = [square(0, 0, 10), square(5, 5, 10), square(50, 0, 10), square(-10, -10, 40)];
    near(areaOf(combine('union', [rings(a), rings(b)])), 175);
    near(areaOf(combine('intersection', [rings(a), rings(b)])), 25);
    near(areaOf(combine('difference', [rings(a), rings(b)])), 75);
    const apart = combine('union', [rings(a), rings(far)]);
    assert.equal(apart.length, 2);
    near(areaOf(apart), 200);
    const hole = combine('difference', [rings(big), rings(a)]);
    assert.equal(hole.length, 2);
    near(areaOf(hole), 1500);
    assert.ok(!S.inside(hole, [5, 5]) && S.inside(hole, [20, 20]) && S.inside(hole, S.middle(hole)));
    near(areaOf(combine('union', [hole, rings(a)])), 1600);
    near(areaOf(combine('union', [[[[0, 0], [0, 10], [10, 10], [10, 0]]], rings(b)])), 175, 1e-3);
    assert.deepEqual(combine('intersection', [rings(a), rings(far)]), []);
});

test('a result follows its sources, through other results, and stays put once one is deleted', () => {
    const [a, b, c] = [square(0, 0, 10), square(5, 5, 10), square(0, 0, 4)];
    const u = make('union', [], { sources: [a.id, b.id], rings: [] });
    const d = make('difference', [], { sources: [u.id, c.id], rings: [] });
    let items = refreshed([d, a, b, c, u]);
    near(areaOf(items[0].rings), 175 - 16);
    items = refreshed(items.map(m => (m.id === b.id ? S.moved(m, [100, 0]) : m)));
    near(areaOf(items[0].rings), 200 - 16);
    items = refreshed(S.without(items, [a.id]));
    near(areaOf(items.find(m => m.id === u.id).rings), 200);
    const loop = [make('union', [], { id: 'x', sources: ['y', a.id], rings: [] }), make('union', [], { id: 'y', sources: ['x', a.id], rings: [] }), a];
    assert.equal(refreshed(loop).length, 3, 'two results made of each other don\'t hang');
});

test('points snap to what is near, the most meaningful first', () => {
    const items = [make('line', [[0, 0], [100, 0]]), make('line', [[50, -20], [50, 40]])];
    const at = (p, more) => snap(p, { items, tol: 4, ...more });
    assert.deepEqual(at([2, 2]), { at: [0, 0], kind: 'point' });
    assert.deepEqual(at([49, 1]), { at: [50, 0], kind: 'crossing' });
    assert.deepEqual(at([51, 11]), { at: [50, 10], kind: 'middle' });
    assert.deepEqual(at([31, 2], { from: [30, 60] }), { at: [30, 0], kind: 'square' });
    assert.deepEqual(at([20, 3]), { at: [20, 0], kind: 'edge' });
    assert.deepEqual(at([20, 30]), { at: [20, 30], kind: null });
    assert.equal(at([11, 31], { first: [10, 30] }).kind, 'close');
    const lock = at([30, 21], { from: [10, 20], lock: true });
    near(lock.at[0], 30); near(lock.at[1], 20);
    assert.equal(snap([10, 0.5], { items: [make('circle', [[0, 0], [10, 0]])], tol: 2 }).kind, 'edge');
});

test('dragging points and edges of a rectangle keeps it one', () => {
    const r = make('rectangle', [[0, 0], [10, 20]]);
    assert.deepEqual(S.corners(S.withPoint(r, 1, [15, -5]).points), [[0, -5], [15, -5], [15, 20], [0, 20]]);
    assert.deepEqual(S.withEdge(r, 3, [2, 7]).points, [[2, 0], [10, 20]]);
    assert.deepEqual(S.withPoint(r, 2, [8, 3], true).points, [[0, 0], [8, 8]]);
});

// --- In a PDF

async function pages(...setup) {
    const doc = await PDFDocument.create();
    for (const change of setup) {
        const page = doc.addPage([400, 600]);
        page.drawText('Plan', { x: 50, y: 50 });
        change?.(page);
    }
    return load(await doc.save());
}
const geometries = (doc) => doc.getPages().map(geometryOfPage);
const reload = async (doc) => load(await doc.save());
const write = (doc, items, { scale = metres, own = {} } = {}) => writeMeasures(doc, geometries(doc), {
    scale, pages: doc.getPages().map((_, i) => ({ scale: own[i + 1] || null, items: items.filter(m => m.page === i + 1) })),
});
const read = (doc) => readMeasures(doc, geometries(doc));
const annots = (doc, page = 0) => doc.getPages()[page].node.lookup(N('Annots'));
const samePoints = (a, b) => a.flat(Infinity).forEach((v, i) => near(v, b.flat(Infinity)[i], 2e-3));

function oneOfEach() {
    const a = make('rectangle', [[50, 60], [150, 160]], { name: 'Kitchen', tag: [12, -7] });
    const b = make('circle', [[150, 160], [190, 160]], { color: '#2563eb' });
    const small = square(70, 80, 20);
    const list = [a, b, small, make('line', [[20, 300], [220, 340]], { off: 18 }), make('chain', [[20, 400], [80, 420], [120, 380]]),
        make('polygon', [[200, 400], [300, 420], [280, 500], [210, 480]], { name: 'Зал 1' }),
        make('union', [], { sources: [a.id, b.id], rings: [] }), make('difference', [], { sources: [a.id, small.id], rings: [] })];
    return refreshed(list);
}

for (const [what, setup] of Object.entries({
    'a plain page': null,
    'a page turned 90°': p => p.setRotation(degrees(90)),
    'a page turned 180°': p => p.setRotation(degrees(180)),
    'a cropped page turned 270°': (p) => { p.setCropBox(30, 40, 340, 520); p.setRotation(degrees(270)); },
    'a page with a print scale': p => p.node.set(N('UserUnit'), PDFNumber.of(2.5)),
})) test(`measures come back the same from ${what}`, async () => {
    const doc = await pages(setup);
    const items = oneOfEach();
    await write(doc, items);
    const again = await reload(doc);
    const { scale, pages: [{ items: found, refs }] } = read(again);
    assert.deepEqual(scale, metres);
    assert.equal(refs.length, items.length);
    found.forEach((m, i) => {
        const was = items[i];
        for (const key of ['type', 'id', 'name', 'color', 'size', 'sources', 'off']) assert.deepEqual(m[key], was[key], `${was.type} ${key}`);
        if (was.type === 'circle') { samePoints([m.points[0]], [was.points[0]]); near(S.dist(...m.points), 40, 2e-3); }
        else if (was.type === 'rectangle') assert.deepEqual(S.boundsOf(m.points).map(Math.round), S.boundsOf(was.points));
        else samePoints(m.points, was.points);
        if (was.rings) samePoints(m.rings, was.rings);
        if (was.tag) samePoints(m.tag, was.tag);
    });
    const view = scaleView(metres, { paperMm: PT * (geometries(again)[0].userUnit || 1) });
    annots(again).asArray().forEach((_, i) => {
        const text = annots(again).lookup(i).lookup(N('Contents')).decodeText();
        assert.ok(text.endsWith(summary(items[i], view)), text);
    });
});

test('other readers get standard measurement annotations', async () => {
    const doc = await pages(null);
    await write(doc, oneOfEach());
    const again = await reload(doc);
    const list = annots(again).asArray().map((_, i) => annots(again).lookup(i));
    const get = (dict, key) => dict.lookup(N(key));
    assert.deepEqual(list.map(a => get(a, 'Subtype').decodeText()), ['Square', 'Circle', 'Square', 'Line', 'PolyLine', 'Polygon', 'Polygon', 'Polygon']);
    assert.deepEqual(list.slice(3, 6).map(a => get(a, 'IT').decodeText()), ['LineDimension', 'PolyLineDimension', 'PolygonDimension']);
    for (const a of list) {
        assert.equal(get(a, 'F').asNumber(), 132, 'printed and locked');
        assert.ok(get(a, 'AP').lookup(N('N')).contents.length > 50);
        assert.equal(get(get(a, 'Measure'), 'Subtype').decodeText(), 'RL');
        assert.ok(get(a, 'NM').decodeText());
    }
    // The factor from the page's units to metres, as a reader would use it.
    const factor = get(get(list[0], 'Measure'), 'X').lookup(0).lookup(N('C')).asNumber();
    near(factor, (PT * 100) / 1000, 1e-9);
    const viewport = get(again.getPages()[0].node, 'VP').lookup(0);
    assert.equal(get(get(viewport, 'Measure'), 'R').decodeText(), '1:100');
    // One outline with the hole joined to it: the plain area formula gives what is written.
    const numbers = get(list[7], 'Vertices').asArray().map(v => v.asNumber());
    near(Math.abs(S.ringArea(numbers.flatMap((v, i) => (i % 2 ? [] : [[v, numbers[i + 1]]])))), 100 * 100 - 20 * 20, 0.5);
});

test('/Measure says the unit each value is written in', async () => {
    const doc = await pages(null);
    await write(doc, [square(0, 0, 10), make('line', [[0, 50], [0, 390]], { off: 0 })], { scale: { ratio: 1 / 40000, unit: 'auto', precision: 2 } });
    const again = await reload(doc);
    const text = (v) => v.lookup(0).lookup(N('U')).decodeText();
    const value = (i, key) => annots(again).lookup(i).lookup(N('Measure')).lookup(N(key));
    const factor = (i, key) => value(i, key).lookup(0).lookup(N('C')).asNumber();
    const contents = (i) => annots(again).lookup(i).lookup(N('Contents')).decodeText();
    assert.ok(contents(0).endsWith(` ${text(value(0, 'A'))}`), contents(0));
    near(100 * factor(0, 'X') ** 2 * factor(0, 'A'), parseFloat(contents(0)), 0.01);
    assert.ok(contents(1).endsWith(` ${text(value(1, 'D'))}`), contents(1));
    near(340 * factor(1, 'X') * factor(1, 'D'), parseFloat(contents(1)), 0.01);
    assert.deepEqual(read(again).scale, { ratio: 1 / 40000, unit: 'auto', precision: 2 });
});

test('a measure moved in another reader is where that reader left it', async () => {
    const doc = await pages(null);
    await write(doc, [make('line', [[20, 300], [220, 340]], { off: 10 }), square(50, 50, 100)]);
    const again = await reload(doc);
    const [line, box] = [0, 1].map(i => annots(again).lookup(i));
    line.set(N('L'), again.context.obj([20, 500, 120, 500]));
    const rect = box.lookup(N('Rect')).asArray().map(v => v.asNumber());
    box.set(N('Rect'), again.context.obj([rect[0] + 30, rect[1], rect[2] + 30, rect[3]]));
    const { items } = read(again).pages[0];
    samePoints(items[0].points, [[20, 100], [120, 100]]);
    assert.deepEqual(S.boundsOf(items[1].points).map(Math.round), [80, 50, 180, 150]);
});

test('unknown versions and damaged measures are left as they are', async () => {
    const doc = await pages(null);
    await write(doc, [square(0, 0, 10), square(20, 0, 10), square(40, 0, 10), make('line', [[0, 50], [90, 50]], { off: 0 }), make('chain', [[0, 80], [90, 80]]), square(60, 0, 10), square(80, 0, 10)]);
    const again = await reload(doc);
    const at = (i) => annots(again).lookup(i);
    const data = (i) => at(i).lookup(N('AukmindMeasure'));
    data(0).set(N('V'), PDFNumber.of(99));
    data(1).set(N('Type'), PDFString.of('aukmind/measure_3d'));
    at(2).set(N('Rect'), again.context.obj(['oops', 1]));
    at(3).delete(N('L'));
    at(4).set(N('Vertices'), again.context.obj([1, 2, 3]));
    at(5).set(N('AukmindMeasure'), PDFNumber.of(3));
    assert.equal(read(again).pages[0].items.length, 1);
    await write(again, [square(0, 200, 50)]);
    const last = await reload(again);
    assert.equal(annots(last).size(), 7, 'six it doesn\'t understand, one new');
    assert.equal(read(last).pages[0].items.length, 1);
    again.catalog.set(N('AukmindMeasure'), again.context.obj({ V: 99, Ratio: 7 }));
    assert.equal(documentScale(again), null);
    await write(again, []);
    assert.equal(again.catalog.lookup(N('AukmindMeasure')).lookup(N('V')).asNumber(), 99);
});

test('saving again replaces the measures and leaves nothing of the old ones', async () => {
    const doc = await pages(p => p.node.set(N('VP'), p.doc.context.obj([{ Type: 'Viewport', BBox: [0, 0, 5, 5] }])));
    await write(doc, oneOfEach());
    const again = await reload(doc);
    const count = async (d) => { await d.flush(); dropUnreachable(d); return d.context.enumerateIndirectObjects().length; };
    const before = await count(again);
    await write(again, read(again).pages[0].items.map(m => ({ ...m, page: 1 })));
    assert.equal(await count(again), before);
    assert.equal(again.getPages()[0].node.lookup(N('VP')).size(), 2, 'someone else\'s viewport stays');
    await write(again, [], { scale: null });
    assert.equal(annots(again), undefined);
    assert.equal(again.getPages()[0].node.lookup(N('VP')).size(), 1);
});

test('a duplicated page has measures of its own, a deleted one takes its measures along', async () => {
    const doc = await pages(null, null);
    await write(doc, [...oneOfEach(), { ...square(0, 0, 10), page: 2 }], { own: { 2: { ...metres, ratio: 20 } } });
    const again = await reload(doc);
    rearrange(again, [{ index: 0 }, { index: 0 }]);
    const { scale, pages: [a, b] } = read(await reload(again));
    assert.deepEqual(scale, metres);
    assert.equal(b.items.length, 8);
    const ids = new Set([...a.items, ...b.items].map(m => m.id));
    assert.equal(ids.size, 16);
    const union = b.items.find(m => m.type === 'union');
    assert.deepEqual(union.sources, b.items.slice(0, 2).map(m => m.id));
});

test('appended pages keep the scale they had', async () => {
    const [base, plan, bare] = [await pages(null), await pages(null, null), await pages(null)];
    await write(base, [square(0, 0, 10)]);
    await write(plan, [square(0, 0, 10)], { scale: { ...metres, ratio: 20 }, own: { 2: { ...metres, ratio: 5 } } });
    await write(bare, [square(0, 0, 10)], { scale: null });
    for (const src of [plan, bare]) {
        const fresh = await reload(src);
        keepScales(fresh, base);
        await appendPages(base, fresh);
    }
    const { scale, pages: list } = read(await reload(base));
    assert.equal(scale.ratio, 100);
    assert.deepEqual(list.map(p => p.scale && p.scale.ratio), [null, 20, 5, null]);
    assert.ok(list[3].scale, 'measures without a scale don\'t pick up the document\'s');
});

test('a page rebuilt by Redact keeps the scales, not the measures', async () => {
    const doc = await pages(null, null);
    await write(doc, [square(0, 0, 10)], { own: { 1: { ...metres, ratio: 20 } } });
    const out = await pages(null, null);
    copyDocumentScale(doc, out);
    copyPageScale(doc.getPages()[0], geometries(doc)[0], out.getPages()[0], geometries(out)[0]);
    const { scale, pages: [first, second] } = read(await reload(out));
    assert.deepEqual([scale.ratio, first.scale.ratio, second.scale, first.items.length], [100, 20, null, 0]);
});

test('drawing the measures in leaves the look and takes the annotations away', async () => {
    const doc = await pages(null);
    await write(doc, oneOfEach());
    flattenMeasures(doc, geometries(doc));
    const again = await reload(doc);
    assert.equal(read(again).pages[0].items.length, 0);
    const forms = again.getPages()[0].node.Resources().lookup(N('XObject')).keys();
    assert.equal(forms.length, 8);
});

test('the look covers all that is drawn, and labels read upright', () => {
    const view = scaleView(metres, { paperMm: PT });
    for (const [b, angle] of [[[0, 100], -90], [[-100, 0], 0], [[-70, 70], -45]]) {
        const { texts } = layout(make('line', [[0, 0], b], { off: 10 }), view);
        near((texts[0].angle * 180) / Math.PI, angle);
    }
    const box = boundsOfLayout(layout(square(0, 0, 100), view));
    assert.ok(box[0] < 0 && box[1] < 0 && box[2] >= 100 && box[3] >= 100);
});
