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

  const mlAlone = TI => TI <= P.ml.single ? 0 : Math.min(P.ml.rate * TI, P.ml.phase * (TI - P.ml.single));

  // A family's reduction is split by income; what one partner can't use goes to the other.
  function medicare(incs, family, kids) {
    const own = incs.map(mlAlone);
    if (!family) return { each: own, total: own[0], thr: null };
    const m = P.ml, F = incs.reduce((a, b) => a + b, 0), thr = m.family + kids * m.child;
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

  // Family Tax Benefit for a year: children are 5 to 12, or under 5 for `young` of them.
  function ftbOf(incs, kids, young) {
    if (!kids) return { a: 0, b: 0, total: 0 };
    const A = P.ftb.a, B = P.ftb.b, F = incs.reduce((x, y) => x + y, 0), hi = Math.max(...incs), lo = Math.min(...incs);
    const over2 = A.r2 * Math.max(0, F - A.t2);
    const max = kids * (A.max + (F <= A.suppTo ? A.supp : 0)) - A.r1 * Math.max(0, Math.min(F, A.t2) - A.t1) - over2;
    const a = Math.max(0, max, kids * A.base - over2);
    const full = (young ? B.young : B.old) + B.supp;
    const b = hi > B.primary ? 0 : incs.length > 1 ? Math.max(0, full - B.r * Math.max(0, lo - B.second)) : full;
    return { a, b, total: a + b };
  }

  function familyBenefit(TI, s, env) {
    const p = s.household === 'joint' ? [env.partner.TI] : [], young = Math.min(s.under3 || 0, s.children);
    const wo = ftbOf([0, ...p], s.children, young), hh = ftbOf([TI, ...p], s.children, young);
    return { wo, hh, lost: wo.total - hh.total };
  }

  const vatOf = (net, s) => s.vat ? Math.max(0, net) * s.vatRate / (100 + s.vatRate) : 0;

  function computeOffice(G, s, env, role) {
    const u = { ...personTax(G), role };
    const lv = levies(u, s, env, true);
    const sup = superOf(G, u.TI, P.mpSuper, INF);
    const ftb = familyBenefit(u.TI, s, env);
    const net = G - u.it - lv.mlYou - ftb.lost;
    return { G, cost: G + sup.sg, net, u, lv, sup, ftb, ptax: 0, regime: 'minister',
      parts: { ptax: 0, stax: sup.stax, ml: lv.mlYou, mls: 0, it: u.it, ftb: ftb.lost, super: sup.sg - sup.stax, vat: vatOf(net, s) } };
  }

  function computeFreelance(G, s, env) {
    const u = { ...personTax(G, true), m: G / 12 };
    const lv = levies(u, s, env, !s.cadre), ftb = familyBenefit(u.TI, s, env);
    const net = G - u.it - lv.mlYou - lv.mlsYou - ftb.lost;
    return { G, cost: G, net, u, lv, ftb, sup: { sg: 0, ctax: 0, listo: 0, div293: 0, stax: 0 }, ptax: 0, regime: 'freelance',
      parts: { ptax: 0, stax: 0, ml: lv.mlYou, mls: lv.mlsYou, it: u.it, ftb: ftb.lost, super: 0, vat: vatOf(net, s) } };
  }

  function compute(G, s, env) {
    if (s.regime === 'minister') return computeOffice(G, s, env, s.minRole);
    if (s.regime === 'freelance') return computeFreelance(G, s, env);
    const u = personTax(G);
    u.m = G / s.factor;
    const lv = levies(u, s, env, !s.cadre);
    const sup = superOf(G, u.TI);
    const ptax = s.size === 'large' ? P.ptax[s.region] * (G + sup.sg) : 0;
    const ftb = familyBenefit(u.TI, s, env);
    const net = G - u.it - lv.mlYou - lv.mlsYou - ftb.lost;
    return { G, cost: G + sup.sg + ptax, net, u, lv, sup, ftb, ptax,
      parts: { ptax, stax: sup.stax, ml: lv.mlYou, mls: lv.mlsYou, it: u.it, ftb: ftb.lost, super: sup.sg - sup.stax, vat: vatOf(net, s) } };
  }

  // Super goes into your own fund, so it's shown but never counted as tax; the fund's contributions tax is.
  const COMP_KEYS = ['ptax', 'stax', 'ml', 'mls', 'it', 'ftb', 'super', 'vat'];
  const COMP_COLORS = { ptax: 'var(--k-reg)', stax: 'var(--k-bbsz)', ml: 'var(--k-ee)', mls: 'var(--k-csg)', it: 'var(--k-ir)', ftb: 'var(--k-pa)', super: 'var(--k-vm)', vat: 'var(--k-vat)' };
  const ROW_DEFS = [
    { key: 'full', color: 'var(--c-full)', set: ['ptax', 'stax', 'ml', 'mls', 'it', 'ftb', 'vat'], base: 'cost' },
    { key: 'work', color: 'var(--c-work)', set: ['ptax', 'stax', 'ml', 'mls', 'it', 'ftb'], base: 'cost' },
    { key: 'employee', color: 'var(--c-emp)', set: ['ml', 'mls', 'it', 'ftb'], base: 'G' },
  ];
  const BASE_TIP = { cost: 'cost', G: 'gross' };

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
      ftb: r => `<h4>${t('comp.ftb')}</h4><p>${t('tip.ftb')}</p>${r && s.children ? `<table>
        ${row(t('tip.ftbWoA'), r.ftb.wo.a)}${row(t('tip.ftbWoB'), r.ftb.wo.b)}${row(t('tip.ftbA'), -r.ftb.hh.a)}${row(t('tip.ftbB'), -r.ftb.hh.b)}${tot(t('comp.ftb'), r.ftb.lost)}</table>` : ''}
        <p class="m">${t('tip.ftbM')}</p>${sources('ftb', 'ftbTest')}`,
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
    const p = r.parts, u = r.u, min = r.regime === 'minister';
    if (r.regime === 'freelance') return [
      { op: '', k: 'gross', label: t('f.basis.gross'), v: r.G },
      { op: '', k: 'super', label: t('bd.noSuper'), v: 0, cls: 'sub' },
      { op: '', k: 'ti', label: t('bd.ti'), v: u.TI, cls: 'sub' },
      { op: '−', k: 'it', label: t('comp.it'), v: p.it, tax: p.it },
      { op: '', k: 'sbo', label: t('bd.sboOf'), v: u.sbo, cls: 'sub' },
      { op: '−', k: 'ml', label: t('comp.ml'), v: p.ml, tax: p.ml },
      p.mls > .5 && { op: '−', k: 'mls', label: t('comp.mls'), v: p.mls, tax: p.mls },
      p.ftb > .5 && { op: '−', k: 'ftb', label: t('comp.ftb'), v: p.ftb, tax: p.ftb },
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
    if (p.ftb > .5) L.push({ op: '−', k: 'ftb', label: t('comp.ftb'), v: p.ftb, tax: p.ftb });
    L.push({ op: '=', k: 'net', label: t('bd.net'), v: r.net, cls: 'tot' });
    return L;
  }

  function zones(x) {
    const s = x.s, fl = s.regime === 'freelance', d = fl ? 0 : P.deduction, couple = s.household === 'joint', kids = s.children;
    const p = couple ? x.env().partner.TI : 0, family = couple || kids > 0, months = x.months();
    // Taxable income of the zone, back to monthly pay.
    const at = TI => (Math.max(0, TI) + d) / months;
    const point = (k, kind, TI, args) => TI > 0 && { k, kind, band: [at(TI), at(TI)], args };
    const range = (k, a, b, args) => b > Math.max(0, a) && { k, kind: 'trap', band: [a > 0 ? at(a) : 0, at(b)], args };
    const br = P.brackets.map(b => b[0]), rate = i => vr(P.brackets[i][1] * 100) + '%', pc = v => vr(v * 100) + '%';
    const Z = [
      point('taxStart', 'step', br[0] + P.lito.max / (P.brackets[1][1] * (fl ? 1 - P.sbo.rate : 1)), [eur(br[0]), rate(1), eur(P.lito.max), fl]),
      point('lito', 'step', P.lito.full, [eur(P.lito.max), eur(P.lito.full)]),
      point('b30', 'step', br[1], [rate(1), rate(2), eur(br[1]), eur(P.lito.end)]),
      point('b37', 'step', br[2], [rate(2), rate(3), eur(br[2])]),
      point('b45', 'step', br[3], [rate(3), rate(4), eur(br[3])]),
    ];

    const m = P.ml, full = m.phase / (m.phase - m.rate), thr = m.family + kids * m.child;
    if (family && full * thr - p > m.single) Z.push(range('mlFam', thr - p, Math.max(full * thr - p, p > 0 ? full * m.single : 0), [eur(thr), pc(m.phase), pc(m.rate), p > 0]));
    else {
      const z = range('ml', m.single, full * m.single, [eur(m.single), pc(m.phase), pc(m.rate)]);
      // Part B losses end right where this starts: the rate isn't a peak there.
      Z.push(kids && p > P.ftb.b.second ? { ...z, kind: 'step' } : z);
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

    if (kids) {
      const A = P.ftb.a, B = P.ftb.b, floor = A.t1 + kids * (A.max - A.base) / A.r1;
      const nil = A.t2 + Math.max(kids * A.base, kids * A.max - A.r1 * (A.t2 - A.t1)) / A.r2;
      const cut = B.second + ((Math.min(s.under3 || 0, kids) ? B.young : B.old) + B.supp) / B.r;
      Z.push(range('ftbA', A.t1 - p, Math.min(floor, A.t2) - p, [eur(A.t1), pc(A.r1), couple]),
        point('ftbSupp', 'cliff', A.suppTo - p, [eur(A.suppTo), eur(kids * A.supp)]),
        range('ftbA2', A.t2 - p, nil - p, [eur(A.t2), pc(A.r2), eur(nil)]),
        p < cut && point('ftbCliff', 'cliff', B.primary, [eur(B.primary), eur(ftbOf(couple ? [B.primary, p] : [B.primary], kids, s.under3).b)]),
        p > B.second && p <= B.primary && range('ftbB', B.second, Math.min(cut, p), [eur(B.second), pc(B.r)]));
    }
    return Z;
  }

  return {
    GAPS: ['noCheck', 'ml', 'next', 'freelance', 'psi', 'ftb', 'ftbShare', 'ptax', 'ptaxFlat', 'mpSuper', 'office', 'mpCover', 'ceo', 'median', 'notIncl'],
    P, SRC, REF_WAGES, POLITICIANS, ROW_DEFS, COMP_KEYS, COMP_COLORS, BASE_TIP,
    currency: 'AUD', nextStep: 150,
    regions: REGIONS, sizes: SIZES, minRoles: MIN_ROLES, factors: [12], factorDigits: 0, vatStandard: 10,
    features: { cadre: true, under3: true },
    state: { salary: 7500, factor: 12, minRole: 'cabinet', cadre: false, under3: 0, commune: '', region: 'nsw', local: 0, vatRate: 10, size: 'large' },
    urlFields: { nocover: ['cadre', 'bool'], u5: ['under3', 'num'], state: ['region', 'str', REGIONS], size: ['size', 'str', SIZES], role: ['minRole', 'str', MIN_ROLES] },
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
    segLabels: { ftb: 'ftbLost' }, recvLabels: {},
    refKeys: ['it', 'ml', 'mls', 'super', 'ptax', 'ftb', 'fl', 'vat', 'minister', 'notIncl'],
    tips, breakdown, zones,
    freelance: { kinds: ['sole'], noCommune: ['sole'], src: { sole: ['sbo', 'rates', 'flGuide'] } },
  };
};
