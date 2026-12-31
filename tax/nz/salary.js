// New Zealand salary rules for the 2026-27 tax year (1 April 2026 to 31 March 2027). Loaded by ../index.html?country=nz.
window.TAX_COUNTRY = ({ t, eur, eur2, num, pct, int, vr, esc, link, sources }) => {
  const INF = Infinity;
  // The four rent areas of the Accommodation Supplement, from cheapest to dearest.
  const RENTS = ['none', 'low', 'mid', 'high', 'top'];
  const MIN_ROLES = ['pus', 'outside', 'cabinet', 'dpm', 'pm'];

  const P = {
    brackets: [[15600, .105], [53500, .175], [78100, .30], [180000, .33], [INF, .39]],
    acc: { rate: .0175, max: 156641 },
    // Sole trader: ACC bills at least the full-time minimum. Work levy for computer services (CU 78340) + Working Safer levy, before GST.
    self: { min: 50501, work: .0002, safer: .0008 },
    ietc: { from: 24000, full: 66000, to: 70000, amount: 520, taper: .13 },
    ks: { ee: .035, er: .035, gov: .25, govMax: 260.72, govTo: 180000 },
    // ESCT bands on salary + gross employer contributions; one flat rate on the whole contribution.
    esct: [[18720, .105], [64200, .175], [93720, .30], [216000, .33], [INF, .39]],
    wff: { ftc1: 7921, ftc2: 6454, iwtc: 7670, iwtcExtra: 780, from: 44900, rate: .275 },
    best: { amount: 4041, from: 79000, rate: .21 },
    // Tops up family pay after income tax, from a minimum number of hours a week (one parent, two parents).
    mftc: { to: 36604, hours: [20, 30] },
    // Main benefits per week after tax, and what each dollar of pay before tax takes off.
    ben: { single: 372.55, couple: 633.94, family: 669.40, sole: 521.52, free: 160, rate: .7, soleTo: 250, soleRate: .3 },
    // Accommodation Supplement per week: rent you carry yourself, family pay where it starts to shrink, highest amount per area.
    as: {
      share: .7, rate: .25,
      single: { entry: 93, from: 693, max: { low: 70, mid: 80, high: 105, top: 165 } },
      couple: { entry: 158, from: 1066, max: { low: 80, mid: 105, high: 155, top: 235 } },
      sole1: { entry: 168, from: 906, max: { low: 80, mid: 105, high: 155, top: 235 } },
      sole2: { entry: 168, from: 906, max: { low: 120, mid: 160, high: 220, top: 305 } },
      family: { entry: 205, from: 1117, max: { low: 120, mid: 160, high: 220, top: 305 } },
    },
    // Childcare Subsidy: rate per hour and child, and the weekly family pay where it steps down (1, 2, 3+ children).
    care: { hours: 30, rates: [6.72, 5.36, 3.75, 2.09, 0], steps: [[1131, 2060, 2232, 2404], [1301, 2370, 2557, 2748], [1457, 2644, 2868, 3091]] },
  };
  const MIN_HOUR = 23.95;
  const MIN_M = MIN_HOUR * 40 * 52 / 12;

  // Monthly gross, full-time: minimum wage at 40 h/week, HLFS full-time median hourly × 40 h, QES average weekly earnings per FTE.
  const REF_WAGES = [
    { key: 'min', m: MIN_M, year: 2026, color: '--w-min' },
    { key: 'med', m: 38.00 * 40 * 52 / 12, year: 2026, color: '--w-med' },
    { key: 'avg', m: 1743 * 52 / 12, year: 2026, color: '--w-avg' },
  ];

  // Salaries from 1 July 2026 until polling day (Parliamentary Salaries and Allowances Determination 2024, schedule (d)).
  const PAY = { pm: 520500, dpm: 369800, cabinet: 327100, outside: 276000, pus: 214800, mp: 181200 };
  const DOC_PAY = 'https://www.remauthority.govt.nz/assets/Uploads/review-of-mps-salaries-and-allowances-2023-24.pdf';
  const POLITICIANS = [
    { kind: 'stat', key: 'pm', icon: '⭐', regime: 'pm', lo: PAY.pm, hi: PAY.pm, url: DOC_PAY },
    { kind: 'stat', key: 'dpm', icon: '🥈', regime: 'dpm', lo: PAY.dpm, hi: PAY.dpm, url: DOC_PAY },
    { kind: 'stat', key: 'cabinet', icon: '💼', regime: 'cabinet', lo: PAY.cabinet, hi: PAY.cabinet, url: DOC_PAY },
    { kind: 'stat', key: 'outside', icon: '📎', regime: 'outside', lo: PAY.outside, hi: PAY.outside, url: DOC_PAY },
    { kind: 'stat', key: 'pus', icon: '🖇️', regime: 'pus', lo: PAY.pus, hi: PAY.pus, url: DOC_PAY },
    { kind: 'stat', key: 'mp', icon: '🏛️', regime: 'mp', lo: PAY.mp, hi: PAY.mp, url: DOC_PAY },
  ];

  const SRC = {
    benRates: 'https://www.workandincome.govt.nz/products/benefit-rates/benefit-rates-april-2026',
    benTest: 'https://www.workandincome.govt.nz/map/deskfile/income-abatements-and-exemptions/main-benefits-income-abatement-thresholds/main-benefits-income-abatement-thresholds-current.html',
    asMax: 'https://www.workandincome.govt.nz/products/a-z-benefits/accommodation-supplement',
    asCut: 'https://www.workandincome.govt.nz/map/deskfile/extra-help-information/accommodation-supplement-tables/income-cut-out-points-for-non-beneficiaries-curren.html',
    asHow: 'https://www.msd.govt.nz/documents/about-msd-and-our-work/publications-resources/official-information-responses/2024/january/18012024-information-used-to-calculate-accommodation-supplements.pdf',
    mftc: 'https://ird.govt.nz/working-for-families/types/minimum-family-tax-credit',
    boost: 'https://www.ird.govt.nz/familyboost/how-much-familyboost-can-you-claim',
    rates: 'https://www.ird.govt.nz/income-tax/income-tax-for-individuals/tax-codes-and-tax-rates-for-individuals/tax-rates-for-individuals',
    paye: 'https://www.ird.govt.nz/-/media/project/ir/home/documents/forms-and-guides/ir300---ir399/ir341/ir341-apr-2026.pdf',
    ietc: 'https://www.ird.govt.nz/income-tax/income-tax-for-individuals/individual-tax-credits/independent-earner-tax-credit-ietc',
    ks: 'https://www.ird.govt.nz/kiwisaver/kiwisaver-individuals/growing-my-kiwisaver-account/employee-contributions-to-kiwisaver',
    esct: 'https://www.ird.govt.nz/employing-staff/deductions-from-income/employer-superannuation-contriibution-tax-esct',
    pwc: 'https://taxsummaries.pwc.com/new-zealand/individual/other-taxes',
    ftc: 'https://www.ird.govt.nz/working-for-families/types/family-tax-credit',
    iwtc: 'https://www.ird.govt.nz/working-for-families/types/in-work-tax-credit',
    best: 'https://www.ird.govt.nz/working-for-families/types/best-start',
    accLevy: 'https://www.ird.govt.nz/acclevy',
    accWork: 'https://www.legislation.govt.nz/regulation/public/2025/0017/latest/whole.html',
    accGuide: 'https://www.acc.co.nz/assets/business/Levy-Guidebook-2026-2027.pdf',
    flCheck: 'https://www.quotehub.co.nz/blog/acc-levy-self-employed-nz',
    ir3b: 'https://www.ird.govt.nz/-/media/project/ir/home/documents/forms-and-guides/ir1---ir99/ir3b/ir3b-2026.pdf',
    petrol: 'https://www.ird.govt.nz/in-work-tax-credit-increase',
    minWage: 'https://www.employment.govt.nz/pay-and-hours/pay-and-wages/minimum-wage/minimum-wage-rates-and-types',
    hlfs: 'https://www.stats.govt.nz/information-releases/labour-market-statistics-income-june-2026-quarter/',
    qes: 'https://www.stats.govt.nz/information-releases/labour-market-statistics-september-2026-quarter/',
    pay: DOC_PAY,
    remAuth: 'https://www.remauthority.govt.nz/members-of-parliament/members-of-parliament-remuneration',
  };

  const slices = (x, br) => {
    const out = []; let lo = 0;
    for (const [hi, r] of br) { if (x > lo) out.push({ from: lo, to: Math.min(x, hi), r, amt: (Math.min(x, hi) - lo) * r }); lo = hi; }
    return out;
  };
  const incomeTax = G => slices(G, P.brackets).reduce((a, b) => a + b.amt, 0);
  const accLevy = G => P.acc.rate * Math.min(G, P.acc.max);
  const ietcOf = I => I < P.ietc.from ? 0 : Math.max(0, P.ietc.amount - P.ietc.taper * Math.max(0, I - P.ietc.full));
  const esctRate = base => P.esct.find(([hi]) => base <= hi)[1];

  function kiwiSaver(G, on) {
    if (!on || G <= 0) return { ee: 0, er: 0, esct: 0, rate: 0, gov: 0 };
    const ee = P.ks.ee * G, er = P.ks.er * G, rate = esctRate(G + er);
    const gov = G > P.ks.govTo ? 0 : Math.min(P.ks.govMax, P.ks.gov * ee);
    return { ee, er, esct: rate * er, rate, gov };
  }

  // Working for Families for the year: family tax credit + in-work tax credit, minus 27.5% of family income above $44,900.
  // Best Start for children under 3 has its own threshold and rate.
  function wffOf(famInc, kids, working, babies = 0) {
    if (kids <= 0) return { total: 0, ftc: 0, iwtc: 0, ab: 0, best: 0, famInc };
    const ftc = P.wff.ftc1 + P.wff.ftc2 * (kids - 1);
    const iwtc = working ? P.wff.iwtc + P.wff.iwtcExtra * Math.max(0, kids - 3) : 0;
    const ab = Math.min(ftc + iwtc, P.wff.rate * Math.max(0, famInc - P.wff.from));
    const best = Math.max(0, P.best.amount * Math.min(babies, kids) - P.best.rate * Math.max(0, famInc - P.best.from));
    return { total: ftc + iwtc - ab + best, ftc, iwtc, ab, best, famInc };
  }

  const asKind = (couple, kids) => couple ? (kids ? 'family' : 'couple') : kids > 1 ? 'sole2' : kids ? 'sole1' : 'single';
  // The rent at which the area's highest amount is reached.
  const rentFor = (kind, rent) => P.as[kind].entry + P.as[kind].max[rent] / P.as.share;

  // Benefit pay is taxed with the job's pay: what that adds for one person, from the amount after tax.
  function extraTax(pay, net) {
    let lo = net, hi = 2 * net + 1;
    for (let i = 0; i < 40; i++) { const mid = (lo + hi) / 2; if (mid - incomeTax(mid) < net) lo = mid; else hi = mid; }
    return incomeTax(pay + hi) - incomeTax(pay) - incomeTax(hi);
  }

  // The childcare help lost against the full rate.
  function careLost(famInc, s) {
    const c = P.care, n = s.care ? Math.min(s.under3 || 0, s.children) : 0;
    if (!n) return { lost: 0, rate: 0, n };
    const rate = c.rates[c.steps[Math.min(s.children, 3) - 1].filter(v => famInc / 52 >= v).length];
    return { lost: n * c.hours * 52 * (c.rates[0] - rate), rate, n };
  }

  // All help for a home in a year. `wages` is the pay earned as an employee.
  function helpFor(pays, wages, s) {
    const couple = pays.length === 2, kids = s.children, W = pays.reduce((a, b) => a + b, 0), q = P.ben, w = W / 52;
    const kind = asKind(couple, kids), A = P.as[kind], as0 = s.rent === 'none' ? 0 : 52 * A.max[s.rent], babies = s.under3 || 0;
    const work = wffOf(W, kids, W > 0, babies);
    const hours = W > 0 && wages / 52 >= P.mftc.hours[couple ? 1 : 0] * MIN_HOUR - .005;
    const mftc = kids && hours ? Math.max(0, P.mftc.to - pays.reduce((a, G) => a + G - incomeTax(G), 0)) : 0;
    const ietc = work.total + mftc > 0 ? [] : pays.map(ietcOf);
    const off = { on: false, main: 0, tax: 0, as: Math.max(0, as0 - 52 * P.as.rate * Math.max(0, w - A.from)), wff: work, mftc, ietc };
    const full = couple ? (kids ? q.family : q.couple) : kids ? q.sole : q.single;
    const cut = couple || !kids ? q.rate * Math.max(0, w - q.free) : q.soleRate * Math.max(0, Math.min(w, q.soleTo) - q.free) + q.rate * Math.max(0, w - q.soleTo);
    const main = 52 * Math.max(0, full - cut), family = wffOf(0, kids, false, babies);
    const on = { on: true, main, tax: pays.reduce((a, G) => a + extraTax(G, main / pays.length), 0), as: as0, wff: family, mftc: 0, ietc: [] };
    const sum = h => h.main - h.tax + h.as + h.wff.total + h.mftc + h.ietc.reduce((a, b) => a + b, 0);
    const h = main > 0 && sum(on) > sum(off) ? on : off;
    return { ...h, ben: h.main - h.tax + h.as, family: h.wff.total + h.mftc, care: careLost(W, s) };
  }

  // Your share = the home with your pay minus the home without it. With no other pay, what it would get if nobody worked isn't taken away by the job.
  function credits(I, s, env, office) {
    const couple = s.household === 'joint', pG = couple ? env.partner.G : 0, none = { ben: 0, wff: 0, care: 0 };
    if (office) return { ...none, hh: null, wo: null, ietc: 0, ietcMe: 0, ietcThem: 0, blocked: false };
    if (!s.pa) return { ...none, hh: null, wo: null, ietc: ietcOf(I), ietcMe: ietcOf(I), ietcThem: 0, blocked: false };
    const hh = helpFor(couple ? [I, pG] : [I], (s.regime === 'freelance' ? 0 : I) + pG, s), wo = pG > 0 ? helpFor([0, pG], pG, s) : null;
    const share = f => f(hh) - (wo ? f(wo) : 0), me = hh.ietc[0] || 0, them = share(h => h.ietc[1] || 0);
    return { hh, wo, ben: share(h => h.ben), wff: share(h => h.family), care: share(h => h.care.lost), ietc: me + them, ietcMe: me, ietcThem: them,
      blocked: !hh.ietc.length && I >= P.ietc.from && I <= P.ietc.to };
  }

  const vatOf = (net, s) => s.vat ? Math.max(0, net) * s.vatRate / (100 + s.vatRate) : 0;

  // MPs and ministers: PAYE and the ACC earners' levy like any salary; the superannuation subsidy is left out.
  function computeOffice(G, s, env, role = s.minRole) {
    const acc = accLevy(G), ir = incomeTax(G);
    const cr = credits(G, s, env, true);
    const net = G - acc - ir;
    return { G, cost: G, net, acc, ir, ks: kiwiSaver(0, false), cr, role, regime: 'minister',
      parts: { esct: 0, accw: 0, acc, ir, ietc: 0, ben: 0, wff: 0, care: 0, ks: 0, vat: vatOf(net, s) } };
  }

  const liableOf = G => Math.min(P.acc.max, Math.max(P.self.min, G));
  const workRate = P.self.work + P.self.safer;
  // The turnover that leaves a given taxable profit once the work levies are deducted.
  const turnoverFor = I => {
    if (I + workRate * P.self.min <= P.self.min) return I + workRate * P.self.min;
    return Math.min(I / (1 - workRate), I + workRate * P.acc.max);
  };

  function computeFreelance(G, s, env) {
    const liable = liableOf(G), accw = workRate * liable, acc = P.acc.rate * liable;
    const I = Math.max(0, G - accw), ir = incomeTax(I), cr = credits(I, s, env, false);
    const net = G - accw - acc - ir + cr.ietc + cr.ben + cr.wff - cr.care;
    return { G, I, cost: G, net, acc, accw, ir, liable, ks: kiwiSaver(0, false), cr, m: G / 12, regime: 'freelance',
      parts: { esct: 0, accw, acc, ir, ietc: -cr.ietc, ben: -cr.ben, wff: -cr.wff, care: cr.care, ks: 0, vat: vatOf(net, s) } };
  }

  function compute(G, s, env) {
    if (s.regime === 'minister') return computeOffice(G, s, env);
    if (s.regime === 'freelance') return computeFreelance(G, s, env);
    const acc = accLevy(G), ir = incomeTax(G), ks = kiwiSaver(G, s.cadre);
    const cr = credits(G, s, env, false);
    const net = G - acc - ir - ks.ee + cr.ietc + cr.ben + cr.wff - cr.care;
    return { G, cost: G + ks.er, net, acc, ir, ks, cr, m: G / s.factor,
      parts: { esct: ks.esct, accw: 0, acc, ir, ietc: -cr.ietc, ben: -cr.ben, wff: -cr.wff, care: cr.care, ks: ks.ee + ks.er - ks.esct, vat: vatOf(net, s) } };
  }

  // KiwiSaver goes into your own account, so it's shown but never counted as tax. ESCT on the employer part is.
  const COMP_KEYS = ['esct', 'accw', 'acc', 'ir', 'ietc', 'ben', 'wff', 'care', 'ks', 'vat'];
  const COMP_COLORS = { esct: 'var(--k-er)', accw: 'var(--k-reg)', acc: 'var(--k-ee)', ir: 'var(--k-ir)', ietc: 'var(--k-csg)', ben: 'var(--k-com)', wff: 'var(--k-pa)', care: 'var(--k-fed)', ks: 'var(--k-vm)', vat: 'var(--k-vat)' };
  const ROW_DEFS = [
    { key: 'full', color: 'var(--c-full)', set: ['esct', 'accw', 'acc', 'ir', 'ietc', 'ben', 'wff', 'care', 'vat'], base: 'cost' },
    { key: 'work', color: 'var(--c-work)', set: ['esct', 'accw', 'acc', 'ir', 'ietc', 'ben', 'wff', 'care'], base: 'cost' },
    { key: 'employee', color: 'var(--c-emp)', set: ['acc', 'ir', 'ietc', 'ben', 'wff', 'care'], base: 'G' },
  ];
  const BASE_TIP = { cost: 'cost', G: 'gross' };

  function tips(x) {
    const s = x.s;
    const row = (label, v) => `<tr><td>${label}</td><td>${eur(v)}</td></tr>`;
    const tot = (label, v) => `<tr class="t"><td>${label}</td><td>${eur(v)}</td></tr>`;
    const irTable = G => `<table>${slices(G, P.brackets).map(b => row(`${eur(b.from)} – ${eur(b.to)} × ${pct(b.r, Math.round(b.r * 1000) % 10 ? 1 : 0)}`, b.amt)).join('')}${tot(t('comp.ir'), incomeTax(G))}</table>`;
    const shareRows = (r, wo, mine) => r.cr.wo ? `${row('− ' + t('tip.wffWithout'), -wo)}${tot(t('tip.yourShare'), mine)}` : '';
    const wffRows = w => w.ftc ? `${row(t('tip.ftcFull', s.children), w.ftc)}${w.iwtc ? row('+ ' + t('tip.iwtcFull'), w.iwtc) : ''}
      ${w.ab ? row(`− 27.5% × (${eur(w.famInc)} − ${eur(P.wff.from)})`, -w.ab) : ''}${w.best ? row('+ ' + t('tip.bestAmt'), w.best) : ''}` : '';
    const ministerTips = {
      gross: r => `<h4>${t('bd.minGross')}</h4><p>${t('tip.minGross')}</p>${sources('pay', 'remAuth')}`,
      cost: () => `<h4>${t('bd.stateCost')}</h4><p>${t('tip.stateCost')}</p>`,
      ks: () => `<h4>${t('comp.ks')}</h4><p>${t('tip.minKs')}</p>${sources('remAuth')}`,
      wff: () => `<h4>${t('comp.wff')}</h4><p>${t('tip.minWff')}</p>`,
      ietc: () => `<h4>${t('comp.ietc')}</h4><p>${t('tip.minWff')}</p>`,
    };
    const tipBuilders = {
      ministerRules: () => `<h4>${t('ministerOn')}</h4><p>${t('tip.ministerRules')}</p>${sources('pay', 'remAuth')}`,
      factor12: () => `<h4>${t('tip.monthsPaid', 12)}</h4><p>${t('tip.f12')}</p>`,
      joint: () => `<h4>${t('tip.jointH')}</h4><p>${t('tip.joint')}</p>${sources('ietc', 'ftc', 'iwtc')}`,
      paToggle: () => `<h4>${t('includePa')}</h4><p>${t('tip.paToggle')}</p>${sources('benRates', 'asMax', 'ftc', 'iwtc', 'mftc')}`,
      cadre: () => `<h4>${t('comp.ks')}</h4><p>${t('tip.ksToggle')}</p>${sources('ks', 'pwc')}`,
      gross: r => `<h4>${t('bd.gross')}</h4><p>${r && r.m ? t('tip.grossCalc', eur2(r.m), s.factor, eur(r.G)) : ''} ${t('tip.gross')}</p>`,
      cost: r => {
        if (!r) return `<h4>${t('tip.costH')}</h4><p>${t('tip.costShort')}</p>`;
        return `<h4>${t('bd.cost')}</h4><table>${row(t('bd.gross'), r.G)}${row(t('bd.ksEr'), r.ks.er)}${tot(t('tip.costH'), r.cost)}</table><p class="m">${t('tip.costM')}</p>`;
      },
      esct: r => `<h4>${t('comp.esct')}</h4><p>${t('tip.esct')}</p>${r && r.ks.er ? `<table>
        ${row(t('bd.ksEr'), r.ks.er)}${row(`× ${pct(r.ks.rate, Math.round(r.ks.rate * 1000) % 10 ? 1 : 0)} (${t('tip.esctBase', eur(r.G + r.ks.er))})`, r.ks.esct)}</table>` : ''}${sources('esct', 'paye')}`,
      acc: r => `<h4>${t('comp.acc')}</h4><p>${t('tip.acc', eur(P.acc.max))}</p>${r ? `<p>1.75% × ${eur(Math.min(r.G, P.acc.max))} = <b>${eur(r.acc)}</b></p>` : ''}${sources('accLevy', 'paye')}`,
      ir: r => r ? `<h4>${t('comp.ir')}</h4><p class="m">${t('tip.irM')}</p>${irTable(r.G)}${sources('rates')}`
        : `<h4>${t('comp.ir')}</h4><p>${t('tip.irShort')}</p>${sources('rates')}`,
      ietc: r => `<h4>${t('comp.ietc')}</h4><p>${t('tip.ietc')}</p>${r && r.cr ? `<table>
        ${row(t('tip.ietcYou'), r.cr.ietcMe)}${r.cr.ietcThem ? row(t('tip.ietcPartner'), r.cr.ietcThem) : ''}${tot(t('tip.yourShare'), r.cr.ietc)}</table>
        ${r.cr.blocked ? `<p class="m">${t('tip.ietcBlocked')}</p>` : ''}` : ''}${sources('ietc')}`,
      rent: () => `<h4>${t('rentLevel')}</h4><p>${t('tip.rent', s.rent === 'none' ? null : eur(rentFor(asKind(s.household === 'joint', s.children), s.rent)))}</p>${sources('asMax', 'asHow')}`,
      care: r => {
        const c = r && r.cr && r.cr.hh && r.cr.hh.care;
        return `<h4>${t('comp.care')}</h4><p>${t('tip.care', P.care.hours, eur2(P.care.rates[0]))}</p>${c && c.n ? `<table>
          <tr><td>${t('tip.careRate')}</td><td>${eur2(c.rate)}</td></tr>${row(t('tip.careLost'), c.lost)}${shareRows(r, r.cr.wo && r.cr.wo.care.lost, r.cr.care)}</table>` : ''}${sources('benRates')}`;
      },
      ben: r => {
        const h = r && r.cr && r.cr.hh;
        return `<h4>${t('comp.ben')}</h4><p>${t('tip.ben')}</p>${h ? `<table>
          ${h.main ? `${row(t(s.household !== 'joint' && s.children ? 'tip.benSole' : 'tip.benJob'), h.main)}${row('− ' + t('tip.benTax'), -h.tax)}` : ''}
          ${row(t('tip.benRent'), h.as)}${tot(t('tip.wffWith'), h.ben)}${shareRows(r, r.cr.wo && r.cr.wo.ben, r.cr.ben)}</table>` : ''}
          <p class="m">${t('tip.benM')}</p>${sources('benRates', 'benTest', 'asMax', 'asCut')}`;
      },
      wff: r => {
        const c = r && r.cr, h = c && c.hh;
        return `<h4>${t('comp.wff')}</h4><p>${t('tip.wff')}</p>${h && h.wff.ftc ? `<table>
          ${wffRows(h.wff)}${h.mftc ? row('+ ' + t('tip.mftc'), h.mftc) : ''}${tot(t('tip.wffWith'), h.family)}
          ${shareRows(r, c.wo && c.wo.family, c.wff)}</table>` : ''}<p class="m">${t('tip.wffM')}</p>${sources('ftc', 'iwtc', 'mftc', 'best', 'petrol')}`;
      },
      ks: r => `<h4>${t('comp.ks')}</h4><p>${t('tip.ks', eur(P.ks.govMax), eur(P.ks.govTo))}</p>${r && r.ks.ee ? `<table>
        ${row(t('bd.ksEe'), r.ks.ee)}${row(t('bd.ksEr'), r.ks.er)}${row('− ' + t('comp.esct'), -r.ks.esct)}${row('+ ' + t('tip.ksGov'), r.ks.gov)}
        ${tot(t('tip.ksPot'), r.ks.ee + r.ks.er - r.ks.esct + r.ks.gov)}</table>` : ''}${sources('ks', 'esct', 'pwc')}`,
      vat: r => `<h4>${t('tip.vatH')}</h4>
        <p>${t('tip.vat1', vr(s.vatRate) + '%', eur(100), eur(100 + s.vatRate, 2), eur(s.vatRate, 2))}</p>
        <p>${t('tip.vat2', vr(s.vatRate), vr(100 + s.vatRate), pct(x.vatShare(), 2))}</p>
        ${r ? `<p>${t('tip.vat3', eur(r.net), pct(x.vatShare(), 2), eur(r.parts.vat))}</p>` : ''}
        <p class="m">${t('tip.vatM')}</p>${sources('pwc')}`,
      net: r => `<h4>${t('bd.net')}</h4><p>${t('tip.net', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('yourNetPay')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? t('tip.yoursCalc', eur(r.net - r.parts.vat), pct((r.net - r.parts.vat) / r.cost)) : ''}</p>`,
    };
    const freelanceTips = {
      cost: () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`,
      gross: () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`,
      accw: r => `<h4>${t('comp.accw')}</h4><p>${t('f.tip.accw', eur(P.self.min), eur(P.acc.max))}</p>${r && r.liable ? `<table>${row(t('f.tip.liable'), r.liable)}${tot(`${pct(workRate, 2)} × ${eur(r.liable)}`, r.accw)}</table>` : ''}${sources('accWork', 'accGuide', 'ir3b')}`,
      acc: r => `<h4>${t('comp.acc')}</h4><p>${t('f.tip.acc', eur(P.self.min), eur(P.acc.max))}</p>${r && r.liable ? `<table>${row(t('f.tip.liable'), r.liable)}${tot(`${pct(P.acc.rate, 2)} × ${eur(r.liable)}`, r.acc)}</table>` : ''}${sources('accLevy', 'accGuide')}`,
      taxable: r => `<h4>${t('f.bd.taxable')}</h4><p>${t('f.tip.taxable')}</p>${r && r.I != null ? `<table>${row(t('f.basis.gross'), r.G)}${row('− ' + t('comp.accw'), -r.accw)}${tot(t('f.bd.taxable'), r.I)}</table>` : ''}${sources('ir3b')}`,
      ir: r => `<h4>${t('comp.ir')}</h4><p>${t('f.tip.ir')}</p>${r && r.I != null ? irTable(r.I) : ''}${sources('rates')}`,
      ietc: r => `<h4>${t('comp.ietc')}</h4><p>${t('f.tip.ietc')}</p>${r && r.cr ? `<table>
        ${row(t('tip.ietcYou'), r.cr.ietcMe)}${r.cr.ietcThem ? row(t('tip.ietcPartner'), r.cr.ietcThem) : ''}${tot(t('tip.yourShare'), r.cr.ietc)}</table>
        ${r.cr.blocked ? `<p class="m">${t('tip.ietcBlocked')}</p>` : ''}` : ''}${sources('ietc')}`,
      net: r => `<h4>${t('f.yourNetSalary')}</h4><p>${t('f.tip.net')}${r ? ` <b>${eur(r.net)}</b>` : ''}</p>`,
      yours: r => `<h4>${t('tip.yoursH')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? ` <b>${eur(r.net - r.parts.vat)}</b> (${pct((r.net - r.parts.vat) / r.cost)})` : ''}</p>`,
    };
    return { tipBuilders, ministerTips, freelanceTips };
  }

  function breakdown(r) {
    const p = r.parts, min = r.regime === 'minister';
    const creditLines = () => ['ietc', 'ben', 'wff', 'care'].filter(k => Math.abs(p[k]) > .5).map(k => ({ op: p[k] < 0 ? '+' : '−', k, label: t('comp.' + k), v: Math.abs(p[k]), tax: p[k] }));
    if (r.regime === 'freelance') return [
      { op: '', k: 'gross', label: t('f.basis.gross'), v: r.G },
      { op: '−', k: 'accw', label: t('comp.accw'), v: r.accw, tax: r.accw },
      { op: '', k: 'taxable', label: t('f.bd.taxable'), v: r.I, cls: 'sub' },
      { op: '−', k: 'acc', label: t('comp.acc'), v: r.acc, tax: r.acc },
      { op: '−', k: 'ir', label: t('comp.ir'), v: r.ir, tax: r.ir },
      ...creditLines(),
      { op: '=', k: 'net', label: t('f.yourNetSalary'), v: r.net, cls: 'tot' },
    ];
    const L = [{ op: '', k: 'gross', label: t(min ? 'bd.minGross' : 'bd.gross'), v: r.G }];
    if (r.ks.er > 0) L.push(
      { op: '+', k: 'ks', label: t('bd.ksErNet'), v: r.ks.er - r.ks.esct, cls: 'sub' },
      { op: '+', k: 'esct', label: t('comp.esct'), v: r.ks.esct, tax: r.ks.esct, cls: 'sub' },
    );
    L.push(
      { op: '=', k: 'cost', label: t(min ? 'bd.stateCost' : 'bd.cost'), v: r.cost, cls: 'tot' },
      { op: '', k: 'gross', label: t(min ? 'bd.minGross' : 'bd.gross'), v: r.G },
      { op: '−', k: 'acc', label: t('comp.acc'), v: r.acc, tax: r.acc },
      { op: '−', k: 'ir', label: t('comp.ir'), v: r.ir, tax: r.ir },
    );
    L.push(...creditLines());
    if (r.ks.ee > 0) L.push({ op: '−', k: 'ks', label: t('bd.ksEe'), v: r.ks.ee });
    L.push({ op: '=', k: 'net', label: t('bd.net'), v: r.net, cls: 'tot' });
    return L;
  }

  function zones(x) {
    const s = x.s, env = x.env(), n = x.months(), fl = s.regime === 'freelance';
    const couple = s.household === 'joint', pG = couple ? env.partner.G : 0;
    const kids = s.pa ? s.children : 0, babies = Math.min(s.under3 || 0, kids);
    const rate = v => pct(v, Math.round(v * 1000) % 10 ? 1 : 0);
    // Monthly pay (or turnover) at which your own yearly income reaches a legal amount.
    const at = I => (fl ? turnoverFor(I) : I) / n;
    const step = (k, kind, m, ...args) => ({ k, kind, band: [m, m], args });
    const bracket = i => step('br' + Math.floor(P.brackets[i + 1][1] * 100), 'step', at(P.brackets[i][0]), eur(P.brackets[i][0]), rate(P.brackets[i][1]), rate(P.brackets[i + 1][1]), !fl && s.cadre ? eur(P.ks.govMax) : null);

    // Credits stop at a family income, so a partner's pay brings the point forward.
    const full = wffOf(0, kids, true);
    const wffEnd = kids > 0 ? P.wff.from + (full.ftc + full.iwtc) / P.wff.rate - pG : 0;
    const bestEnd = babies > 0 ? P.best.from + P.best.amount * babies / P.best.rate - pG : 0;
    const free = Math.max(0, wffEnd, bestEnd), out = Math.max(P.ietc.full, free);
    const back = free > 0 ? ietcOf(free) + ietcOf(pG) : 0, STEP = 200;

    // What you can earn in a year before a test on the home turns true.
    const help = I => helpFor(couple ? [I, pG] : [I], (fl ? 0 : I) + pG, s);
    const reach = (test, lo = 0) => {
      if (!s.pa || test(help(lo))) return lo;
      let hi = 4e5;
      for (let i = 0; i < 40; i++) { const mid = (lo + hi) / 2; if (test(help(mid))) hi = mid; else lo = mid; }
      return hi;
    };
    const benEnd = reach(h => !h.on), kind = asKind(couple, kids), A = P.as[kind], q = P.ben, week = eur2;
    const topUp = s.pa ? help(benEnd + 60).mftc : 0, topEnd = topUp ? reach(h => !h.on && !h.mftc, benEnd + 60) : 0;
    const asFrom = Math.max(benEnd, 52 * A.from - pG), asEnd = s.pa && s.rent !== 'none' ? 52 * (A.from + A.max[s.rent] / P.as.rate) - pG : 0;
    const steps = s.pa && s.care && babies ? P.care.steps[Math.min(kids, 3) - 1] : [], perStep = i => babies * P.care.hours * 52 * (P.care.rates[i] - P.care.rates[i + 1]);

    const esct = i => {
      const [hi, r0] = P.esct[i], r1 = P.esct[i + 1][1], G = hi / (1 + P.ks.er);
      return step('esct' + Math.floor(r1 * 100), 'cliff', G / n, eur(hi), rate(r0), rate(r1), eur((r1 - r0) * P.ks.er * G));
    };
    return [
      benEnd < P.brackets[0][0] && bracket(0),
      benEnd > Math.max(0, 52 * q.free - pG) && { k: 'ben', kind: 'trap', band: [at(Math.max(0, 52 * q.free - pG)), at(benEnd)], args: [week(couple ? (kids ? q.family : q.couple) : kids ? q.sole : q.single), rate(q.rate), !couple && kids > 0 ? rate(q.soleRate) : '', kids > 0, week(q.free)] },
      topUp > 0 && benEnd > 0 && { k: 'mftcIn', kind: 'relief', band: [at(benEnd) - STEP, at(benEnd)], args: [eur(topUp), couple ? P.mftc.hours[1] : P.mftc.hours[0], couple] },
      topEnd > benEnd && { k: 'mftc', kind: 'trap', band: [at(benEnd), at(topEnd)], args: [eur(P.mftc.to), couple] },
      asEnd > asFrom && { k: 'as', kind: 'trap', band: [at(Math.max(0, asFrom)), at(asEnd)], args: [week(A.max[s.rent]), rate(P.as.rate), week(A.from), kids > 0] },
      steps.length > 0 && 52 * steps[0] > pG && step('care1', 'cliff', at(52 * steps[0] - pG), eur(52 * steps[0]), eur(perStep(0)), week(P.care.rates[0]), week(P.care.rates[1])),
      steps.length > 0 && 52 * steps[3] > pG && { k: 'careLast', kind: 'trap', band: [at(Math.max(0, 52 * steps[1] - pG)), at(52 * steps[3] - pG)], args: [eur(52 * steps[1]), eur(52 * steps[3]), eur(perStep(1)), week(P.care.rates[1])] },
      free < P.ietc.from && benEnd < P.ietc.from && { k: 'ietcIn', kind: 'relief', band: [at(P.ietc.from) - STEP, at(P.ietc.from)], args: [eur(P.ietc.from), eur(P.ietc.amount)] },
      wffEnd > 0 && { k: 'wff', kind: 'trap', band: [at(Math.max(benEnd, P.wff.from - pG)), at(wffEnd)], args: [eur(P.wff.from), eur(P.wff.from + (full.ftc + full.iwtc) / P.wff.rate), rate(P.wff.rate), pG > 0] },
      bestEnd > 0 && { k: 'best', kind: 'trap', band: [at(Math.max(0, P.best.from - pG)), at(bestEnd)], args: [eur(P.best.amount), babies, eur(P.best.from), rate(P.best.rate)] },
      back > 0 && free > benEnd && { k: 'ietcBack', kind: 'relief', band: [Math.max(0, at(free) - STEP), at(free)], args: [eur(back), couple] },
      fl && step('floor', 'step', P.self.min / n, eur(P.self.min), eur((P.acc.rate + workRate) * P.self.min)),
      bracket(1),
      !fl && s.cadre && esct(1),
      out < P.ietc.to && { k: 'ietcOut', kind: 'trap', band: [at(out), at(P.ietc.to)], args: [eur(P.ietc.amount), rate(P.ietc.taper), eur(P.ietc.to)] },
      bracket(2),
      !fl && s.cadre && esct(2),
      step('accCap', 'relief', P.acc.max / n, eur(P.acc.max)),
      bracket(3),
      !fl && s.cadre && esct(3),
    ];
  }

  // Social benefits a month on 1 January 2027, for the compare page and the map: see `social` in add_country.md.
  const SOCIAL = {
    minIncome: { name: 'Jobseeker Support', single: P.ben.single * 52 / 12, couple: P.ben.couple * 52 / 12, couple2: P.ben.family * 52 / 12, housing: 'separate', housingSingle: P.as.single.max.high * 52 / 12, from: '2026-04', src: ['https://www.workandincome.govt.nz/products/benefit-rates/benefit-rates-april-2026', 'https://www.workandincome.govt.nz/map/deskfile/extra-help-information/accommodation-supplement-tables/definitions-of-areas.html'] },
    unemployment: { name: null, rate: 0, base: 'flat', rateLater: null, laterFrom: null, min: null, max: null, atMedian: 0, months: 0, needMonths: 0, needWithin: 0, from: '2026-04', src: ['https://www.workandincome.govt.nz/products/a-z-benefits/jobseeker-support.html', 'https://www.workandincome.govt.nz/products/benefit-rates/benefit-rates-april-2026'] },
    child: { name: 'Working for Families', one: 516.88, two: 1054.71, tested: true, until: 18, from: '2026-04', src: ['https://www.ird.govt.nz/working-for-families/types/family-tax-credit', 'https://www.ird.govt.nz/working-for-families/types/in-work-tax-credit', 'https://www.ird.govt.nz/about-us/tax-statistics/working-for-families-statistics/temporary-increase-to-the-in-work-tax-credit'] },
    leave: { motherWeeks: 0, motherPay: 0, fatherWeeks: 0, fatherPay: 0, sharedWeeks: 26, sharedPay: 53.36, fatherReserved: 0, from: '2026-07', src: ['https://ird.govt.nz/paid-parental-leave/working-out-your-entitlement/employees', 'https://www.ird.govt.nz/paid-parental-leave/overview', 'https://ird.govt.nz/paid-parental-leave/transfers/transfer-rules', 'https://www.employment.govt.nz/leave-and-holidays/parental-leave/types-of-parental-leave'] },
    sick: { pay: 46, waitDays: 0, employerWeeks: 2, maxWeeks: 2, from: '2026-04', src: ['https://www.employment.govt.nz/leave-and-holidays/sick-leave'] },
    pension: { ageMen: 65, ageWomen: 65, floor: 2405.65, minFull: null, from: '2026-04', src: ['https://www.workandincome.govt.nz/map/deskfile/nz-superannuation-and-veterans-pension-tables/new-zealand-superannuation-and-veterans-pension-ra.html', 'https://www.workandincome.govt.nz/products/a-z-benefits/nz-superannuation.html'] },
    health: { kind: 'tax' },
    // No recent official source confirms these.
    unsure: [],
  };

  return {
    social: SOCIAL,
    benParts: (r, s) => { const f = h => h && { main: h.main - h.tax, as: h.as }; return { ben: r.cr && r.cr.hh && [f(r.cr.hh), f(r.cr.wo), 1, { main: s.household !== 'joint' && s.children ? t('tip.benSole') : t('tip.benJob'), as: t('tip.benRent') }] }; },
    GAPS: ['noCheck', 'esct', 'kiwiSaver', 'iwtc', 'ben', 'as', 'mftc', 'wff', 'best', 'care', 'boost', 'cards', 'flAcc', 'flDeduct', 'flOther', 'next', 'polPay', 'polSuper', 'wages', 'notIncl'],
    P, SRC, REF_WAGES, POLITICIANS, ROW_DEFS, COMP_KEYS, COMP_COLORS, BASE_TIP,
    currency: 'NZD', nextStep: 200,
    regions: [], sizes: [], minRoles: MIN_ROLES, factors: [12], factorDigits: 0, vatStandard: 15,
    features: { cadre: true, pa: true, under3: true },
    benefits: ['ben', 'wff', 'care'],
    rents: RENTS,
    options: [{ key: 'care', show: s => s.children > 0 && s.under3 > 0 }],
    communes: false,
    local: null,
    parseCommunes: () => [], communeLabel: () => '', communeTag: () => '', communeHint: () => '',
    state: { salary: 6000, factor: 12, minRole: 'cabinet', cadre: true, pa: true, rent: 'mid', care: false, under3: 0, commune: '', region: '', local: 0, vatRate: 15, size: '' },
    urlFields: { ks: ['cadre', 'bool'], wff: ['pa', 'bool'], rent: ['rent', 'str', RENTS], care: ['care', 'bool'], under3: ['under3', 'num'], role: ['minRole', 'str', MIN_ROLES] },
    partsHint: x => x.s.children > 0 ? t('partsHint') : '',
    minSalary: role => PAY[role],
    env: s => ({ partner: { G: Math.max(0, Number(s.partnerGross) || 0) } }),
    compute,
    own: (p, plain, env) => ({ net: computeOffice(p.lo, plain, env, p.regime).net, allow: 0 }),
    segLabels: { ben: 'benLost', care: 'careLost', wff: 'wffLost', ietc: 'ietcLost' }, recvLabels: { ben: 'benReceived', wff: 'wffReceived', ietc: 'ietcReceived' },
    polNote: p => p.regime === 'mp' ? 'polNote.mp' : 'polNote.minister',
    polTipNote: p => 'polTipNote.' + (p.role || p.key),
    polSrc: () => t('src.pay'),
    polNoteLink: 'pay',
    refKeys: ['ir', 'acc', 'ietc', 'ben', 'wff', 'care', 'ks', 'vat', 'minister', 'fl', 'notIncl'],
    tips, breakdown, zones,
    freelance: { kinds: ['sole'], src: { sole: ['accWork', 'accLevy', 'accGuide', 'flCheck'] }, hideCadre: true },
  };
};
