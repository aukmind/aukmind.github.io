// Australian salary rules for income year 2026-27 (1 July 2026 to 30 June 2027). Loaded by ../index.html?country=au.
window.TAX_COUNTRY = ({ t, eur, eur2, num, pct, int, vr, esc, link, sources }) => {
  const INF = Infinity;
  const REGIONS = ['nsw', 'vic', 'qld', 'wa', 'sa', 'tas', 'act', 'nt'];
  const SIZES = ['small', 'large'];
  const MIN_ROLES = ['assistant', 'minister', 'cabinet', 'pm'];

  const P = {
    brackets: [[18200, 0], [45000, .15], [135000, .30], [190000, .37], [INF, .45]],
    deduction: 1000,
    lito: { max: 700, full: 37500, mid: 45000, midAmt: 325, end: 66667, r1: .05, r2: .015 },
    // Set for 2025-26 and later years; the May 2027 budget usually raises them for 2026-27.
    ml: { rate: .02, phase: .10, single: 28011, family: 47238, child: 4338 },
    mls: { single: [105000, 123000, 164000], family: [210000, 246000, 328000], child: 1500, rates: [.01, .0125, .015] },
    sg: { rate: .12, cap: 270830, tax: .15, div293: 250000, listo: { max: 500, min: 10, income: 37000 } },
    // Small business offset: share of the tax on business income, up to a maximum.
    sbo: { rate: .16, max: 1000, turnover: 5e6 },
    gstFrom: 75000,
    // Family Tax Benefit per year (fortnightly rate × 365/14). Part A per child under 13, Part B per family.
    ftb: {
      a: { max: 235.48 * 365 / 14, base: 75.60 * 365 / 14, supp: 970.90, suppTo: 80000, t1: 69131, t2: 123078, r1: .2, r2: .3 },
      b: { young: 200.34 * 365 / 14, old: 139.86 * 365 / 14, supp: 478.15, primary: 124327, second: 7154, r: .2 },
    },
    // Income support per fortnight, highest rates from 20 September 2026: JobSeeker, or Parenting Payment for the parent at home and for single parents.
    is: {
      jsp: 833.70, couple: 763, pps: 1087.20, free: 150, mid: 256, r1: .5, r2: .6,
      partnerFree: 1440, ppsFree: 232.60, ppsKid: 24.60, ppsRate: .4,
      ra: { single: 223.80, couple: 211 },
    },
    // Rent Assistance inside Family Tax Benefit Part A, per fortnight: 1 or 2 children, 3 or more.
    ftbRent: [263.06, 297.36],
    // Tax offsets for people on those payments: beneficiaries, then single parents (pensioner offset), with their own Medicare levy thresholds.
    bto: { rate: .15, from: 6000 }, sapto: { max: 2230, from: 36033, rate: .125, single: 44268, family: 61623 },
    // Child Care Subsidy: hourly cap at a centre, share paid for the eldest under 6, and for the younger ones up to `end`.
    ccs: { cap: 15.19, hours: 30 * 52, top: .90, from: 88520, step: 5000, more: { top: .95, from: 146437, mid: .80, from2: 270727, low: .50, step: 3000, end: 370727 } },
    // Rate for an employer above the threshold and any phase-out, below the big-payroll surcharges.
    ptax: { nsw: .0545, vic: .0485, qld: .0475, wa: .055, sa: .0495, tas: .061, act: .0675, nt: .055 },
    ptaxThr: { nsw: 1200000, vic: 1000000, qld: 1300000, wa: 1000000, sa: 1500000, tas: 1250000, act: 1750000, nt: 2500000 },
    mpSuper: .154,
    minWageHour: 26.44,
  };

  const REF_WAGES = [
    { key: 'min', m: 1004.90 * 52 / 12, year: 2026, color: '--w-min' },
    { key: 'med', m: 1425 * 52 / 12, year: 2025, color: '--w-med' },
    { key: 'avg', m: 2083.70 * 52 / 12, year: 2026, color: '--w-avg' },
  ];

  // Base salary of the 2026 determination plus the percentage for the office; only parliamentary offices round up to $10.
  const BASE = 239270;
  const office = p => Math.round(BASE * (1 + p)), seat = p => BASE + Math.ceil(BASE * p / 10) * 10;
  const GOV = { pm: office(1.6), dpm: office(1.05), treasurer: office(.875), cabinet: office(.725), minister: office(.575), assistant: office(.25), opp: seat(.85), speaker: seat(.75), mp: BASE };
  const DOC_MP = 'https://www.remtribunal.gov.au/sites/default/files/2026-08/RT%20Members%20of%20Parliament%20determination%202026.PDF';
  const DOC_MIN = 'https://www.remtribunal.gov.au/sites/default/files/2026-08/2026%20Report%20on%20Ministerial%20Salaries_0.pdf';
  const stat = (key, icon) => ({ kind: 'stat', key, icon, regime: key, lo: GOV[key], hi: GOV[key], url: ['mp', 'opp', 'speaker'].includes(key) ? DOC_MP : DOC_MIN });
  const POLITICIANS = [
    stat('pm', '⭐'), stat('dpm', '🎖️'), stat('treasurer', '💰'), stat('opp', '📣'), stat('cabinet', '💼'),
    stat('speaker', '🔔'), stat('minister', '📎'), stat('assistant', '🖇️'), stat('mp', '🏛️'),
    { kind: 'gov', name: 'Michele Bullock', role: 'rba', lo: 1015012, hi: 1223465, url: 'https://www.abc.net.au/news/2026-10-16/rba-governor-million-dollar-salary-annual-report-2026/107274072' },
    { kind: 'corp', name: 'Ellie Sweeney', role: 'nbn', lo: 2500000, hi: 3430000, url: 'https://www.themandarin.com.au/320219-nbn-co-boss-gets-million-dollar-pay-rise/' },
  ];

  const SRC = {
    is: 'https://www.cfs.com.au/Firsttech-App/Social-security/Allowances',
    pps: 'https://www.servicesaustralia.gov.au/income-and-assets-tests-for-parenting-payment',
    isRates: 'https://www.dss.gov.au/system/files/documents/2026-08/rates-list-20-september-2026.pdf',
    rentAssist: 'https://www.servicesaustralia.gov.au/how-much-rent-assistance-you-can-get',
    ftbExempt: 'https://guides.dss.gov.au/family-assistance-guide/6/4/2/20',
    ccs: 'https://guides.dss.gov.au/family-assistance-guide/3/5/1',
    lihcc: 'https://www.cfs.com.au/Firsttech-App/Social-security/Health-Cards',
    rates: 'https://taxsummaries.pwc.com/australia/individual/taxes-on-personal-income',
    lito: 'https://www.ato.gov.au/individuals-and-families/income-deductions-offsets-and-records/tax-offsets/low-income-tax-offset',
    other: 'https://taxsummaries.pwc.com/australia/individual/other-taxes',
    ded: 'https://www.ato.gov.au/individuals-and-families/income-deductions-offsets-and-records/deductions-you-can-claim/work-related-deductions/standard-deduction-for-work-related-expenses',
    ml: 'https://www.ato.gov.au/individuals-and-families/medicare-and-private-health-insurance/medicare-levy/medicare-levy-reduction/medicare-levy-reduction-family-income',
    mls: 'https://www.ato.gov.au/individuals-and-families/medicare-and-private-health-insurance/medicare-levy-surcharge/medicare-levy-surcharge-income-thresholds-and-rates',
    super: 'https://www.ato.gov.au/tax-rates-and-codes/key-superannuation-rates-and-thresholds/contributions-caps',
    listo: 'https://www.ato.gov.au/about-ato/new-legislation/in-detail/superannuation/low-income-superannuation-tax-offset-listo',
    ftb: 'https://www.dss.gov.au/system/files/documents/2026-05/rates-list-1-july-2026.pdf',
    ftbTest: 'https://www.nestwise.net.au/guides/family-tax-benefit-part-b',
    sbo: 'https://www.ato.gov.au/individuals-and-families/your-tax-return/instructions-to-complete-your-tax-return/mytax-instructions/2026/tax-offsets/small-business-income-tax-offset',
    flCheck: 'https://ozfinancehub.com.au/tools/income-tax/sole-trader-tax-calculator',
    flGuide: 'https://australiantaxcalculator.com/sole-trader-tax-calculator/',
    mpSuper: 'https://www.finance.gov.au/government/superannuation/parliamentary-superannuation/parliamentary-salaries',
    states: 'https://www.valont.com.au/insights/payroll-tax-thresholds-by-state-2026-27',
    next: 'https://treasury.gov.au/policy-topics/taxation/budget2026-27',
    nsw: 'https://www.revenue.nsw.gov.au/taxes-duties-levies-royalties/payroll-tax/lodge-and-pay-returns/thresholds-and-rates',
    vic: 'https://www.sro.vic.gov.au/about-us/rates-and-statistics/current-rates/payroll-tax-current-rates',
    qld: 'https://qro.qld.gov.au/payroll-tax/calculate/rates-thresholds/',
    wa: 'https://www.wa.gov.au/organisation/department-of-finance/payroll-tax',
    sa: 'https://www.revenuesa.sa.gov.au/payrolltax',
    tas: 'https://www.sro.tas.gov.au/payroll-tax',
    act: 'https://www.revenue.act.gov.au/payroll-tax',
    nt: 'https://treasury.nt.gov.au/dtf/territory-revenue-office/payroll-tax',
    minWage: 'https://www.fairwork.gov.au/about-us/workplace-laws/annual-wage-review/annual-wage-review-2026',
    awe: 'https://www.abs.gov.au/statistics/labour/earnings-and-working-conditions/average-weekly-earnings-australia/latest-release',
    ee: 'https://www.abs.gov.au/statistics/labour/earnings-and-working-conditions/employee-earnings/latest-release',
    mpPay: DOC_MP,
    minPay: DOC_MIN,
  };

  const progressive = (x, br) => {
    let tot = 0, lo = 0;
    for (const [hi, r] of br) { if (x > lo) tot += (Math.min(x, hi) - lo) * r; lo = hi; }
    return tot;
  };

  function litoOf(TI) {
    const l = P.lito;
    if (TI <= l.full) return l.max;
    if (TI <= l.mid) return l.max - l.r1 * (TI - l.full);
    return Math.max(0, l.midAmt - l.r2 * (TI - l.mid));
  }

  // One person's income tax: brackets on taxable income, minus the offsets (it can't go below zero).
  function personTax(G, business) {
    const ded = business ? 0 : Math.min(P.deduction, Math.max(0, G));
    const TI = Math.max(0, G - ded);
    const gross = progressive(TI, P.brackets), lito = Math.min(gross, litoOf(TI));
    const sbo = business && G < P.sbo.turnover ? Math.min(gross - lito, P.sbo.max, P.sbo.rate * gross) : 0;
    return { G, ded, TI, gross, lito, sbo, it: gross - lito - sbo };
  }

  const NOBODY = personTax(0);
  const mlAlone = (TI, from = P.ml.single) => TI <= from ? 0 : Math.min(P.ml.rate * TI, P.ml.phase * (TI - from));

  // A family's reduction is split by income; what one partner can't use goes to the other.
  function medicare(incs, family, kids, pens = false) {
    const own = incs.map(TI => mlAlone(TI, pens ? P.sapto.single : P.ml.single));
    if (!family) return { each: own, total: own[0], thr: null };
    const m = P.ml, F = incs.reduce((a, b) => a + b, 0), thr = (pens ? P.sapto.family : m.family) + kids * m.child;
    if (F <= thr) return { each: own.map(() => 0), total: 0, thr, F };
    const red = Math.max(0, m.rate * thr - (m.phase - m.rate) * (F - thr));
    const left = own.map((v, i) => v - red * incs[i] / F), spare = left.reduce((a, v) => a + Math.max(0, -v), 0);
    const each = left.map(v => Math.max(0, v - spare));
    return { each, total: each.reduce((a, b) => a + b, 0), thr, F };
  }

  // Everyone pays the tier rate on their own income; a family is tiered on combined income. Nothing below the levy threshold.
  function surcharge(incs, family, kids) {
    const m = P.mls, F = incs.reduce((a, b) => a + b, 0);
    const lim = family ? m.family.map(v => v + Math.max(0, kids - 1) * m.child) : m.single;
    const tier = lim.filter(v => (family ? F : incs[0]) > v).length;
    const rate = tier ? m.rates[tier - 1] : 0;
    const each = incs.map(x => x > P.ml.single ? rate * x : 0);
    return { each, total: each.reduce((a, b) => a + b, 0), rate, lim, tier };
  }

  function superOf(G, TI, rate = P.sg.rate, cap = P.sg.cap) {
    const sg = rate * Math.min(G, cap), q = P.sg;
    const ctax = q.tax * sg;
    const listo = TI <= q.listo.income ? Math.max(q.listo.min, Math.min(q.listo.max, ctax)) : 0;
    const div293 = q.tax * Math.min(sg, Math.max(0, TI + sg - q.div293));
    return { sg, ctax, listo: Math.min(listo, ctax), div293, stax: ctax - Math.min(listo, ctax) + div293 };
  }

  // Your share of household levies = the household with your pay minus the household without it.
  function levies(me, s, env, cover) {
    const couple = s.household === 'joint', kids = s.children, family = couple || kids > 0;
    const pTI = couple ? env.partner.TI : 0;
    const incs = couple ? [me.TI, pTI] : [me.TI];
    const ml = medicare(incs, family, kids), mlWo = couple ? medicare([0, pTI], true, kids) : null;
    const mls = cover ? null : surcharge(incs, family, kids), mlsWo = !cover && couple ? surcharge([0, pTI], true, kids) : null;
    return {
      ml, mlWo, mls, mlsWo,
      mlYou: ml.total - (mlWo ? mlWo.total : 0),
      mlsYou: mls ? mls.total - (mlsWo ? mlsWo.total : 0) : 0,
    };
  }

  // Family Tax Benefit for a year: children are 5 to 12, or under 5 for `young` of them. No income test on Part A while a parent gets income support.
  function ftbOf(incs, kids, young, rent, exempt) {
    if (!kids) return { a: 0, b: 0, total: 0 };
    const A = P.ftb.a, B = P.ftb.b, F = incs.reduce((x, y) => x + y, 0), hi = Math.max(...incs), lo = Math.min(...incs);
    const t1 = exempt ? INF : A.t1, over2 = exempt ? 0 : A.r2 * Math.max(0, F - A.t2);
    const max = kids * (A.max + (F <= A.suppTo ? A.supp : 0)) + rent - A.r1 * Math.max(0, Math.min(F, A.t2) - t1) - over2;
    const a = Math.max(0, max, kids * A.base - over2);
    const full = (young ? B.young : B.old) + B.supp;
    const b = hi > B.primary ? 0 : incs.length > 1 ? Math.max(0, full - B.r * Math.max(0, lo - B.second)) : full;
    return { a, b, total: a + b };
  }
  const rentInA = (s, kids) => s.renter && kids ? P.ftbRent[kids > 2 ? 1 : 0] * 365 / 14 : 0;

  // Rent help paid on top of JobSeeker, per home and fortnight; with children it comes through Part A.
  const rentInPay = s => !s.renter || s.children ? 0 : P.is.ra[s.household === 'joint' ? 'couple' : 'single'];

  // Yearly income support of each adult, from what each earns.
  function supportOf(pays, s) {
    const q = P.is, f = pays.map(G => G / 26), ra = rentInPay(s);
    const taper = i => q.r1 * Math.max(0, Math.min(i, q.mid) - q.free) + q.r2 * Math.max(0, i - q.mid);
    const one = (i, rent) => Math.max(0, q.couple + rent - taper(f[i]) - q.r2 * Math.max(0, f[1 - i] - q.partnerFree));
    if (f.length === 2) {
      // Partners share the rent help if both are paid, otherwise one gets it all.
      const both = [one(0, ra / 2), one(1, ra / 2)], half = both[0] > 0 && both[1] > 0;
      return f.map((v, i) => half ? both[i] : one(i, ra)).map(v => ({ amt: 26 * v, taxed: 26 * Math.max(0, v - (half ? ra / 2 : ra)) }));
    }
    const v = s.children ? q.pps - q.ppsRate * Math.max(0, f[0] - q.ppsFree - q.ppsKid * (s.children - 1)) : q.jsp + ra - taper(f[0]);
    return [{ amt: 26 * Math.max(0, v), taxed: 26 * Math.max(0, v - ra) }];
  }

  // Income tax a person owes once income support is added to the pay.
  function taxWith(u, p, single) {
    const TI = u.TI + p, gross = progressive(TI, P.brackets), q = P.sapto;
    const off = !p ? 0 : single ? Math.max(0, q.max - q.rate * Math.max(0, TI - q.from)) : P.bto.rate * Math.max(0, p - P.bto.from);
    return { it: Math.max(0, gross - litoOf(TI) - u.sbo - off), pens: single && off > 0 };
  }

  // The part of the daycare bill the subsidy stops paying because the family earns more; a low-income family loses nothing.
  function careOf(F, s) {
    const c = P.ccs, m = c.more, n = s.care ? Math.min(s.under3 || 0, s.children) : 0;
    if (!n) return { lost: 0, r1: 0, r2: 0, fee: 0 };
    const down = (top, from, step) => top - .01 * Math.max(0, F - from) / step;
    const r1 = Math.max(0, down(c.top, c.from, c.step));
    const r2 = F >= m.end ? r1 : Math.max(r1, m.low, F <= m.from2 ? Math.max(m.mid, down(m.top, m.from, m.step)) : down(m.mid, m.from2, m.step));
    const fee = c.cap * c.hours;
    return { lost: fee * (c.top - r1 + (n - 1) * (m.top - r2)), r1, r2: n > 1 ? r2 : 0, fee };
  }

  // Everything a home gets in a year, and the extra tax its income support costs it.
  function helpFor(people, s) {
    const kids = s.children, single = people.length === 1, sup = supportOf(people.map(u => u.G), s);
    const incs = people.map((u, i) => u.TI + sup[i].taxed), F = incs.reduce((a, b) => a + b, 0), paid = sup.reduce((a, p) => a + p.amt, 0);
    const tw = people.map((u, i) => taxWith(u, sup[i].taxed, single && kids > 0)), family = !single || kids > 0;
    const tax = !paid ? 0 : tw.reduce((a, v, i) => a + v.it - people[i].it, 0)
      + medicare(incs, family, kids, tw.some(v => v.pens)).total - medicare(people.map(u => u.TI), family, kids).total;
    return { sup, paid, tax, ben: paid - tax, incs, F, ftb: ftbOf(incs, kids, Math.min(s.under3 || 0, kids), rentInA(s, kids), paid > 0), care: careOf(F, s) };
  }

  // Your share = the home with your pay minus the home without it. With no other pay, what it would get if nobody worked isn't taken away by the job.
  function benefitShare(u, s, env) {
    if (!s.pa) return { ben: 0, ftb: 0, care: 0, hh: null, wo: null };
    const pu = s.household === 'joint' ? env.partner : null;
    const hh = helpFor(pu ? [u, pu] : [u], s), wo = pu && pu.G > 0 ? helpFor([NOBODY, pu], s) : null;
    return { hh, wo, ben: hh.ben - (wo ? wo.ben : 0), ftb: hh.ftb.total - (wo ? wo.ftb.total : 0), care: (wo ? wo.care.lost : 0) - hh.care.lost };
  }

  const vatOf = (net, s) => s.vat ? Math.max(0, net) * s.vatRate / (100 + s.vatRate) : 0;

  function computeOffice(G, s, env, role) {
    const u = { ...personTax(G), role };
    const lv = levies(u, s, env, true);
    const sup = superOf(G, u.TI, P.mpSuper, INF);
    const net = G - u.it - lv.mlYou;
    return { G, cost: G + sup.sg, net, u, lv, sup, help: benefitShare(u, { ...s, pa: false }, env), ptax: 0, regime: 'minister',
      parts: { ptax: 0, stax: sup.stax, ml: lv.mlYou, mls: 0, it: u.it, ben: 0, ftb: 0, care: 0, super: sup.sg - sup.stax, vat: vatOf(net, s) } };
  }

  function computeFreelance(G, s, env) {
    const u = { ...personTax(G, true), m: G / 12 };
    const lv = levies(u, s, env, !s.cadre), help = benefitShare(u, s, env);
    const net = G - u.it - lv.mlYou - lv.mlsYou + help.ben + help.ftb + help.care;
    return { G, cost: G, net, u, lv, help, sup: { sg: 0, ctax: 0, listo: 0, div293: 0, stax: 0 }, ptax: 0, regime: 'freelance',
      parts: { ptax: 0, stax: 0, ml: lv.mlYou, mls: lv.mlsYou, it: u.it, ben: -help.ben, ftb: -help.ftb, care: -help.care, super: 0, vat: vatOf(net, s) } };
  }

  function compute(G, s, env) {
    if (s.regime === 'minister') return computeOffice(G, s, env, s.minRole);
    if (s.regime === 'freelance') return computeFreelance(G, s, env);
    const u = personTax(G);
    u.m = G / s.factor;
    const lv = levies(u, s, env, !s.cadre);
    const sup = superOf(G, u.TI);
    const ptax = s.size === 'large' ? P.ptax[s.region] * (G + sup.sg) : 0;
    const help = benefitShare(u, s, env);
    const net = G - u.it - lv.mlYou - lv.mlsYou + help.ben + help.ftb + help.care;
    return { G, cost: G + sup.sg + ptax, net, u, lv, sup, help, ptax,
      parts: { ptax, stax: sup.stax, ml: lv.mlYou, mls: lv.mlsYou, it: u.it, ben: -help.ben, ftb: -help.ftb, care: -help.care, super: sup.sg - sup.stax, vat: vatOf(net, s) } };
  }

  // Super goes into your own fund, so it's shown but never counted as tax; the fund's contributions tax is.
  const COMP_KEYS = ['ptax', 'stax', 'ml', 'mls', 'it', 'ben', 'ftb', 'care', 'super', 'vat'];
  const COMP_COLORS = { ptax: 'var(--k-reg)', stax: 'var(--k-bbsz)', ml: 'var(--k-ee)', mls: 'var(--k-csg)', it: 'var(--k-ir)', ben: 'var(--k-com)', ftb: 'var(--k-pa)', care: 'var(--k-er)', super: 'var(--k-vm)', vat: 'var(--k-vat)' };
  const ROW_DEFS = [
    { key: 'full', color: 'var(--c-full)', set: ['ptax', 'stax', 'ml', 'mls', 'it', 'ben', 'ftb', 'care', 'vat'], base: 'cost' },
    { key: 'work', color: 'var(--c-work)', set: ['ptax', 'stax', 'ml', 'mls', 'it', 'ben', 'ftb', 'care'], base: 'cost' },
    { key: 'employee', color: 'var(--c-emp)', set: ['ml', 'mls', 'it', 'ben', 'ftb', 'care'], base: 'G' },
  ];
  const BASE_TIP = { cost: 'cost', G: 'gross' };

  // Rent per fortnight from which Rent Assistance for families is at its maximum.
  const rentNeeded = s => (s.household === 'joint' ? 306.60 : 207.34) + P.ftbRent[s.children > 2 ? 1 : 0] / .75;

  function tips(x) {
    const s = x.s;
    const row = (label, v) => `<tr><td>${label}</td><td>${eur(v)}</td></tr>`;
    const tot = (label, v) => `<tr class="t"><td>${label}</td><td>${eur(v)}</td></tr>`;
    const itRows = u => {
      let lo = 0;
      const br = P.brackets.map(([hi, r]) => {
        const a = Math.max(0, Math.min(u.TI, hi) - lo), out = a > 0 && r > 0 ? row(`${eur(lo)} – ${hi === INF ? '…' : eur(hi)} × ${pct(r, 0)}`, a * r) : '';
        lo = hi; return out;
      }).join('');
      return `${row(t(s.regime === 'freelance' ? 'f.basis.gross' : 'bd.gross'), u.G)}${u.ded ? row('− ' + t('bd.ded'), -u.ded) : ''}${row('= ' + t('bd.ti'), u.TI)}${br}
        ${u.lito > 0 ? row('− ' + t('bd.lito'), -u.lito) : ''}${u.sbo > 0 ? row('− ' + t('bd.sbo'), -u.sbo) : ''}${tot(t('comp.it'), u.it)}`;
    };
    const supTable = r => `<table>
      ${row(t(r.regime === 'minister' ? 'tip.mpSuper' : 'bd.sg'), r.sup.sg)}
      ${row('− ' + t('tip.ctax'), -r.sup.ctax)}
      ${r.sup.listo ? row('+ ' + t('tip.listo'), r.sup.listo) : ''}
      ${r.sup.div293 ? row('− ' + t('tip.div293'), -r.sup.div293) : ''}
      ${tot(t('tip.superNet'), r.sup.sg - r.sup.stax)}</table>`;
    const mlTable = r => {
      const l = r.lv.ml;
      return `<table>${row(t('bd.ti'), r.u.TI)}
        ${row(t('tip.mlAlone'), mlAlone(r.u.TI))}
        ${l.thr != null ? row(t('tip.mlFamily', eur(l.thr)), l.each[0]) : ''}
        ${r.lv.mlWo ? `${tot(t('tip.hh'), l.total)}${row('− ' + t('tip.hhWithout'), -r.lv.mlWo.total)}` : ''}
        ${tot(t('tip.yours'), r.parts.ml)}</table>`;
    };
    const shareRows = (r, wo, mine) => r.help.wo ? `${row('− ' + t('tip.withoutPay'), -wo)}${tot(t('tip.yourShare'), mine)}` : '';
    const ministerTips = {
      gross: r => `<h4>${t('bd.minGross')}</h4><p>${t('tip.minGross')}</p>${r ? `<table>
        ${row(t('tip.minBase'), BASE)}${row(t('tip.minOffice'), r.G - BASE)}${tot(t('total'), r.G)}</table>` : ''}${sources('mpPay', 'minPay')}`,
      cost: () => `<h4>${t('bd.stateCost')}</h4><p>${t('tip.stateCost')}</p>`,
      ptax: () => `<h4>${t('comp.ptax')}</h4><p>${t('tip.minPtax')}</p>`,
      mls: () => `<h4>${t('comp.mls')}</h4><p>${t('tip.minMls')}</p>`,
      super: r => `<h4>${t('comp.super')}</h4><p>${t('tip.minSuper')}</p>${r ? supTable(r) : ''}${sources('mpSuper')}`,
    };
    const tipBuilders = {
      ministerRules: () => `<h4>${t('ministerOn')}</h4><p>${t('tip.ministerRules')}</p>${sources('mpPay', 'minPay', 'mpSuper')}`,
      factor12: () => `<h4>${t('tip.monthsPaid', 12)}</h4><p>${t('tip.f12')}</p>`,
      cadre: () => `<h4>${t('comp.mls')}</h4><p>${t('tip.cadre')}</p>${sources('mls')}`,
      joint: () => `<h4>${t('tip.jointH')}</h4><p>${t('tip.joint')}</p>${sources('ml', 'mls', 'ftbTest')}`,
      reg: () => `<h4>${t('region')}</h4><p>${t('tip.reg')}</p>${sources(...REGIONS)}`,
      size: () => `<h4>${t('employerSize')}</h4><p>${t('tip.size', eur(P.ptaxThr[s.region]))}</p>${sources(s.region)}`,
      gross: r => `<h4>${t('bd.gross')}</h4><p>${r ? t('tip.grossCalc', eur2(r.u.m), s.factor, eur(r.G)) : ''} ${t('tip.gross')}</p>`,
      cost: r => {
        if (!r) return `<h4>${t('tip.costH')}</h4><p>${t('tip.costShort')}</p>`;
        return `<h4>${t('bd.cost')}</h4><table>${row(t('bd.gross'), r.G)}${row(t('bd.sg'), r.sup.sg)}${r.ptax ? row(t('comp.ptax'), r.ptax) : ''}${tot(t('tip.costH'), r.cost)}</table>
          <p class="m">${t('tip.costM')}</p>`;
      },
      ptax: r => `<h4>${t('comp.ptax')}</h4><p>${t('tip.ptax', t('region.' + s.region), pct(P.ptax[s.region], 2), eur(P.ptaxThr[s.region]))}</p>
        ${r && r.ptax ? `<p>${pct(P.ptax[s.region], 2)} × (${eur(r.G)} + ${eur(r.sup.sg)}) = <b>${eur(r.ptax)}</b></p>` : `<p>${t('tip.ptaxSmall')}</p>`}
        <p class="m">${t('tip.ptaxM')}</p>${sources(s.region, 'states')}`,
      super: r => `<h4>${t('comp.super')}</h4><p>${t('tip.super', eur(P.sg.cap))}</p>${r ? supTable(r) : ''}${sources('super')}`,
      sg: r => tipBuilders.super(r),
      stax: r => `<h4>${t('comp.stax')}</h4><p>${t('tip.stax', eur(P.sg.listo.income), eur(P.sg.div293))}</p>${r ? supTable(r) : ''}${sources('listo', 'super')}`,
      ml: r => `<h4>${t('comp.ml')}</h4><p>${t('tip.ml', eur(P.ml.single), eur(P.ml.single * 1.25), eur(P.ml.family), eur(P.ml.child))}</p>${r ? mlTable(r) : ''}${sources('ml', 'other')}`,
      mls: r => {
        const m = r && r.lv.mls;
        return `<h4>${t('comp.mls')}</h4><p>${t('tip.mls', eur(P.mls.single[0]), eur(P.mls.family[0]))}</p>${m ? `<table>
          <tr><td>${t('tip.mlsTier')}</td><td>${pct(m.rate, 2)}</td></tr>
          ${row(`${pct(m.rate, 2)} × ${eur(r.u.TI)}`, m.each[0])}
          ${r.lv.mlsWo ? `${tot(t('tip.hh'), m.total)}${row('− ' + t('tip.hhWithout'), -r.lv.mlsWo.total)}` : ''}
          ${tot(t('tip.yours'), r.parts.mls)}</table>` : `<p>${t('tip.mlsCovered')}</p>`}${sources('mls')}`;
      },
      it: r => r ? `<h4>${t('comp.it')}</h4><p class="m">${t('tip.itM')}</p><table>${itRows(r.u)}</table>${sources('rates', 'lito', 'ded')}`
        : `<h4>${t('comp.it')}</h4><p>${t('tip.itShort')}</p>${sources('rates')}`,
      ded: () => `<h4>${t('bd.ded')}</h4><p>${t('tip.ded')}</p>${sources('ded')}`,
      ti: r => `<h4>${t('bd.ti')}</h4><p>${t('tip.ti')}${r ? ` <b>${eur(r.u.TI)}</b>` : ''}</p>`,
      lito: r => `<h4>${t('bd.lito')}</h4><p>${t('tip.lito')}</p>${r ? `<p><b>${eur(r.u.lito)}</b></p>` : ''}${sources('lito')}`,
      paToggle: () => `<h4>${t('includePa')}</h4><p>${t('tip.paToggle')}</p>${sources('is', 'pps', 'ftb', 'ftbExempt')}`,
      renter: () => `<h4>${t('opt.renter')}</h4><p>${t('tip.renter', eur((s.children ? rentNeeded(s) : s.household === 'joint' ? 537.13 : 456.20) * 26 / 12))}</p>${sources('rentAssist')}`,
      care: r => {
        const h = r && r.help && r.help.hh, c = h && h.care;
        return `<h4>${t('comp.care')}</h4><p>${t('tip.care', eur2(P.ccs.cap), P.ccs.hours / 52)}</p>${c && c.fee ? `<table>
          <tr><td>${t('tip.careFirst')}</td><td>${pct(c.r1, 0)}</td></tr>${c.r2 ? `<tr><td>${t('tip.careNext')}</td><td>${pct(c.r2, 0)}</td></tr>` : ''}
          ${row(t('tip.careLost'), c.lost)}${shareRows(r, r.help.wo && r.help.wo.care.lost, -r.help.care)}</table>` : ''}${sources('ccs')}`;
      },
      ben: r => {
        const h = r && r.help && r.help.hh, o = h && r.help.wo;
        return `<h4>${t('comp.ben')}</h4><p>${t('tip.ben')}</p>${h ? `<table>
          ${row(t(s.household === 'joint' ? 'tip.benYou' : s.children ? 'tip.benPps' : 'tip.benJsp'), h.sup[0].amt)}${h.sup[1] ? row(t('tip.benThem'), h.sup[1].amt) : ''}
          ${row('− ' + t('tip.benTax'), -h.tax)}${tot(t('tip.withPay'), h.ben)}${shareRows(r, o && o.ben, r.help.ben)}</table>` : ''}
          <p class="m">${t('tip.benM')}</p>${sources('is', 'pps', 'isRates')}`;
      },
      ftb: r => {
        const h = r && r.help && r.help.hh, o = h && r.help.wo;
        return `<h4>${t('comp.ftb')}</h4><p>${t('tip.ftb')}</p>${h && s.children ? `<table>
          ${row(t('tip.ftbA'), h.ftb.a)}${row(t('tip.ftbB'), h.ftb.b)}${tot(t('tip.withPay'), h.ftb.total)}${shareRows(r, o && o.ftb.total, r.help.ftb)}</table>` : ''}
          <p class="m">${t('tip.ftbM')}</p>${sources('ftb', 'ftbTest', 'ftbExempt', 'rentAssist')}`;
      },
      vat: r => `<h4>${t('tip.vatH')}</h4>
        <p>${t('tip.vat1', vr(s.vatRate) + '%', eur(100), eur(100 + s.vatRate, 2), eur(s.vatRate, 2))}</p>
        <p>${t('tip.vat2', vr(s.vatRate), vr(100 + s.vatRate), pct(x.vatShare(), 2))}</p>
        ${r ? `<p>${t('tip.vat3', eur(r.net), pct(x.vatShare(), 2), eur(r.parts.vat))}</p>` : ''}
        <p class="m">${t('tip.vatM')}</p>${sources('other')}`,
      net: r => `<h4>${t('bd.net')}</h4><p>${t('tip.net', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('yourNetPay')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? t('tip.yoursCalc', eur(r.net - r.parts.vat), pct((r.net - r.parts.vat) / r.cost)) : ''}</p>`,
    };
    const freelanceTips = {
      cost: () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.tip.gross', eur(P.gstFrom))}</p>${sources('flGuide')}`,
      gross: () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.tip.gross', eur(P.gstFrom))}</p>${sources('flGuide')}`,
      super: () => `<h4>${t('bd.noSuper')}</h4><p>${t('f.tip.super')}</p>${sources('flGuide')}`,
      ti: r => `<h4>${t('bd.ti')}</h4><p>${t('f.tip.ti')}${r ? ` <b>${eur(r.u.TI)}</b>` : ''}</p>${sources('ded')}`,
      it: r => `<h4>${t('comp.it')}</h4><p>${t('f.tip.it')}</p>${r ? `<table>${itRows(r.u)}</table>` : ''}${sources('rates', 'lito', 'sbo')}`,
      sbo: r => `<h4>${t('bd.sbo')}</h4><p>${t('f.tip.sbo', vr(P.sbo.rate * 100) + '%', eur(P.sbo.max))}</p>${r ? `<p><b>${eur(r.u.sbo)}</b></p>` : ''}${sources('sbo', 'flCheck')}`,
      net: r => `<h4>${t('f.yourNetSalary')}</h4><p>${t('f.tip.net')}${r ? ` <b>${eur(r.net)}</b>` : ''}</p>`,
      yours: r => `<h4>${t('tip.yoursH')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? ` <b>${eur(r.net - r.parts.vat)}</b> (${pct((r.net - r.parts.vat) / r.cost)})` : ''}</p>`,
    };
    return { tipBuilders, ministerTips, freelanceTips };
  }

  function breakdown(r) {
    const benefitLines = () => ['ben', 'ftb', 'care'].filter(k => Math.abs(r.parts[k]) > .5).map(k => ({ op: r.parts[k] < 0 ? '+' : '−', k, label: t('comp.' + k), v: Math.abs(r.parts[k]), tax: r.parts[k] }));
    const p = r.parts, u = r.u, min = r.regime === 'minister';
    if (r.regime === 'freelance') return [
      { op: '', k: 'gross', label: t('f.basis.gross'), v: r.G },
      { op: '', k: 'super', label: t('bd.noSuper'), v: 0, cls: 'sub' },
      { op: '', k: 'ti', label: t('bd.ti'), v: u.TI, cls: 'sub' },
      { op: '−', k: 'it', label: t('comp.it'), v: p.it, tax: p.it },
      { op: '', k: 'sbo', label: t('bd.sboOf'), v: u.sbo, cls: 'sub' },
      { op: '−', k: 'ml', label: t('comp.ml'), v: p.ml, tax: p.ml },
      p.mls > .5 && { op: '−', k: 'mls', label: t('comp.mls'), v: p.mls, tax: p.mls },
      ...benefitLines(),
      { op: '=', k: 'net', label: t('f.yourNetSalary'), v: r.net, cls: 'tot' },
    ].filter(Boolean);
    const L = [
      { op: '', k: 'gross', label: t(min ? 'bd.minGross' : 'bd.gross'), v: r.G },
      { op: '+', k: 'super', label: t(min ? 'tip.mpSuper' : 'bd.sg'), v: r.sup.sg, cls: 'sub' },
      { op: '', k: 'stax', label: t('bd.stax'), v: p.stax, tax: p.stax, cls: 'sub' },
    ];
    if (r.ptax) L.push({ op: '+', k: 'ptax', label: t('comp.ptax'), v: r.ptax, tax: r.ptax, cls: 'sub' });
    L.push(
      { op: '=', k: 'cost', label: t(min ? 'bd.stateCost' : 'bd.cost'), v: r.cost, cls: 'tot' },
      { op: '', k: 'gross', label: t(min ? 'bd.minGross' : 'bd.gross'), v: r.G },
      { op: '−', k: 'ded', label: t('bd.ded'), v: u.ded, cls: 'sub' },
      { op: '=', k: 'ti', label: t('bd.ti'), v: u.TI, cls: 'sub' },
      { op: '−', k: 'it', label: t('comp.it'), v: p.it, tax: p.it },
      { op: '−', k: 'ml', label: t('comp.ml'), v: p.ml, tax: p.ml },
    );
    if (p.mls > .5) L.push({ op: '−', k: 'mls', label: t('comp.mls'), v: p.mls, tax: p.mls });
    L.push(...benefitLines());
    L.push({ op: '=', k: 'net', label: t('bd.net'), v: r.net, cls: 'tot' });
    return L;
  }

  function zones(x) {
    const s = x.s, fl = s.regime === 'freelance', d = fl ? 0 : P.deduction, couple = s.household === 'joint', kids = s.children;
    const partner = couple ? x.env().partner : null, p = couple ? partner.TI : 0, family = couple || kids > 0, months = x.months();
    // Taxable income of the zone, back to monthly pay.
    const at = TI => (Math.max(0, TI) + d) / months;
    const point = (k, kind, TI, args) => TI > 0 && { k, kind, band: [at(TI), at(TI)], args };
    const range = (k, a, b, args) => b > Math.max(0, a) && { k, kind: 'trap', band: [a > 0 ? at(a) : 0, at(b)], args };
    // The same with income support counted in, which the income tests and the tax do: `own` for you alone, `fam` for the family.
    const help = G => { const u = personTax(G, fl); return { u, h: helpFor(partner ? [u, partner] : [u], s) }; };
    const own = G => s.pa ? help(G).h.incs[0] : personTax(G, fl).TI, fam = G => s.pa ? help(G).h.F : personTax(G, fl).TI + p;
    const reach = test => {
      if (test(0)) return 0;
      let lo = 0, hi = 3e6;
      for (let i = 0; i < 45; i++) { const mid = (lo + hi) / 2; if (test(mid)) hi = mid; else lo = mid; }
      return hi / months;
    };
    const ownAt = v => reach(G => own(G) >= v), famAt = v => reach(G => fam(G) >= v);
    const famLevy = G => {
      if (!s.pa) return medicare(partner ? [personTax(G, fl).TI, p] : [personTax(G, fl).TI], true, kids).total;
      const { u, h } = help(G);
      return medicare(h.incs, true, kids, !couple && taxWith(u, h.sup[0].taxed, true).pens).total;
    };
    const spot = (k, kind, m, args) => m > 0 && { k, kind, band: [m, m], args };
    const band = (k, m0, m1, args) => m1 > m0 && { k, kind: 'trap', band: [m0, m1], args };
    const payEnd = s.pa ? reach(G => !help(G).h.paid) : 0;
    const taxFrom = reach(G => s.pa ? taxWith(help(G).u, help(G).h.sup[0].taxed, !couple && kids > 0).it > 0 : personTax(G, fl).it > 0);
    const br = P.brackets.map(b => b[0]), rate = i => vr(P.brackets[i][1] * 100) + '%', pc = v => vr(v * 100) + '%';
    const Z = [
      spot('taxStart', 'step', taxFrom, [eur(br[0]), rate(1), eur(P.lito.max), fl, taxFrom < payEnd]),
      ownAt(P.lito.full) > taxFrom + 50 && (!s.pa || !help(0).h.sup[0].amt) && spot('lito', 'step', ownAt(P.lito.full), [eur(P.lito.max), eur(P.lito.full)]),
      spot('b30', 'step', ownAt(br[1]), [rate(1), rate(2), eur(br[1]), eur(P.lito.end)]),
      point('b37', 'step', br[2], [rate(2), rate(3), eur(br[2])]),
      point('b45', 'step', br[3], [rate(3), rate(4), eur(br[3])]),
    ];

    const m = P.ml, full = m.phase / (m.phase - m.rate), thr = m.family + kids * m.child;
    if (family && full * thr - p > m.single) Z.push(band('mlFam', famAt(thr) && Math.max(famAt(thr), reach(G => famLevy(G) > famLevy(0) + 1)), Math.max(famAt(full * thr), p > 0 ? ownAt(full * m.single) : 0), [eur(thr), pc(m.phase), pc(m.rate), p > 0]));
    else {
      const z = band('ml', ownAt(m.single), ownAt(full * m.single), [eur(m.single), pc(m.phase), pc(m.rate)]);
      // Part B losses end right where this starts: the rate isn't a peak there.
      Z.push(z && s.pa && kids && p > P.ftb.b.second ? { ...z, kind: 'step' } : z);
    }

    if (s.cadre) {
      const S = P.mls, lim = family ? S.family.map(v => v + Math.max(0, kids - 1) * S.child) : S.single;
      lim.forEach((v, i) => Z.push(point('mls' + (i + 1), 'cliff', v - p, [eur(v), pc(S.rates[i]), i ? pc(S.rates[i - 1]) : '', family])));
      if (lim[0] - p < m.single) Z.push(point('mlsOwn', 'cliff', m.single, [eur(m.single), pc(S.rates[lim.filter(v => p + m.single > v).length - 1])]));
    }

    if (fl) Z.push(point('sbo', 'step', br[1] + (P.sbo.max / P.sbo.rate - progressive(br[1], P.brackets)) / P.brackets[2][1], [pc(P.sbo.rate), eur(P.sbo.max)]));
    else {
      const q = P.sg, div = (q.div293 - q.rate * d) / (1 + q.rate);
      Z.push(point('listo', 'cliff', q.listo.income, [eur(q.listo.income), eur(q.listo.max)]),
        range('div293', div, q.div293, [eur(q.div293), pc(q.tax)]),
        point('sgCap', 'step', q.cap - d, [eur(q.cap), pc(q.rate)]));
    }

    if (s.pa) {
      const q = P.is, ra = rentInPay(s), m = f => f * 26 / months, two = a => (a > (q.mid - q.free) * q.r1 ? q.mid + (a - (q.mid - q.free) * q.r1) / q.r2 : q.free + a / q.r1);
      if (!couple && kids) {
        const free = q.ppsFree + q.ppsKid * (kids - 1);
        Z.push(band('pps', m(free), m(free + q.pps / q.ppsRate), [eur2(q.pps), pc(q.ppsRate), eur(m(free))]));
      } else if (!couple) Z.push(band('jsp', m(q.free), m(two(q.jsp + ra)), [eur2(q.jsp), eur2(ra), eur(m(q.free)), pc(q.r1), pc(q.r2), eur(m(q.mid))]));
      else {
        const sup = G => help(G).h.sup, end = i => reach(G => !sup(G)[i].amt), [mine, theirs] = sup(0).map(v => v.amt / 26);
        Z.push(mine > 0 && band('jspYou', m(q.free), end(0), [eur2(mine), pc(q.r2), eur(m(q.mid))]),
          theirs > 0 && band('jspThem', m(q.partnerFree), end(1), [eur2(theirs), pc(q.r2), partner.G > 0]));
      }
    }

    if (s.pa && kids) {
      const A = P.ftb.a, B = P.ftb.b, rent = rentInA(s, kids), floor = A.t1 + (kids * (A.max - A.base) + rent) / A.r1;
      const nil = A.t2 + Math.max(kids * A.base, kids * A.max + rent - A.r1 * (A.t2 - A.t1)) / A.r2;
      const cut = B.second + ((Math.min(s.under3 || 0, kids) ? B.young : B.old) + B.supp) / B.r;
      const from = Math.max(famAt(A.t1), payEnd), jump = payEnd > 0 && Math.min(A.r1 * Math.max(0, fam(payEnd * months) - A.t1), kids * (A.max - A.base) + rent);
      Z.push(jump > 300 && spot('payEnd', 'cliff', payEnd, [eur(A.t1), eur(jump), couple]),
        couple && !partner.G && spot('bFull', 'step', reach(G => help(G).h.incs[1] <= B.second), [eur(B.second), pc(B.r)]),
        band('ftbA', from, famAt(Math.min(floor, A.t2)), [eur(A.t1), pc(A.r1), couple, from === payEnd]),
        spot('ftbSupp', 'cliff', famAt(A.suppTo), [eur(A.suppTo), eur(kids * A.supp)]),
        band('ftbA2', famAt(A.t2), famAt(nil), [eur(A.t2), pc(A.r2), eur(nil)]),
        p < cut && point('ftbCliff', 'cliff', B.primary, [eur(B.primary), eur(ftbOf(couple ? [B.primary, p] : [B.primary], kids, s.under3, 0).b)]),
        p > B.second && p <= B.primary && band('ftbB', ownAt(B.second), ownAt(Math.min(cut, p)), [eur(B.second), pc(B.r)]));
      const c = P.ccs, young = s.care ? Math.min(s.under3 || 0, kids) : 0;
      if (young) Z.push(band('care', famAt(c.from), famAt(c.from + 100 * c.top * c.step), [eur(c.from), pc(c.top), eur(c.step)]));
      if (young > 1) Z.push(band('careMore', famAt(c.more.from), famAt(c.more.from + 100 * (c.more.top - c.more.mid) * c.more.step), [eur(c.more.from), pc(c.more.top), pc(c.more.mid), eur(c.more.step)]),
        band('careLow', famAt(c.more.from2), famAt(c.more.from2 + 100 * (c.more.mid - c.more.low) * c.more.step), [eur(c.more.from2), pc(c.more.mid), pc(c.more.low), eur(c.more.step)]),
        spot('careEnd', 'cliff', famAt(c.more.end), [eur(c.more.end), eur((young - 1) * (careOf(c.more.end - 1, s).r2 - careOf(c.more.end, s).r1) * careOf(0, s).fee)]));
    }
    return Z;
  }

  // Social benefits a month on 1 January 2027, for the compare page and the map: see `social` in add_country.md.
  const SOCIAL = {
    minIncome: { name: 'JobSeeker Payment', single: 1806.35, couple: P.is.couple * 52 / 12, couple2: P.is.couple * 52 / 12, housing: 'separate', housingSingle: 484.9, from: '2026-09', src: ['https://www.dss.gov.au/system/files/documents/2026-08/rates-list-20-september-2026.pdf', 'https://www.servicesaustralia.gov.au/who-can-get-jobseeker-payment', 'https://www.servicesaustralia.gov.au/sites/default/files/2026-09/co029-2609.pdf'] },
    unemployment: { name: null, rate: 0, base: 'flat', rateLater: null, laterFrom: null, min: null, max: null, atMedian: 0, months: 0, needMonths: 0, needWithin: 0, from: '2026-09', src: ['https://www.servicesaustralia.gov.au/who-can-get-jobseeker-payment', 'https://www.dss.gov.au/system/files/documents/2026-08/rates-list-20-september-2026.pdf'] },
    child: { name: 'Family Tax Benefit A + B', one: 853.41, two: 1445.93, tested: true, until: 16, from: '2026-07', src: ['https://www.dss.gov.au/system/files/documents/2026-05/rates-list-1-july-2026.pdf', 'https://www.servicesaustralia.gov.au/income-test-for-family-tax-benefit-part', 'https://www.servicesaustralia.gov.au/income-test-for-family-tax-benefit-part-b', 'https://www.servicesaustralia.gov.au/sites/default/files/2026-07/fa088-2607en-f.pdf', 'https://www.servicesaustralia.gov.au/sites/default/files/2026-09/co029-2609.pdf'] },
    leave: { motherWeeks: 0, motherPay: 0, fatherWeeks: 0, fatherPay: 0, sharedWeeks: 26, sharedPay: 70.5, fatherReserved: 4, from: '2026-07', src: ['https://www.servicesaustralia.gov.au/how-much-parental-leave-pay-you-can-get', 'https://www.servicesaustralia.gov.au/sites/default/files/2026-06/factsheet-parental-leave-pay.pdf'] },
    sick: { pay: 46, waitDays: 0, employerWeeks: 2, maxWeeks: 2, from: '2026-07', src: ['https://www.fairwork.gov.au/leave/sick-and-carers-leave/paid-sick-and-carers-leave', 'https://www.servicesaustralia.gov.au/who-can-get-jobseeker-payment'] },
    pension: { ageMen: 67, ageWomen: 67, floor: 2681.68, minFull: null, from: '2026-09', src: ['https://www.dss.gov.au/system/files/documents/2026-08/rates-list-20-september-2026.pdf', 'https://www.servicesaustralia.gov.au/how-much-age-pension-you-can-get', 'https://www.servicesaustralia.gov.au/who-can-get-age-pension', 'https://www.servicesaustralia.gov.au/sites/default/files/2026-09/co029-2609.pdf'] },
    health: { kind: 'tax' },
    // No recent official source confirms these.
    unsure: [],
  };

  return {
    social: SOCIAL,
    GAPS: ['noCheck', 'ml', 'next', 'freelance', 'psi', 'ben', 'benTax', 'ftb', 'care', 'cards', 'ftbShare', 'ptax', 'ptaxFlat', 'mpSuper', 'office', 'mpCover', 'ceo', 'median', 'notIncl'],
    P, SRC, REF_WAGES, POLITICIANS, ROW_DEFS, COMP_KEYS, COMP_COLORS, BASE_TIP,
    currency: 'AUD', nextStep: 150,
    regions: REGIONS, sizes: SIZES, minRoles: MIN_ROLES, factors: [12], factorDigits: 0, vatStandard: 10,
    features: { cadre: true, under3: true, pa: true },
    benefits: ['ben', 'ftb', 'care'],
    options: [{ key: 'renter' }, { key: 'care', show: s => s.children > 0 && s.under3 > 0 }],
    state: { salary: 7500, factor: 12, minRole: 'cabinet', cadre: false, pa: true, renter: true, care: false, under3: 0, commune: '', region: 'nsw', local: 0, vatRate: 10, size: 'large' },
    urlFields: { benefits: ['pa', 'bool'], renter: ['renter', 'bool'], care: ['care', 'bool'], nocover: ['cadre', 'bool'], u5: ['under3', 'num'], state: ['region', 'str', REGIONS], size: ['size', 'str', SIZES], role: ['minRole', 'str', MIN_ROLES] },
    communes: false,
    local: null,
    parseCommunes: () => [], communeLabel: () => '', communeTag: () => '', communeHint: () => '',
    partsHint: x => x.s.children > 0 ? t(x.s.household === 'joint' ? 'partsHint.couple' : 'partsHint.single') : '',
    minSalary: role => GOV[role],
    env: s => ({ partner: personTax(Math.max(0, Number(s.partnerGross) || 0)) }),
    compute,
    own: (p, plain, env) => ({ net: computeOffice(p.lo, plain, env, p.regime).net, allow: 0 }),
    polNote: p => 'polNote.' + (p.role ? 'boss' : p.regime === 'mp' ? 'member' : 'office'),
    polTipNote: p => 'polTipNote.' + (p.role || p.key),
    polSrc: p => t('src.pol.' + (p.role || (['mp', 'opp', 'speaker'].includes(p.key) ? 'mp' : 'office'))),
    polNoteLink: 'mpPay',
    segLabels: { ben: 'benLost', ftb: 'ftbLost', care: 'careLost' }, recvLabels: { ben: 'benReceived', ftb: 'ftbReceived' },
    refKeys: ['it', 'ml', 'mls', 'super', 'ptax', 'ben', 'ftb', 'care', 'fl', 'vat', 'minister', 'notIncl'],
    tips, breakdown, zones,
    freelance: { kinds: ['sole'], noCommune: ['sole'], src: { sole: ['sbo', 'rates', 'flGuide'] } },
  };
};
