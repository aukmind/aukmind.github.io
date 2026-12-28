// The geometry of measures. A measure is a plain object:
//   { id, page, type, points: [[x, y]...], name, color, size (text height), off (line: how far its dimension line sits),
//     tag: [dx, dy] or null (where its label was moved to), sources: [id...], rings: [[[x, y]...]...] }
// in the page's own units as seen on screen: top-left origin, y down. rectangle = two opposite corners, circle = centre and
// a point on it. union, intersection and difference have rings (outlines, holes turning the other way) and their sources.

export const TYPES = {
    line: { label: 'Distance', id: 'aukmind/measure_line' },
    chain: { label: 'Total distance', id: 'aukmind/measure_chain' },
    rectangle: { label: 'Rectangle', id: 'aukmind/measure_2d_rectangle', area: true },
    circle: { label: 'Circle', id: 'aukmind/measure_2d_circle', area: true },
    polygon: { label: 'Area', id: 'aukmind/measure_2d_polygon', area: true },
    union: { label: 'Union', id: 'aukmind/measure_2d_union', area: true, combined: true },
    intersection: { label: 'Intersection', id: 'aukmind/measure_2d_intersection', area: true, combined: true },
    difference: { label: 'Difference', id: 'aukmind/measure_2d_difference', area: true, combined: true },
};
export const isArea = (m) => !!TYPES[m.type].area;
export const isCombined = (m) => !!TYPES[m.type].combined;
const MIN_POINTS = { chain: 2, polygon: 3 };

export const newId = () => `aukm-${Array.from(crypto.getRandomValues(new Uint8Array(8)), b => b.toString(16).padStart(2, '0')).join('')}`;

export const dist = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
export const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
const sum = (list) => list.reduce((n, v) => n + v, 0);

export const ringArea = (ring) => sum(ring.map(([x, y], i) => {
    const [nx, ny] = ring[(i + 1) % ring.length];
    return x * ny - nx * y;
})) / 2;

// As many sides as a circle needs to look round, with exactly the circle's area.
const SIDES = 180;
function circleRing([[cx, cy], edge]) {
    const r = Math.hypot(edge[0] - cx, edge[1] - cy) * Math.sqrt((2 * Math.PI) / (SIDES * Math.sin((2 * Math.PI) / SIDES)));
    return Array.from({ length: SIDES }, (_, i) => {
        const a = (i / SIDES) * 2 * Math.PI;
        return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
    });
}

export const corners = ([[ax, ay], [bx, by]]) => [[ax, ay], [bx, ay], [bx, by], [ax, by]];

export function ringsOf(m) {
    if (isCombined(m)) return m.rings;
    if (m.type === 'rectangle') return [corners(m.points)];
    if (m.type === 'circle') return [circleRing(m.points)];
    return m.type === 'polygon' ? [m.points] : [];
}

const edgesOf = (points, closed) => points.slice(0, closed ? undefined : -1).map((p, i) => [p, points[(i + 1) % points.length]]);
// The straight edges to grab or snap to; a circle has none.
export function edges(m) {
    if (m.type === 'circle') return [];
    if (isArea(m)) return ringsOf(m).flatMap(ring => edgesOf(ring, true));
    return edgesOf(m.points, false);
}

// The points a hand can take: every corner of a rectangle, not just the two it's stored with.
export const handles = (m) => (isCombined(m) ? [] : m.type === 'rectangle' ? corners(m.points) : m.points);

// Real sizes, in mm: k is the page's millimetres per unit.
export function valuesOf(m, k) {
    if (m.type === 'line' || m.type === 'chain') {
        const segments = edges(m).map(([a, b]) => dist(a, b) * k);
        return { length: sum(segments), segments };
    }
    if (m.type === 'circle') {
        const radius = dist(m.points[0], m.points[1]) * k;
        return { radius, perimeter: 2 * Math.PI * radius, area: Math.PI * radius ** 2 };
    }
    const area = Math.abs(sum(ringsOf(m).map(ringArea))) * k * k;
    const segments = edges(m).map(([a, b]) => dist(a, b) * k);
    return { area, perimeter: sum(segments), segments };
}

// Seen on screen, counter-clockwise from the horizontal, 0 to 360.
export const angleOf = (a, b) => ((Math.atan2(a[1] - b[1], b[0] - a[0]) * 180) / Math.PI + 360) % 360;

export function boundsOf(points) {
    const xs = points.map(p => p[0]), ys = points.map(p => p[1]);
    return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
}
export const outline = (m) => (isArea(m) ? ringsOf(m).flat() : m.points);

export function inside(rings, [x, y]) {
    let odd = false;
    for (const ring of rings) for (const [[ax, ay], [bx, by]] of edgesOf(ring, true)) {
        if (ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax) odd = !odd;
    }
    return odd;
}

// A point inside the area, near its middle: a label on the centre of a ring or an L would sit outside it.
export function middle(rings) {
    const [x0, y0, x1, y1] = boundsOf(rings.flat());
    const area = sum(rings.map(ringArea));
    if (area) {
        const c = [0, 0];
        for (const ring of rings) for (const [[ax, ay], [bx, by]] of edgesOf(ring, true)) {
            const cross = (ax * by - bx * ay) / (6 * area);
            c[0] += (ax + bx) * cross;
            c[1] += (ay + by) * cross;
        }
        if (inside(rings, c)) return c;
    }
    let best = [(x0 + x1) / 2, (y0 + y1) / 2], width = 0;
    for (const f of [0.5, 0.35, 0.65, 0.2, 0.8]) {
        const y = y0 + (y1 - y0) * f;
        const cuts = rings.flatMap(ring => edgesOf(ring, true)).filter(([a, b]) => a[1] > y !== b[1] > y)
            .map(([a, b]) => a[0] + ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1])).sort((a, b) => a - b);
        for (let i = 0; i + 1 < cuts.length; i += 2) if (cuts[i + 1] - cuts[i] > width * 1.001) {
            width = cuts[i + 1] - cuts[i];
            best = [(cuts[i] + cuts[i + 1]) / 2, y];
        }
    }
    return best;
}

export function crossing([a, b], [c, d]) {
    const [rx, ry, sx, sy] = [b[0] - a[0], b[1] - a[1], d[0] - c[0], d[1] - c[1]];
    const den = rx * sy - ry * sx;
    if (Math.abs(den) < 1e-12) return null;
    const t = ((c[0] - a[0]) * sy - (c[1] - a[1]) * sx) / den;
    const u = ((c[0] - a[0]) * ry - (c[1] - a[1]) * rx) / den;
    return t >= 0 && t <= 1 && u >= 0 && u <= 1 ? [a[0] + t * rx, a[1] + t * ry] : null;
}

// An outline that crosses itself has no area worth showing.
export function crossesItself(points) {
    const all = edgesOf(points, true);
    return all.some((e, i) => all.some((f, j) => j > i + 1 && !(i === 0 && j === all.length - 1) && crossing(e, f)));
}

export function nearestOn([a, b], p, clamp = true) {
    const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
    const len = dx * dx + dy * dy;
    let t = len ? ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / len : 0;
    if (clamp) t = Math.min(1, Math.max(0, t));
    return [a[0] + t * dx, a[1] + t * dy];
}

// Where the dimension line of a distance runs: the measured points, moved sideways by `off`.
export function dimensionLine({ points: [a, b], off = 0 }) {
    const len = dist(a, b) || 1;
    const n = [(b[1] - a[1]) / len, (a[0] - b[0]) / len];
    return [[a[0] + n[0] * off, a[1] + n[1] * off], [b[0] + n[0] * off, b[1] + n[1] * off], n];
}

// What `p` touches: { edge: index } on an outline, { inside: true } in an area, or null.
export function hit(m, p, tol) {
    if (m.type === 'circle' && Math.abs(dist(m.points[0], p) - dist(...m.points)) <= tol) return { edge: 0 };
    let edge = -1, best = tol;
    edges(m).forEach((e, i) => {
        const d = dist(nearestOn(e, p), p);
        if (d <= best) [edge, best] = [i, d];
    });
    if (m.type === 'line' && edge < 0) {
        const [a, b] = dimensionLine(m);
        if (dist(nearestOn([a, b], p), p) <= tol) edge = 0;
    }
    if (edge >= 0) return { edge };
    return isArea(m) && inside(ringsOf(m), p) ? { inside: true } : null;
}

const shift = (d) => ([x, y]) => [x + d[0], y + d[1]];
export function moved(m, d) {
    return { ...m, points: m.points.map(shift(d)), ...(m.rings ? { rings: m.rings.map(r => r.map(shift(d))) } : {}) };
}

export function withPoint(m, i, p, square = false) {
    if (m.type === 'rectangle') {
        const [a, b] = m.points;
        const fixed = corners([a, b])[(i + 2) % 4];
        if (square) p = squared(fixed, p);
        const next = [[...a], [...b]];
        next[i === 0 || i === 3 ? 0 : 1][0] = p[0];
        next[i === 0 || i === 1 ? 0 : 1][1] = p[1];
        return { ...m, points: next };
    }
    if (m.type === 'circle' && i === 0) return moved(m, [p[0] - m.points[0][0], p[1] - m.points[0][1]]);
    return { ...m, points: m.points.map((q, j) => (j === i ? p : q)) };
}

// Dragging an edge: a rectangle's side slides, any other edge takes its two points along.
export function withEdge(m, i, d) {
    if (m.type === 'circle') return moved(m, d);
    if (m.type === 'rectangle') {
        const next = m.points.map(p => [...p]);
        const [which, axis] = [[0, 1], [1, 0], [1, 1], [0, 0]][i];
        next[which][axis] += d[axis];
        return { ...m, points: next };
    }
    const j = (i + 1) % m.points.length;
    return { ...m, points: m.points.map((p, n) => (n === i || n === j ? shift(d)(p) : p)) };
}

export const canInsert = (m) => m.type === 'chain' || m.type === 'polygon';
export const withInserted = (m, edge, p) => ({ ...m, points: m.points.toSpliced(edge + 1, 0, p) });
export const canRemovePoint = (m) => canInsert(m) && m.points.length > MIN_POINTS[m.type];
export const withoutPoint = (m, i) => ({ ...m, points: m.points.toSpliced(i, 1) });

export function squared(from, p) {
    const side = Math.max(Math.abs(p[0] - from[0]), Math.abs(p[1] - from[1]));
    return [from[0] + side * (p[0] < from[0] ? -1 : 1), from[1] + side * (p[1] < from[1] ? -1 : 1)];
}

// The point nearest to p that lies at a multiple of 45° from `from`.
export function locked(from, p) {
    const a = Math.round(Math.atan2(p[1] - from[1], p[0] - from[0]) / (Math.PI / 4)) * (Math.PI / 4);
    const dir = [Math.cos(a), Math.sin(a)];
    const along = (p[0] - from[0]) * dir[0] + (p[1] - from[1]) * dir[1];
    return [from[0] + along * dir[0], from[1] + along * dir[1]];
}

export function atLength(from, p, length) {
    const d = dist(from, p);
    return d ? [from[0] + ((p[0] - from[0]) * length) / d, from[1] + ((p[1] - from[1]) * length) / d] : [from[0] + length, from[1]];
}

// Every measure `id` is part of, directly or through another result.
export function dependents(items, id) {
    const found = new Set();
    const visit = (of) => {
        for (const m of items) if (m.sources?.includes(of) && !found.has(m.id)) {
            found.add(m.id);
            visit(m.id);
        }
    };
    visit(id);
    return found;
}

// The measures a result is made of, all the way down; a plain one is its own source.
export function leaves(items, m, seen = new Set()) {
    if (seen.has(m.id)) return [];
    seen.add(m.id);
    const from = (m.sources || []).map(id => items.find(i => i.id === id)).filter(Boolean);
    return from.length ? from.flatMap(s => leaves(items, s, seen)) : [m];
}

// Deleting a source leaves its results as they were, no longer following anything.
export function without(items, ids) {
    const gone = new Set(ids);
    return items.filter(m => !gone.has(m.id)).map(m => (m.sources?.some(id => gone.has(id)) ? { ...m, sources: [] } : m));
}

// A rigid move or a plain enlargement of the page under the measures. map: where a point goes; grow: how much bigger
// things get; mirror: left and right swapped; tilted: no longer square to the page.
export function mapped(m, { map, grow = 1, mirror = false, tilted = false }) {
    const zero = map([0, 0]);
    const vector = (d) => map(d).map((v, i) => v - zero[i]);
    const next = { ...m, points: m.points.map(map), size: m.size * grow, tag: m.tag && vector(m.tag) };
    if (m.off !== undefined) next.off = m.off * grow * (mirror ? -1 : 1);
    if (m.rings) next.rings = m.rings.map(r => r.map(map));
    if (tilted && m.type === 'rectangle') Object.assign(next, { type: 'polygon', points: corners(m.points).map(map) });
    return next;
}
