// Draws the tax map on a canvas: one world, moved and zoomed with d3. Knows nothing about taxes.
window.TaxMap = (canvas, { onHover, onTap, onMove }) => {
  const GEO = window.TAX_GEO, SANS = '"Instrument Sans",system-ui,-apple-system,"Segoe UI",sans-serif';
  const COUNTRIES = GEO.objects.countries.geometries.map(g => g.id), REGIONS = GEO.objects.regions.geometries.map(g => g.id);
  // World units: 1000 wide. Everything below is in them until the zoom turns them into pixels.
  const proj = d3.geoMercator().scale(1000 / (2 * Math.PI)).translate([500, 500]).rotate([-11, 0]);
  const at = (lon, lat) => proj([lon, lat]);
  // What each zone shows: west, south, east, north.
  const FRAMES = {
    europe: [-23.5, 34.6, 41, 71.2], world: [-168, -54, 190, 76], americas: [-128, -36, -34, 58], asia: [36, -45, 179, 50],
    us: [-125, 24.5, -66.5, 49.5], ca: [-139, 42, -52, 66], es: [-18.3, 27.6, 4.4, 43.9], fr: [-5.2, 41.3, 9.7, 51.2], no: [4, 57.8, 31, 71.3], nz: [166, -47.5, 179, -34], pt: [-31.4, 32.3, -6, 42.3],
  };

  // Outlines, as rings of points, and one Path2D per level of detail: far away, tiny steps are skipped.
  const shapes = {};
  const STEPS = [.22, .05, 0], levelOf = k => k < 3.2 ? 0 : k < 14 ? 1 : 2;
  for (const layer of ['countries', 'regions']) for (const f of topojson.feature(GEO, GEO.objects[layer]).features) shapes[f.id] = { feature: f, paths: [] };
  function rings(s) {
    if (s.rings) return s.rings;
    const out = [];
    let cur = null;
    d3.geoPath(proj, { moveTo: (x, y) => { cur = [[x, y]]; out.push(cur); }, lineTo: (x, y) => cur.push([x, y]), closePath() {}, arc() {} })(s.feature);
    s.rings = out.filter(r => r.length > 2);
    s.feature = null;
    const pts = s.rings.flat();
    s.box = [d3.min(pts, p => p[0]), d3.min(pts, p => p[1]), d3.max(pts, p => p[0]), d3.max(pts, p => p[1])];
    s.area = d3.sum(s.rings, r => Math.abs(d3.polygonArea(r)));
    return s.rings;
  }
  function pathOf(id, level) {
    const s = shapes[id];
    if (s.paths[level]) return s.paths[level];
    const p = new Path2D(), step = STEPS[level];
    for (const r of rings(s)) {
      let [lx, ly] = r[0];
      p.moveTo(lx, ly);
      for (let i = 1; i < r.length; i++) { const [x, y] = r[i]; if (Math.abs(x - lx) + Math.abs(y - ly) < step && i < r.length - 1) continue; p.lineTo(x, y); lx = x; ly = y; }
      p.closePath();
    }
    return (s.paths[level] = p);
  }

  // Labels are wider than tall: heights count this many times over when looking for room.
  const WIDE = 1.7;
  // The roomiest spot in a shape's largest part, and the radius free around it.
  function anchor(id) {
    const s = shapes[id];
    if (s.anchor) return s.anchor;
    const all = rings(s), main = all.reduce((m, r) => Math.abs(d3.polygonArea(r)) > Math.abs(d3.polygonArea(m)) ? r : m);
    const [x0, x1] = d3.extent(main, p => p[0]), [y0, y1] = d3.extent(main, p => p[1]), fine = Math.max(x1 - x0, y1 - y0) / 90;
    const thin = r => { const out = [r[0]]; for (const p of r) { const q = out[out.length - 1]; if (Math.abs(p[0] - q[0]) + Math.abs(p[1] - q[1]) >= fine) out.push(p); } return out; };
    const near = all.filter(r => r === main || r.some(p => p[0] > x0 && p[0] < x1 && p[1] > y0 && p[1] < y1)).map(thin).filter(r => r.length > 2);
    const room = (x, y) => {
      let inside = false, best = Infinity;
      for (const r of near) for (let i = 0, j = r.length - 1; i < r.length; j = i++) {
        const ax = r[j][0], ay = r[j][1], bx = r[i][0], by = r[i][1];
        if ((ay > y) !== (by > y) && x < (bx - ax) * (y - ay) / (by - ay) + ax) inside = !inside;
        const dx = bx - ax, dy = (by - ay) * WIDE, px = x - ax, py = (y - ay) * WIDE, len = dx * dx + dy * dy;
        const u = len ? Math.max(0, Math.min(1, (px * dx + py * dy) / len)) : 0, ex = px - u * dx, ey = py - u * dy;
        best = Math.min(best, ex * ex + ey * ey);
      }
      return (inside ? 1 : -1) * Math.sqrt(best);
    };
    let spot = { x: (x0 + x1) / 2, y: (y0 + y1) / 2, r: -Infinity }, sx = (x1 - x0) / 12, sy = (y1 - y0) / 12;
    const look = (cx, cy, n) => { for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) { const x = cx + i * sx, y = cy + j * sy, r = room(x, y); if (r > spot.r) spot = { x, y, r }; } };
    look(spot.x, spot.y, 6);
    for (let k = 0; k < 3; k++) { sx /= 2; sy /= 2; look(spot.x, spot.y, 2); }
    return (s.anchor = { x: spot.x, y: spot.y, r: Math.max(0, spot.r) });
  }

  const ctx = canvas.getContext('2d'), pen = document.createElement('canvas').getContext('2d'), sel = d3.select(canvas);
  let W = 0, H = 0, dpr = 1, view = d3.zoomIdentity, units = [], byId = {}, splits = {}, theme = null, focus = null, hot = '', picked = '', frame = null, wheelFree = false;
  let laid = [], dots = [], moving = false, raf = 0, stale = 0;

  const widths = new Map();
  const widthOf = (text, size, weight) => {
    const key = weight + text;
    // Widths grow with the size, so one measure per text is enough.
    let w = widths.get(key);
    if (w == null) { pen.font = `${weight} 20px ${SANS}`; w = pen.measureText(text).width / 20; if (widths.size > 3000) widths.clear(); widths.set(key, w); }
    return w * size;
  };
  // The ways to write a label, from roomiest to tightest: lines of [text, size, weight].
  function labelsOf(u, r) {
    const out = [], v = Math.min(30, Math.max(12, r * .7)), name = `${u.flag ? u.flag + ' ' : ''}${u.name}`;
    const full = s => [[name, Math.max(9, Math.min(15, s * .46)), 600], [u.big, s, 700], ...(u.sub ? [[u.sub, Math.max(9.5, Math.min(15, s * .52)), 500]] : [])];
    out.push(full(v));
    if (v > 14) out.push(full(Math.max(12, v * .72)));
    if (v > 12) out.push(full(12));
    if (u.sub && u.flag) out.push([[`${u.flag} ${u.big}`, 12, 700], [u.sub, 9.5, 500]]);
    out.push([[u.flag ? `${u.flag} ${u.big}` : u.big, 11, 700]]);
    return out.map(lines => ({ lines, w: Math.max(...lines.map(l => widthOf(...l))) / 2 + 1, h: lines.reduce((a, l) => a + l[1] * 1.12, 0) / 2 }));
  }

  const inView = (b, m = 0) => b[2] * view.k + view.x > -m && b[0] * view.k + view.x < W + m && b[3] * view.k + view.y > -m && b[1] * view.k + view.y < H + m;
  const visible = id => { rings(shapes[id]); return inView(shapes[id].box); };

  // A small picture of the land on screen: asking it for a pixel is far cheaper than testing every outline.
  const mask = document.createElement('canvas'), ink = mask.getContext('2d', { willReadFrequently: true }), COARSE = 3;
  function landTest() {
    const w = Math.ceil(W / COARSE), h = Math.ceil(H / COARSE);
    mask.width = w; mask.height = h;
    ink.setTransform(view.k / COARSE, 0, 0, view.k / COARSE, view.x / COARSE, view.y / COARSE);
    for (const id of COUNTRIES) if (visible(id)) ink.fill(pathOf(id, 0));
    const { data } = ink.getImageData(0, 0, w, h);
    return (x, y) => data[(Math.min(h - 1, Math.max(0, Math.floor(y / COARSE))) * w + Math.min(w - 1, Math.max(0, Math.floor(x / COARSE)))) * 4 + 3] > 90;
  }

  const MARK = 'aukmind.com', CREDIT = 'aukmind.com/tax · Natural Earth', CREDIT_SIZE = 11;
  function watermark(c) {
    const size = Math.min(W * .13, H * .26, 130);
    c.globalAlpha = .055; c.fillStyle = theme.ink; c.font = `700 ${size}px ${SANS}`;
    c.fillText(MARK, W / 2, H / 2 + size * .35);
    c.globalAlpha = 1;
  }
  function credit(c) {
    c.globalAlpha = 1; c.textAlign = 'left'; c.font = `500 ${CREDIT_SIZE}px ${SANS}`;
    c.strokeStyle = theme.sea; c.lineWidth = 3; c.strokeText(CREDIT, 10, H - 10);
    c.fillStyle = theme.muted; c.fillText(CREDIT, 10, H - 10);
  }

  // Where every label goes at this zoom. Positions are kept in world units, so they follow the map while it moves.
  function place() {
    const k = view.k, cw = widthOf(CREDIT, CREDIT_SIZE, 500) / 2, taken = [{ x: 10 + cw, y: H - 14, w: cw, h: 8 }], out = [], tiny = [], toWorld = (x, y) => view.invert([x, y]);
    const free = (x, y, w, h) => x - w > 2 && x + w < W - 2 && y - h > 2 && y + h < H - 2 && !taken.some(b => Math.abs(b.x - x) < b.w + w + 1 && Math.abs(b.y - y) < b.h + h + 1);
    const put = (u, s, x, y, extra) => { taken.push({ x, y, w: s.w, h: s.h }); out.push({ u, s, at: toWorld(x, y), ...extra }); };
    const spot = u => { const a = anchor(u.id); return { u, x: a.x * k + view.x, y: a.y * k + view.y, r: a.r * k, area: shapes[u.id].area * k * k }; };
    const inside = (id, x, y) => pen.isPointInPath(pathOf(id, levelOf(k)), ...toWorld(x, y));
    let todo = units.filter(u => u.big && visible(u.id)).map(spot);
    // Regions too small to label at this zoom: the country gets one label with the range instead.
    for (const c of Object.values(splits)) {
      const mine = todo.filter(p => p.u.cc === c.cc), fits = mine.filter(p => { const s = labelsOf(p.u, p.r).pop(); return Math.hypot(s.w, s.h * WIDE) <= p.r * 1.3; });
      if (!c.big || c.alone || !mine.length || fits.length >= mine.length * .34) continue;
      todo = todo.filter(p => p.u.cc !== c.cc);
      todo.push(spot(c));
    }
    todo.sort((a, b) => b.r - a.r);
    const late = [], edge = [], reach = W < 560 ? 34 : k < 4 ? 40 : 84;
    for (const p of todo) {
      if (p.area < 60 && !p.u.range) tiny.push(p.u);
      if (p.x < 0 || p.x > W || p.y < 0 || p.y > H) { if (p.r > 40) edge.push(p); continue; }
      const s = p.area >= 60 && labelsOf(p.u, p.r).find(z => Math.hypot(z.w, z.h * WIDE) <= p.r * 1.4 && free(p.x, p.y, z.w, z.h));
      if (s) put(p.u, s, p.x, p.y); else late.push(p);
    }
    // A big place can fill the view while its usual spot is outside: label the part on screen.
    for (const p of edge) {
      const z = labelsOf(p.u, 24)[0], seen = [];
      for (let i = 1; i < 10; i++) for (let j = 1; j < 8; j++) {
        const x = W * i / 10, y = H * j / 8;
        if (free(x, y, z.w, z.h) && [[0, 0], [-1, -1], [1, -1], [-1, 1], [1, 1]].every(([a, b]) => inside(p.u.id, x + a * z.w, y + b * z.h))) seen.push([x, y]);
      }
      if (!seen.length) continue;
      const cx = d3.mean(seen, q => q[0]), cy = d3.mean(seen, q => q[1]), best = d3.least(seen, q => Math.hypot(q[0] - cx, q[1] - cy));
      put(p.u, z, best[0], best[1]);
    }
    // No room inside: over the borders if nothing is there, else out at sea with a line back.
    const onLand = late.length ? landTest() : null;
    for (const p of late) {
      const all = labelsOf(p.u, 0), last = all[all.length - 1];
      if (p.area >= 60 && p.r > 5 && free(p.x, p.y, last.w, last.h)) { put(p.u, last, p.x, p.y, { over: true }); continue; }
      if (p.u.region) continue;
      find: for (let d = 16; d <= reach; d += 8) for (let i = 0; i < 16; i++) {
        const t = i / 16 * 2 * Math.PI, x = p.x + Math.cos(t) * (d + last.w), y = p.y + Math.sin(t) * (d + last.h);
        if (!free(x, y, last.w, last.h) || [[0, 0], [-1, -1], [1, -1], [-1, 1], [1, 1]].some(([a, b]) => onLand(x + a * last.w, y + b * last.h))) continue;
        put(p.u, last, x, y, { from: toWorld(p.x, p.y), over: true });
        break find;
      }
    }
    laid = out; dots = tiny;
    canvas.dataset.labels = out.length;
  }

  // Paints the current view on any canvas, so the picture and the screen are the same drawing.
  function render(c, ratio, { x = 0, y = 0 } = {}) {
    const k = view.k, level = moving ? Math.min(1, levelOf(k)) : levelOf(k), dim = u => focus && !focus(u);
    c.save();
    c.setTransform(ratio, 0, 0, ratio, x * ratio, y * ratio);
    c.beginPath(); c.rect(0, 0, W, H); c.clip();
    c.fillStyle = theme.sea; c.fillRect(0, 0, W, H);
    c.translate(view.x, view.y); c.scale(k, k);
    c.lineJoin = 'round';
    const stroke = (id, color, w, alpha = 1) => { c.globalAlpha = alpha; c.strokeStyle = color; c.lineWidth = w / k; c.stroke(pathOf(id, level)); c.globalAlpha = 1; };
    for (const id of COUNTRIES) if (!byId[id] && !splits[id] && visible(id)) { c.fillStyle = theme.none; c.fill(pathOf(id, level)); stroke(id, theme.sea, .8); }
    for (const u of units) {
      if (!visible(u.id)) continue;
      const p = pathOf(u.id, level);
      if (dim(u)) { c.fillStyle = theme.none; c.fill(p); c.globalAlpha = .3; }
      c.fillStyle = u.fill || theme.none; c.fill(p);
      stroke(u.id, theme.sea, u.region ? .7 : .9);
    }
    // A split country keeps a firm outline, or its regions melt into the neighbours'.
    for (const cc in splits) if (visible(cc)) stroke(cc, theme.ink, 1, .5);
    for (const id of new Set([picked, hot])) if (id && shapes[id] && visible(id)) stroke(id, theme.ink, id === picked ? 2.4 : 1.6);
    c.setTransform(ratio, 0, 0, ratio, x * ratio, y * ratio);
    for (const u of dots) {
      const a = anchor(u.id);
      c.globalAlpha = dim(u) ? .3 : 1;
      c.beginPath(); c.arc(a.x * k + view.x, a.y * k + view.y, u.id === hot || u.id === picked ? 6.5 : 4.5, 0, 7);
      c.fillStyle = u.fill || theme.none; c.fill(); c.strokeStyle = theme.ink; c.lineWidth = u.id === picked ? 2 : .9; c.stroke();
    }
    c.textAlign = 'center'; c.textBaseline = 'alphabetic';
    watermark(c);
    for (const { u, s, at: [wx, wy], from, over } of laid) {
      const lx = wx * k + view.x, ly = wy * k + view.y;
      if (lx < -90 || lx > W + 90 || ly < -40 || ly > H + 40) continue;
      c.globalAlpha = dim(u) ? .3 : 1;
      if (from) {
        const fx = from[0] * k + view.x, fy = from[1] * k + view.y;
        c.beginPath(); c.moveTo(fx, fy); c.lineTo(Math.max(lx - s.w, Math.min(fx, lx + s.w)), Math.max(ly - s.h, Math.min(fy, ly + s.h)));
        c.strokeStyle = theme.ink; c.lineWidth = .8; c.stroke();
      }
      let y1 = ly - s.h;
      c.strokeStyle = from ? theme.sea : u.fill; c.lineWidth = over ? 3 : 2; c.fillStyle = from ? theme.ink : u.ink;
      for (const [text, size, weight] of s.lines) {
        y1 += size * 1.12;
        c.font = `${weight} ${size}px ${SANS}`;
        if (over) c.strokeText(text, lx, y1 - size * .2);
        c.fillText(text, lx, y1 - size * .2);
      }
    }
    credit(c);
    c.restore();
  }

  function draw() {
    raf = 0;
    if (!theme || !W) return;
    // While a finger moves the map the labels just follow; they are placed anew now and then, and at the end.
    if (stale && (!moving || performance.now() - stale > 450)) { place(); stale = moving ? performance.now() : 0; }
    render(ctx, dpr);
  }
  const redraw = () => { if (!raf) raf = requestAnimationFrame(draw); };

  const zoom = d3.zoom()
    // The wheel zooms with Ctrl (or a trackpad pinch), so the page can still scroll past the map; full screen needs no key.
    .filter(e => e.type === 'wheel' ? wheelFree || e.ctrlKey || e.metaKey : !e.button)
    .clickDistance(6).tapDistance(12)
    .on('start', () => { moving = true; })
    .on('zoom', e => { view = e.transform; stale = stale || performance.now(); if (e.sourceEvent) frame = null; redraw(); onMove(!frame); })
    .on('end', () => { moving = false; stale = 1; redraw(); });
  sel.call(zoom).on('dblclick.zoom', null);

  const top = at(0, 80)[1], bottom = at(0, -58)[1];
  // `edges`: pixels hidden under something at the bottom, such as the details card on a phone.
  function viewOf(box, under = 0) {
    const [w, s, e, n] = box, a = at(w, n), b = at(e, s), x0 = a[0], x1 = b[0] < x0 ? b[0] + 1000 : b[0];
    const h = H - under, k = Math.min((W - 16) / (x1 - x0), (h - 16) / (b[1] - a[1]));
    return d3.zoomIdentity.translate(W / 2, h / 2).scale(k).translate(-(x0 + x1) / 2, -(a[1] + b[1]) / 2);
  }
  const frameOf = z => {
    if (FRAMES[z]) return FRAMES[z];
    rings(shapes[z]);
    const [x0, y0, x1, y1] = shapes[z].box, a = proj.invert([x0, y0]), b = proj.invert([x1, y1]);
    return [a[0], b[1], b[0], a[1]];
  };
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  function go(t, smooth) { if (smooth && !calm()) sel.transition().duration(650).ease(d3.easeCubicInOut).call(zoom.transform, t); else sel.interrupt().call(zoom.transform, t); }

  function size(w, h) {
    if (w === W && h === H && dpr === Math.min(3, devicePixelRatio || 1)) return;
    const mid = W ? view.invert([W / 2, H / 2]) : null, grow = W ? w / W : 1;
    W = w; H = h; dpr = Math.min(3, devicePixelRatio || 1);
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
    zoom.extent([[0, 0], [W, H]]).scaleExtent([Math.min(W / 1000, H / (bottom - top)) * .95, 220]).translateExtent([[-60, top], [1060, bottom]]);
    if (!mid && !frame) return;
    if (frame) go(viewOf(frameOf(frame)));
    else go(d3.zoomIdentity.translate(W / 2, H / 2).scale(view.k * Math.max(.5, Math.min(2, grow))).translate(-mid[0], -mid[1]));
  }

  // What is under a point: a small place's dot first, then the shapes.
  function hit(px, py, slack = 0) {
    const [x, y] = view.invert([px, py]), k = view.k;
    let best = null, near = 9 + slack;
    for (const u of dots) { const a = anchor(u.id), d = Math.hypot(a.x * k + view.x - px, a.y * k + view.y - py); if (d < near) { near = d; best = u.id; } }
    if (best) return best;
    const under = laid.find(l => Math.abs(l.at[0] * k + view.x - px) < l.s.w && Math.abs(l.at[1] * k + view.y - py) < l.s.h);
    if (under && under.from) return under.u.id;
    const has = id => { rings(shapes[id]); const b = shapes[id].box; return x >= b[0] && x <= b[2] && y >= b[1] && y <= b[3] && pen.isPointInPath(pathOf(id, levelOf(k)), x, y); };
    const u = units.find(q => has(q.id));
    return u ? u.id : COUNTRIES.find(id => !byId[id] && has(id)) || null;
  }
  const xy = e => { const r = canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  const setHot = (id, e) => { if (id !== hot) { hot = id; canvas.style.cursor = id ? 'pointer' : 'grab'; redraw(); } onHover(id, e); };
  sel.on('pointermove.hover', e => { if (e.pointerType !== 'touch' && !e.buttons) setHot(hit(...xy(e)) || '', e); })
    .on('pointerleave.hover', e => { if (e.pointerType !== 'touch') setHot('', e); })
    .on('click.pick', e => onTap(hit(...xy(e), 8), e))
    .on('keydown.move', e => {
      const step = { ArrowLeft: [80, 0], ArrowRight: [-80, 0], ArrowUp: [0, 80], ArrowDown: [0, -80] }[e.key];
      if (step) { e.preventDefault(); frame = null; sel.call(zoom.translateBy, step[0] / view.k, step[1] / view.k); }
      if (e.key === '+' || e.key === '-') { frame = null; sel.call(zoom.scaleBy, e.key === '+' ? 1.4 : 1 / 1.4); }
    });

  // The map as a standalone picture, with a headline, a legend and a footer around it.
  function picture({ title, sub, classes, legendTitle, footer }) {
    const P = 28, R = 2, c = document.createElement('canvas'), g = c.getContext('2d'), wide = W - 2 * P;
    const wrap = (text, size, weight) => {
      const lines = [''];
      for (const w of text.split(' ')) { const next = (lines[lines.length - 1] + ' ' + w).trim(); if (widthOf(next, size, weight) > wide && lines[lines.length - 1]) lines.push(w); else lines[lines.length - 1] = next; }
      return lines;
    };
    const jobs = [];
    let y = P;
    const write = (text, size, weight, color) => { for (const l of wrap(text, size, weight)) { y += size * 1.2; const base = y - size * .25; jobs.push(() => { g.font = `${weight} ${size}px ${SANS}`; g.fillStyle = color; g.fillText(l, P, base); }); } };
    write(title, Math.max(22, Math.min(34, W / 32)), 700, theme.ink); y += 4;
    write(sub, 14, 500, theme.muted); y += 12;
    write(legendTitle, 12, 600, theme.muted); y += 2;
    let x = P;
    for (const q of classes) {
      const w = 40 + widthOf(q.label, 13, 500);
      if (x + w > W - P) { x = P; y += 22; }
      const [qx, qy] = [x, y];
      jobs.push(() => { g.fillStyle = q.color; g.fillRect(qx, qy + 3, 16, 14); g.font = `500 13px ${SANS}`; g.fillStyle = theme.ink; g.fillText(q.label, qx + 22, qy + 15); });
      x += w;
    }
    y += 34;
    const head = y;
    y = head + H + 6;
    write(footer, 12, 500, theme.muted);
    const total = y + 16;
    c.width = W * R; c.height = Math.round(total * R);
    g.scale(R, R); g.fillStyle = theme.sea; g.fillRect(0, 0, W, total);
    for (const j of jobs) j();
    render(g, R, { x: 0, y: head });
    return new Promise((ok, fail) => c.toBlob(b => b ? ok(b) : fail(new Error('no picture')), 'image/png'));
  }

  return {
    size, picture,
    // `list`: [{ id, cc, region, fill, ink, name, flag, big, sub }]; `split`: countries drawn by region, with their one-label version.
    paint(list, th, split) { units = list; theme = th; splits = split; byId = Object.fromEntries(list.map(u => [u.id, u])); stale = 1; redraw(); },
    mark(test) { focus = test; redraw(); },
    pick(id) { picked = id; redraw(); },
    fonts() { widths.clear(); stale = 1; redraw(); },
    freeWheel(on) { wheelFree = on; },
    show(z, smooth, under) { frame = z; if (W) go(viewOf(frameOf(z), under), smooth); },
    // Moves just enough to bring a place out from under the details card.
    reveal(id, under) {
      if (!shapes[id] || !W) return;
      const a = anchor(id), x = a.x * view.k + view.x, y = a.y * view.k + view.y, low = H - under - 30;
      const dx = x < 30 ? 30 - x : x > W - 60 ? W - 60 - x : 0, dy = y > low ? low - y : y < 30 ? 30 - y : 0;
      if (dx || dy) sel.transition().duration(calm() ? 0 : 300).call(zoom.translateBy, dx / view.k, dy / view.k);
    },
    zoomBy(f) { frame = null; sel.transition().duration(calm() ? 0 : 220).call(zoom.scaleBy, f); },
  };
};
