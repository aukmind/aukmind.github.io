// Measures on a photo that is cropped, turned or resized afterwards.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { splitMeasures } from '../js/img/ops.js';
import { densityOf } from '../js/img/size.js';
import { valuesOf, boundsOf } from '../../shared/measure/shapes.js';

const item = (type, points, more = {}) => ({ id: type, type, points, name: '', color: '#dc2626', size: 10, tag: null, ...more });
const measured = (...items) => ({ type: 'measure', width: 400, height: 300, dpi: 96, scale: { ratio: 10, unit: 'm', precision: 2 }, items });
const line = item('line', [[100, 50], [200, 50]], { off: 20 });
const box = item('rectangle', [[100, 100], [200, 150]]);
const real = (op, m = op.items[0]) => valuesOf(m, (op.scale.ratio * 25.4) / op.dpi);
const near = (a, b) => a.flat().forEach((v, i) => assert.ok(Math.abs(v - b.flat()[i]) < 0.01, `${a} != ${b}`));

test('measures follow later turns, flips and crops', () => {
    const { base, last } = splitMeasures([measured(line, box), { type: 'rotate', deg: 90 }, { type: 'flip', axis: 'h' }, { type: 'crop', x: 0, y: 0.25, w: 1, h: 0.5 }], 400, 300);
    assert.deepEqual(base.map(o => o.type), ['rotate', 'flip', 'crop']);
    assert.deepEqual([last.width, last.height], [300, 200]);
    near(last.items[0].points, [[50, 0], [50, 100]]);
    assert.equal(last.items[0].off, -20, 'the dimension line stays on its side of what it measures');
    near(boundsOf(last.items[1].points), [100, 0, 150, 100]);
});

test('a resize changes the pixels, not the real sizes', () => {
    const op = measured(line, box);
    const { last } = splitMeasures([op, { type: 'resize', mode: 'percent', percent: 50 }], 400, 300);
    near(last.items[0].points, [[50, 25], [100, 25]]);
    assert.ok(Math.abs(real(last).length - real(op).length) < 1e-6);
    assert.equal(last.items[0].size, 5);
    // The photo was resized under the measures instead: same thing.
    near(splitMeasures([{ type: 'resize', mode: 'percent', percent: 50 }, op], 400, 300).last.items[0].points, [[50, 25], [100, 25]]);
});

test('straightening turns a rectangle into the same area, tilted', () => {
    const op = measured(box);
    const { last } = splitMeasures([op, { type: 'straighten', deg: 10 }], 400, 300);
    assert.equal(last.items[0].type, 'polygon');
    assert.ok(Math.abs(real(last).area - real(op).area) < 1e-6);
});

test('blurred or stretched measures stay in the picture', () => {
    for (const op of [{ type: 'blur', rects: [] }, { type: 'resize', mode: 'pixels', width: 100, height: 300, lock: false }]) {
        const ops = [measured(line), op];
        assert.deepEqual(splitMeasures(ops, 400, 300), { base: ops, last: null });
    }
});

test('what a crop cuts off is gone, except what a visible result is made of', () => {
    const [a, b, far] = [item('rectangle', [[0, 0], [100, 100]], { id: 'a' }), item('rectangle', [[50, 0], [350, 100]], { id: 'b' }), item('rectangle', [[0, 200], [50, 250]], { id: 'far' })];
    const union = item('union', [], { sources: ['a', 'b'], rings: [[[0, 0], [350, 0], [350, 100], [0, 100]]] });
    const crop = { type: 'crop', x: 0.5, y: 0, w: 0.5, h: 0.5 };
    assert.deepEqual(splitMeasures([measured(a, b, far, union), crop], 400, 300).last.items.map(m => m.id), ['a', 'b', 'union']);
    assert.deepEqual(splitMeasures([measured(a, b, far), crop], 400, 300).last.items.map(m => m.id), ['b']);
});

test('an unchanged photo keeps the very same op', () => {
    const op = measured(line);
    assert.equal(splitMeasures([{ type: 'adjust' }, op], 400, 300).last, op);
});

test('scans say how many pixels an inch has', () => {
    const jpeg = (unit, density) => new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 0, 16, 0x4a, 0x46, 0x49, 0x46, 0, 1, 1, unit, density >> 8, density & 255]);
    assert.deepEqual([densityOf(jpeg(1, 300)), densityOf(jpeg(2, 100)), densityOf(jpeg(0, 1)), densityOf(jpeg(1, 72))], [300, 254, null, null]);
    const png = new Uint8Array(60);
    png.set([0x89, 0x50, 0x4e, 0x47, 13, 10, 26, 10]);
    png.set([0, 0, 0, 9, 0x70, 0x48, 0x59, 0x73, 0, 0, 0x2e, 0x23, 0, 0, 0x2e, 0x23, 1], 8);
    assert.equal(densityOf(png), 300);
});
