// Japanese salary rules for income year 2026 (calendar year). Loaded by ../index.html?country=jp.
window.TAX_COUNTRY = ({ t, eur, eur2, num, pct, int, vr, esc, link, sources }) => {
  const INF = Infinity;
  const AGES = ['u40', 'o40'];
  const MIN_ROLES = ['pm', 'minOut', 'mp'];
  const pos = v => Math.max(0, Number(v) || 0);

  const P = {
    // National income tax on taxable income, plus the 2.1% reconstruction surtax.
    brackets: [[1950000, .05], [3300000, .10], [6950000, .20], [9000000, .23], [18000000, .33], [40000000, .40], [INF, .45]],
    surtax: .021,
    // Basic deduction for 2026 and 2027, by total income (2026 tax reform, in force 1 December 2026 for the whole year).
    basic: [[4890000, 1040000], [6550000, 670000], [23500000, 620000], [24000000, 480000], [24500000, 320000], [25000000, 160000], [INF, 0]],
    // Resident tax keeps its own, smaller deductions.
    res: { rate: .10, basic: [[24000000, 430000], [24500000, 290000], [25000000, 150000], [INF, 0]], percap: 5000, adj: .05, alone: 450000, soloFree: 1350000, per: 350000, add: 100000, addDep: 210000 },
    spouse: {
      it: { limit: 620000, top: 10000000, ded: [380000, 260000, 130000] },
      res: { limit: 620000, top: 10000000, ded: [330000, 220000, 110000] },
      // Gap between the two deductions that the resident tax credit makes up for; none for the special deduction.
      gap: [50000, 40000, 20000],
      // Special spouse deduction by the spouse's income, for a taxpayer with income up to 9, 9.5 and 10 million yen.
      steps: [950000, 1000000, 1050000, 1100000, 1150000, 1200000, 1250000, 1300000, 1330000],
      itSpecial: [[380000, 360000, 310000, 260000, 210000, 160000, 110000, 60000, 30000], [260000, 240000, 210000, 180000, 140000, 110000, 80000, 40000, 20000], [130000, 120000, 110000, 90000, 70000, 60000, 40000, 20000, 10000]],
      resSpecial: [[330000, 330000, 310000, 260000, 210000, 160000, 110000, 60000, 30000], [220000, 220000, 210000, 180000, 140000, 110000, 80000, 40000, 20000], [110000, 110000, 110000, 90000, 70000, 60000, 40000, 20000, 10000]],
    },
    // Single parent: deduction up to this income.
    solo: { top: 5000000, it: 350000, res: 300000 },
    // Extra deduction on a salary above 8.5 million yen with a child under 23.
    childAdj: { from: 8500000, to: 10000000, rate: .1 },
    // Kyokai Kenpo and employee pension, FY2026 (from March 2026). Health varies by prefecture: s.local.
    si: {
      pen: .183, penCap: 650000, penBonusCap: 1500000,
      care: .0162, kids: .0023, healthCap: 1390000, healthBonusCap: 5730000,
      eiEe: .005, eiEr: .0085, rosai: .003, kidsEr: .0036,
    },
    np: 17920 * 12,
    // National Health Insurance FY2026, standard rates of Tokyo's 23 wards: income rate, amount per person, yearly cap.
    nhi: {
      free: 430000,
      med: { r: .0751, per: 47600, cap: 670000 }, sup: { r: .028, per: 17600, cap: 260000 },
      care: { r: .0243, per: 17800, cap: 170000 }, kids: { r: .0027, per: 1873, cap: 30000 },
      // Cut in the amount per person up to 430,000 yen of income plus this much per insured person.
      cuts: [[0, .7], [310000, .5], [570000, .2]],
    },
    // Freelancers: blue return deduction, business tax (deductible itself).
    fl: { blue: 650000, bt: .05, btFree: 2900000 },
    dietAllow: 1000000 * 12,
    // Below this pay, the spouse of an insured employee is covered for health and pension without paying.
    wall: 1300000,
    // Child-rearing allowance for single parents, a month from April 2026. The income limit for the full amount grows with the children.
    cra: { full: 48050, more: 11350, part: 48040, cut: .0264029, partMore: 11340, cutMore: .0040719, limit: 690000, perKid: 380000, span: 1390000, off: 80000, offJob: 100000 },
    // Public assistance in Tokyo's 23 wards from October 2026, a month, with children aged 6 to 11.
    sh: {
      adult: 46930, child: 46460, size: [1, .87, .75, .66, .59, .58, .55, .52, .5], home: [27790, 38060, 44730, 48900, 49180, 55650, 58920, 61910, 64670], homeMore: 2760,
      // Winter heating, paid 5 months of the year.
      heat: [2630, 3730, 4240, 4580, 4710, 5010, 5220, 5380, 5560],
      older: { u40: [0, 0, 0, 740, 2230], o40: [20, 0, 0, 0, 560] }, each: 2500, kid: 10190, third: 4330, lone: [0, 18800, 23600], loneMore: 2900, school: 3400,
      rent: [53700, 64000, 69800, 69800, 69800, 75000, 83800], keep: 15000, rate: .1, second: .85, allowance: [10000, 15000],
    },
  };
  const MIN_WAGE = 1177 * 40 * 52 / 12;

  // Monthly scheduled pay, without overtime or bonuses: FY2026 minimum wage (weighted average, 40 h/week), 2025 wage census median and mean.
  const REF_WAGES = [
    { key: 'min', m: MIN_WAGE, year: 2026, color: '--w-min' },
    { key: 'med', m: 296600, year: 2025, color: '--w-med' },
    { key: 'avg', m: 340600, year: 2025, color: '--w-avg' },
  ];

  // Diet members get 1,294,000 yen a month plus term-end allowances of 3.4 months × 1.45. A Diet member who is Prime Minister
  // or minister gets no ministerial pay for now, so the Prime Minister and most ministers are paid as MPs.
  const SAIHI = 1294000, BONUS = Math.round(SAIHI * 1.45 * 3.4 / 1000) * 1000;
  // Full pay: 12 months with the 20% Tokyo allowance, plus 3.55 months of bonus on 1.69 times the monthly pay.
  const LAW = { pm: 2158000, min: 1574000 }, fullPay = m => Math.round(m * (12 * 1.2 + 3.55 * 1.69) / 1e4) * 1e4;
  const GOV = { mp: SAIHI * 12 + BONUS, pm: SAIHI * 12 + BONUS, minOut: fullPay(LAW.min), pmLaw: fullPay(LAW.pm) };
  const DOC_LAW = 'https://laws.e-gov.go.jp/law/324AC0000000252';
  const DOC_DIET = 'https://laws.e-gov.go.jp/law/322AC1000000080';
  const POLITICIANS = [
    { kind: 'stat', key: 'pm', icon: '⭐', regime: 'mp', lo: GOV.pm, hi: GOV.pm, url: DOC_LAW },
    { kind: 'stat', key: 'minOut', icon: '💼', lo: GOV.minOut, hi: GOV.minOut, url: DOC_LAW },
    { kind: 'stat', key: 'mp', icon: '🏛️', regime: 'mp', lo: GOV.mp, hi: GOV.mp, url: DOC_DIET },
    { kind: 'stat', key: 'pmLaw', icon: '📜', lo: GOV.pmLaw, hi: GOV.pmLaw, url: DOC_LAW },
  ];

  const SRC = {
    rates: 'https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2260.htm',
    basic: 'https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1199.htm',
    empDed: 'https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1410.htm',
    reform: 'https://www.nta.go.jp/users/gensen/2026kiso/pdf/0026005-024.pdf',
    spouse: 'https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1191.htm',
    spouseSp: 'https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1195.htm',
    res: 'https://www.city.ota.tokyo.jp/seikatsu/zeikin/kaisei/R09_kaisei.html',
    childAdj: 'https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1411.htm',
    solo: 'https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1171.htm',
    kenpo: 'https://www.kyoukaikenpo.or.jp/about/business/insurance_rate/premium_prefectures/r08',
    nhi: 'https://www.city.shinjuku.lg.jp/hoken/hoken01_001028.html',
    wards: 'https://www.hokeniryo.metro.tokyo.lg.jp/documents/d/hokeniryo/tokubetuku202605-pdf',
    blue: 'https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/2072.htm',
    bizTax: 'https://www.tax.metro.tokyo.lg.jp/kazei/work/kojin_ji',
    ei: 'https://www.mhlw.go.jp/content/001692566.pdf',
    np: 'https://www.nenkin.go.jp/service/kokunen/hokenryo/hokenryo.html',
    minWage: 'https://www.mhlw.go.jp/stf/newpage_77064.html',
    census: 'https://www.mhlw.go.jp/toukei/itiran/roudou/chingin/kouzou/z2025/dl/14.pdf',
    vat: 'https://www.nta.go.jp/taxes/shiraberu/taxanswer/shohi/6303.htm',
    minPay: DOC_LAW,
    dietPay: DOC_DIET,
    govPay: 'https://www.cas.go.jp/jp/gaiyou/jimu/jinjikyoku/pdf/jinji_c/20261118_tokubetsu_gaiyo.pdf',
    wall: 'https://www.mhlw.go.jp/stf/taiou_001_00002.html',
    hours: 'https://www.mhlw.go.jp/content/12500000/001633788.pdf',
    cra: 'https://www.city.saga.lg.jp/material/files/group/56/zidouhuyouteategaku.pdf',
    craLimit: 'https://www.city.koto.lg.jp/281011/kodomo/kosodate/teate/documents/syotokuseigen20260801.pdf',
    sh: 'https://www.mhlw.go.jp/content/12002000/001662704.pdf',
    shNeed: 'https://www.mhlw.go.jp/content/001152601.pdf',
    shKeep: 'https://www.mhlw.go.jp/content/12002000/001372786.pdf',
    shRent: 'https://www.fukushi.metro.tokyo.lg.jp/documents/d/fukushi/jyutakuminaoshi',
    next: 'https://www.nta.go.jp/publication/pamph/shotoku/0026004-015.pdf',
  };

  const progressive = (x, br) => { let lo = 0, tax = 0; for (const [hi, r] of br) { if (x > lo) tax += (Math.min(x, hi) - lo) * r; lo = hi; } return tax; };
  const slices = (x, br) => {
    const out = []; let lo = 0;
    for (const [hi, r] of br) { if (x > lo) out.push({ from: lo, to: Math.min(x, hi), r, amt: (Math.min(x, hi) - lo) * r }); lo = hi; }
    return out;
  };
  const step = (x, table) => table.find(([hi]) => x <= hi)[1];
  // Employment income deduction, the same for income tax and resident tax.
  const empDed = G => Math.min(G, Math.max(740000, G <= 3600000 ? .3 * G + 80000 : G <= 6600000 ? .2 * G + 440000 : G <= 8500000 ? .1 * G + 1100000 : 1950000));

  // Employee social insurance on regular pay plus bonuses (two payments a year), each with its own ceilings.
  function social(G, factor, o40, health) {
    const m = G / factor, bonus = Math.max(0, G - 12 * m), q = P.si;
    const hBase = 12 * Math.min(m, q.healthCap) + Math.min(bonus, q.healthBonusCap);
    const pBase = 12 * Math.min(m, q.penCap) + 2 * Math.min(bonus / 2, q.penBonusCap);
    const care = o40 ? q.care : 0;
    const ee = { health: hBase * health / 2, care: hBase * care / 2, kids: hBase * q.kids / 2, pen: pBase * q.pen / 2, ei: G * q.eiEe };
    const er = { ...ee, ei: G * q.eiEr, rosai: G * q.rosai, kidsEr: pBase * q.kidsEr };
    const sum = o => Object.values(o).reduce((a, b) => a + b, 0);
    return { m, bonus, hBase, pBase, ee, er, eeTot: sum(ee), erTot: sum(er), pen: ee.pen, other: sum(ee) - ee.pen };
  }

  function salaryIncome(G, s) {
    const q = P.childAdj, adj = s.children ? q.rate * Math.max(0, Math.min(G, q.to) - q.from) : 0;
    return { ded: empDed(G), adj, inc: G - empDed(G) - adj };
  }

  // Under 20 hours a week there is no unemployment insurance either: only the employer's accident insurance is left.
  function employee(G, s, dep = false) {
    const si = social(G, s.factor || 12, s.size === 'o40', (Number(s.local) || 9.85) / 100);
    if (dep) {
      for (const k in si.ee) si.ee[k] = 0;
      for (const k in si.er) if (k !== 'rosai') si.er[k] = 0;
      Object.assign(si, { eeTot: 0, erTot: si.er.rosai, pen: 0, other: 0 });
    }
    return { G, dep, si, ins: si.eeTot, ...salaryIncome(G, s) };
  }
  const dependent = (G, s, env) => s.household === 'joint' && G < P.wall && env.partner.G >= P.wall;

  const tier = inc => inc <= 9000000 ? 0 : inc <= 9500000 ? 1 : 2;
  function spouseDed(own, sp, which) {
    const q = P.spouse, c = q[which];
    if (sp == null || own > c.top) return 0;
    if (sp <= c.limit) return c.ded[tier(own)];
    const i = q.steps.findIndex(hi => sp <= hi);
    return i < 0 ? 0 : q[which === 'it' ? 'itSpecial' : 'resSpecial'][tier(own)][i];
  }

  // One person's income tax and resident tax. sp is the spouse's income when this person claims the spouse, deps the dependants.
  function personTax(p, sp, deps, single) {
    const basic = step(p.inc, P.basic), parent = single && deps > 0, solo = parent && p.inc <= P.solo.top;
    const spIt = spouseDed(p.inc, sp, 'it'), soloIt = solo ? P.solo.it : 0;
    const taxable = Math.max(0, Math.floor((p.inc - basic - p.ins - spIt - soloIt) / 1000) * 1000);
    const base = progressive(taxable, P.brackets), surtax = base * P.surtax;
    const r = P.res, basicR = step(p.inc, r.basic), spR = spouseDed(p.inc, sp, 'res'), soloR = solo ? P.solo.res : 0;
    const claimed = sp != null && sp <= P.spouse.res.limit, n = deps + (claimed ? 1 : 0);
    const exempt = p.inc <= Math.max(parent ? r.soloFree : 0, n ? r.per * (1 + n) + r.add + r.addDep : r.alone);
    const taxableR = Math.max(0, Math.floor((p.inc - basicR - p.ins - spR - soloR) / 1000) * 1000);
    const diff = 50000 + (claimed && spR ? P.spouse.gap[tier(p.inc)] : 0) + (solo ? 50000 : 0);
    const adj = p.inc > 25000000 || !taxableR ? 0 : r.adj * (taxableR <= 2000000 ? Math.min(diff, taxableR) : Math.max(diff - (taxableR - 2000000), 50000));
    const income = exempt ? 0 : Math.max(0, r.rate * taxableR - adj);
    const res = exempt ? 0 : income + r.percap;
    return { basic, spIt, soloIt, soloR, taxable, base, surtax, it: base + surtax, basicR, spR, taxableR, adj, income, percap: exempt ? 0 : r.percap, exempt, res, slices: slices(taxable, P.brackets) };
  }

  // Each spouse is taxed alone; one of them may claim the other. The household takes whichever claim costs least.
  function household(me, partner, kids) {
    const none = null;
    if (!partner) { const m = personTax(me, none, kids, true); return { me: m, them: null, claim: '', it: m.it, res: m.res }; }
    const meKids = me.inc >= partner.inc ? kids : 0, themKids = kids - meKids;
    let best = null;
    for (const claim of ['', 'me', 'them']) {
      const m = personTax(me, claim === 'me' ? partner.inc : none, meKids);
      const th = personTax(partner, claim === 'them' ? me.inc : none, themKids);
      const tot = m.it + m.res + th.it + th.res;
      if (!best || tot < best.tot - .5) best = { me: m, them: th, claim, it: m.it + th.it, res: m.res + th.res, tot };
    }
    return best;
  }

  function incomeTaxes(u, s, env) {
    // A partner under the limit is covered through your job, if you are an employee above it.
    const partner = s.household !== 'joint' ? null : env.partner.G > 0 && env.partner.G < P.wall && u.si && u.G >= P.wall ? env.partnerDep : env.partner;
    const hh = household(u, partner, s.children);
    const wo = partner ? household({ G: 0, ins: 0, inc: 0 }, partner, s.children) : null;
    return { hh, wo, partner, it: hh.it - (wo ? wo.it : 0), res: hh.res - (wo ? wo.res : 0) };
  }

  // Monthly amount a household needs to live on, as public assistance counts it.
  function needOf(adults, kids, age) {
    const q = P.sh, n = adults + kids, i = Math.min(n, 9) - 1, up = v => Math.ceil(v / 10 - 1e-6) * 10;
    const living = up((adults * q.adult + kids * q.child) * q.size[i]) + q.home[i] + Math.max(0, n - 9) * q.homeMore + adults * ((q.older[age] || q.older.u40)[n - 1] || 0) + n * q.each + up(q.heat[i] * 5 / 12);
    const extra = kids * (q.kid + q.school) + Math.max(0, kids - 2) * q.third + (adults === 1 ? q.lone[Math.min(kids, 2)] + Math.max(0, kids - 2) * q.loneMore : 0);
    return { living, extra, rent: q.rent[Math.min(n, 7) - 1], tot: living + extra + q.rent[Math.min(n, 7) - 1] };
  }
  // Pay that public assistance doesn't count: the highest earner keeps the full deduction, the others 85% of it.
  const keptPay = (m, main) => { const q = P.sh, d = Math.min(m, q.keep) + q.rate * Math.max(0, m - q.keep); return main ? d : Math.max(Math.min(m, q.keep), q.second * d); };
  const childAllow = kids => P.sh.allowance[0] * Math.min(kids, 2) + P.sh.allowance[1] * Math.max(0, kids - 2);

  function childRearing(u, kids) {
    const q = P.cra, inc = Math.max(0, u.inc - (u.profit == null ? Math.min(u.inc, q.offJob) : 0) - q.off), limit = q.limit + kids * q.perKid, over = inc - limit;
    const v = over < 0 ? q.full + (kids - 1) * q.more : over >= q.span ? 0 : q.part - over * q.cut + (kids - 1) * (q.partMore - over * q.cutMore);
    return { inc, limit, v };
  }
  // Monthly help for one household. people: what each earner makes and pays in insurance; tax: the household's two income taxes for the year.
  function helpFor(people, tax, s) {
    const joint = s.household === 'joint', kids = s.children, cra = !joint && kids ? childRearing(people[0], kids) : { v: 0 };
    if (!s.sh) return { cra, sh: 0, total: cra.v };
    const need = needOf(joint ? 2 : 1, kids, s.size), top = people.reduce((a, b) => b.G > a.G ? b : a);
    const net = (people.reduce((a, u) => a + u.G - (u.bt || 0) - u.ins, 0) - tax) / 12, kept = people.reduce((a, u) => a + keptPay(u.G / 12, u === top), 0);
    const counted = Math.max(0, net - kept), allow = childAllow(kids), sh = Math.max(0, need.tot - counted - cra.v - allow);
    return { cra, need, counted, allow, sh, total: cra.v + sh };
  }
  // What your pay adds to the household's help, or takes from it. Help for a home without any pay isn't counted as lost.
  function benefitOf(u, tax, s) {
    if (!s.pa) return { v: 0 };
    const p = tax.partner && tax.partner.G > 0 ? tax.partner : null;
    const now = helpFor(p ? [u, p] : [u], tax.hh.it + tax.hh.res, s), wo = p ? helpFor([p], tax.wo.it + tax.wo.res, s) : { total: 0 };
    return { now, wo, v: 12 * (now.total - wo.total) };
  }

  const vatOf = (net, s) => { const vatShare = s.vatRate / (100 + s.vatRate); return { vatShare, vat: s.vat ? Math.max(0, net) * vatShare : 0 }; };

  // National Health Insurance for one household; long-term care counts from 40 to 64, under-18s pay no child support part.
  function healthIns(inc, adults, kids, o40) {
    const q = P.nhi, base = Math.max(0, inc - q.free), n = adults + kids;
    const cut = (q.cuts.find(([per]) => inc <= q.free + per * n) || [0, 0])[1];
    const part = (c, heads) => Math.min(c.cap, base * c.r + heads * c.per * (1 - cut));
    const out = { base, cut, med: part(q.med, n), sup: part(q.sup, n), care: o40 ? part(q.care, adults) : 0, kids: part(q.kids, adults) };
    out.tot = out.med + out.sup + out.care + out.kids;
    return out;
  }
  // Without employee insurance, a spouse with no income pays both too; a working partner covers the children.
  const covered = (s, env) => {
    const joint = s.household === 'joint', works = joint && env.partner && env.partner.G > 0;
    return { adults: joint && !works ? 2 : 1, kids: works ? 0 : Number(s.children) || 0 };
  };

  // Diet members: employment income, but National Pension and National Health Insurance, no employer side.
  function computeDiet(G, s, env) {
    const w = covered(s, env), income = salaryIncome(G, s), nhi = healthIns(income.inc, w.adults, w.kids, true), np = P.np * w.adults;
    const u = { G, si: null, ins: np + nhi.tot, np, nhi, adults: w.adults, ...income };
    u.m = G / 12;
    const tax = incomeTaxes(u, s, env);
    const net = G - u.ins - tax.it - tax.res;
    const { vatShare, vat } = vatOf(net, s);
    return { G, cost: G, net, u, tax, vatShare, regime: 'minister', diet: true,
      parts: { er: 0, pen: 0, ee: 0, np, nhi: nhi.tot, bt: 0, ir: tax.it, res: tax.res, ben: 0, vat } };
  }

  // Sole proprietor (kojin jigyo). Every year is the same as the last, so last year's income sets this year's bills.
  function computeFreelance(G, s, env) {
    const q = P.fl, w = covered(s, env), bt = Math.max(0, G - q.btFree) * q.bt / (1 + q.bt), profit = G - bt;
    const blue = s.fl === 'white' ? 0 : Math.min(q.blue, profit), inc = profit - blue;
    const dep = dependent(G, s, env), full = healthIns(inc, w.adults, w.kids, s.size === 'o40');
    const nhi = dep ? { base: 0, cut: 0, med: 0, sup: 0, care: 0, kids: 0, tot: 0 } : full;
    const health = Math.min(nhi.tot, profit), np = dep ? 0 : Math.min(P.np * w.adults, profit - health);
    const u = { G, dep, m: G / 12, si: null, ins: health + np, bt, profit, blue, inc, nhi, adults: w.adults, kids: w.kids };
    const tax = incomeTaxes(u, s, env), ben = benefitOf(u, tax, s);
    const net = profit - u.ins - tax.it - tax.res + ben.v;
    const { vatShare, vat } = vatOf(net, s);
    return { G, cost: G, net, u, tax, ben, vatShare, regime: 'freelance',
      parts: { er: 0, pen: 0, ee: 0, np, nhi: health, bt, ir: tax.it, res: tax.res, ben: -ben.v, vat } };
  }

  function computeEmployee(G, s, env) {
    const u = employee(G, s, dependent(G, s, env));
    u.m = u.si.m;
    const tax = incomeTaxes(u, s, env), ben = benefitOf(u, tax, s);
    const er = u.si.erTot;
    const net = G - u.ins - tax.it - tax.res + ben.v;
    const { vatShare, vat } = vatOf(net, s);
    return { G, cost: G + er, net, u, tax, ben, vatShare,
      parts: { er, pen: u.si.pen, ee: u.si.other, np: 0, nhi: 0, bt: 0, ir: tax.it, res: tax.res, ben: -ben.v, vat } };
  }

  function compute(G, s, env) {
    if (s.regime === 'freelance') return computeFreelance(G, s, env);
    if (s.regime === 'minister') {
      if (s.minRole === 'minOut') return { ...computeEmployee(G, { ...s, factor: 12, size: 'o40', pa: false }, env), regime: 'minister' };
      return computeDiet(G, s, env);
    }
    return computeEmployee(G, s, env);
  }

  const COMP_KEYS = ['er', 'pen', 'ee', 'np', 'nhi', 'bt', 'ir', 'res', 'ben', 'vat'];
  const COMP_COLORS = { er: 'var(--k-er)', pen: 'var(--k-csg)', ee: 'var(--k-ee)', np: 'var(--k-csg)', nhi: 'var(--k-ee)', bt: 'var(--k-reg)', ir: 'var(--k-ir)', res: 'var(--k-com)', ben: 'var(--k-pa)', vat: 'var(--k-vat)' };
  const ROW_DEFS = [
    { key: 'full', color: 'var(--c-full)', set: ['er', 'pen', 'ee', 'np', 'nhi', 'bt', 'ir', 'res', 'ben', 'vat'], base: 'cost' },
    { key: 'work', color: 'var(--c-work)', set: ['er', 'pen', 'ee', 'np', 'nhi', 'bt', 'ir', 'res', 'ben'], base: 'cost' },
    { key: 'employee', color: 'var(--c-emp)', set: ['pen', 'ee', 'ir', 'res', 'ben'], base: 'G' },
  ];
  const BASE_TIP = { cost: 'cost', G: 'gross' };

  function tips(x) {
    const s = x.s;
    const row = (label, v) => `<tr><td>${label}</td><td>${eur(v)}</td></tr>`;
    const tot = (label, v) => `<tr class="t"><td>${label}</td><td>${eur(v)}</td></tr>`;
    const hRate = () => pct(s.local / 100, 2);
    const irTable = (p, d, label) => `${label ? `<tr><td colspan="2"><b>${label}</b></td></tr>` : ''}
      ${row(t(d.profit == null ? 'bd.empInc' : 'bd.flInc'), d.inc)}${row('− ' + t('bd.basic'), -p.basic)}${row('− ' + t('bd.ins'), -d.ins)}
      ${p.spIt ? row('− ' + t('bd.spouse'), -p.spIt) : ''}${p.soloIt ? row('− ' + t('bd.solo'), -p.soloIt) : ''}${row('= ' + t('bd.taxableJp'), p.taxable)}
      ${p.slices.map(b => row(`${eur(b.from)} – ${eur(b.to)} × ${pct(b.r, 0)}`, b.amt)).join('')}
      ${row(`+ ${t('bd.surtax')} 2.1%`, p.surtax)}${tot(t('tip.irPerson'), p.it)}`;
    const resTable = (p, d, label) => `${label ? `<tr><td colspan="2"><b>${label}</b></td></tr>` : ''}
      ${p.exempt ? `<tr><td colspan="2">${t('tip.resExempt')}</td></tr>` : `
      ${row(t(d.profit == null ? 'bd.empInc' : 'bd.flInc'), d.inc)}${row('− ' + t('bd.basic'), -p.basicR)}${row('− ' + t('bd.ins'), -d.ins)}
      ${p.spR ? row('− ' + t('bd.spouse'), -p.spR) : ''}${p.soloR ? row('− ' + t('bd.solo'), -p.soloR) : ''}${row('= ' + t('bd.taxableJp'), p.taxableR)}
      ${row(`10% × ${eur(p.taxableR)}`, .1 * p.taxableR)}${p.adj ? row('− ' + t('bd.adj'), -p.adj) : ''}${row('+ ' + t('bd.percap'), p.percap)}`}
      ${tot(t('tip.resPerson'), p.res)}`;
    const npTable = r => `<table>${tot(`${r.u.adults > 1 ? '2 × ' : ''}12 × ${eur(P.np / 12)}`, r.parts.np)}</table>`;
    const nhiTable = u => {
      const q = P.nhi, kids = u.kids || 0, line = (k, heads) => row(`${t('bd.nhi.' + k)} ${pct(q[k].r, 2)} + ${heads} × ${eur(q[k].per * (1 - u.nhi.cut))}`, u.nhi[k]);
      return `${row(t('tip.nhiBase'), u.nhi.base)}${line('med', u.adults + kids)}${line('sup', u.adults + kids)}${u.nhi.care ? line('care', u.adults) : ''}${line('kids', u.adults)}${tot(t('comp.nhi'), u.nhi.tot)}`;
    };
    const depNote = r => r && r.u.dep ? `<p class="m">${t('tip.dep', eur(P.wall))}</p>` : '';
    const ministerTips = {
      gross: r => `<h4>${t('bd.minGross')}</h4><p>${t(r && r.diet ? 'tip.dietGross' : 'tip.minOutGross')}</p>${sources('dietPay', 'minPay')}`,
      cost: () => `<h4>${t('bd.stateCost')}</h4><p>${t('tip.stateCost')}</p>`,
      er: r => `<h4>${t('comp.er')}</h4><p>${t(r && r.diet ? 'tip.dietEr' : 'tip.er')}</p>`,
      np: r => `<h4>${t('comp.np')}</h4><p>${t('tip.dietPen')}</p>${r ? npTable(r) : ''}${sources('np')}`,
      nhi: r => `<h4>${t('comp.nhi')}</h4><p>${t('tip.dietNhi')}</p>${r && r.u.nhi ? `<table>${nhiTable(r.u)}</table>` : ''}${sources('nhi', 'wards')}`,
    };
    const tipBuilders = {
      ministerRules: () => `<h4>${t('ministerOn')}</h4><p>${t('tip.ministerRules')}</p>${sources('minPay', 'dietPay', 'govPay')}`,
      factor12: () => `<h4>${t('tip.monthsPaid', 12)}</h4><p>${t('tip.f12')}</p>`,
      factor14: () => `<h4>${t('tip.monthsPaid', 14)}</h4><p>${t('tip.fBonus', 2)}</p>`,
      factor16: () => `<h4>${t('tip.monthsPaid', 16)}</h4><p>${t('tip.fBonus', 4)}</p>`,
      joint: () => `<h4>${t('tip.jointH')}</h4><p>${t('tip.joint')}</p>${sources('spouse', 'spouseSp')}`,
      paToggle: () => `<h4>${t('comp.ben')}</h4><p>${t('tip.paToggle')}</p>${sources('cra', 'sh')}`,
      sh: () => {
        const n = needOf(s.household === 'joint' ? 2 : 1, s.children, s.size);
        return `<h4>${t('opt.sh')}</h4><p>${t('tip.sh', eur(P.sh.keep), pct(P.sh.rate, 0))}</p><table>${row(t('tip.shLiving'), n.living)}${n.extra ? row(t('tip.shKids'), n.extra) : ''}${row(t('tip.shRent'), n.rent)}${tot(t('tip.shNeed'), n.tot)}</table>${sources('sh', 'shNeed', 'shKeep', 'shRent')}`;
      },
      ben: r => {
        const b = r && r.ben, d = b && b.now;
        return `<h4>${t('comp.ben')}</h4><p>${t('tip.ben')}</p>${d ? `<table>
          ${d.need ? row(t('tip.shNeed'), d.need.tot) + row('− ' + t('tip.shCounted'), -d.counted) + (d.allow ? row('− ' + t('tip.shAllow'), -d.allow) : '') : ''}
          ${s.household !== 'joint' && s.children ? row(t('ben.cra'), d.cra.v) : ''}${d.need ? row(t('ben.sh'), d.sh) : ''}
          ${tot(t('tip.benMonth'), d.total)}${b.wo.total ? row('− ' + t('tip.irWithout'), -b.wo.total) : ''}
          ${tot(t('tip.benYear'), b.v)}</table>` : ''}<p class="m">${t('tip.benM')}</p>${sources('cra', 'craLimit', 'sh', 'shNeed', 'shKeep')}`;
      },
      size: () => `<h4>${t('employerSize')}</h4><p>${t('tip.age')}</p>${sources('kenpo')}`,
      kenpoRule: () => `<h4>${t('kenpoLabel')}</h4><p>${t('tip.kenpoRule', num(x.localRange()[0], 2) + '%', num(x.localRange()[1], 2) + '%')}</p>${sources('kenpo')}`,
      gross: r => `<h4>${t('bd.gross')}</h4><p>${r ? t('tip.grossCalc', eur(r.u.m), s.factor, eur(r.G)) : ''} ${t('tip.gross')}</p>`,
      cost: r => {
        if (!r) return `<h4>${t('tip.costH')}</h4><p>${t('tip.costShort')}</p>`;
        return `<h4>${t('bd.cost')}</h4><table>${row(t('bd.gross'), r.G)}${row(t('comp.er'), r.parts.er)}${tot(t('tip.costH'), r.cost)}</table><p class="m">${t('tip.costM')}</p>`;
      },
      er: r => {
        const e = r && r.u.si && r.u.si.er;
        return `<h4>${t('comp.er')}</h4><p>${t('tip.er')}</p>${e && r.u.dep ? `<table>${tot(`${t('bd.rosai')} 0.3%`, e.rosai)}</table>${depNote(r)}` : e ? `<table>
          ${row(`${t('bd.health')} ${pct(s.local / 200, 3)}`, e.health)}
          ${e.care ? row(`${t('bd.care')} 0.81%`, e.care) : ''}
          ${row(`${t('bd.kids')} 0.115%`, e.kids)}
          ${row(`${t('bd.pension')} 9.15%`, e.pen)}
          ${row(`${t('bd.ei')} 0.85%`, e.ei)}
          ${row(`${t('bd.rosai')} 0.3%`, e.rosai)}
          ${row(`${t('bd.kidsEr')} 0.36%`, e.kidsEr)}
          ${tot(`${t('total')} ${pct(r.parts.er / r.G, 2)}`, r.parts.er)}</table>` : ''}${sources('kenpo', 'ei')}`;
      },
      pen: r => {
        const si = r && r.u.si;
        return `<h4>${t('comp.pen')}</h4><p>${t('tip.pen')}</p>${si && !r.u.dep ? `<table>${row(t('tip.penBase'), si.pBase)}${tot(`9.15% × ${eur(si.pBase)}`, si.ee.pen)}</table>` : ''}${depNote(r)}${sources('kenpo', ...(r && r.u.dep ? ['wall'] : []))}`;
      },
      ee: r => {
        const si = r && r.u.si;
        return `<h4>${t('comp.ee')}</h4><p>${t('tip.ee')}</p>${si && !r.u.dep ? `<table>
          ${row(t('tip.healthBase'), si.hBase)}
          ${row(`${t('bd.health')} ${pct(s.local / 200, 3)}`, si.ee.health)}
          ${si.ee.care ? row(`${t('bd.care')} 0.81%`, si.ee.care) : ''}
          ${row(`${t('bd.kids')} 0.115%`, si.ee.kids)}
          ${row(`${t('bd.ei')} 0.5% × ${eur(r.G)}`, si.ee.ei)}
          ${tot(t('youPay'), si.other)}</table>` : ''}${depNote(r) || `<p class="m">${t('tip.eeM')}</p>`}${sources('kenpo', 'ei')}`;
      },
      empDed: r => `<h4>${t('bd.empDed')}</h4><p>${t('tip.empDed')}${s.children ? ' ' + t('tip.childAdj') : ''}</p>${r ? `<p>${eur(r.G)} − ${eur(r.G - r.u.inc)} = <b>${eur(r.u.inc)}</b></p>` : ''}${sources('empDed', 'reform', ...(s.children ? ['childAdj'] : []))}`,
      basic: r => `<h4>${t('bd.basic')}</h4><p>${t('tip.basic')}</p>${r ? `<p><b>${eur(r.tax.hh.me.basic)}</b></p>` : ''}${sources('basic', 'reform')}`,
      taxable: r => `<h4>${t('bd.taxableJp')}</h4><p>${t('tip.taxable', r ? ` = <b>${eur(r.tax.hh.me.taxable)}</b>` : '')}</p>`,
      ir: r => {
        if (!r) return `<h4>${t('comp.ir')}</h4><p>${t('tip.irShort')}</p>${sources('rates')}`;
        const h = r.tax.hh, d = r.u;
        return `<h4>${t('comp.ir')}</h4><p class="m">${t('tip.irM')}</p><table>
          ${irTable(h.me, d, h.them ? t('tip.irYou') : '')}
          ${h.them ? irTable(h.them, r.tax.partner, t('tip.irPartner')) : ''}
          ${h.them ? `${tot(t('tip.irHousehold'), h.it)}${row('− ' + t('tip.irWithout'), -r.tax.wo.it)}${tot(t('tip.irYours'), r.parts.ir)}` : ''}
          </table>${h.claim ? `<p>${t('tip.claim', h.claim)}</p>` : ''}${sources('rates', 'basic', s.household === 'joint' ? 'spouse' : s.children ? 'solo' : 'next')}`;
      },
      res: r => {
        if (!r) return `<h4>${t('comp.res')}</h4><p>${t('tip.res')}</p>${sources('res')}`;
        const h = r.tax.hh, d = r.u;
        return `<h4>${t('comp.res')}</h4><p>${t('tip.res')}</p><table>
          ${resTable(h.me, d, h.them ? t('tip.irYou') : '')}
          ${h.them ? resTable(h.them, r.tax.partner, t('tip.irPartner')) : ''}
          ${h.them ? `${tot(t('tip.irHousehold'), h.res)}${row('− ' + t('tip.irWithout'), -r.tax.wo.res)}${tot(t('tip.irYours'), r.parts.res)}` : ''}
          </table><p class="m">${t('tip.resM')}</p>${sources('res')}`;
      },
      vat: r => `<h4>${t('tip.vatH')}</h4>
        <p>${t('tip.vat1', vr(s.vatRate) + '%', eur(1000), eur(1000 + s.vatRate * 10), eur(s.vatRate * 10))}</p>
        <p>${t('tip.vat2', vr(s.vatRate), vr(100 + s.vatRate), pct(x.vatShare(), 2))}</p>
        ${r ? `<p>${t('tip.vat3', eur(r.net), pct(x.vatShare(), 2), eur(r.parts.vat))}</p>` : ''}
        <p class="m">${t('tip.vatM')}</p>${sources('vat')}`,
      net: r => `<h4>${t('bd.net')}</h4><p>${t('tip.net', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('yourNetPay')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? t('tip.yoursCalc', eur(r.net - r.parts.vat), pct((r.net - r.parts.vat) / r.cost)) : ''}</p>`,
    };
    const freelanceTips = {
      cost: () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`,
      gross: () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`,
      size: () => `<h4>${t('employerSize')}</h4><p>${t('f.tip.age', eur(P.nhi.care.cap))}</p>${sources('nhi')}`,
      np: r => `<h4>${t('comp.np')}</h4><p>${t('f.tip.pen', eur(P.np / 12), r && r.u.adults > 1)}</p>${r && !r.u.dep ? npTable(r) : ''}${depNote(r)}${sources('np')}`,
      nhi: r => `<h4>${t('comp.nhi')}</h4><p>${t('f.tip.ee', !r || r.u.adults > 1 || r.u.kids > 0)}</p>${r && !r.u.dep ? `<table>${nhiTable(r.u)}</table>` : ''}${depNote(r)}${sources('nhi', 'wards')}`,
      bt: r => `<h4>${t('comp.bt')}</h4><p>${t('f.tip.bt', pct(P.fl.bt, 0), eur(P.fl.btFree))}</p>${r ? `<table>${tot(`${pct(P.fl.bt, 0)} × ${eur(r.parts.bt / P.fl.bt)}`, r.parts.bt)}</table>` : ''}${sources('bizTax')}`,
      blue: r => `<h4>${t('bd.blue')}</h4><p>${t('f.tip.blue', s.fl)}</p>${sources('blue')}`,
      basic: r => `<h4>${t('bd.basic')}</h4><p>${t('tip.basic')}</p>${r ? `<p><b>${eur(r.tax.hh.me.basic)}</b></p>` : ''}${sources('basic', 'reform')}`,
      taxable: r => `<h4>${t('bd.taxableJp')}</h4><p>${t('f.tip.taxable')}${r ? ` <b>${eur(r.tax.hh.me.taxable)}</b>` : ''}</p>`,
      net: r => `<h4>${t('f.yourNetSalary')}</h4><p>${t('f.tip.net')}${r ? ` <b>${eur(r.net)}</b>` : ''}</p>`,
      yours: r => `<h4>${t('tip.yoursH')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? ` <b>${eur(r.net - r.parts.vat)}</b> (${pct((r.net - r.parts.vat) / r.cost)})` : ''}</p>`,
    };
    return { tipBuilders, ministerTips, freelanceTips };
  }

  function breakdown(r) {
    const p = r.parts, me = r.tax.hh.me, d = r.u, min = r.regime === 'minister';
    const ben = Math.abs(p.ben) > .5 ? [{ op: p.ben < 0 ? '+' : '−', k: 'ben', label: t('comp.ben'), v: Math.abs(p.ben), tax: p.ben }] : [];
    if (r.regime === 'freelance') return [
      { op: '', k: 'gross', label: t('f.basis.gross'), v: r.G },
      { op: '−', k: 'bt', label: t('comp.bt'), v: p.bt, tax: p.bt },
      { op: '−', k: 'np', label: t('comp.np'), v: p.np, tax: p.np },
      { op: '−', k: 'nhi', label: t('comp.nhi'), v: p.nhi, tax: p.nhi },
      { op: '', k: 'blue', label: t('bd.blue'), v: d.blue, cls: 'sub' },
      { op: '', k: 'basic', label: t('bd.basic'), v: me.basic, cls: 'sub' },
      { op: '=', k: 'taxable', label: t('bd.taxableJp'), v: me.taxable, cls: 'sub' },
      { op: '−', k: 'ir', label: t('comp.ir'), v: p.ir, tax: p.ir },
      { op: '−', k: 'res', label: t('comp.res'), v: p.res, tax: p.res },
      ...ben,
      { op: '=', k: 'net', label: t('f.yourNetSalary'), v: r.net, cls: 'tot' },
    ];
    const L = [{ op: '', k: 'gross', label: t(min ? 'bd.minGross' : 'bd.gross'), v: r.G }];
    if (!r.diet) L.push({ op: '+', k: 'er', label: t('comp.er'), v: p.er, tax: p.er, cls: 'sub' });
    L.push(
      { op: '=', k: 'cost', label: t(min ? 'bd.stateCost' : 'bd.cost'), v: r.cost, cls: 'tot' },
      { op: '', k: 'gross', label: t(min ? 'bd.minGross' : 'bd.gross'), v: r.G },
      { op: '−', k: r.diet ? 'np' : 'pen', label: t(r.diet ? 'comp.np' : 'comp.pen'), v: r.diet ? p.np : p.pen, tax: r.diet ? p.np : p.pen },
      { op: '−', k: r.diet ? 'nhi' : 'ee', label: t(r.diet ? 'comp.nhi' : 'comp.ee'), v: r.diet ? p.nhi : p.ee, tax: r.diet ? p.nhi : p.ee },
      { op: '', k: 'empDed', label: t('bd.empDed'), v: r.G - d.inc, cls: 'sub' },
      { op: '', k: 'basic', label: t('bd.basic'), v: me.basic, cls: 'sub' },
      { op: '=', k: 'taxable', label: t('bd.taxableJp'), v: me.taxable, cls: 'sub' },
      { op: '−', k: 'ir', label: t('comp.ir'), v: p.ir, tax: p.ir },
      { op: '−', k: 'res', label: t('comp.res'), v: p.res, tax: p.res },
      ...ben,
      { op: '=', k: 'net', label: t('bd.net'), v: r.net, cls: 'tot' },
    );
    return L;
  }

  function zones(x) {
    const s = x.s, M = x.months(), env = x.env(), fl = s.regime === 'freelance', br = P.brackets;
    const run = m => compute(m * M, s, env);
    const next = m => { const a = run(Math.max(1, m)), b = run(Math.max(1, m) + 15000); return 1 - (b.net - a.net) / (b.cost - a.cost); };
    const at = test => test(run(1)) ? null : x.firstMonthly(m => test(run(m)));
    const me = r => r.tax.hh.me;
    const point = (k, kind, test, ...args) => {
      const m = at(test), before = m && next(m - 22500), shift = m && next(m + 2250) - before;
      const seen = m && (kind === 'cliff' ? next(m - 7500) - before : kind === 'relief' ? -shift : shift);
      return seen >= .02 && { k, kind, band: [m, m], args };
    };
    const range = (k, from, to, ...args) => { const a = at(from), b = at(to); return b && { k, kind: 'trap', band: [a || 0, b], args }; };
    const bracket = i => point('br' + Math.round(br[i][1] * 100), 'step', r => me(r).taxable > br[i - 1][0], pct(br[i - 1][1], 0), pct(br[i][1], 0), eur(br[i - 1][0]));
    const br20 = bracket(2), cliff = at(r => r.u.inc > P.basic[0][0]), same = br20 && cliff && Math.abs(br20.band[0] - cliff) < 3000;
    const partner = env.partner && env.partner.G || 0, help = r => r.ben.now, two = partner > 0;
    const live = s.pa && s.sh ? at(r => help(r).sh <= 0) : null, hidden = z => z && live > 15000 && z.kind !== 'cliff' && z.band[1] <= live;
    const wall = partner >= P.wall && !(live >= P.wall / M) ? P.wall / M : null, just = wall && run(wall + 1), before = wall && run(wall - 1).net;
    const cra = s.pa && s.household !== 'joint' && s.children > 0, craEnd = cra && at(r => help(r).cra.v <= 0), craLost = craEnd && help(run(craEnd - 1)).cra.v;
    const q = P.nhi, c = P.solo, claimed = r => r.tax.hh.claim === 'them', b = P.basic, top = b.at(-2)[0];
    return [
      live > 15000 && { k: 'sh', kind: 'trap', band: [P.sh.keep * 12 / M, live], args: [eur(P.sh.keep), pct(P.sh.rate, 0), two] },
      cra && !(live >= craEnd) && range('cra', r => help(r).cra.inc > help(r).cra.limit, r => help(r).cra.v <= 0, eur(P.cra.full + (s.children - 1) * P.cra.more), s.children),
      cra && !(live >= craEnd) && { k: 'craEnd', kind: 'cliff', band: [craEnd, craEnd], args: [eur(craLost), s.children] },
      wall && { k: fl ? 'wallFl' : 'wall', kind: 'cliff', band: [wall, wall], args: [eur(P.wall), eur((before - just.net) / 12), x.fmtM(x.firstMonthly(m => run(m).net >= before, wall + 1), 1000) + x.perUnit(), eur(MIN_WAGE / 2)] },
      fl && range('floor', () => false, r => r.net > 1, eur(P.np / 12)),
      fl && !wall && range('nhiCut', r => r.u.inc > q.free, r => !r.u.nhi.cut, eur(q.free), eur(q.med.per + q.sup.per)),
      point('resStart', 'step', r => me(r).taxableR > 0 && !me(r).exempt, pct(P.res.rate, 0)),
      point('itStart', 'step', r => me(r).taxable > 0, pct(br[0][1], 0), eur(b[0][1])),
      env.partner && env.partner.G > 0 && claimed(run(1)) && range('lostClaim', r => r.u.inc > P.spouse.steps[0], r => !claimed(r), eur(P.spouse.it.ded[tier(env.partner.inc)]), eur(P.spouse.steps[0]), eur(P.spouse.steps.at(-1))),
      fl && point('bizTax', 'step', r => r.parts.bt > 0, pct(P.fl.bt, 0), eur(P.fl.btFree)),
      !same && br20,
      ...[1, 4, 5, 6].map(bracket),
      point('basic', 'cliff', r => r.u.inc > b[0][0], eur(b[0][0]), eur(b[0][1]), eur(b[1][1]), same && pct(br[2][1], 0)),
      !fl && point('dedCap', 'step', r => r.G > 8500000, eur(8500000), eur(1950000), eur(b[1][1] - b[2][1])),
      !(s.household === 'joint') && s.children > 0 && point('solo', 'cliff', r => r.u.inc > c.top, eur(c.top), eur(c.it), eur(c.res)),
      !fl && point('penCap', 'relief', r => r.u.m > P.si.penCap, eur(P.si.penCap)),
      !fl && point('healthCap', 'relief', r => r.u.m > P.si.healthCap, eur(P.si.healthCap)),
      fl && { k: 'nhiCap', kind: 'relief', band: [at(r => r.u.nhi.med >= q.med.cap), at(r => r.u.nhi.sup >= q.sup.cap)], args: [eur(q.med.cap + q.sup.cap)] },
      s.household === 'joint' && env.partner.inc <= P.spouse.it.limit && range('ownTop', r => r.u.inc > 9000000, r => r.u.inc > P.spouse.it.top, eur(P.spouse.it.ded[0]), eur(9000000), eur(P.spouse.it.top)),
      range('noBasic', r => r.u.inc > b[2][0], r => r.u.inc > top, eur(b[2][1]), eur(b[2][0]), eur(top)),
    ].filter(z => z && (z.k === 'sh' || !hidden(z)));
  }

  // Social benefits a month on 1 January 2027, for the compare page and the map: see `social` in add_country.md.
  const SOCIAL = {
    minIncome: { name: '生活保護 (seikatsu hogo)', single: 77220, couple: 124720, couple2: 206200, housing: 'separate', housingSingle: P.sh.rent[0], from: '2026-10', src: ['https://www.mhlw.go.jp/content/001152601.pdf', 'https://www.mhlw.go.jp/content/12002000/001662704.pdf'] },
    unemployment: { name: '雇用保険 基本手当 (kihon teate)', rate: 63, base: 'gross', rateLater: null, laterFrom: null, min: 76860, max: 248100, atMedian: 188310, months: 6, needMonths: 6, needWithin: 12, from: '2026-08', src: ['https://www.mhlw.go.jp/content/11607000/001729233.pdf', 'https://jsite.mhlw.go.jp/tokyo-roudoukyoku/content/contents/002758635.pdf'] },
    child: { name: '児童手当 (jidō teate)', one: 10000, two: 20000, tested: false, until: 18, from: '2024-10', src: ['https://www.cfa.go.jp/policies/kokoseido/jidouteate/annai'] },
    leave: { motherWeeks: 14, motherPay: 67, fatherWeeks: 4, fatherPay: 80, sharedWeeks: 92, sharedPay: 59, from: '2025-04', src: ['https://www.kyoukaikenpo.or.jp/assets/GUIDEBOOK2601Re.pdf', 'https://www.mhlw.go.jp/content/11900000/001599643.pdf'], fatherReserved: 52 },
    sick: { pay: 60, waitDays: 3, employerWeeks: 0, maxWeeks: 78, from: '2026-01', src: ['https://www.kyoukaikenpo.or.jp/assets/GUIDEBOOK2601Re.pdf'] },
    pension: { ageMen: 65, ageWomen: 65, floor: 76880, minFull: 70608, from: '2026-10', src: ['https://www.nenkin.go.jp/oshirase/taisetu/kojin/2026/202604/0401.html', 'https://www.nenkin.go.jp/service/jukyu/roureinenkin/jukyu-yoken/20150401-01.html', 'https://www.mhlw.go.jp/content/12002000/001662704.pdf'] },
    health: { kind: 'insurance' },
    // No recent official source confirms these.
    unsure: ['minIncome.couple', 'minIncome.couple2'],
  };

  return {
    social: SOCIAL,
    benParts: r => { const f = d => d && { cra: d.cra ? d.cra.v : 0, sh: d.sh }; return { ben: r.ben && r.ben.now && [f(r.ben.now), f(r.ben.wo), 12, { cra: t('ben.cra'), sh: t('ben.sh') }] }; },
    GAPS: ['basicReform', 'next', 'insRates', 'bonusSplit', 'minWage', 'census', 'termEnd', 'dietNhi', 'dietAllow', 'flNhi', 'flNp', 'flBiz', 'flVat', 'flCompany', 'soloCredit', 'wall', 'cra', 'sh', 'shOut', 'nursery', 'check', 'notIncl'],
    P, SRC, REF_WAGES, POLITICIANS, ROW_DEFS, COMP_KEYS, COMP_COLORS, BASE_TIP,
    currency: 'JPY', nextStep: 15000,
    regions: [], sizes: AGES, minRoles: MIN_ROLES, factors: [12, 14, 16], factorDigits: 0, vatStandard: 10,
    benefits: ['ben'], options: [{ key: 'sh' }],
    features: { pa: true },
    state: { salary: 300000, factor: 14, minRole: 'pm', commune: '13', region: '', local: 9.85, vatRate: 10, size: 'u40', pa: true, sh: false },
    urlFields: {
      months: ['factor', 'num', [12, 14, 16]], age: ['size', 'str', AGES],
      pref: ['commune', 'str'], kenpo: ['local', 'num'], role: ['minRole', 'str', MIN_ROLES],
      benefits: ['pa', 'bool'], assistance: ['sh', 'bool'],
    },
    local: { label: 'kenpoLabel', tip: 'kenpoRule', digits: 2, step: .01, range: list => list.length ? [Math.min(...list.map(c => c.rate)), Math.max(...list.map(c => c.rate))] : [9.2, 10.6], notDue: () => false, hideInMinister: true },
    parseCommunes: list => list.map(([name, rate, sub, id]) => ({ name, rate, region: '', sub, id })),
    communeLabel: c => c.name,
    communeTag: c => `${num(c.rate, 2)}%`,
    communeHint: c => t('kenpoHint', num(c.rate, 2) + '%'),
    minSalary: role => GOV[role],
    env: s => ({ partner: employee(pos(s.partnerGross), s), partnerDep: employee(pos(s.partnerGross), s, true) }),
    compute,
    own: (p, plain, env) => ({ net: computeDiet(p.lo, plain, env).net + P.dietAllow, allow: P.dietAllow }),
    segLabels: { ben: 'benLost' }, recvLabels: { ben: 'benReceived' },
    polNote: () => 'polNote.diet',
    polTipNote: p => 'polTipNote.' + p.key,
    polSrc: p => t('src.pol.' + p.key),
    polNoteLink: 'dietPay',
    refKeys: ['er', 'ee', 'empDed', 'ir', 'res', 'couple', 'ben', 'fl', 'vat', 'minister', 'notIncl'],
    tips, breakdown, zones,
    freelance: { kinds: ['blue', 'white'], keepSizes: true, noCommune: ['blue', 'white'], taxKeys: ['bt'], src: { blue: ['blue', 'nhi', 'np', 'bizTax'], white: ['nhi', 'np', 'bizTax'] } },
  };
};
