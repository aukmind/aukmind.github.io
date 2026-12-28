// What a measure looks like: one list of paths and texts, drawn the same on screen (SVG), in a photo (canvas) and in a PDF.
import { edges, ringsOf, isArea, isCombined, valuesOf, middle, dimensionLine, dist, mid, TYPES } from './shapes.js';
import { formatLength, formatArea, scaleView } from './units.js';

export const FONT = 'Helvetica, Arial, "Liberation Sans", sans-serif';
export const COLORS = ['#dc2626', '#ea580c', '#16a34a', '#2563eb', '#7c3aed', '#111827'];

// Helvetica's own widths, from space to ~, in thousandths of the text size.
const WIDTHS = [278, 278, 355, 556, 556, 889, 667, 191, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 278, 278, 584, 584, 584, 556, 1015,
    667, 667, 722, 722, 667, 611, 778, 722, 278, 500, 667, 556, 833, 722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 278, 278, 278, 469, 556, 333,
    556, 556, 500, 556, 556, 278, 556, 556, 222, 222, 500, 222, 833, 556, 556, 556, 556, 333, 500, 278, 556, 500, 722, 500, 500, 500, 334, 260, 334, 584];
export function textWidth(text, size) {
    let w = 0;
    for (const ch of text) {
        const code = ch.codePointAt(0);
        w += WIDTHS[code - 32] ?? (code < 0x100 ? (ch === '²' ? 333 : 600) : code < 0x1100 ? 650 : 1000);
    }
    return (w * size) / 1000;
}

// Text height for new measures: readable once the page fits the screen, whether it's A4 or A0.
export const textSize = ({ width, height }) => Math.max(1, Math.min(width, height) / 62);

const line = (...points) => points.map(([x, y], i) => [i ? 'L' : 'M', x, y]);
const closed = (points) => [...line(...points), ['Z']];
const upright = (a, b) => {
    let t = Math.atan2(b[1] - a[1], b[0] - a[0]);
    if (t >= Math.PI / 2 - 1e-9) t -= Math.PI;
    else if (t < -Math.PI / 2 - 1e-9) t += Math.PI;
    return t;
};

function circlePath([cx, cy], r) {
    const k = r * 0.5522847498;
    return [['M', cx + r, cy], ['C', cx + r, cy + k, cx + k, cy + r, cx, cy + r], ['C', cx - k, cy + r, cx - r, cy + k, cx - r, cy],
        ['C', cx - r, cy - k, cx - k, cy - r, cx, cy - r], ['C', cx + k, cy - r, cx + r, cy - k, cx + r, cy], ['Z']];
}

export const summary = (m, view) => {
    const v = valuesOf(m, view.k);
    return isArea(m) ? formatArea(v.area, view) : formatLength(v.length, view);
};

// { paths: [{ d, stroke, width, fill, alpha, dash }], texts: [{ text, x, y, angle, size, color }] (x, y: middle of the
// baseline), tag: [x0, y0, x1, y1] (the label a hand can move) or null }. source: it's part of a result, so it steps back.
export function layout(m, view, { source = false } = {}) {
    const { color, size: s } = m;
    const w = s * 0.11;
    const v = valuesOf(m, view.k);
    const paths = [], texts = [];
    let tag = null;
    const stroke = (d, width = w, dash = null) => paths.push({ d, stroke: color, width, fill: null, alpha: 1, dash });

    const label = (rows, [cx, cy], angle = 0) => {
        const [cos, sin] = [Math.cos(angle), Math.sin(angle)];
        const at = (x, y) => [cx + x * cos - y * sin, cy + x * sin + y * cos];
        const tall = rows.map(r => r.size * 1.2);
        const h = tall.reduce((a, b) => a + b, 0), half = Math.max(...rows.map(r => textWidth(r.text, r.size))) / 2 + s * 0.2;
        const box = [[-half, -h / 2], [half, -h / 2], [half, h / 2], [-half, h / 2]].map(([x, y]) => at(x, y));
        paths.push({ d: closed(box), stroke: null, width: 0, fill: '#ffffff', alpha: 0.8, dash: null });
        let y = -h / 2;
        rows.forEach((r, i) => {
            const [bx, by] = at(0, y + tall[i] * 0.79);
            y += tall[i];
            texts.push({ text: r.text, x: bx, y: by, angle, size: r.size, color });
        });
        const xs = box.map(p => p[0]), ys = box.map(p => p[1]);
        return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
    };
    const along = (a, b, text, side = 1) => {
        const t = upright(a, b), c = mid(a, b), up = s * 0.75 * side;
        return label([{ text, size: s }], [c[0] + Math.sin(t) * up, c[1] - Math.cos(t) * up], t);
    };
    const tick = (at, a, b) => {
        const t = Math.atan2(b[1] - a[1], b[0] - a[0]) - Math.PI / 4;
        const [x, y] = [Math.cos(t) * s * 0.45, Math.sin(t) * s * 0.45];
        stroke(line([at[0] - x, at[1] - y], [at[0] + x, at[1] + y]), w * 1.8);
    };
    const moveable = (rows, anchor) => {
        const at = m.tag ? [anchor[0] + m.tag[0], anchor[1] + m.tag[1]] : anchor;
        if (m.tag && Math.hypot(...m.tag) > s * 2.5) stroke(line(anchor, at), w * 0.6);
        tag = label(rows, at);
    };
    const named = m.name ? [{ text: m.name, size: s }] : [];

    if (m.type === 'line') {
        const [a, b] = m.points;
        const [q1, q2, n] = dimensionLine(m);
        const dir = Math.sign(m.off || 0);
        if (Math.abs(m.off || 0) > s * 0.6) for (const [p, q] of [[a, q1], [b, q2]]) {
            stroke(line([p[0] + n[0] * dir * s * 0.25, p[1] + n[1] * dir * s * 0.25], [q[0] + n[0] * dir * s * 0.45, q[1] + n[1] * dir * s * 0.45]), w * 0.6);
        }
        stroke(line(q1, q2));
        tick(q1, a, b);
        tick(q2, a, b);
        tag = along(q1, q2, `${m.name ? `${m.name} ` : ''}${formatLength(v.length, view)}`);
    } else if (m.type === 'chain') {
        stroke(line(...m.points));
        m.points.forEach((p, i) => (i ? tick(p, m.points[i - 1], p) : tick(p, p, m.points[1])));
        edges(m).forEach(([a, b], i) => {
            const text = formatLength(v.segments[i], view);
            if (dist(a, b) > textWidth(text, s) * 0.8) along(a, b, text);
        });
        const end = m.points.at(-1);
        moveable([...named, { text: `Total ${formatLength(v.length, view)}`, size: s * 1.1 }], [end[0] + s * 2, end[1] + s * 2]);
    } else {
        const rings = ringsOf(m);
        const d = m.type === 'circle' ? circlePath(m.points[0], dist(...m.points)) : rings.flatMap(closed);
        paths.push({ d, stroke: color, width: isCombined(m) ? w * 1.7 : w, fill: source ? null : color, alpha: isCombined(m) ? 0.22 : 0.12, dash: source ? [s * 0.5, s * 0.35] : null });
        const rows = [...named, { text: formatArea(v.area, view), size: s * 1.1 }];
        if (m.type === 'circle') {
            const [c, edge] = m.points;
            stroke(line(c, edge), w * 0.6);
            if (dist(c, edge) > s * 5) along(c, edge, `R ${formatLength(v.radius, view)}`, -1);
            moveable(rows, [c[0], c[1] - dist(c, edge) * 0.45]);
        } else {
            if (m.type === 'polygon') rows.push({ text: `Perimeter ${formatLength(v.perimeter, view)}`, size: s * 0.8 });
            if (m.type === 'rectangle') {
                const [[ax, ay], [bx, by]] = m.points;
                const [x0, x1, y0, y1] = [Math.min(ax, bx), Math.max(ax, bx), Math.min(ay, by), Math.max(ay, by)];
                along([x0, y0], [x1, y0], formatLength(v.segments[0], view));
                along([x0, y1], [x0, y0], formatLength(v.segments[1], view));
            }
            // A result's label sits lower, clear of the one of a source with the same middle.
            const [cx, cy] = rings.length ? middle(rings) : [0, 0];
            if (rings.length) moveable(rows, [cx, cy + (isCombined(m) ? s * 2.8 : 0)]);
        }
    }
    return { paths, texts, tag };
}

export const svgPath = (d) => d.map(([op, ...n]) => op + n.map(v => +v.toFixed(3)).join(' ')).join('');

export function boundsOfLayout({ paths, texts }) {
    const b = [Infinity, Infinity, -Infinity, -Infinity];
    const grow = (x, y, by) => {
        b[0] = Math.min(b[0], x - by); b[1] = Math.min(b[1], y - by); b[2] = Math.max(b[2], x + by); b[3] = Math.max(b[3], y + by);
    };
    for (const p of paths) for (const [, ...n] of p.d) for (let i = 0; i < n.length; i += 2) grow(n[i], n[i + 1], p.width);
    for (const t of texts) grow(t.x, t.y, t.size * 0.3);
    return b;
}

export const sourceIds = (items) => new Set(items.flatMap(m => m.sources || []));

// Draws a photo's measures (the 'measure' op) on a canvas of any size.
export function drawMeasures(ctx, op, width, height) {
    const view = scaleView(op.scale, { paperMm: 25.4 / op.dpi, px: true });
    const sources = sourceIds(op.items);
    ctx.save();
    ctx.scale(width / op.width, height / op.height);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (const m of op.items) {
        const { paths, texts } = layout(m, view, { source: sources.has(m.id) });
        for (const p of paths) {
            ctx.beginPath();
            for (const [c, ...n] of p.d) c === 'M' ? ctx.moveTo(...n) : c === 'L' ? ctx.lineTo(...n) : c === 'C' ? ctx.bezierCurveTo(...n) : ctx.closePath();
            if (p.fill) {
                ctx.globalAlpha = p.alpha;
                ctx.fillStyle = p.fill;
                ctx.fill('evenodd');
                ctx.globalAlpha = 1;
            }
            if (p.stroke) {
                ctx.setLineDash(p.dash || []);
                ctx.lineWidth = p.width;
                ctx.strokeStyle = p.stroke;
                ctx.stroke();
            }
        }
        ctx.textAlign = 'center';
        for (const t of texts) {
            ctx.save();
            ctx.translate(t.x, t.y);
            ctx.rotate(t.angle);
            ctx.font = `${t.size}px ${FONT}`;
            ctx.fillStyle = t.color;
            ctx.fillText(t.text, 0, 0);
            ctx.restore();
        }
    }
    ctx.restore();
}
export const labelOf = (m, items) => m.name || `${TYPES[m.type].label} ${items.filter(i => i.type === m.type).indexOf(m) + 1}`;
