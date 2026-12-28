// Union, intersection and difference of areas, with Clipper2 (downloaded the first time areas are combined).
import { ringsOf, isCombined } from './shapes.js';

const URL = 'https://cdn.jsdelivr.net/npm/clipper2-ts@3.0.1/dist/clipper2.min.mjs';
const GRID = 1000; // Clipper2 works in whole numbers

let clipper = null;
let loading = null;
export const setClipper = (module) => { clipper = module; };
export function loadClipper() {
    if (clipper) return Promise.resolve();
    loading ??= import(URL).then(setClipper, () => {
        loading = null;
        throw new Error('Could not download the module that combines areas');
    });
    return loading;
}

const toPaths = (rings) => rings.map(ring => ring.map(([x, y]) => ({ x: Math.round(x * GRID), y: Math.round(y * GRID) })));
const toRings = (paths) => paths.map(path => path.map(({ x, y }) => [x / GRID, y / GRID]));

// areas: a list of ring lists. A difference is the first one minus the others.
export function combine(type, areas) {
    const { FillRule: { NonZero }, union, intersect, difference } = clipper;
    // Each area on its own first, so its outlines turn the same way whatever direction they were drawn in.
    const clean = areas.map(rings => union(toPaths(rings), [], NonZero));
    if (type === 'union') return toRings(union(clean.flat(), [], NonZero));
    if (type === 'difference') return toRings(difference(clean[0], clean.slice(1).flat(), NonZero));
    return toRings(clean.reduce((a, b) => intersect(a, b, NonZero)));
}

// The measures with every result worked out again from its sources, those of results before their own.
export function refreshed(items) {
    if (!clipper || !items.some(isCombined)) return items;
    const byId = new Map(items.map(m => [m.id, m]));
    const done = new Map();
    const resolve = (m, open) => {
        if (done.has(m.id)) return done.get(m.id);
        let next = m;
        const from = (m.sources || []).map(id => byId.get(id));
        if (isCombined(m) && from.length > 1 && from.every(s => s && s.page === m.page && !open.has(s.id))) {
            next = { ...m, rings: combine(m.type, from.map(s => ringsOf(resolve(s, new Set([...open, s.id]))))) };
        }
        done.set(m.id, next);
        return next;
    };
    return items.map(m => resolve(m, new Set([m.id])));
}
