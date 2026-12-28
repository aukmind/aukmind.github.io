// The measure tool both apps show: drawing, editing, scale panel and list. The app decides where measures are stored.
import { startDrag, useKeydown } from '../dom.js';
import { Icon, ICONS } from '../icons.js';
import { CHOICES, DEFAULT_SCALE, INCH_FRACTIONS, scaleView, formatLength, formatArea, lengthIn, areaIn, mmOf, parseLength, parseRatio, ratioText } from './units.js';
import { KEYS, withKey, twoLetters } from './keys.js';
import { COLORS, useColors } from './colors.js';
import * as S from './shapes.js';
import { snap, SNAP_LABELS } from './snap.js';
import { layout, svgPath, textSize, summary, sourceIds, labelOf, FONT } from './draw.js';
import { loadClipper, combine, refreshed } from './clip.js';

const { defineComponent, ref, shallowRef, reactive, computed, watch, nextTick, onMounted, onBeforeUnmount } = Vue;
const { TYPES, dist, isArea, isCombined } = S;

const MODES = [
    { id: 'select', label: 'Select', icon: ICONS.pointer },
    { id: 'line', label: 'Distance', icon: 'M4 12h16M4 7v10M20 7v10' },
    { id: 'chain', label: 'Total', icon: 'M3 18l6-9 6 5 6-9M3 18h.01M9 9h.01M15 14h.01M21 5h.01' },
    { id: 'rectangle', label: 'Rectangle', icon: 'M4 6h16v12H4z' },
    { id: 'circle', label: 'Circle', icon: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 12h9' },
    { id: 'polygon', label: 'Area', icon: 'M5 9l8-5 7 7-4 9H7z' },
];
const HINTS = {
    select: 'Click a measure to change it, drag to move it · Ctrl+click for more · small dots add a point',
    line: 'Click both ends, or drag · Shift keeps it straight · type a number to set the length',
    chain: 'Each click adds a segment · click the first point to make an area',
    rectangle: 'Click two opposite corners, or drag · Shift makes a square · or type its size, like 4 x 3',
    circle: 'Click the centre, then the edge · or type the radius',
    polygon: 'Click around the area, point after point',
    calibrate: 'Click both ends of a length you know, then type what it is',
};
const TOUCH_HINTS = {
    select: 'Tap a measure to change it, slide it to move it',
    line: 'Tap both ends · hold and slide to aim',
    chain: 'Tap point after point · the first point again makes an area',
    rectangle: 'Tap two opposite corners · hold and slide to aim',
    circle: 'Tap the centre, then the edge',
    polygon: 'Tap around the area, then the first point again',
    calibrate: 'Tap both ends of a length you know, then type it',
};
const RATIOS = [1, 20, 50, 100, 200, 500];
const MAX_HISTORY = 60;
const JOINS = [
    { id: 'union', label: 'Union', icon: 'M4 4h10v6h6v10H10v-6H4z', title: 'Everything the selected areas cover' },
    { id: 'intersection', label: 'Intersection', icon: 'M4 4h10v10H4zM10 10h10v10H10zM10 12h2M12 10v4', title: 'What the selected areas share' },
    { id: 'difference', label: 'Difference', icon: 'M14 10V4H4v10h6v-4zM14 14h6v6h-6', title: 'The first one selected, minus the others' },
];
const TWO_POINTS = ['line', 'rectangle', 'circle', 'calibrate'];

// page: ref to the key of the page in view. infoOf(key) → { width, height, paperMm, px }. single: one scale, no page of its
// own. goTo(key): shows that page. undo, redo: the app's, once nothing is left to undo here.
export function useMeasures({ page, infoOf, goTo, single = false, undo: appUndo = null, redo: appRedo = null, onError }) {
    // Replaced, never changed in place: history, drafts and "is it saved" are then just references.
    const model = shallowRef({ items: [], scale: DEFAULT_SCALE, own: {} });
    const past = shallowRef([]), future = shallowRef([]);
    let baseline = model.value;
    let lastKey = null;
    const mode = ref('line');
    const selected = ref([]);
    const several = ref(false);
    const point = ref(null);
    const drawing = shallowRef(null); // { type, points }
    const hover = shallowRef(null); // { at, kind } where the next point would go, or the dragged one is
    const calibration = shallowRef(null);
    const typed = ref('');
    const color = ref(COLORS[0]);
    const scope = ref('doc');
    const scaleOpen = ref(false); // the scale panel; while it's open or its line is drawn, the mode is 'calibrate'

    const info = computed(() => infoOf(page.value));
    const scaleOf = (key) => model.value.own[key] || model.value.scale;
    const viewOf = (key) => scaleView(scaleOf(key), infoOf(key));
    const view = computed(() => scaleView(scaleOf(page.value), info.value));
    // What a bare number means here: the unit that suits the size of the page.
    const typedUnit = computed(() => (['ft-in', 'px'].includes(view.value.unit) ? view.value.unit : lengthIn(info.value.width * view.value.k, view.value).unit));
    const items = computed(() => model.value.items.filter(m => m.page === page.value));
    const chosen = computed(() => items.value.filter(m => selected.value.includes(m.id)));
    const only = computed(() => (chosen.value.length === 1 ? chosen.value[0] : null));

    const remember = (key = null) => {
        if (key && key === lastKey) return;
        lastKey = key;
        past.value = [...past.value.slice(-MAX_HISTORY + 1), model.value];
        future.value = [];
    };
    const put = (next) => { model.value = { ...model.value, ...next, items: refreshed(next.items || model.value.items) }; };
    const change = (next, key = null) => {
        remember(key);
        put(next);
    };
    const replace = (list) => {
        const byId = new Map(list.map(m => [m.id, m]));
        return model.value.items.map(m => byId.get(m.id) || m);
    };
    const update = (m, key = null) => change({ items: replace([m]) }, key);

    let anchor = null;
    // Ctrl adds or takes away one, Shift takes the run of the list since the last one, a plain click picks just this one.
    const pickItem = (id, { toggle = false, range = false } = {}) => {
        const ids = items.value.map(m => m.id);
        const from = ids.indexOf(anchor), to = ids.indexOf(id);
        point.value = null;
        if (range && from >= 0 && to >= 0) {
            const run = ids.slice(Math.min(from, to), Math.max(from, to) + 1);
            selected.value = [...selected.value.filter(i => !run.includes(i)), ...(from <= to ? run : run.reverse())];
            return;
        }
        anchor = id;
        if (!toggle) selected.value = [id];
        else selected.value = selected.value.includes(id) ? selected.value.filter(i => i !== id) : [...selected.value, id];
    };
    const keepSelection = () => {
        const ids = new Set(items.value.map(m => m.id));
        selected.value = selected.value.filter(id => ids.has(id));
        point.value = null;
    };
    const step = (from, to) => {
        const next = from.value.at(-1);
        if (!next) return false;
        from.value = from.value.slice(0, -1);
        to.value = [...to.value, model.value];
        model.value = next;
        lastKey = null;
        keepSelection();
        return true;
    };
    const undo = () => {
        if (drawing.value) return backUp();
        if (!step(past, future)) appUndo?.();
    };
    const redo = () => { if (!step(future, past)) appRedo?.(); };

    const cancel = () => {
        drawing.value = null;
        hover.value = null;
        typed.value = '';
    };
    const setMode = (next) => {
        settle();
        mode.value = next;
        point.value = null;
        several.value = false;
        if (next !== 'select') selected.value = [];
        if (next !== 'calibrate') {
            calibration.value = null;
            scaleOpen.value = false;
        }
    };
    const toggleScale = () => {
        const open = !scaleOpen.value;
        setMode(open ? 'calibrate' : 'select');
        scaleOpen.value = open;
    };
    watch(page, () => {
        cancel();
        selected.value = [];
        point.value = null;
        calibration.value = null;
        scope.value = model.value.own[page.value] ? 'page' : 'doc';
        lastKey = null;
    });

    // Everything a finger can change before a second one turns the gesture into a pinch; the result puts it back.
    const capture = () => {
        const was = [model, past, future, selected, point, drawing, hover, several].map(r => [r, r.value]);
        return () => {
            was.forEach(([r, v]) => { r.value = v; });
            lastKey = null;
        };
    };

    const focusTyped = () => nextTick(() => document.querySelector('.measure-note__typed input')?.focus());
    const make = (type, points) => {
        const size = textSize(info.value);
        const m = { id: S.newId(), page: page.value, type, points, name: '', color: color.value, size, tag: null };
        if (type !== 'line') return m;
        // The dimension line goes on the side its text reads from, or the other one at the edge of the page.
        const [a, b] = points;
        const n = S.dimensionLine({ points })[2];
        const up = n[1] < -1e-9 || (Math.abs(n[1]) <= 1e-9 && n[0] < 0) ? 1 : -1;
        const fits = (off) => [a, b].every(([x, y]) => x + n[0] * off * 1.8 > 0 && y + n[1] * off * 1.8 > 0 && x + n[0] * off * 1.8 < info.value.width && y + n[1] * off * 1.8 < info.value.height);
        return { ...m, off: size * 2 * (fits(up * size * 2) ? up : -up) };
    };
    const add = (list) => {
        change({ items: [...model.value.items, ...list] });
        selected.value = list.map(m => m.id);
        point.value = null;
    };

    // Ends the shape with the points it has, as in Revit; one that needs more goes away.
    const end = () => (canFinish.value ? finish() : cancel());
    const canFinish = computed(() => !!drawing.value && drawing.value.points.length >= { chain: 2, polygon: 3 }[drawing.value.type]);
    const finish = (type = drawing.value?.type) => {
        const d = drawing.value;
        if (!d) return;
        const enough = d.points.length >= (TWO_POINTS.includes(type) || type === 'chain' ? 2 : 3);
        cancel();
        if (!enough) return;
        if (type === 'calibrate') {
            calibration.value = { points: d.points };
            focusTyped();
            return;
        }
        add([make(type, d.points)]);
    };
    const place = ({ at, kind }) => {
        const d = drawing.value;
        hover.value = null;
        typed.value = '';
        if (!d) {
            if (mode.value === 'calibrate') calibration.value = null;
            drawing.value = { type: mode.value, points: [at] };
            return;
        }
        if (kind === 'close') return finish('polygon');
        if (dist(d.points.at(-1), at) < 1e-6) {
            if (!TWO_POINTS.includes(d.type)) finish();
            return;
        }
        drawing.value = { ...d, points: [...d.points, at] };
        if (TWO_POINTS.includes(d.type)) finish();
    };
    const backUp = () => {
        const d = drawing.value;
        if (!d) return;
        d.points.length > 1 ? drawing.value = { ...d, points: d.points.slice(0, -1) } : cancel();
    };
    // A number typed while drawing: towards the pointer, or for the last segment when there is none (touch).
    const applyTyped = (value) => {
        const d = drawing.value;
        const { k } = view.value, unit = typedUnit.value;
        const parts = String(value).split(/\s*[x×*]\s*/i).map(v => parseLength(v, unit));
        typed.value = '';
        if (!d || parts.includes(null)) return false;
        const from = d.points.at(-1), towards = hover.value?.at;
        const length = parts[0] / k;
        if (d.type === 'rectangle') {
            const sign = (i) => (towards && towards[i] < from[i] ? -1 : 1);
            place({ at: [from[0] + sign(0) * length, from[1] + sign(1) * (parts[1] ?? parts[0]) / k] });
        } else if (towards || d.points.length < 2) place({ at: S.atLength(from, towards || from, length) });
        else drawing.value = { ...d, points: d.points.with(-1, S.atLength(d.points.at(-2), from, length)) };
        return true;
    };

    const remove = () => {
        const m = only.value;
        if (m && point.value !== null && S.canRemovePoint(m)) {
            update(S.withoutPoint(m, point.value));
            point.value = null;
            return;
        }
        if (!selected.value.length) return;
        change({ items: S.without(model.value.items, selected.value) });
        selected.value = [];
    };
    const duplicate = () => {
        const d = textSize(info.value) * 2;
        add(chosen.value.map(m => ({ ...S.moved(m, [d, d]), id: S.newId(), ...(m.sources ? { sources: [] } : {}) })));
    };
    const areas = computed(() => selected.value.map(id => items.value.find(m => m.id === id)).filter(m => m && isArea(m)));
    const join = async (type) => {
        const sources = areas.value;
        try {
            await loadClipper();
        } catch (err) {
            return onError(err);
        }
        const rings = combine(type, sources.map(S.ringsOf));
        if (!rings.length) return onError(new Error(type === 'intersection' ? 'These areas have nothing in common' : 'Nothing is left of the first area'));
        several.value = false;
        add([{ ...make(type, []), rings, sources: sources.map(m => m.id) }]);
    };
    // Moves measures; a result moves with everything it is made of.
    const shifted = (list, d) => {
        const all = new Map(list.flatMap(m => S.leaves(model.value.items, m)).map(m => [m.id, m]));
        const [x0, y0, x1, y1] = S.boundsOf([...all.values()].flatMap(S.outline));
        const hold = (v, low, high, size) => (low < 0 || high > size ? v : Math.max(-low, Math.min(size - high, v)));
        d = [hold(d[0], x0, x1, info.value.width), hold(d[1], y0, y1, info.value.height)];
        return [...all.values()].map(m => S.moved(m, d));
    };

    const setScale = (patch) => {
        const next = { ...scaleOf(page.value), ...patch };
        if (patch.unit && !('precision' in patch)) next.precision = CHOICES[patch.unit].precision;
        const { own } = model.value;
        change(scope.value === 'page' && !single ? { own: { ...own, [page.value]: next } } : { scale: next }, `scale:${Object.keys(patch)}`);
    };
    // The page starts from the document's scale; going back to the document drops the page's own.
    const setScope = (next) => {
        scope.value = next;
        const { own, scale } = model.value;
        if (next === 'page' && !own[page.value]) change({ own: { ...own, [page.value]: { ...scale } } });
        if (next === 'doc' && own[page.value]) {
            const { [page.value]: _, ...rest } = own;
            change({ own: rest });
        }
    };
    const scaleToAll = () => {
        change({ scale: scaleOf(page.value), own: {} });
        scope.value = 'doc';
    };
    const calibrate = (value) => {
        const mm = parseLength(value, scaleOf(page.value).unit);
        if (!mm || !calibration.value) return false;
        const [a, b] = calibration.value.points;
        setScale({ ratio: mm / (dist(a, b) * info.value.paperMm) });
        setMode('select');
        return true;
    };

    const show = async (key, id, how = {}) => {
        if (key !== page.value) {
            goTo(key);
            how = {}; // only measures of one page can be selected together
        }
        await nextTick();
        if (mode.value !== 'select') setMode('select');
        pickItem(id, how);
        await nextTick();
        document.querySelector('.measure__on')?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    };

    const load = (next) => {
        model.value = { items: next.items, scale: next.scale || DEFAULT_SCALE, own: next.own || {} };
        baseline = model.value;
        past.value = [];
        future.value = [];
        lastKey = null;
        cancel();
        keepSelection();
        scope.value = model.value.own[page.value] ? 'page' : 'doc';
        // A source may have been moved in another reader. Until the module is there, results show as they were saved.
        const loaded = model.value;
        if (loaded.items.some(m => m.sources?.length)) loadClipper().then(() => {
            if (baseline !== loaded) return;
            const fresh = { ...loaded, items: refreshed(loaded.items) };
            if (model.value === loaded) model.value = fresh;
            else put({});
            baseline = fresh;
        }, () => {});
    };
    const settle = () => { if (drawing.value) end(); };
    const dirty = () => canFinish.value || (model.value !== baseline && JSON.stringify(model.value) !== JSON.stringify(baseline));

    const letters = twoLetters();
    const act = (action) => {
        if (action === 'scale') toggleScale();
        else if (action === 'remove') remove();
        else if (action === 'duplicate') { if (chosen.value.length) duplicate(); }
        else if (action === 'fit') editor.fit?.();
        else if (JOINS.some(j => j.id === action)) { if (areas.value.length > 1) join(action); }
        else setMode(action);
    };
    const nameField = () => document.querySelector('.measure-side__name input');
    useKeydown((e) => {
        const key = e.key.toLowerCase();
        const take = (fn) => {
            e.preventDefault();
            fn();
        };
        if (e.ctrlKey || e.metaKey) {
            const back = key === 'z' && !e.shiftKey, again = key === 'y' || (key === 'z' && e.shiftKey);
            if (back && (drawing.value || past.value.length || appUndo)) take(undo);
            else if (again && (future.value.length || appRedo)) take(redo);
            else if (key === 'd') take(() => act('duplicate'));
            return;
        }
        if (e.key === 'Escape') {
            if (drawing.value && mode.value !== 'calibrate') end();
            else if (mode.value !== 'select') setMode('select');
            else {
                selected.value = [];
                point.value = null;
            }
        } else if (e.key === 'Enter' && drawing.value) take(() => finish());
        else if (e.key === 'Delete' || e.key === 'Backspace') {
            if (drawing.value) take(backUp);
            else if (selected.value.length) take(remove);
        } else if (e.key.startsWith('Arrow') && chosen.value.length) {
            const by = (info.value.width / 1000) * (e.shiftKey ? 10 : 1);
            const d = { ArrowLeft: [-by, 0], ArrowRight: [by, 0], ArrowUp: [0, -by], ArrowDown: [0, by] }[e.key];
            if (d) take(() => change({ items: replace(shifted(chosen.value, d)) }, `nudge:${selected.value}`));
        } else if (drawing.value && drawing.value.type !== 'calibrate' && /^[\d.,]$/.test(e.key)) take(() => {
            typed.value = e.key;
            focusTyped();
        });
        else if (e.altKey) return;
        else if (mode.value === 'select' && only.value) {
            // The field gets the key itself, so accents and other keyboards' ways of typing work too.
            if (/^[\p{L}\p{N}]$/u.test(e.key) || e.key === 'Dead') nameField()?.select();
        } else if (/^[a-z]$/i.test(e.key)) {
            const action = letters(e.key);
            if (action) take(() => act(action));
        }
    });

    const editor = reactive({
        model, past, future, mode, selected, several, point, drawing, hover, calibration, typed, color, scope, single, page,
        info, view, items, chosen, only, areas, canFinish,
        undo, redo, cancel, setMode, capture, remember, put, replace, update, change, make, place, finish, applyTyped, remove, duplicate, join, shifted,
        scaleOf, viewOf, setScale, setScope, scaleToAll, calibrate, show, load, settle, dirty,
        scaleOpen, toggleScale, typedUnit, end, pickItem, fit: null,
    });
    return editor;
}

const MeasureShape = defineComponent({
    props: { m: { type: Object, required: true }, view: { type: Object, required: true }, source: Boolean },
    setup(props) {
        const look = computed(() => layout(props.m, props.view, { source: props.source }));
        return { look, svgPath, FONT };
    },
    template: `
        <g>
            <path v-for="(p, i) in look.paths" :key="'p' + i" :d="svgPath(p.d)" :stroke="p.stroke || 'none'" :stroke-width="p.width" :fill="p.fill || 'none'"
                :fill-opacity="p.alpha" fill-rule="evenodd" :stroke-dasharray="p.dash ? p.dash.join(' ') : null" stroke-linecap="round" stroke-linejoin="round"/>
            <text v-for="(t, i) in look.texts" :key="'t' + i" :transform="'translate(' + t.x + ' ' + t.y + ') rotate(' + t.angle * 180 / Math.PI + ')'"
                :font-size="t.size" :font-family="FONT" :fill="t.color" text-anchor="middle">{{ t.text }}</text>
        </g>`,
});

const LOUPE = 120; // px across
const TICK = { close: 'M-7-7h14v14h-14z', point: 'M-6-6h12v12h-12z', centre: 'M0-7a7 7 0 1 0 0 14 7 7 0 0 0 0-14z', middle: 'M0-7l7 12h-14z', crossing: 'M-6-6l12 12M6-6l-12 12', square: 'M-6-7v13h13M-6 0h6v6', edge: 'M-6-6h12l-12 12h12z', angle: 'M-7 0h14M0-7v14' };

// Goes over the page or photo. width: how wide it is shown, in px. url: its picture, for the magnifier.
export const MeasureLayer = defineComponent({
    components: { MeasureShape },
    props: { ed: { type: Object, required: true }, width: { type: Number, required: true }, url: { type: String, default: null }, fit: { type: Function, default: null } },
    setup(props) {
        const { ed } = props;
        ed.fit = () => props.fit?.();
        const root = ref(null);
        const touch = ref(matchMedia('(pointer: coarse)').matches);
        const loupe = ref(null);
        const over = ref('');
        const px = computed(() => ed.info.width / Math.max(1, props.width)); // one screen pixel, in page units
        const sources = computed(() => sourceIds(ed.items));
        const toPage = ({ x, y }) => [x * ed.info.width, y * ed.info.height];
        const at = (e) => {
            const r = root.value.getBoundingClientRect();
            return [((e.clientX - r.left) / r.width) * ed.info.width, ((e.clientY - r.top) / r.height) * ed.info.height];
        };
        const reach = (e) => (e.pointerType === 'mouse' ? 9 : 20) * px.value;

        const ghost = computed(() => {
            const d = ed.drawing;
            if (!d) return null;
            const points = ed.hover ? [...d.points, ed.hover.at] : d.points;
            if (points.length < 2 || dist(points.at(-1), points.at(-2)) < 1e-6) return null;
            const type = d.type === 'calibrate' ? 'line' : d.type === 'polygon' && points.length < 3 ? 'chain' : d.type;
            const m = ed.make(type, points);
            return d.type === 'calibrate' ? { ...m, off: 0 } : m;
        });
        const calibrated = computed(() => (ed.calibration ? { ...ed.make('line', ed.calibration.points), off: 0 } : null));
        const aim = (p, e) => {
            const d = ed.drawing;
            const first = d && ['chain', 'polygon'].includes(d.type) && d.points.length > 2 ? d.points[0] : null;
            const from = d?.points.at(-1) || null;
            const square = d?.type === 'rectangle' && e.shiftKey;
            const next = snap(p, { items: ed.items, own: d ? d.points.slice(first ? 1 : 0) : [], from, first, tol: reach(e), lock: e.shiftKey && !square });
            return square ? { at: S.squared(from, next.at), kind: null } : next;
        };
        const magnify = (e) => {
            if (e.pointerType === 'mouse') return;
            const above = e.clientY - LOUPE - 50;
            loupe.value = {
                left: `${Math.max(8, Math.min(window.innerWidth - LOUPE - 8, e.clientX - LOUPE / 2))}px`,
                top: `${above > 56 ? above : e.clientY + 50}px`,
            };
        };

        // Small handles in the middle of edges long enough to have room for one.
        const adders = computed(() => {
            const m = ed.only;
            if (!m || !S.canInsert(m) || ed.mode !== 'select') return [];
            return S.edges(m).flatMap(([a, b], i) => (dist(a, b) > (touch.value ? 90 : 44) * px.value ? [{ edge: i, at: S.mid(a, b) }] : []));
        });
        const nearest = (list, p, tol) => list.map(h => ({ ...h, d: dist(h.at, p) })).filter(h => h.d <= tol).sort((a, b) => a.d - b.d)[0];
        // What is under the pointer, the easiest to miss first.
        const pick = (p, tol) => {
            const m = ed.only;
            if (m && !ed.several) {
                const handle = nearest(S.handles(m).map((q, i) => ({ at: q, i })), p, tol);
                const adder = nearest(adders.value, p, tol * 0.8);
                if (handle && !(adder?.d < handle.d)) return { m, handle: handle.i };
                if (adder) return { m, adder };
            }
            const order = [...ed.items].reverse().sort((a, b) => ed.selected.includes(b.id) - ed.selected.includes(a.id));
            for (const item of order) {
                const { tag } = layout(item, ed.view);
                if (tag && p[0] >= tag[0] && p[0] <= tag[2] && p[1] >= tag[1] && p[1] <= tag[3]) return { m: item, tag: true };
            }
            const hits = order.map(item => ({ m: item, ...S.hit(item, p, tol) })).filter(h => 'edge' in h || h.inside);
            const size = ({ m: item }) => S.valuesOf(item, 1).area;
            return hits.find(h => 'edge' in h) || hits.sort((a, b) => size(a) - size(b))[0] || null;
        };

        let ended = { time: 0, at: [0, 0] };
        const draw = (e) => {
            const restore = ed.capture();
            const mouse = e.pointerType === 'mouse';
            const start = aim(at(e), e);
            const fresh = !ed.drawing;
            // The second click of a double click that already finished the shape.
            const echo = mouse && fresh && ended.mode === ed.mode && performance.now() - ended.time < 400 && dist(ended.at, start.at) < 12 * px.value;
            let dragged = false;
            ed.hover = start;
            magnify(e);
            startDrag(e, root.value, (p, s, ev) => {
                if (mouse && fresh && !dragged && !echo && dist(toPage(p), toPage(s)) > 6 * px.value) {
                    dragged = true;
                    ed.place(start);
                }
                ed.hover = aim(toPage(p), ev);
                magnify(ev);
            }, (p, s, ev) => {
                loupe.value = null;
                if (!p) return restore();
                const end = mouse || !ed.hover ? aim(toPage(p), ev) : ed.hover;
                ed.hover = null;
                if (echo) return;
                const was = ed.drawing;
                ed.place(end);
                if (was && !ed.drawing) ended = { time: performance.now(), at: end.at, mode: ed.mode };
            });
        };

        const drag = (e, move, tap = null) => {
            const restore = ed.capture();
            const mouse = e.pointerType === 'mouse';
            let moving = false;
            startDrag(e, root.value, (p, s, ev) => {
                const [a, b] = [toPage(s), toPage(p)];
                if (!moving) {
                    if (dist(a, b) < (mouse ? 3 : 6) * px.value) return;
                    moving = true;
                    ed.remember();
                }
                const next = move([b[0] - a[0], b[1] - a[1]], ev, b);
                if (next) ed.put({ items: ed.replace(next) });
            }, (p) => {
                loupe.value = null;
                ed.hover = null;
                if (!p) return restore();
                if (!moving) tap?.();
            });
        };

        const dragPoint = (e, m, i, tap) => {
            const origin = S.handles(m)[i];
            const skip = S.dependents(ed.model.items, m.id).add(m.id);
            const others = ed.items.filter(o => !skip.has(o.id));
            const own = m.type === 'circle' ? [] : S.handles(m).filter((_, j) => j !== i);
            const from = m.type === 'circle' ? (i ? m.points[0] : null) : m.type === 'rectangle' ? null : m.points[i - 1] || m.points[i + 1];
            drag(e, (d, ev) => {
                magnify(ev);
                const next = snap([origin[0] + d[0], origin[1] + d[1]], { items: others, own, from, tol: reach(ev) * 0.7, lock: ev.shiftKey });
                ed.hover = next;
                return [S.withPoint(m, i, next.at, ev.shiftKey)];
            }, tap);
        };

        const onDown = (e) => {
            if (e.button === 2 && ed.drawing) ed.end();
            if (e.button > 0 || !e.isPrimary) return;
            touch.value = e.pointerType !== 'mouse';
            if (document.activeElement instanceof HTMLInputElement) document.activeElement.blur();
            if (ed.mode !== 'select') return draw(e);
            const found = pick(at(e), reach(e));
            const { m } = found || {};
            if (!m) return drag(e, () => null, () => {
                if (!ed.several) ed.selected = [];
                ed.point = null;
            });
            const has = ed.selected.includes(m.id);
            if (e.shiftKey || e.ctrlKey || e.metaKey || ed.several) {
                return drag(e, () => null, () => ed.pickItem(m.id, { toggle: !e.shiftKey, range: e.shiftKey }));
            }
            if ('handle' in found) return dragPoint(e, m, found.handle, () => { ed.point = ed.point === found.handle ? null : found.handle; });
            if (found.adder) {
                const { edge, at: middle } = found.adder;
                const grown = S.withInserted(m, edge, middle);
                return dragPoint(e, grown, edge + 1, () => {
                    ed.update(grown);
                    ed.point = edge + 1;
                });
            }
            const alone = has && ed.selected.length === 1;
            const selection = has ? ed.selected : [m.id];
            const choose = () => {
                if (!has) ed.pickItem(m.id);
                ed.point = null;
            };
            const begin = (move) => drag(e, (...args) => {
                choose();
                return move(...args);
            }, choose);
            if (found.tag && m.type === 'line') {
                const [a] = m.points, n = S.dimensionLine(m)[2];
                return begin((d) => [{ ...m, off: (m.off || 0) + d[0] * n[0] + d[1] * n[1] }]);
            }
            if (found.tag) return begin((d) => [{ ...m, tag: [(m.tag?.[0] || 0) + d[0], (m.tag?.[1] || 0) + d[1]] }]);
            if (alone && 'edge' in found && m.type === 'circle') return begin((d, ev, p) => [S.withPoint(m, 1, p)]);
            if (alone && 'edge' in found && !isCombined(m) && m.type !== 'line') return begin((d) => [S.withEdge(m, found.edge, d)]);
            const group = ed.items.filter(item => selection.includes(item.id));
            const base = ed.model.items;
            return begin((d) => {
                ed.put({ items: base });
                return ed.shifted(group, d);
            });
        };

        const onHover = (e) => {
            if (e.pointerType !== 'mouse' || e.buttons) return;
            if (ed.mode !== 'select') {
                ed.hover = aim(at(e), e);
                return;
            }
            const found = pick(at(e), reach(e));
            over.value = !found ? '' : 'handle' in found || found.adder ? 'point' : 'move';
        };
        const onLeave = (e) => { if (!e.buttons && ed.mode !== 'select') ed.hover = null; };

        // The page still scrolls under a finger that isn't on a measure.
        const onTouchStart = (e) => {
            if (e.touches.length === 1 && (ed.mode !== 'select' || pick(at(e.touches[0]), 20 * px.value))) e.preventDefault();
        };
        onMounted(() => root.value.addEventListener('touchstart', onTouchStart, { passive: false }));
        onBeforeUnmount(() => root.value?.removeEventListener('touchstart', onTouchStart));

        const halo = computed(() => ed.chosen.map(m => ({
            id: m.id, d: m.type === 'circle' ? layout(m, ed.view).paths[0].d : isArea(m) ? S.ringsOf(m).flatMap(r => [...r.map(([x, y], i) => [i ? 'L' : 'M', x, y]), ['Z']]) : m.points.map(([x, y], i) => [i ? 'L' : 'M', x, y]),
        })));
        const knobs = computed(() => (ed.only && ed.mode === 'select' && !ed.several ? S.handles(ed.only) : []));
        const loupeBox = computed(() => {
            if (!loupe.value || !ed.hover) return null;
            const r = 22 * px.value, [x, y] = ed.hover.at;
            return { view: `${x - r} ${y - r} ${2 * r} ${2 * r}`, r };
        });
        return { root, px, touch, loupe, loupeBox, over, sources, ghost, calibrated, halo, knobs, adders, svgPath, onDown, onHover, onLeave, TICK, SNAP_LABELS };
    },
    template: `
        <div ref="root" :class="['measure', ed.mode === 'select' ? 'measure--select' : 'measure--draw', over && 'measure--' + over]"
             @contextmenu="ed.mode !== 'select' && $event.preventDefault()" @pointerdown="onDown" @pointermove="onHover" @pointerleave="onLeave">
            <svg class="measure__svg" :viewBox="'0 0 ' + ed.info.width + ' ' + ed.info.height" preserveAspectRatio="none">
                <g id="measure-art">
                    <path v-for="h in halo" :key="h.id" :d="svgPath(h.d)" class="measure__on" vector-effect="non-scaling-stroke"/>
                    <measure-shape v-for="m in ed.items" :key="m.id" :m="m" :view="ed.view" :source="sources.has(m.id)" class="measure__item"/>
                    <measure-shape v-if="ghost" :m="ghost" :view="ed.view" class="measure__ghost"/>
                    <measure-shape v-if="calibrated" :m="calibrated" :view="ed.view"/>
                    <circle v-if="ed.drawing" v-for="(p, i) in ed.drawing.points" :key="'d' + i" :cx="p[0]" :cy="p[1]" :r="3 * px" class="measure__dot"/>
                </g>
                <circle v-for="a in adders" :key="'a' + a.edge" :cx="a.at[0]" :cy="a.at[1]" :r="(touch ? 6 : 4) * px" class="measure__adder" vector-effect="non-scaling-stroke"/>
                <circle v-for="(p, i) in knobs" :key="'k' + i" :cx="p[0]" :cy="p[1]" :r="(touch ? 10 : 6) * px"
                    :class="['measure__knob', { 'measure__knob--on': ed.point === i }]" vector-effect="non-scaling-stroke"/>
                <path v-if="ed.hover && ed.hover.kind" :d="TICK[ed.hover.kind]" class="measure__tick" vector-effect="non-scaling-stroke"
                    :transform="'translate(' + ed.hover.at[0] + ' ' + ed.hover.at[1] + ') scale(' + px + ')'"/>
            </svg>
            <span v-if="ed.hover && ed.hover.kind" class="measure__snap" :style="{ left: ed.hover.at[0] / ed.info.width * 100 + '%', top: ed.hover.at[1] / ed.info.height * 100 + '%' }">{{ SNAP_LABELS[ed.hover.kind] }}</span>
            <svg v-if="loupeBox" class="measure__loupe" :style="loupe" :viewBox="loupeBox.view">
                <image v-if="url" :href="url" :width="ed.info.width" :height="ed.info.height" preserveAspectRatio="none"/>
                <use href="#measure-art"/>
                <path :d="'M' + (ed.hover.at[0] - loupeBox.r) + ' ' + ed.hover.at[1] + 'h' + loupeBox.r * 2 + 'M' + ed.hover.at[0] + ' ' + (ed.hover.at[1] - loupeBox.r) + 'v' + loupeBox.r * 2" class="measure__cross" vector-effect="non-scaling-stroke"/>
            </svg>
        </div>`,
});

// The tools, the scale, and what can be done with several areas: always in the same place, only sometimes enabled.
export const MeasurePalette = defineComponent({
    components: { Icon },
    props: { ed: { type: Object, required: true } },
    setup: () => ({ MODES, JOINS, ICONS, withKey, ratioText }),
    template: `
        <div class="palette" role="toolbar" aria-label="Measure">
            <button v-for="t in MODES" :key="t.id" type="button" :title="withKey(t.label, t.id)" :aria-pressed="ed.mode === t.id"
                :class="['palette__btn', { 'palette__btn--on': ed.mode === t.id }]" @click="ed.setMode(t.id)">
                <icon :d="t.icon" :size="18"/><span>{{ t.label }}</span>
            </button>
        </div>
        <button type="button" :title="withKey('Scale', 'scale')" :aria-expanded="ed.scaleOpen" :aria-pressed="ed.mode === 'calibrate'"
            :class="['palette__btn', 'measure-scale-btn', { 'palette__btn--on': ed.mode === 'calibrate' }]" @click="ed.toggleScale()">
            <icon :d="ICONS.ruler" :size="18"/>{{ ed.scaleOf(ed.page).ratio ? 'Scale ' + ratioText(ed.scaleOf(ed.page).ratio) : 'Set scale' }}
        </button>
        <div class="palette measure-joins" role="group" aria-label="Combine areas">
            <button v-for="j in JOINS" :key="j.id" type="button" class="palette__btn" :title="withKey(j.label, j.id) + ': ' + j.title" :aria-label="j.label"
                :disabled="ed.areas.length < 2" @click="ed.join(j.id)"><icon :d="j.icon" :size="18"/><span>{{ j.label }}</span></button>
        </div>`,
});

// Above the page, always there so nothing moves: what to do, and while drawing the live size, to read or to type.
export const MeasureNote = defineComponent({
    props: { ed: { type: Object, required: true } },
    setup(props) {
        const { ed } = props;
        const touch = matchMedia('(pointer: coarse)').matches;
        const hint = computed(() => {
            if (touch) return TOUCH_HINTS[ed.mode];
            if (ed.mode === 'select' && ed.only) return 'Type to name it · Delete removes it · Ctrl+D copies it · Esc, then two letters for a tool';
            if (ed.areas.length > 1) return JOINS.map(j => withKey(j.label, j.id)).join(' · ');
            return HINTS[ed.mode];
        });
        const unitName = (unit) => (unit === 'ft-in' ? 'ft' : unit);
        const live = computed(() => {
            const d = ed.drawing;
            const last = d && (ed.hover ? [d.points.at(-1), ed.hover.at] : d.points.length > 1 ? d.points.slice(-2) : null);
            if (!last) return { text: '', angle: '' };
            const { k } = ed.view;
            const text = d.type === 'rectangle' ? [0, 1].map(i => formatLength(Math.abs(last[1][i] - last[0][i]) * k, ed.view)).join(' x ') : formatLength(dist(...last) * k, ed.view);
            return { text, angle: d.type === 'rectangle' ? '' : `${S.angleOf(...last).toFixed(1)}°` };
        });

        const enter = (e) => ed.applyTyped(e.target.value);
        const known = ref('');
        const knownUnit = computed(() => ({ auto: 'm', 'auto-imperial': 'ft' }[ed.scaleOf(ed.page).unit] || unitName(ed.scaleOf(ed.page).unit)));
        const wrong = ref(false);
        watch(() => ed.calibration, () => {
            known.value = '';
            wrong.value = false;
        });
        const setKnown = () => { wrong.value = !ed.calibrate(known.value); };
        return { touch, hint, live, enter, known, knownUnit, unitName, wrong, setKnown };
    },
    template: `
        <div class="measure-note">
            <div v-if="ed.drawing" class="measure-note__typed">
                <input v-if="ed.drawing.type !== 'calibrate'" :value="ed.typed" @input="ed.typed = $event.target.value" @keydown.enter.prevent.stop="enter" @keydown.esc.stop="ed.typed = ''; $event.target.blur()"
                    :placeholder="live.text || (ed.drawing.type === 'circle' ? 'Radius' : ed.drawing.type === 'rectangle' ? '4 x 3' : 'Length')" aria-label="Type a size" autocomplete="off" enterkeyhint="done"/>
                <span v-if="ed.drawing.type !== 'calibrate'">{{ unitName(ed.typedUnit) }}</span>
                <span class="measure-note__angle">{{ live.angle }}</span>
                <button v-if="['chain', 'polygon'].includes(ed.drawing.type)" type="button" :disabled="!ed.canFinish" @click="ed.finish()">Done</button>
                <button type="button" @click="ed.mode === 'calibrate' ? ed.setMode('select') : ed.cancel()">Cancel</button>
                <span v-if="!touch && ['chain', 'polygon'].includes(ed.drawing.type)" class="measure-note__how">Right click, Enter, Esc or double click ends it</span>
            </div>
            <div v-else-if="ed.calibration" class="measure-note__typed">
                <span>This line is</span>
                <input v-model="known" :class="{ 'measure-note__wrong': wrong }" @keydown.enter.prevent.stop="setKnown" @keydown.esc.stop="ed.setMode('select')"
                    placeholder="its length" aria-label="Its real length" autocomplete="off" enterkeyhint="done"/>
                <span>{{ knownUnit }}</span>
                <button type="button" :disabled="!known.trim()" @click="setKnown">Set scale</button>
                <button type="button" @click="ed.setMode('select')">Cancel</button>
            </div>
            <p v-else>{{ hint }}</p>
        </div>`,
});

// Scale by a known length or by ratio. pages: how many there are. The slot takes what an app adds.
export const MeasureScale = defineComponent({
    props: { ed: { type: Object, required: true }, pages: { type: Number, default: 1 }, thing: { type: String, default: 'page' } },
    setup(props) {
        const { ed } = props;
        const scale = computed(() => ed.scaleOf(ed.page));
        const units = Object.entries(CHOICES).map(([value, c]) => ({ value, label: c.label || value }));
        const precisions = computed(() => (scale.value.unit === 'ft-in'
            ? INCH_FRACTIONS.map(d => ({ value: d, label: d === 1 ? '1 in' : `1/${d} in` }))
            : [0, 1, 2, 3, 4].map(d => ({ value: d, label: d ? `0.${'0'.repeat(d - 1)}1` : '1' }))));
        const paper = computed(() => [ed.info.width, ed.info.height].map(v => Math.round(v * ed.info.paperMm)).join(' x '));
        const typed = ref('');
        const wrong = ref(false);
        watch(() => scale.value.ratio, (ratio) => {
            typed.value = ratio ? ratioText(ratio) : '';
            wrong.value = false;
        }, { immediate: true });
        const pick = (ratio) => {
            ed.setScale({ ratio });
            ed.setMode('select');
        };
        // Leaving the field takes the ratio too, but keeps the panel: the click may be on its unit or precision.
        const enter = (done) => {
            const text = typed.value.trim();
            const ratio = text ? parseRatio(text) : null;
            wrong.value = !!text && !ratio;
            if (wrong.value) return;
            if (text !== (scale.value.ratio ? ratioText(scale.value.ratio) : '')) ed.setScale({ ratio });
            if (done && ratio) ed.setMode('select');
        };
        return { scale, typed, wrong, pick, enter, units, precisions, paper, RATIOS, ratioText };
    },
    template: `
        <div class="measure-scale">
            <p :class="['measure-scale__state', { 'measure-scale__state--none': !scale.ratio }]" role="status">
                <template v-if="scale.ratio"><strong>Scale {{ ratioText(scale.ratio) }}</strong></template>
                <template v-else><strong>No scale is set.</strong> Values are {{ ed.info.px ? 'in pixels' : 'sizes on paper' }}.</template>
                <span class="measure-scale__paper"> This {{ thing }} is {{ paper }} mm{{ ed.info.px ? ' in print' : '' }}.</span>
            </p>
            <div v-if="!ed.single" class="field"><span class="field__label">Scale of</span>
                <n-button-group size="small">
                    <n-button :type="ed.scope === 'doc' ? 'primary' : 'default'" @click="ed.setScope('doc')">Document</n-button>
                    <n-button :type="ed.scope === 'page' ? 'primary' : 'default'" @click="ed.setScope('page')">This page only</n-button>
                </n-button-group></div>
            <div class="field"><span class="field__label">From a length you know</span>
                <n-button size="small" @click="ed.scaleOpen = false">Draw over it</n-button></div>
            <div class="field"><span :class="['field__label', { 'measure-scale__wrong': wrong }]">{{ wrong ? 'Type it like 1:50 or 40000:1' : 'Or a ratio, on paper : in reality' }}</span>
                <div class="measure-scale__row">
                    <n-input v-model:value="typed" size="small" placeholder="1:50" :status="wrong ? 'error' : undefined" class="measure-scale__ratio" :input-props="{ 'aria-label': 'Ratio' }" @blur="enter(false)" @keyup.enter="enter(true)"/>
                    <n-button v-for="r in RATIOS" :key="r" size="small" :type="scale.ratio === r ? 'primary' : 'default'" @click="pick(r)">1:{{ r }}</n-button>
                </div></div>
            <label class="field"><span class="field__label">Unit</span>
                <n-select :value="scale.unit" @update:value="v => ed.setScale({ unit: v })" :options="units" size="small" class="measure-scale__unit"/></label>
            <label class="field"><span class="field__label">Precision</span>
                <n-select :value="scale.precision" @update:value="v => ed.setScale({ precision: v })" :options="precisions" size="small" class="measure-scale__unit"/></label>
            <slot></slot>
            <n-button v-if="!ed.single && pages > 1" size="small" class="measure-scale__all" @click="ed.scaleToAll()">Use on all {{ pages }} pages</n-button>
        </div>`,
});

const cell = (v) => {
    const s = String(v ?? '');
    const safe = /^[=+\-@\t]/.test(s) && !/^-?[\d.]+$/.test(s) ? `'${s}` : s; // a name must not run as a formula in a spreadsheet
    return /[",\n]/.test(safe) ? `"${safe.replace(/"/g, '""')}"` : safe;
};
// Six digits, however small or large, and never as 1e-7.
const plainNumber = (n) => (n ? n.toFixed(Math.min(100, Math.max(0, 5 - Math.floor(Math.log10(Math.abs(n)))))).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '') : '0');
// groups: [{ key, label, items, view, scale }]. Plain numbers, so a spreadsheet can add them up.
export function measuresCsv(groups, thing = 'Page') {
    const all = groups.flatMap(g => g.items.map(m => ({ g, m, px: g.view.unit === 'px', v: S.valuesOf(m, g.view.k) })));
    // One unit for the whole column, so it adds up: the one that suits the largest value. Pixels can't be turned into it.
    const units = [...new Set(groups.map(g => g.view.unit).filter(u => u !== 'px'))];
    const imperial = scaleView({ unit: units[0] || 'auto', precision: 2 }, { paperMm: 1 }).unit;
    const view = units.length === 1 ? { unit: units[0], precision: 2 } : { unit: imperial, precision: 2 };
    const largest = (pick) => Math.max(0, ...all.filter(r => !r.px).map(r => pick(r.v) || 0));
    const lengths = lengthIn(largest(v => Math.max(v.length || 0, v.perimeter || 0)), view).unit;
    const areas = areaIn(largest(v => v.area), view).unit;
    const number = (value, unit, power) => (value === undefined ? '' : plainNumber(value / mmOf(unit) ** power));
    const rows = [[thing, 'Type', 'Name', 'Length', 'Perimeter', 'Unit', 'Area', 'Area unit', 'Segments', 'Scale']];
    for (const { g, m, px, v } of all) {
        const [l, a] = px ? ['px', 'px'] : [lengths, areas];
        rows.push([g.label, TYPES[m.type].label, labelOf(m, g.items), number(v.length, l, 1), number(v.perimeter, l, 1), l, number(v.area, a, 2), v.area === undefined ? '' : `${a}²`,
            m.type === 'chain' ? v.segments.map(n => number(n, l, 1)).join(' + ') : '', ratioText(g.scale.ratio)]);
    }
    return `\ufeff${rows.map(r => r.map(cell).join(',')).join('\r\n')}\r\n`;
}
export function saveCsv(groups, name, thing) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([measuresCsv(groups, thing)], { type: 'text/csv' }));
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 60_000);
}

// Every measure with totals, then the selected one, so that selecting moves nothing. The slot holds the app's own buttons.
export const MeasureSide = defineComponent({
    components: { Icon },
    props: { ed: { type: Object, required: true }, groups: { type: Array, required: true } },
    emits: ['csv'],
    setup(props) {
        const { ed } = props;
        const rows = computed(() => {
            const m = ed.only;
            if (!m) return [];
            const v = S.valuesOf(m, ed.view.k);
            const L = (n) => formatLength(n, ed.view), A = (n) => formatArea(n, ed.view);
            if (m.type === 'line') return [['Angle', `${S.angleOf(...m.points).toFixed(1)}°`]];
            if (m.type === 'chain') return [['Total', L(v.length)], ['Segments', v.segments.map(L).join(' + ')]];
            if (m.type === 'circle') return [['Radius', L(v.radius)], ['Diameter', L(v.radius * 2)], ['Circumference', L(v.perimeter)], ['Area', A(v.area)]];
            if (m.type === 'rectangle') return [['Width', L(v.segments[0])], ['Height', L(v.segments[1])], ['Perimeter', L(v.perimeter)], ['Area', A(v.area)]];
            const from = (m.sources || []).map(id => ed.items.find(i => i.id === id)).filter(Boolean).map(s => labelOf(s, ed.items));
            return [['Area', A(v.area)], ['Perimeter', L(v.perimeter)], ...(isCombined(m) ? [['Made of', from.join(', ') || 'Fixed shape']] : [])];
        });
        const length = computed(() => (ed.only?.type === 'line' ? formatLength(S.valuesOf(ed.only, ed.view.k).length, ed.view) : ''));
        const setLength = (e) => {
            const m = ed.only;
            if (!m) return;
            // A bare number is in the unit the field showed.
            const unit = ed.view.unit === 'ft-in' || ed.view.unit === 'px' ? ed.view.unit : lengthIn(S.valuesOf(m, ed.view.k).length, ed.view).unit;
            const mm = parseLength(e.target.value, unit);
            if (mm && e.target.value !== length.value) ed.update({ ...m, points: [m.points[0], S.atLength(...m.points, mm / ed.view.k)] });
            e.target.value = length.value;
        };
        const crossed = computed(() => ed.only?.type === 'polygon' && ed.only.points.length < 200 && S.crossesItself(ed.only.points));
        const setColor = (c) => {
            ed.color = c;
            if (ed.chosen.length) ed.change({ items: ed.replace(ed.chosen.map(m => ({ ...m, color: c }))) }, `color:${ed.selected}`);
        };
        const { recent, keep } = useColors();
        const color = computed(() => ed.only?.color || ed.color);
        let nameBefore = '';
        const setName = (name) => ed.update({ ...ed.only, name }, `name:${ed.only.id}`);
        const nameKey = (e) => {
            if (e.key !== 'Enter' && e.key !== 'Escape') return;
            if (e.key === 'Escape' && ed.only.name !== nameBefore) setName(nameBefore);
            e.stopPropagation();
            e.target.blur();
        };
        const nameFocus = () => { nameBefore = ed.only?.name || ''; };
        const pick = (key, id, e) => ed.show(key, id, { toggle: e.ctrlKey || e.metaKey, range: e.shiftKey });
        const totals = computed(() => {
            const out = new Map();
            for (const g of props.groups) for (const m of g.items) {
                const v = S.valuesOf(m, g.view.k);
                // Pixels, sizes on paper and real sizes can't be added up.
                const key = `${m.type}|${g.view.unit === 'px'}|${g.view.scaled}`;
                const t = out.get(key) || { type: m.type, view: g.view, n: 0, sum: 0 };
                t.n++;
                t.sum += v.area ?? v.length;
                out.set(key, t);
            }
            return [...out].map(([key, t]) => ({ key, label: TYPES[t.type].label, n: t.n, text: TYPES[t.type].area ? formatArea(t.sum, t.view) : formatLength(t.sum, t.view) }));
        });
        const count = computed(() => props.groups.reduce((n, g) => n + g.items.length, 0));
        const title = computed(() => (ed.only ? TYPES[ed.only.type].label : ed.chosen.length ? `${ed.chosen.length} measures` : 'New measures'));
        const removable = computed(() => ed.only && ed.point !== null && S.canRemovePoint(ed.only));
        return { rows, length, setLength, crossed, setColor, totals, count, title, removable, recent, keep, color, setName, nameKey, nameFocus, pick, summary, labelOf, withKey, JOINS, COLORS, ICONS };
    },
    template: `
        <aside class="editor__props measure-side">
            <section class="measure-side__all">
                <h2 class="editor__title">Measures <span class="measure-side__count">{{ count || '' }}</span></h2>
                <div class="measure-side__list">
                    <template v-for="g in groups" :key="g.key">
                        <h3 v-if="groups.length > 1 || g.key !== ed.page" class="measure-side__group">{{ g.label }}</h3>
                        <button v-for="m in g.items" :key="m.id" type="button" :class="['measure-side__item', { 'measure-side__item--on': ed.selected.includes(m.id) }]" @click="pick(g.key, m.id, $event)">
                            <i :style="{ background: m.color }"></i><span>{{ labelOf(m, g.items) }}</span><b>{{ summary(m, g.view) }}</b>
                        </button>
                    </template>
                    <p v-if="!count" class="editor__empty">Nothing measured yet.</p>
                </div>
                <dl v-if="count" class="measure-side__values measure-side__totals"><template v-for="t in totals" :key="t.key"><dt>{{ t.label }} ({{ t.n }})</dt><dd>{{ t.text }}</dd></template></dl>
                <div class="measure-side__buttons">
                    <n-button size="small" :disabled="!count" @click="$emit('csv')"><template #icon><icon :d="ICONS.download"/></template>CSV</n-button>
                    <slot></slot>
                </div>
            </section>
            <section class="measure-side__one">
                <h2 class="editor__title">{{ title }}</h2>
                <div class="measure-colors" role="group" aria-label="Colour">
                    <button v-for="c in [...COLORS, ...recent]" :key="c" type="button" :class="['measure-colors__one', { 'measure-colors__one--on': color === c }]" :style="{ background: c }" :title="c" @click="setColor(c)"></button>
                    <label class="measure-colors__one measure-colors__new" title="Another colour"><icon :d="ICONS.plus" :size="14"/>
                        <input type="color" :value="color" aria-label="Another colour" @input="setColor($event.target.value)" @change="keep($event.target.value)"/></label>
                </div>
                <template v-if="ed.only">
                    <n-input :key="ed.only.id" class="measure-side__name" :value="ed.only.name" @update:value="setName" @focus="nameFocus" @keydown="nameKey" size="small" placeholder="Name" maxlength="80"/>
                    <label v-if="ed.only.type === 'line'" class="measure-side__length"><span>Length</span><input :value="length" @change="setLength" @keydown.enter="$event.target.blur()" aria-label="Length"/></label>
                    <dl class="measure-side__values"><template v-for="[k, v] in rows" :key="k"><dt>{{ k }}</dt><dd>{{ v }}</dd></template></dl>
                    <p v-if="crossed" class="measure-side__warn">The outline crosses itself, so this area is not right.</p>
                </template>
                <p v-else-if="!ed.chosen.length" class="editor__empty">Select a measure to see its values, name it or change it.</p>
                <template v-if="ed.chosen.length">
                    <div class="measure-side__buttons">
                        <n-button size="small" :type="ed.several ? 'primary' : 'default'" @click="ed.several = !ed.several" title="Tap more measures to select them too (or Ctrl+click)">Select more</n-button>
                        <n-button size="small" :title="withKey('Ctrl+D', 'duplicate')" @click="ed.duplicate()">Duplicate</n-button>
                        <n-button size="small" type="error" secondary @click="ed.remove()">{{ removable ? 'Delete point' : 'Delete' }}</n-button>
                    </div>
                    <div class="measure-side__buttons" role="group" aria-label="Combine areas">
                        <n-button v-for="j in JOINS" :key="j.id" size="small" :disabled="ed.areas.length < 2" @click="ed.join(j.id)" :title="withKey(j.label, j.id) + ': ' + j.title">{{ j.label }}</n-button>
                    </div>
                </template>
            </section>
        </aside>`,
});
