// Qatar salary rules for 2026. Loaded by ../index.html?country=qa.
window.TAX_COUNTRY = ({ t, eur, eur2, num, pct, int, vr, esc, link, sources }) => {
  const INF = Infinity;
  // The region row picks who you are: only Qataris pay into the social insurance fund.
  const REGIONS = ['expat', 'nat'];
  const MIN_ROLES = ['gov'];

  const P = {
    // Social Insurance Law (Law No. 1 of 2022), art. 11: monthly contribution salary up to QAR 100,000.
    si: { ee: .07, er: .14, max: 100000 },
    // Income Tax Law (Law No. 24 of 2018): flat rate on business profit, Qataris exempt (art. 4).
    profit: .10,
    minPension: 15000,
    brackets: [[INF, 0]],
  };

  const REF_WAGES = [
    { key: 'min', m: 1800, year: 2021, color: '--w-min' },
    { key: 'avg', m: 12860, year: 2025, color: '--w-avg' },
  ];

  // Ministers' pay isn't published; minister mode takes the pay you enter, starting at 12 × the minimum government pension.
  const PAY = { gov: P.minPension * 12 };
  const POLITICIANS = [];

  const SRC = {
    pit: 'https://taxsummaries.pwc.com/qatar/individual/taxes-on-personal-income',
    other: 'https://taxsummaries.pwc.com/qatar/individual/other-taxes',
    corp: 'https://taxsummaries.pwc.com/qatar/corporate/other-taxes',
    law: 'https://www.daman.gov.qa/Regulations%20and%20Policies/Law-1-2022.pdf',
    itl: 'https://www.gta.gov.qa/assets/pdf/Income%20Tax%20Law%20EN%202024.pdf',
    calc: 'https://dhareeba.gov.qa/en/tax-calculator/income-tax',
    gta: 'https://www.gta.gov.qa/en/investors-guide',
    self: 'https://www.daman.gov.qa/Arabic/Pensions/RetirementSystems/CivilRetire/Pages/default.aspx',
    rivermate: 'https://www.rivermate.com/guides/qatar',
    labour: 'https://remotepeople.com/countries/qatar/employer-of-record/',
    minWage: 'https://www.ilo.org/resource/news/qatars-new-minimum-wage-enters-force',
  };

  // Social insurance on the monthly contribution salary, Qataris only.
  function social(G, region) {
    if (region !== 'nat' || G <= 0) return { cas: 0, ee: 0, er: 0 };
    const cas = Math.min(G / 12, P.si.max);
    return { cas, ee: P.si.ee * cas * 12, er: P.si.er * cas * 12 };
  }

  const withVat = (s, net) => s.vat ? Math.max(0, net) * s.vatRate / (100 + s.vatRate) : 0;

  // In government the State is the employer and pays the 14%.
  function computeMinister(G, s) {
    const si = social(G, 'nat');
    const net = G - si.ee;
    return { G, cost: G + si.er, net, u: { G }, si, regime: 'minister',
      parts: { er: si.er, ee: si.ee, ir: 0, vat: withVat(s, net) } };
  }

  function computeFreelance(G, s) {
    const ir = s.region === 'nat' ? 0 : P.profit * G, net = G - ir;
    return { G, cost: G, net, u: { G, m: G / 12 }, regime: 'freelance',
      parts: { er: 0, ee: 0, ir, vat: withVat(s, net) } };
  }

  function compute(G, s, env) {
    if (s.regime === 'minister') return computeMinister(G, s);
    if (s.regime === 'freelance') return computeFreelance(G, s);
    const si = social(G, s.region);
    const net = G - si.ee;
    return { G, cost: G + si.er, net, u: { G, m: G / s.factor }, si,
      parts: { er: si.er, ee: si.ee, ir: 0, vat: withVat(s, net) } };
  }

  const COMP_KEYS = ['er', 'ee', 'ir', 'vat'];
  const COMP_COLORS = { er: 'var(--k-er)', ee: 'var(--k-ee)', ir: 'var(--k-ir)', vat: 'var(--k-vat)' };
  const ROW_DEFS = [
    { key: 'full', color: 'var(--c-full)', set: ['er', 'ee', 'ir', 'vat'], base: 'cost' },
    { key: 'work', color: 'var(--c-work)', set: ['er', 'ee', 'ir'], base: 'cost' },
    { key: 'employee', color: 'var(--c-emp)', set: ['ee'], base: 'G' },
  ];
  const BASE_TIP = { cost: 'cost', G: 'gross' };

  function tips(x) {
    const s = x.s;
    const row = (label, v) => `<tr><td>${label}</td><td>${eur(v)}</td></tr>`;
    const tot = (label, v) => `<tr class="t"><td>${label}</td><td>${eur(v)}</td></tr>`;
    const siTable = (si, rate, v, label) => `<table>${row(t('tip.cas'), si.cas * 12)}${row(`${pct(rate, 0)} × ${eur(si.cas * 12)}`, v)}${tot(label, v)}</table>`;
    const ministerTips = {
      gross: () => `<h4>${t('bd.minGross')}</h4><p>${t('tip.minGross')}</p>${sources('law')}`,
      cost: () => `<h4>${t('bd.stateCost')}</h4><p>${t('tip.stateCost')}</p>`,
      er: r => `<h4>${t('bd.minEr')}</h4><p>${t('tip.minEr')}</p>${r && r.si && r.si.cas ? siTable(r.si, P.si.er, r.parts.er, t('total')) : ''}${sources('law')}`,
      ee: r => `<h4>${t('bd.minEe')}</h4><p>${t('tip.minEe')}</p>${r && r.si && r.si.cas ? siTable(r.si, P.si.ee, r.parts.ee, t('youPay')) : ''}${sources('law')}`,
    };
    const tipBuilders = {
      ministerRules: () => `<h4>${t('ministerOn')}</h4><p>${t('tip.ministerRules')}</p>${sources('law')}`,
      factor12: () => `<h4>${t('tip.monthsPaid', 12)}</h4><p>${t('tip.f12')}</p>`,
      joint: () => `<h4>${t('tip.jointH')}</h4><p>${t('tip.joint')}</p>${sources('pit')}`,
      reg: () => `<h4>${t('region')}</h4><p>${t('tip.reg')}</p>${sources('corp', 'law', 'labour')}`,
      gross: r => `<h4>${t('bd.gross')}</h4><p>${r && r.u.m != null ? t('tip.grossCalc', eur2(r.u.m), s.factor, eur(r.G)) : ''} ${t('tip.gross')}</p>`,
      cost: r => {
        if (!r) return `<h4>${t('tip.costH')}</h4><p>${t('tip.costShort')}</p>`;
        return `<h4>${t('bd.cost')}</h4><table>${row(t('bd.gross'), r.G)}${row(t('comp.er'), r.parts.er)}${tot(t('tip.costH'), r.cost)}</table><p class="m">${t('tip.costM')}</p>`;
      },
      er: r => `<h4>${t('comp.er')}</h4><p>${t('tip.er')}</p>${r && r.si && r.si.cas ? siTable(r.si, P.si.er, r.parts.er, t('total')) : `<p>${t('tip.noErExpat')}</p>`}${sources('law', 'rivermate')}`,
      ee: r => `<h4>${t('comp.ee')}</h4><p>${t('tip.ee')}</p>${r && r.si && r.si.cas ? siTable(r.si, P.si.ee, r.parts.ee, t('youPay')) : `<p>${t('tip.noEeExpat')}</p>`}${sources('law', 'rivermate')}`,
      vat: r => `<h4>${t('tip.vatH')}</h4>
        <p>${t('tip.vatNone')}</p>
        <p>${t('tip.vat1', vr(s.vatRate) + '%', eur(100), eur(100 + s.vatRate, 2), eur(s.vatRate, 2))}</p>
        ${r ? `<p>${t('tip.vat3', eur(r.net), pct(x.vatShare(), 2), eur(r.parts.vat))}</p>` : ''}
        <p class="m">${t('tip.vatM')}</p>${sources('gta', 'corp')}`,
      net: r => `<h4>${t('bd.net')}</h4><p>${t('tip.net', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('yourNetPay')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? t('tip.yoursCalc', eur(r.net - r.parts.vat), pct((r.net - r.parts.vat) / r.cost)) : ''}</p>`,
    };
    const nat = s.region === 'nat';
    const freelanceTips = {
      cost: () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`,
      gross: () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`,
      joint: () => `<h4>${t('tip.jointH')}</h4><p>${t('f.tip.joint')}</p>${sources('itl')}`,
      reg: () => `<h4>${t('region')}</h4><p>${t('f.tip.reg')}</p>${sources('itl', 'calc', 'self')}`,
      ir: r => `<h4>${t('comp.ir')}</h4><p>${t(nat ? 'f.tip.irNat' : 'f.tip.ir')}</p>${r && !nat ? `<table>${row(t('f.tip.profit'), r.G)}${tot(`${vr(P.profit * 100)}% × ${eur(r.G)}`, r.parts.ir)}</table>` : ''}${sources('itl', 'calc')}`,
      net: r => `<h4>${t('f.yourNetSalary')}</h4><p>${t(nat ? 'f.tip.netNat' : 'f.tip.net')}${r ? ` <b>${eur(r.net)}</b>` : ''}</p>`,
    };
    return { tipBuilders, ministerTips, freelanceTips };
  }

  function breakdown(r) {
    const p = r.parts, min = r.regime === 'minister';
    if (r.regime === 'freelance') return [
      { op: '', k: 'gross', label: t('f.basis.gross'), v: r.G },
      { op: '−', k: 'ir', label: t('comp.ir'), v: p.ir, tax: p.ir },
      { op: '=', k: 'net', label: t('f.yourNetSalary'), v: r.net, cls: 'tot' },
    ];
    const L = [{ op: '', k: 'gross', label: t(min ? 'bd.minGross' : 'bd.gross'), v: r.G }];
    if (p.er > .5) L.push({ op: '+', k: 'er', label: t(min ? 'bd.minEr' : 'comp.er'), v: p.er, tax: p.er, cls: 'sub' });
    L.push(
      { op: '=', k: 'cost', label: t(min ? 'bd.stateCost' : 'bd.cost'), v: r.cost, cls: 'tot' },
      { op: '', k: 'gross', label: t(min ? 'bd.minGross' : 'bd.gross'), v: r.G },
      { op: '−', k: 'ee', label: t(min ? 'bd.minEe' : 'comp.ee'), v: p.ee, tax: p.ee },
      { op: '=', k: 'net', label: t('bd.net'), v: r.net, cls: 'tot' },
    );
    return L;
  }

  function zones(x) {
    const s = x.s;
    if (s.regime === 'freelance' || (s.regime !== 'minister' && s.region !== 'nat')) return [];
    const at = P.si.max * 12 / x.months();
    return [{ k: 'cap', kind: 'relief', band: [at, at], args: [eur(P.si.max), eur(P.si.max * P.si.ee), eur(P.si.max * P.si.er)] }];
  }

  // Social benefits a month on 1 January 2027, for the compare page and the map: see `social` in add_country.md.
  const SOCIAL = {
    minIncome: { name: null, single: 0, couple: 0, couple2: 0, housing: 'none', housingSingle: null, from: '2024-01', src: ['https://www.issa.int/sites/default/files/documents/2025-10/Qatar.pdf'] },
    unemployment: { name: null, rate: 0, base: 'gross', rateLater: null, laterFrom: null, min: null, max: null, atMedian: 0, months: 0, needMonths: 0, needWithin: 0, from: '2024-01', src: ['https://www.issa.int/sites/default/files/documents/2025-10/Qatar.pdf'] },
    child: { name: null, one: 0, two: 0, tested: false, until: null, from: '2024-01', src: ['https://www.issa.int/sites/default/files/documents/2025-10/Qatar.pdf'] },
    leave: { motherWeeks: 7.1, motherPay: 100, fatherWeeks: 0, fatherPay: 0, sharedWeeks: 0, sharedPay: 0, from: '2025-10', src: ['https://www.issa.int/sites/default/files/documents/2025-10/Qatar.pdf', 'https://www.clydeco.com/en/insights/2025/11/amended-qatar-civil-human-resources-law', 'https://www.clydeco.com/en/insights/2026/07/qatar-updates-the-labour-law-what-employers-need'], fatherReserved: 0 },
    sick: { pay: 73, waitDays: 0, employerWeeks: 6, maxWeeks: 6, from: '2024-01', src: ['https://www.issa.int/sites/default/files/documents/2025-10/Qatar.pdf'] },
    pension: { ageMen: 60, ageWomen: 60, floor: 6000, minFull: P.minPension, from: '2023-01', src: ['https://www.daman.gov.qa/Regulations%20and%20Policies/Law-1-2022.pdf', 'https://www.issa.int/sites/default/files/documents/2025-10/Qatar.pdf'] },
    health: { kind: 'tax' },
    // No recent official source confirms these.
    unsure: ['pension.minFull'],
  };

  return {
    social: SOCIAL,
    GAPS: ['noCheck', 'flPermit', 'flBasis', 'flNat', 'gcc', 'noPolPay', 'casBase', 'treasury', 'ceiling', 'wages', 'vat', 'noBen', 'notIncl'],
    P, SRC, REF_WAGES, POLITICIANS, ROW_DEFS, COMP_KEYS, COMP_COLORS, BASE_TIP,
    currency: 'QAR', nextStep: 400,
    regions: REGIONS, sizes: [], minRoles: MIN_ROLES, factors: [12], factorDigits: 0, vatStandard: 0,
    noBenefits: 'noBen',
    features: {},
    communes: false,
    local: null,
    state: { salary: 15000, factor: 12, minRole: 'gov', commune: '', region: 'expat', local: 0, vatRate: 0, size: 'private' },
    urlFields: {
      status: ['region', 'str', REGIONS], role: ['minRole', 'str', MIN_ROLES],
    },
    minSalary: role => PAY[role],
    env: () => ({}),
    compute,
    own: (p, plain, env) => ({ net: computeMinister(p.lo, plain).net, allow: 0 }),
    segLabels: {}, recvLabels: {},
    polNote: () => 'polNote.none',
    polTipNote: () => 'polNote.none',
    polSrc: () => t('src.law'),
    polNoteLink: 'law',
    refKeys: ['noTax', 'si', 'expat', 'fl', 'vat', 'minister', 'notIncl'],
    tips, breakdown, zones,
    freelance: { kinds: ['pro'], taxKeys: ['ir'], src: { pro: ['itl', 'calc', 'labour'] } },
  };
};
