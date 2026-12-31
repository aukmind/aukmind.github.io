// Georgian salary rules for income year 2026. Loaded by ../index.html?country=ge.
window.TAX_COUNTRY = ({ t, eur, eur2, num, pct, int, vr, esc, link, sources }) => {
  const INF = Infinity;
  const REGIONS = ['std', 'lone', 'dis'];
  const SIZES = ['in', 'out'];
  const MIN_ROLES = ['pm', 'min', 'mp', 'pres'];

  const P = {
    pit: .20,
    fundEe: .02, fundEr: .02,
    // State top-up per calendar year: 2% of the first 24,000, 1% up to 60,000.
    stateBands: [[24000, .02], [60000, .01]],
    exempt: { std: 0, lone: 3000, dis: 6000 },
    brackets: [[INF, .20]],
    small: { rate: .01, over: .03, max: 500000 },
  };

  const REF_WAGES = [
    { key: 'med', m: 1531, year: 2025, color: '--w-med' },
    { key: 'avg', m: 2165, year: 2025, color: '--w-avg' },
  ];

  // Pay = coefficient by law × the base amount of the 2026 budget. No extras for political posts.
  const BASE_PAY = 1600;
  const GOV = Object.fromEntries(Object.entries({ pm: 10, pres: 10, speaker: 10, min: 8.5, mp: 8 }).map(([k, c]) => [k, c * BASE_PAY * 12]));
  const DOC_PAY = 'https://georgiatoday.ge/salaries-of-top-political-officials-to-increase/';
  const ICONS = { pm: '⭐', pres: '🇬🇪', speaker: '🏛️', min: '💼', mp: '🗳️' };
  const POLITICIANS = Object.entries(ICONS).map(([key, icon]) => ({ kind: 'stat', key, icon, lo: GOV[key], hi: GOV[key], url: DOC_PAY }));

  const SRC = {
    pit: 'https://matsne.gov.ge/en/document/view/1043717',
    pwc: 'https://taxsummaries.pwc.com/georgia/individual/taxes-on-personal-income',
    fund: 'https://matsne.gov.ge/en/document/view/4280127',
    other: 'https://taxsummaries.pwc.com/georgia/individual/other-taxes',
    wages: 'https://www.geostat.ge/en/modules/categories/39/wages',
    wageMed: 'https://madloba.info/ka/business-news/jobs-wages/georgia-average-median-wage-growth/',
    wageQ3: 'https://georgiatoday.ge/geostat-average-monthly-salary-in-georgia-rises-9-to-gel-2475-8-in-q3-2026/',
    pay: 'https://matsne.gov.ge/ka/document/view/3971683',
    payNow: DOC_PAY,
    d415: 'https://matsne.gov.ge/ka/document/view/1164635',
    flGuide: 'https://www.expatden.com/georgia/georgia-small-business-status-1-percent-tax/',
  };

  function stateTopUp(G) {
    let lo = 0, v = 0;
    for (const [hi, r] of P.stateBands) { v += r * Math.max(0, Math.min(G, hi) - lo); lo = hi; }
    return v;
  }

  function computeFreelance(G, s) {
    const small = s.fl !== 'ie', q = P.small;
    const exempt = small ? 0 : Math.min(G, P.exempt[s.region] || 0), taxable = G - exempt;
    const ir = small ? q.rate * Math.min(G, q.max) + q.over * Math.max(0, G - q.max) : P.pit * taxable;
    const net = G - ir, vatShare = s.vatRate / (100 + s.vatRate);
    return { G, cost: G, net, vatShare, regime: 'freelance', u: { m: G / 12, small, exempt, taxable },
      parts: { ir, fund: 0, vat: s.vat ? net * vatShare : 0 } };
  }

  function compute(G, s) {
    if (s.regime === 'freelance') return computeFreelance(G, s);
    const inFund = s.size !== 'out';
    const fee = inFund ? P.fundEe * G : 0, fer = inFund ? P.fundEr * G : 0;
    const state = inFund ? stateTopUp(G) : 0;
    const base = G - fee;
    const exempt = Math.min(base, P.exempt[s.region] || 0);
    const ir = P.pit * (base - exempt);
    const net = G - fee - ir;
    const vatShare = s.vatRate / (100 + s.vatRate);
    const vat = s.vat ? Math.max(0, net) * vatShare : 0;
    const u = { m: G / s.factor, fee, fer, state, base, exempt, taxable: base - exempt, inFund };
    return { G, cost: G + fer, net, u, vatShare,
      parts: { ir, fund: fee + fer, vat } };
  }

  // The funded pension goes into your own account, so it's shown but never counted as tax.
  const COMP_KEYS = ['ir', 'fund', 'vat'];
  const COMP_COLORS = { ir: 'var(--k-ir)', fund: 'var(--k-vm)', vat: 'var(--k-vat)' };
  const ROW_DEFS = [
    { key: 'full', color: 'var(--c-full)', set: ['ir', 'vat'], base: 'cost' },
    { key: 'work', color: 'var(--c-work)', set: ['ir'], base: 'cost' },
    { key: 'employee', color: 'var(--c-emp)', set: ['ir'], base: 'G' },
  ];
  const BASE_TIP = { cost: 'cost', G: 'gross' };

  function tips(x) {
    const s = x.s;
    const row = (label, v) => `<tr><td>${label}</td><td>${eur(v)}</td></tr>`;
    const tot = (label, v) => `<tr class="t"><td>${label}</td><td>${eur(v)}</td></tr>`;
    const fundTable = u => `<table>${row(t('bd.fundEe'), u.fee)}${row(t('bd.fundEr'), u.fer)}${row(t('tip.fundState'), u.state)}${tot(t('tip.fundPot'), u.fee + u.fer + u.state)}</table>`;
    const tipBuilders = {
      ministerRules: () => `<h4>${t('ministerOn')}</h4><p>${t('tip.ministerRules')}</p>${sources('pay', 'payNow')}`,
      factor12: () => `<h4>${t('tip.monthsPaid', 12)}</h4><p>${t('tip.f12')}</p>`,
      joint: () => `<h4>${t('tip.jointH')}</h4><p>${t('tip.joint')}</p>`,
      reg: () => `<h4>${t('region')}</h4><p>${t('tip.reg', eur(P.exempt.lone), eur(P.exempt.dis))}</p>${sources('pit')}`,
      size: () => `<h4>${t('employerSize')}</h4><p>${t('tip.size')}</p>${sources('fund')}`,
      gross: r => `<h4>${t('bd.gross')}</h4><p>${r ? t('tip.grossCalc', eur(r.u.m), s.factor, eur(r.G)) : ''} ${t('tip.gross')}</p>`,
      cost: r => {
        if (!r) return `<h4>${t('tip.costH')}</h4><p>${t('tip.costShort')}</p>`;
        return `<h4>${t('bd.cost')}</h4><table>${row(t('bd.gross'), r.G)}${row(t('bd.fundEr'), r.u.fer)}${tot(t('tip.costH'), r.cost)}</table><p class="m">${t('tip.costM')}</p>`;
      },
      fund: r => `<h4>${t('comp.fund')}</h4><p>${t('tip.fund', eur(P.stateBands[0][0]), eur(P.stateBands[1][0]))}</p>${r && r.u.inFund ? fundTable(r.u) : ''}${sources('fund')}`,
      fundEe: r => `<h4>${t('bd.fundEe')}</h4><p>${t('tip.fundEe')}</p>${r && r.u.inFund ? fundTable(r.u) : ''}${sources('fund')}`,
      fundEr: r => `<h4>${t('bd.fundEr')}</h4><p>${t('tip.fundEr')}</p>${sources('fund')}`,
      taxable: r => `<h4>${t('bd.taxableGe')}</h4><p>${t('tip.taxable', r ? ` = <b>${eur(r.u.taxable)}</b>` : '')}</p>${sources('pit')}`,
      ex: r => `<h4>${t('bd.ex')}</h4><p>${t('tip.reg', eur(P.exempt.lone), eur(P.exempt.dis))}</p>${sources('pit')}`,
      ir: r => `<h4>${t('comp.ir')}</h4><p>${t('tip.ir')}</p>${r ? `<table>${tot(`${pct(P.pit, 0)} × ${eur(r.u.taxable)}`, r.parts.ir)}</table>` : ''}${sources('pit', 'pwc')}`,
      vat: r => `<h4>${t('tip.vatH')}</h4>
        <p>${t('tip.vat1', vr(s.vatRate) + '%', eur(1000), eur(1000 + s.vatRate * 10), eur(s.vatRate * 10))}</p>
        <p>${t('tip.vat2', vr(s.vatRate), vr(100 + s.vatRate), pct(x.vatShare(), 2))}</p>
        ${r ? `<p>${t('tip.vat3', eur(r.net), pct(x.vatShare(), 2), eur(r.parts.vat))}</p>` : ''}
        <p class="m">${t('tip.vatM')}</p>${sources('other')}`,
      net: r => `<h4>${t('bd.net')}</h4><p>${t('tip.net', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('yourNetPay')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? t('tip.yoursCalc', eur(r.net - r.parts.vat), pct((r.net - r.parts.vat) / r.cost)) : ''}</p>`,
    };
    const flSrc = s.fl === 'ie' ? ['pit'] : ['pit', 'pwc'];
    const freelanceTips = {
      cost: () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`,
      gross: () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`,
      taxable: r => `<h4>${t('bd.taxableGe')}</h4><p>${t('f.tip.taxable', s.fl !== 'ie')}${r ? ` <b>${eur(r.u.taxable)}</b>` : ''}</p>${sources(...flSrc)}`,
      ir: r => `<h4>${t('comp.ir')}</h4><p>${t('f.tip.ir', s.fl !== 'ie')}</p>${r ? `<table>${r.u.small && r.G > P.small.max
        ? row(`${pct(P.small.rate, 0)} × ${eur(P.small.max)}`, P.small.rate * P.small.max) + row(`${pct(P.small.over, 0)} × ${eur(r.G - P.small.max)}`, P.small.over * (r.G - P.small.max)) + tot(t('comp.ir'), r.parts.ir)
        : tot(`${pct(r.u.small ? P.small.rate : P.pit, 0)} × ${eur(r.u.taxable)}`, r.parts.ir)}</table>` : ''}${sources(...flSrc)}`,
      net: r => `<h4>${t('f.yourNetSalary')}</h4><p>${t('f.tip.net')}${r ? ` <b>${eur(r.net)}</b>` : ''}</p>${sources('fund')}`,
      yours: r => `<h4>${t('tip.yoursH')}</h4><p>${s.vat ? t('f.tip.yoursVat') : t('f.tip.yoursNoVat')}${r ? ` <b>${eur(r.net - r.parts.vat)}</b> (${pct((r.net - r.parts.vat) / r.cost)})` : ''}</p>`,
    };
    return { tipBuilders, ministerTips: {}, freelanceTips };
  }

  function breakdown(r) {
    const u = r.u, p = r.parts;
    if (r.regime === 'freelance') return [
      { op: '', k: 'gross', label: t('f.basis.gross'), v: r.G },
      u.exempt > 0 && { op: '−', k: 'ex', label: t('bd.ex'), v: u.exempt, cls: 'sub' },
      u.exempt > 0 && { op: '', k: 'taxable', label: t('bd.taxableGe'), v: u.taxable, cls: 'sub' },
      { op: '−', k: 'ir', label: t('comp.ir'), v: p.ir, tax: p.ir },
      { op: '=', k: 'net', label: t('f.yourNetSalary'), v: r.net, cls: 'tot' },
    ].filter(Boolean);
    const L = [
      { op: '', k: 'gross', label: t('bd.gross'), v: r.G },
    ];
    if (u.inFund) L.push({ op: '+', k: 'fundEr', label: t('bd.fundEr'), v: u.fer, cls: 'sub' });
    L.push({ op: '=', k: 'cost', label: t('bd.cost'), v: r.cost, cls: 'tot' });
    L.push({ op: '', k: 'gross', label: t('bd.gross'), v: r.G });
    if (u.inFund) L.push({ op: '−', k: 'fundEe', label: t('bd.fundEe'), v: u.fee });
    if (u.exempt > 0) L.push({ op: '−', k: 'ex', label: t('bd.ex'), v: u.exempt, cls: 'sub' });
    if (u.inFund || u.exempt > 0) L.push({ op: '', k: 'taxable', label: t('bd.taxableGe'), v: u.taxable, cls: 'sub' });
    L.push({ op: '−', k: 'ir', label: t('comp.ir'), v: p.ir, tax: p.ir });
    L.push({ op: '=', k: 'net', label: t('bd.net'), v: r.net, cls: 'tot' });
    return L;
  }

  function zones(x) {
    const s = x.s, fl = s.regime === 'freelance', ex = P.exempt[s.region] || 0;
    if (!ex || (fl && s.fl !== 'ie')) return [];
    const at = ex / (1 - (fl || s.size === 'out' ? 0 : P.fundEe)) / x.months();
    return [{ k: 'taxStart', kind: 'step', band: [at, at], args: [eur(ex)] }];
  }

  // Social benefits a month on 1 January 2027, for the compare page and the map: see `social` in add_country.md.
  const SOCIAL = {
    minIncome: { name: 'საარსებო შემწეობა', single: 60, couple: 120, couple2: 520, housing: 'none', housingSingle: null, from: '2026-11', src: ['https://jam-news.net/social-benefits-in-georgia/', 'https://matsne.gov.ge/ka/document/view/2845846', 'https://www.issa.int/sites/default/files/documents/2025-10/Georgia.pdf'] },
    unemployment: { name: null, rate: 0, base: 'flat', rateLater: null, laterFrom: null, min: null, max: null, atMedian: 0, months: 0, needMonths: 0, needWithin: 0, from: '2024-01', src: ['https://www.issa.int/sites/default/files/documents/2025-10/Georgia.pdf', 'https://matsne.gov.ge/en/document/view/1155567'] },
    child: { name: null, one: 0, two: 0, tested: true, until: 16, from: '2026-11', src: ['https://jam-news.net/social-benefits-in-georgia/', 'https://www.issa.int/sites/default/files/documents/2025-10/Georgia.pdf'] },
    leave: { motherWeeks: 18, motherPay: 22, fatherWeeks: 0, fatherPay: 0, sharedWeeks: 8.1, sharedPay: 22, fatherReserved: 0, from: '2023-01', src: ['https://matsne.gov.ge/en/document/view/1155567', 'https://www.sakartvelosambebi.ge/en/news/maternity-allowance-increased-and-set-at-2000-gel-instead-of-1000-gel', 'https://www.issa.int/sites/default/files/documents/2025-10/Georgia.pdf'] },
    sick: { pay: 100, waitDays: 0, employerWeeks: 4.3, maxWeeks: null, from: '2024-01', src: ['https://www.issa.int/sites/default/files/documents/2025-10/Georgia.pdf', 'https://matsne.gov.ge/ka/document/view/82384', 'https://matsne.gov.ge/en/document/view/1155567'] },
    pension: { ageMen: 65, ageWomen: 60, floor: 415, minFull: null, from: '2027-01', src: ['https://georgiatoday.ge/georgia-to-raise-pensions-for-people-under-70-to-gel-415-from-january-1/', 'https://jam-news.net/georgia-to-raise-pensions-for-under-70s-by-45-lari-instead-of-20/', 'https://www.issa.int/sites/default/files/documents/2025-10/Georgia.pdf'] },
    health: { kind: 'tax' },
    // No recent official source confirms these.
    unsure: ['pension.floor'],
  };

  return {
    social: SOCIAL,
    GAPS: ['pensionBase', 'fl3', 'flList', 'flOut', 'exempt', 'wages', 'next', 'noBen', 'notIncl'],
    P, SRC, REF_WAGES, POLITICIANS, ROW_DEFS, COMP_KEYS, COMP_COLORS, BASE_TIP,
    currency: 'GEL', nextStep: 300,
    regions: REGIONS, sizes: SIZES, minRoles: MIN_ROLES, factors: [12], factorDigits: 0, vatStandard: 18,
    noBenefits: 'noBen',
    features: {},
    communes: false,
    local: null,
    state: { salary: 2000, factor: 12, minRole: 'pm', commune: '', region: 'std', local: 0, vatRate: 18, size: 'in' },
    urlFields: { status: ['region', 'str', REGIONS], pension: ['size', 'str', SIZES], role: ['minRole', 'str', MIN_ROLES] },
    minSalary: role => GOV[role],
    env: () => ({}),
    compute,
    own: (p, plain, env) => ({ net: compute(p.lo, plain, env).net, allow: 0 }),
    polNote: () => 'polNote.stat',
    polTipNote: p => 'polTipNote.' + p.key,
    polSrc: () => t('src.payNow'),
    polNoteLink: 'pay',
    refKeys: ['ir', 'fund', 'ex', 'fl', 'vat', 'minister', 'notIncl'],
    tips, breakdown, zones,
    freelance: { kinds: ['small', 'ie'], max: { small: P.small.max }, noCommune: ['small'], src: { small: ['pit', 'd415', 'flGuide'], ie: ['pit', 'd415'] } },
  };
};
