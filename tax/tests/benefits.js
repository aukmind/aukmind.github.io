// Checks `social` in every country's salary.js: every field, a source, translated notes, figures that agree with each other.
// node tax/tests/benefits.js [cc ...]
const fs = require('fs'), path = require('path'), vm = require('vm');
const TAX = path.resolve(__dirname, '..'), read = f => fs.readFileSync(path.join(TAX, f), 'utf8');
const ALL = JSON.parse(read('i18n.js').match(/const COUNTRIES = (\[[^\]]*\])/)[1].replace(/'/g, '"'));

// null means "no fixed or known figure"; only these may be null.
const FIELDS = {
  minIncome: { single: 1, couple: 1, couple2: 1, housingSingle: 1 },
  unemployment: { rate: 0, rateLater: 1, laterFrom: 1, min: 1, max: 1, atMedian: 1, months: 1, needMonths: 1, needWithin: 1 },
  child: { one: 1, two: 1, until: 1 },
  leave: { motherWeeks: 0, motherPay: 0, fatherWeeks: 0, fatherPay: 0, sharedWeeks: 0, sharedPay: 0, fatherReserved: 0 },
  sick: { pay: 1, waitDays: 1, employerWeeks: 1, maxWeeks: 1 },
  pension: { ageMen: 0, ageWomen: 0, floor: 1, minFull: 1 },
};
let bad = 0;
const named = process.argv.slice(2), list = named.length ? named : ALL;
for (const cc of list) {
  const ctx = vm.createContext({ window: {}, Vue: { ref: v => ({ value: v }) }, matchMedia: () => ({ matches: false }), console }), id = x => x, p = [];
  for (const f of ['salary.strings.js', 'salary.js']) vm.runInContext(read(`${cc}/${f}`), ctx);
  const d = ctx.window.TAX_COUNTRY({ t: id, eur: String, eur2: String, num: String, pct: String, int: String, vr: String, esc: id, link: id, sources: () => '' }).social;
  if (!d) { console.log(`${cc}: no social`); bad++; continue; }
  const note = s => ctx.window.TAX_STRINGS['social.' + s];
  for (const [s, fields] of Object.entries(FIELDS)) {
    const b = d[s] || {};
    for (const [k, nullable] of Object.entries(fields)) if (!(typeof b[k] === 'number' && b[k] >= 0) && !(nullable && b[k] === null)) p.push(`${s}.${k} = ${b[k]}`);
    if (!Array.isArray(b.src) || !b.src.length || b.src.some(u => !/^https?:\/\//.test(u))) p.push(`${s}: no source`);
  }
  if (!['tax', 'insurance', 'private'].includes(d.health && d.health.kind) || !note('health')) p.push('health');
  for (const s of [...Object.keys(FIELDS), 'health']) if (note(s)) for (const l of ['en', 'nl', 'fr']) if (!note(s)[l]) p.push(`social.${s} has no ${l}`); else if (/—/.test(note(s)[l])) p.push(`social.${s} ${l}: em-dash`);
  for (const u of d.unsure) { const [s, k] = u.split('.'); if (!FIELDS[s] || !(k in FIELDS[s])) p.push(`unsure: ${u}`); }
  if (!p.length) {
    const { minIncome: m, unemployment: u, child: c, leave: l, sick: k, pension: a } = d;
    if (!['included', 'separate', 'none'].includes(m.housing)) p.push('minIncome.housing');
    if (m.couple < m.single || m.couple2 < m.couple) p.push('minimum income falls as the household grows');
    if (u.max != null && u.atMedian > u.max * 1.01) p.push('unemployment above its maximum');
    if (u.min != null && u.atMedian && u.atMedian < u.min * .99) p.push('unemployment below its minimum');
    if (c.two < c.one) p.push('two children get less than one');
    if (l.fatherReserved > l.fatherWeeks + l.sharedWeeks + .1) p.push('more weeks reserved for the father than exist');
    for (const v of [l.motherPay, l.fatherPay, l.sharedPay, k.pay, u.rate]) if (v > 100) p.push(`${v}% of the wage`);
    if (a.ageMen < 50 || a.ageMen > 70 || a.ageWomen < 50 || a.ageWomen > 70) p.push('pension age');
  }
  bad += p.length;
  if (p.length) console.log(`${cc}: ${p.join('; ')}`);
}
console.log(bad ? `${bad} problems` : `benefits: ${list.length} countries ok`);
process.exit(bad ? 1 : 0);
