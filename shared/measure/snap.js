// Where a point lands: on the other measures' points, crossings, middles, square to the last point, or on an edge.
import { edges, handles, isCombined, ringsOf, dist, mid, nearestOn, crossing, locked } from './shapes.js';

const ORDER = ['close', 'point', 'centre', 'crossing', 'middle', 'square', 'edge'];
export const SNAP_LABELS = {
    close: 'Close the shape', point: 'Point', centre: 'Centre', crossing: 'Crossing', middle: 'Middle', square: 'Perpendicular', edge: 'Edge', angle: 'Angle',
};

// A circle inside a result is made of many short sides: those joints aren't points anyone placed.
const realCorners = (ring) => ring.filter((p, i) => {
    const a = ring.at(i - 1), b = ring[(i + 1) % ring.length];
    const turn = Math.abs(Math.atan2(b[1] - p[1], b[0] - p[0]) - Math.atan2(p[1] - a[1], p[0] - a[0]));
    return Math.min(turn, 2 * Math.PI - turn) > 0.1;
});

// items: the measures to snap to. own: points of the shape being drawn or changed. from: the point before this one.
// first: the start of a chain that this point may close. lock: hold 0/45/90° from `from`.
export function snap(p, { items = [], own = [], from = null, first = null, tol, lock = false }) {
    const found = [];
    const offer = (kind, at) => {
        const d = dist(at, p);
        if (d <= tol) found.push({ kind, at, d });
    };
    if (first) offer('close', first);
    for (const q of own) offer('point', q);
    const near = [];
    for (const m of items) {
        const points = m.type === 'circle' ? [] : isCombined(m) ? ringsOf(m).flatMap(realCorners) : handles(m);
        for (const q of points) offer('point', q);
        if (m.type === 'circle') {
            const [c, edge] = m.points;
            const r = dist(c, edge), d = dist(c, p);
            offer('centre', c);
            if (d) offer('edge', [c[0] + ((p[0] - c[0]) * r) / d, c[1] + ((p[1] - c[1]) * r) / d]);
        }
        for (const edge of edges(m)) {
            const at = nearestOn(edge, p);
            if (dist(at, p) > tol) continue;
            near.push(edge);
            offer('edge', at);
            if (!isCombined(m)) offer('middle', mid(...edge));
            if (from) {
                const foot = nearestOn(edge, from, false);
                if (dist(foot, from) > tol && dist(nearestOn(edge, foot), foot) < 1e-6) offer('square', foot);
            }
        }
    }
    near.forEach((a, i) => near.slice(i + 1).forEach((b) => {
        const at = crossing(a, b);
        if (at) offer('crossing', at);
    }));
    found.sort((a, b) => ORDER.indexOf(a.kind) - ORDER.indexOf(b.kind) || a.d - b.d);
    const best = found[0];
    if (best?.kind === 'close') return { at: [...best.at], kind: 'close' };
    if (lock && from) return { at: locked(from, best ? best.at : p), kind: 'angle' };
    return best ? { at: [...best.at], kind: best.kind } : { at: p, kind: null };
}
