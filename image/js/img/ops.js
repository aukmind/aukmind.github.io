// Small rules for editing an image's op list.
import { outputGeometry, cropPixels } from './render.js';
import { mapped, boundsOf, outline, leaves } from '../../../shared/measure/shapes.js';

// Consecutive turns and flips fold into one op, so the op list stays short.
export function withRotation(ops, deg) {
    const last = ops.at(-1);
    if (last?.type !== 'rotate') return [...ops, { type: 'rotate', deg: ((deg % 360) + 360) % 360 }];
    const total = (((last.deg + deg) % 360) + 360) % 360;
    return total ? ops.with(-1, { type: 'rotate', deg: total }) : ops.slice(0, -1);
}

export function withFlip(ops, axis) {
    const last = ops.at(-1);
    return last?.type === 'flip' && last.axis === axis ? ops.slice(0, -1) : [...ops, { type: 'flip', axis }];
}

// Tools that re-edit their own last op (adjust, annotate, blur, watermark): the ops before it, and it.
export function splitLast(ops, type) {
    return ops.at(-1)?.type === type ? { base: ops.slice(0, -1), last: ops.at(-1) } : { base: ops, last: null };
}

// How an op moves what was drawn before it on a w × h image: arguments for mapped(), {} when it moves nothing, or null when
// the drawing has to stay in the picture (blurred with it, or stretched).
function movedBy(op, w, h) {
    const after = outputGeometry([op], w, h);
    switch (op.type) {
        case 'rotate': return { map: { 90: ([x, y]) => [h - y, x], 180: ([x, y]) => [w - x, h - y], 270: ([x, y]) => [y, w - x] }[((op.deg % 360) + 360) % 360] || (p => p) };
        case 'flip': return { map: ([x, y]) => (op.axis === 'v' ? [x, h - y] : [w - x, y]), mirror: true };
        case 'crop': {
            const box = cropPixels(op, w, h);
            return { map: ([x, y]) => [x - box.x, y - box.y] };
        }
        case 'straighten': {
            const [cos, sin] = [Math.cos((op.deg * Math.PI) / 180), Math.sin((op.deg * Math.PI) / 180)];
            return { tilted: true, map: ([x, y]) => [after.width / 2 + (x - w / 2) * cos - (y - h / 2) * sin, after.height / 2 + (x - w / 2) * sin + (y - h / 2) * cos] };
        }
        case 'resize': {
            const [fx, fy] = [after.width / w, after.height / h];
            return Math.abs(fx - fy) * Math.max(w, h) > 2 ? null : { map: ([x, y]) => [x * fx, y * fx], grow: fx };
        }
        case 'blur': return null;
        default: return {};
    }
}

// The photo's measures as they lie on the finished picture, taken out of the op list: they stay editable after a crop or a
// turn, and go live into a PDF. Measures an op can't carry along stay in `base`.
export function splitMeasures(ops, width, height) {
    const at = ops.findLastIndex(op => op.type === 'measure');
    if (at < 0) return { base: ops, last: null };
    const op = ops[at];
    let { width: w, height: h } = outputGeometry(ops.slice(0, at), width, height);
    let items = op.items, dpi = op.dpi;
    const carry = ({ map, grow = 1, ...how }) => {
        items = items.map(m => mapped(m, { map, grow, ...how }));
        dpi *= grow;
    };
    if (w !== op.width || h !== op.height) {
        if (Math.abs(w / op.width - h / op.height) * Math.max(op.width, op.height) > 2) return { base: ops, last: null };
        carry({ map: ([x, y]) => [(x * w) / op.width, (y * w) / op.width], grow: w / op.width });
    }
    for (const next of ops.slice(at + 1)) {
        const how = movedBy(next, w, h);
        if (!how) return { base: ops, last: null };
        if (how.map) carry(how);
        ({ width: w, height: h } = outputGeometry([next], w, h));
    }
    // What a crop cut off goes, unless a result that still shows is made of it.
    const shows = (m) => {
        const points = outline(m);
        if (!points.length) return true;
        const [x0, y0, x1, y1] = boundsOf(points);
        return x1 >= 0 && y1 >= 0 && x0 <= w && y0 <= h;
    };
    const kept = new Set(items.filter(shows).flatMap(m => [m.id, ...leaves(items, m).map(s => s.id)]));
    if (kept.size < items.length) items = items.filter(m => kept.has(m.id));
    return { base: ops.toSpliced(at, 1), last: at === ops.length - 1 && w === op.width && h === op.height ? op : { ...op, width: w, height: h, dpi, items } };
}
