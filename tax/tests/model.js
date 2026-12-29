// Runs the salary models without a browser: node tax/tests/model.js [cc ...] [-v] [--variants]
// --variants also tries every region, rent level and switch, one at a time, then all switches together.
// Errors: NaN, money that doesn't add up, a missing string, a chart zone that explains nothing.
// Warnings: a jump in the raise tax with no zone next to it, or net pay that falls when gross rises.
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const os = require('os');
const { Worker, isMainThread, parentPort } = require('worker_threads');

const TAX = path.resolve(__dirname, '..');
const LANGS = ['en', 'nl', 'fr'];
const args = process.argv.slice(2), verbose = args.includes('-v'), variants = args.includes('--variants');
const JUMP = .06;

function load(cc) {
  const ctx = { window: {}, Vue: { ref: v => ({ value: v }) }, matchMedia: () => ({ matches: false }), console };
  vm.createContext(ctx);
  const run = f => vm.runInContext(fs.readFileSync(path.join(TAX, f), 'utf8'), ctx, { filename: f });
  run('common.strings.js'); run(`${cc}/salary.strings.js`); run(`${cc}/salary.js`);
  const dict = { ...ctx.window.TAX_COMMON, ...ctx.window.TAX_STRINGS };
  let lang = 'en';
  const missing = new Set();
  const t = (k, ...a) => {
    const e = dict[k];
    if (!e || e[lang] == null) { missing.add(`${k} (${lang})`); return k; }
    return typeof e[lang] === 'function' ? e[lang](...a) : e[lang];
  };
  const num = (v, d = 0) => (v || 0).toFixed(d), pct = (v, d = 1) => num((v || 0) * 100, d) + '%';
  const eur = v => String(Math.round(v)), id = x => String(x);
  const C = ctx.window.TAX_COUNTRY({ t, eur, eur2: v => num(v, 2), num, pct, int: id, vr: id, esc: id, link: id, sources: () => '' });
  let communes = [];
  if (C.communes !== false) { run(`${cc}/communes.js`); communes = C.parseCommunes(ctx.window.COMMUNES); }
  return { C, t, eur, pct, communes, missing, setLang: l => { lang = l; } };
}

function variantsOf({ C, communes }) {
  const on = (C.options || []).map(o => o.key), all = v => Object.fromEntries(on.map(k => [k, v]));
  return [{},
    ...(C.features && C.features.pa ? [{ pa: false }] : []),
    ...(C.regions || []).map(region => ({ region })),
    ...[...new Map(communes.filter(c => c.region && !(C.regions || []).includes(c.region)).map(c => [c.region, c])).values()].map(c => ({ commune: c.id })),
    ...(C.rents || []).map(rent => ({ rent })),
    ...(C.options || []).flatMap(o => o.max ? [{ [o.key]: 1 }, { [o.key]: 2 }] : [{ [o.key]: !C.state[o.key] }]),
    ...(on.length ? [{ ...all(true), ...(C.rents ? { rent: C.rents[C.rents.length - 1] } : {}) }] : [])];
}

function check(cc, over = {}) {
  const { C, t, eur, pct, communes, missing, setLang } = load(cc);
  const errors = new Set(), warnings = new Set();
  const STEP = C.nextStep || 100, work = C.ROW_DEFS.find(d => d.key === 'work');
  const ref = k => C.REF_WAGES.find(r => r.key === k);
  const med = (ref('med') || ref('avg') || C.REF_WAGES[0] || { m: 30 * STEP }).m;
  const base = { period: 'month', basis: 'gross', regime: 'employee', household: 'single', partnerGross: 0, children: 0, vat: true, show: {}, lines: 'both', fl: '', ...C.state, ...over };
  const commune = communes.find(c => c.id === base.commune);
  if (commune) Object.assign(base, { local: commune.rate, region: commune.region });
  if (!C.freelance) errors.add('no freelance status');
  const statuses = [['employee', ''], ...((C.freelance || {}).kinds || []).map(k => ['freelance', k])];
  const homes = { single: {}, one: { household: 'joint' }, two: { household: 'joint', partnerGross: Math.round(med * base.factor) } };
  const nets = {};
  for (const [regime, fl] of statuses) for (const [home, h] of Object.entries(homes)) for (const children of [0, 2, 3]) {
    const s = { ...base, ...h, regime, fl: fl || base.fl, children }, env = C.env(s);
    const months = regime === 'freelance' ? 12 : s.factor, max = regime === 'freelance' && C.freelance.max && C.freelance.max[fl];
    const where = `${fl || regime}/${home}/${children} kids`;
    const at = m => C.compute(m * months, s, env);
    const nextAt = m => {
      const a = at(Math.max(1, m)), b = at(Math.max(1, m) + STEP), sum = r => work.set.reduce((x, k) => x + (r.parts[k] || 0), 0);
      return b.cost > a.cost ? (sum(b) - sum(a)) / (b.cost - a.cost) : 0;
    };
    nets[where] = [.6, 1, 2].map(k => at(med * k).net);
    // Every key a row or the bar can show must be a finite number, and cost must equal net plus what is taken.
    for (const k of [.02, .1, .2, .5, 1, 2, 5, 20]) {
      const r = at(med * k), all = C.COMP_KEYS.map(x => r.parts[x]);
      if (![r.G, r.cost, r.net, ...all].every(Number.isFinite)) { errors.add(`${where}: not a number at ${eur(med * k)}`); break; }
      const off = r.cost - r.net - C.COMP_KEYS.filter(x => x !== 'vat').reduce((x, y) => x + r.parts[y], 0);
      if (Math.abs(off) > 1) errors.add(`${where}: cost − net − parts = ${eur(off)} at ${eur(med * k)}`);
      // The named benefits must add up to the part they explain.
      for (const [p, d] of Object.entries(C.benParts ? C.benParts(r, s) : {})) if (d) {
        const [now, wo, times, names] = d, sum = Object.keys(names).reduce((a, i) => a + times * ((now[i] || 0) - (wo && wo[i] || 0)), 0);
        if (!(Math.abs(sum + r.parts[p]) <= 1)) errors.add(`${where}: benParts.${p} adds up to ${eur(sum)}, not ${eur(-r.parts[p])}, at ${eur(med * k)}`);
        if (Object.values(names).some(n => !n)) errors.add(`benParts.${p}: a name is missing`);
      }
      if (regime === 'freelance' && Math.abs(r.G - med * k * months) > .01) errors.add(`${where}: G isn't the turnover passed in`);
    }
    if (!C.zones) { errors.add('no zones()'); continue; }
    const x = {
      s, env: () => env, cur: () => at(med), commune: () => commune, vatShare: () => s.vatRate / (100 + s.vatRate), months: () => months,
      localRange: () => C.local ? C.local.range(communes, s) : [0, 0], localMax: () => C.local ? C.local.range(communes, s)[1] : 0,
      perUnit: () => t('aMonth'), fmtM: (v, step) => eur(Math.round(v / step) * step),
      firstMonthly: (test, lo = 0, hi = 2000 * STEP) => {
        if (!test(hi)) return null;
        for (let i = 0; i < 40; i++) { const mid = (lo + hi) / 2; if (test(mid)) hi = mid; else lo = mid; }
        return hi;
      },
    };
    const zones = C.zones(x).filter(z => z && z.band[1] >= z.band[0]);
    for (const z of zones) {
      if (!['trap', 'cliff', 'step', 'relief'].includes(z.kind)) errors.add(`zone ${z.k}: kind ${z.kind}`);
      if (!z.band.every(Number.isFinite)) { errors.add(`${where}: zone ${z.k} band ${z.band}`); continue; }
      const [m0, m1] = z.band, inside = [];
      if (z.kind === 'cliff') for (let k = 1; k <= 8; k++) inside.push(nextAt(m0 - STEP * k / 8));
      for (let k = 0; k <= 40; k++) inside.push(nextAt(m0 + (m1 - m0) * k / 40));
      const before = nextAt(m0 - 1.5 * STEP), after = nextAt(m1 + .15 * STEP), peak = Math.max(...inside), low = Math.min(...inside);
      const f = { from: eur(m0), to: eur(m1), per: '', point: m1 - m0 < STEP / 10, peak: pct(peak, 0), low: pct(low, 0), before: pct(before, 0), after: pct(after, 0) };
      for (const l of LANGS) {
        setLang(l);
        t('zone.' + z.k);
        const txt = t('zoneTitle.' + z.k, f, ...(z.args || [])) + ' ' + t('zoneBody.' + z.k, f, ...(z.args || []));
        if (/NaN|undefined|null|Infinity/.test(txt)) errors.add(`${where}: zone ${z.k} (${l}) text: ${txt.match(/.{0,40}(NaN|undefined|null|Infinity).{0,20}/)[0]}`);
      }
      setLang('en');
      const shows = Math.max(...[...inside, after].map(v => Math.abs(v - before)), ...inside.map(v => Math.abs(v - after)));
      const trapped = z.kind === 'trap' && peak >= .9;
      if (shows < .015 && !trapped) errors.add(`${where}: zone ${z.k} at ${eur(m0)}–${eur(m1)} shows nothing (${f.before} → ${f.peak} → ${f.after})`);
      if (z.kind === 'trap' && !trapped && !(peak > before + .01 || peak > Math.min(after, nextAt(m1 + 1.5 * STEP)) + .01)) errors.add(`${where}: zone ${z.k} is called a trap, but its peak ${f.peak} isn't above ${f.before} / ${f.after}`);
      if (verbose) console.log(`  ${where} ${z.k} [${z.kind}] ${f.from}–${f.to}: ${f.before} → ${f.low}..${f.peak} → ${f.after}`);
    }
    // Jumps in the drawn line, from a low wage to four times the middle one.
    const lo = Math.max(STEP, med * .3), hi = Math.min(max ? max / months : Infinity, med * 4), edges = zones.flatMap(z => z.band);
    let last = null;
    for (let m = lo; m < hi; m += STEP / 2) {
      const d = nextAt(m + 1.5 * STEP) - nextAt(m);
      if (Math.abs(d) >= JUMP && !edges.some(e => Math.abs(e - m - 1.25 * STEP) <= 2.5 * STEP) && !(last && m - last < 5 * STEP)) {
        warnings.add(`${where}: jump ${pct(nextAt(m), 0)} → ${pct(nextAt(m + 1.5 * STEP), 0)} near ${eur(m + STEP)}, no zone there`);
        last = m;
      }
      if (at(m + STEP).net < at(m).net - 1) warnings.add(`${where}: net falls when gross rises near ${eur(m)}`);
    }
  }
  // Nothing in the figures shows that a benefit is missing, so a country without any has to say why.
  if (!C.benefits && !(C.noBenefits && C.GAPS.includes(C.noBenefits))) errors.add('say which benefits shrink with pay: benefits: [part keys], or noBenefits: a GAPS key that explains why none is counted');
  for (const k of C.benefits || []) if (!C.COMP_KEYS.includes(k)) errors.add(`benefits: ${k} isn't in COMP_KEYS`);
  if (C.trap || C.top) errors.add('trap() / top() left over: zones() replaces them');
  for (const k of missing) errors.add('missing string ' + k);
  if (verbose) for (const [k, v] of Object.entries(nets)) console.log(`  net ${k}: ${v.map(n => eur(n / 12)).join(' / ')} a month at 0.6, 1 and 2 × ${eur(med)}`);
  return { errors: [...errors], warnings: [...warnings] };
}

const all = JSON.parse(fs.readFileSync(path.join(TAX, 'i18n.js'), 'utf8').match(/const COUNTRIES = (\[[^\]]*\])/)[1].replace(/'/g, '"'));
const named = args.filter(a => !a.startsWith('-'));
const safe = (cc, over) => { try { return check(cc, over); } catch (e) { return { errors: ['crashed: ' + e.stack.split('\n').slice(0, 3).join(' ')], warnings: [] }; } };

// Each case runs in a worker: a country with many zones takes seconds per case.
async function main() {
  const jobs = (named.length ? named : all).flatMap(cc => (variants ? variantsOf(load(cc)) : [{}]).map(over => ({ cc, over })));
  const queue = [...jobs];
  await Promise.all(Array.from({ length: Math.min(queue.length, Math.max(2, os.cpus().length >> 1)) }, () => new Promise((done, fail) => {
    const w = new Worker(__filename, { argv: args });
    const next = () => { w.job = queue.shift(); if (w.job) w.postMessage(w.job); else { w.on('exit', done); w.terminate(); } };
    w.on('message', r => { w.job.r = r; next(); });
    w.on('error', fail);
    next();
  })));
  let bad = 0;
  for (const cc of new Set(jobs.map(j => j.cc))) {
    const [first, ...rest] = jobs.filter(j => j.cc === cc), errors = [...first.r.errors];
    for (const j of rest) errors.push(...j.r.errors.filter(e => !first.r.errors.includes(e)).map(e => `${JSON.stringify(j.over)} ${e}`));
    bad += errors.length;
    console.log(`${cc}: ${errors.length} errors, ${first.r.warnings.length} warnings`);
    for (const e of errors) console.log('  ERROR ' + e);
    for (const w of first.r.warnings) console.log('  warn  ' + w);
  }
  process.exit(bad ? 1 : 0);
}
if (isMainThread) main();
else parentPort.on('message', ({ cc, over }) => parentPort.postMessage(safe(cc, over)));
