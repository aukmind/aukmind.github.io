// Saudi Arabia salary rules for 2026. Loaded by ../index.html?country=sa.
window.TAX_COUNTRY = ({ t, eur, eur2, num, pct, int, vr, esc, link, sources }) => {
  const INF = Infinity;
  // The region row picks who you are: Saudis under the 2024 or the old GOSI rules, or an expat.
  const REGIONS = ['expat', 'nat', 'natOld'];
  const MIN_ROLES = ['min'];

  const P = {
    // Social Insurance Law (Royal Decree M/273), Saudis first registered from 3 July 2024: the pension rate on each side rises 0.5 point every July up to 11% in 2028.
    nat: { pen: .10, saned: .0075, ohi: .02 },
    natOld: { pen: .09, saned: .0075, ohi: .02 },
    expat: { pen: 0, saned: 0, ohi: .02 },
    base: { min: 1500, minExpat: 400, max: 45000 },
    levy: 800,
    dep: 400,
    civil: { ee: .09, er: .09 },
    brackets: [[INF, 0]],
    // Estimated zakat for small payers without accounts: 2.5% of (sales / 8 + 15% of sales), at least SAR 500 a year.
    zakat: { rate: .025, turns: 8, profit: .15, min: 500 },
    // Optional pension cover at home exists only under the old GOSI law.
    vol: .18,
    foreign: .20,
  };

  const REF_WAGES = [
    { key: 'min', m: 4000, year: 2026, color: '--w-min' },
    { key: 'avg', m: 11103, year: 2025, color: '--w-avg' },
  ];

  const DOC_MIN = 'https://en.wikipedia.org/wiki/List_of_salaries_of_heads_of_state_and_government';
  // USD 132,400 a year at the 3.75 peg.
  const PAY = { min: 496500 };
  const POLITICIANS = [
    { kind: 'stat', key: 'min', icon: '💼', regime: 'min', lo: PAY.min, hi: PAY.min, url: DOC_MIN },
  ];

  const SRC = {
    noTax: 'https://taxsummaries.pwc.com/saudi-arabia/individual/taxes-on-personal-income',
    gosi: 'https://taxsummaries.pwc.com/saudi-arabia/individual/other-taxes',
    newLaw: 'https://employsome.com/hire/saudi-arabia/gosi-saudi-arabia/',
    vat: 'https://taxsummaries.pwc.com/saudi-arabia/corporate/other-taxes',
    zatca: 'https://zatca.gov.sa/en/RulesRegulations/Taxes/Pages/default.aspx',
    wages: 'https://www.okaz.com.sa/economy/na/2246131',
    minWage: 'https://employsome.com/blog/minimum-wage-saudi-arabia/',
    levy: 'https://sabbar.com/en/blog/saudization-fee-expat-levy',
    levyEx: 'https://sabbar.com/en/blog/expat-levy-saudi-arabia',
    zakat: 'https://zatca.gov.sa/ar/HelpCenter/guidelines/Documents/Guideline-For-Estimated-Zakat-Payers-Zakat-Collection-1445AH.pdf',
    zakatReg: 'https://zatca.gov.sa/en/RulesRegulations/Documents/ZAKAT%20COLLECTION.pdf',
    vol: 'https://www.okaz.com.sa/economy/na/2265004',
    incomeTax: 'https://taxsummaries.pwc.com/saudi-arabia/corporate/taxes-on-corporate-income',
    taxReg: 'https://zatca.gov.sa/en/RulesRegulations/Taxes/Documents/Regulations_of_Income_Tax.pdf',
    freelance: 'https://freelance.qiwa.sa/',
    pol: DOC_MIN,
  };

  const dependents = s => s.region === 'expat' ? (s.children || 0) + (s.household === 'joint' && !(s.partnerGross > 0) ? 1 : 0) : 0;

  // GOSI on the monthly base (basic + housing, here the whole gross), between a floor and SAR 45,000.
  function gosi(G, region) {
    const r = P[region];
    if (G <= 0) return { base: 0, ee: 0, er: 0, pen: 0, saned: 0, ohi: 0, r };
    const base = Math.min(Math.max(G / 12, region === 'expat' ? P.base.minExpat : P.base.min), P.base.max) * 12;
    const pen = r.pen * base, saned = r.saned * base, ohi = r.ohi * base;
    return { base, pen, saned, ohi, ee: pen + saned, er: pen + saned + ohi, r };
  }

  const withVat = (s, net) => s.vat ? Math.max(0, net) * s.vatRate / (100 + s.vatRate) : 0;

  // Ministers are Saudis in the civil pension scheme: 9% each side, taken here on the whole pay.
  function computeMinister(G, s, env, role = s.minRole) {
    const ee = P.civil.ee * G, er = P.civil.er * G;
    const net = G - ee;
    return { G, cost: G + er, net, u: { G, role }, regime: 'minister',
      parts: { er, levy: 0, ee, dep: 0, sf: 0, zk: 0, ir: 0, vat: withVat(s, net) } };
  }

  function computeFreelance(G, s) {
    const zakat = s.fl !== 'foreign';
    const base = zakat ? G / P.zakat.turns + P.zakat.profit * G : G;
    const zk = zakat ? Math.min(G, Math.max(P.zakat.rate * base, P.zakat.min)) : 0;
    const volBase = s.fl === 'gosi' ? Math.min(G - zk, P.base.max * 12) : 0;
    const sf = P.vol * volBase, ir = zakat ? 0 : P.foreign * G, net = G - zk - sf - ir;
    return { G, cost: G, net, regime: 'freelance', u: { G, kind: s.fl, base, volBase },
      parts: { er: 0, levy: 0, ee: 0, dep: 0, sf, zk, ir, vat: withVat(s, net) } };
  }

  function compute(G, s, env) {
    if (s.regime === 'freelance') return computeFreelance(G, s);
    if (s.regime === 'minister') return computeMinister(G, s, env);
    const g = gosi(G, s.region);
    const expat = s.region === 'expat' && G > 0;
    const levy = expat ? P.levy * 12 : 0;
    const nDep = expat ? dependents(s) : 0;
    const dep = nDep * P.dep * 12;
    const net = G - g.ee - dep;
    return { G, cost: G + g.er + levy, net, u: { G, m: G / s.factor, nDep }, g,
      parts: { er: g.er, levy, ee: g.ee, dep, sf: 0, zk: 0, ir: 0, vat: withVat(s, net) } };
  }

  const COMP_KEYS = ['er', 'levy', 'ee', 'dep', 'sf', 'zk', 'ir', 'vat'];
  const COMP_COLORS = { er: 'var(--k-er)', levy: 'var(--k-vm)', ee: 'var(--k-ee)', dep: 'var(--k-csg)', sf: 'var(--k-ee)', zk: 'var(--k-reg)', ir: 'var(--k-ir)', vat: 'var(--k-vat)' };
  const ROW_DEFS = [
    { key: 'full', color: 'var(--c-full)', set: ['er', 'levy', 'ee', 'dep', 'sf', 'zk', 'ir', 'vat'], base: 'cost' },
    { key: 'work', color: 'var(--c-work)', set: ['er', 'levy', 'ee', 'dep', 'sf', 'zk', 'ir'], base: 'cost' },
    { key: 'employee', color: 'var(--c-emp)', set: ['ee', 'dep'], base: 'G' },
  ];
  const BASE_TIP = { cost: 'cost', G: 'gross' };

  function tips(x) {
    const s = x.s;
    const row = (label, v) => `<tr><td>${label}</td><td>${eur(v)}</td></tr>`;
    const tot = (label, v) => `<tr class="t"><td>${label}</td><td>${eur(v)}</td></tr>`;
    const baseRow = g => row(t('tip.base'), g.base);
    const ministerTips = {
      gross: () => `<h4>${t('bd.minGross')}</h4><p>${t('tip.minGross')}</p>${sources('pol')}`,
      cost: () => `<h4>${t('bd.stateCost')}</h4><p>${t('tip.stateCost')}</p>`,
      er: r => `<h4>${t('bd.minEr')}</h4><p>${t('tip.minEr')}</p>${r ? `<table>${tot(t('total'), r.parts.er)}</table>` : ''}`,
      ee: r => `<h4>${t('bd.minEe')}</h4><p>${t('tip.minEe')}</p>${r ? `<table>${tot(t('youPay'), r.parts.ee)}</table>` : ''}`,
      levy: () => `<h4>${t('comp.levy')}</h4><p>${t('tip.minNone')}</p>`,
      dep: () => `<h4>${t('comp.dep')}</h4><p>${t('tip.minNone')}</p>`,
    };
    const tipBuilders = {
      ministerRules: () => `<h4>${t('ministerOn')}</h4><p>${t('tip.ministerRules')}</p>${sources('pol')}`,
      factor12: () => `<h4>${t('tip.monthsPaid', 12)}</h4><p>${t('tip.f12')}</p>`,
      joint: () => `<h4>${t('tip.jointH')}</h4><p>${t('tip.joint')}</p>${sources('noTax')}`,
      reg: () => `<h4>${t('region')}</h4><p>${t('tip.reg')}</p>${sources('gosi', 'newLaw')}`,
      gross: r => `<h4>${t('bd.gross')}</h4><p>${r && r.u.m != null ? t('tip.grossCalc', eur2(r.u.m), s.factor, eur(r.G)) : ''} ${t('tip.gross')}</p>`,
      cost: r => {
        if (!r) return `<h4>${t('tip.costH')}</h4><p>${t('tip.costShort')}</p>`;
        return `<h4>${t('bd.cost')}</h4><table>${row(t('bd.gross'), r.G)}${row(t('comp.er'), r.parts.er)}${r.parts.levy ? row(t('comp.levy'), r.parts.levy) : ''}${tot(t('tip.costH'), r.cost)}</table><p class="m">${t('tip.costM')}</p>`;
      },
      er: r => {
        const g = r && r.g;
        return `<h4>${t('comp.er')}</h4><p>${t('tip.er')}</p>${g && g.base ? `<table>
          ${baseRow(g)}
          ${g.pen ? row(`${t('tip.pen')} ${pct(g.r.pen, 1)}`, g.pen) : ''}
          ${g.saned ? row(`${t('tip.saned')} ${pct(g.r.saned, 2)}`, g.saned) : ''}
          ${row(`${t('tip.ohi')} ${pct(g.r.ohi, 0)}`, g.ohi)}
          ${tot(t('total'), r.parts.er)}</table>` : ''}${sources('gosi', 'newLaw')}`;
      },
      levy: r => `<h4>${t('comp.levy')}</h4><p>${t('tip.levy')}</p>${r && r.parts.levy ? `<table>${tot(t('total'), r.parts.levy)}</table>` : `<p>${t('tip.noLevy')}</p>`}${sources('levy', 'levyEx')}`,
      ee: r => {
        const g = r && r.g;
        return `<h4>${t('comp.ee')}</h4><p>${t('tip.ee')}</p>${g && g.ee ? `<table>
          ${baseRow(g)}
          ${row(`${t('tip.pen')} ${pct(g.r.pen, 1)}`, g.pen)}
          ${row(`${t('tip.saned')} ${pct(g.r.saned, 2)}`, g.saned)}
          ${tot(t('youPay'), g.ee)}</table>` : `<p>${t('tip.noEeExpat')}</p>`}${sources('gosi', 'newLaw')}`;
      },
      dep: r => `<h4>${t('comp.dep')}</h4><p>${t('tip.dep')}</p>${r && r.parts.dep ? `<table>${row(t('tip.depN', r.u.nDep), r.parts.dep)}${tot(t('youPay'), r.parts.dep)}</table>` : ''}${sources('levy')}`,
      vat: r => `<h4>${t('tip.vatH')}</h4>
        <p>${t('tip.vat1', vr(s.vatRate) + '%', eur(100), eur(100 + s.vatRate, 2), eur(s.vatRate, 2))}</p>
        <p>${t('tip.vat2', vr(s.vatRate), vr(100 + s.vatRate), pct(x.vatShare(), 2))}</p>
        ${r ? `<p>${t('tip.vat3', eur(r.net), pct(x.vatShare(), 2), eur(r.parts.vat))}</p>` : ''}
        <p class="m">${t('tip.vatM')}</p>${sources('vat', 'zatca')}`,
      net: r => `<h4>${t('bd.net')}</h4><p>${t('tip.net', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('yourNetPay')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? t('tip.yoursCalc', eur(r.net - r.parts.vat), pct((r.net - r.parts.vat) / r.cost)) : ''}</p>`,
    };
    const turnover = () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`;
    const freelanceTips = {
      cost: turnover,
      gross: turnover,
      joint: () => `<h4>${t('tip.jointH')}</h4><p>${t('f.tip.joint')}</p>`,
      zk: r => `<h4>${t('comp.zk')}</h4><p>${t('tip.zk', eur(P.zakat.min))}</p>${r ? `<table>${row(t('tip.zkCap', P.zakat.turns), r.G / P.zakat.turns)}${row(t('tip.zkProfit', pct(P.zakat.profit, 0)), P.zakat.profit * r.G)}${row(t('tip.zkBase'), r.u.base)}${tot(`${t('comp.zk')} ${pct(P.zakat.rate, 1)}`, r.parts.zk)}</table>` : ''}${sources('zakat', 'zakatReg')}`,
      sf: r => `<h4>${t('comp.sf')}</h4><p>${t('tip.sf', eur(P.base.max))}</p>${r ? `<table>${row(t('tip.base'), r.u.volBase)}${tot(pct(P.vol, 0), r.parts.sf)}</table>` : ''}${sources('vol')}`,
      ir: r => `<h4>${t('comp.ir')}</h4><p>${t('tip.ir')}</p>${r ? `<table>${row(t('tip.profit'), r.G)}${tot(pct(P.foreign, 0), r.parts.ir)}</table>` : ''}${sources('incomeTax', 'taxReg')}`,
      net: r => `<h4>${t('f.yourNetSalary')}</h4><p>${t('f.tip.net', s.fl)}${r ? ` <b>${eur(r.net)}</b>` : ''}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('f.yourNetPay')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? ` <b>${eur(r.net - r.parts.vat)}</b> (${pct((r.net - r.parts.vat) / r.cost)})` : ''}</p>`,
    };
    return { tipBuilders, ministerTips, freelanceTips };
  }

  function breakdown(r) {
    const p = r.parts, min = r.regime === 'minister';
    if (r.regime === 'freelance') return [
      { op: '', k: 'gross', label: t('f.basis.gross'), v: r.G },
      ...['zk', 'sf', 'ir'].filter(k => p[k] > 0).map(k => ({ op: '−', k, label: t('comp.' + k), v: p[k], tax: p[k] })),
      { op: '=', k: 'net', label: t('f.yourNetSalary'), v: r.net, cls: 'tot' },
    ];
    const L = [{ op: '', k: 'gross', label: t(min ? 'bd.minGross' : 'bd.gross'), v: r.G }];
    if (p.er > .5) L.push({ op: '+', k: 'er', label: t(min ? 'bd.minEr' : 'comp.er'), v: p.er, tax: p.er, cls: 'sub' });
    if (p.levy > .5) L.push({ op: '+', k: 'levy', label: t('comp.levy'), v: p.levy, tax: p.levy, cls: 'sub' });
    L.push(
      { op: '=', k: 'cost', label: t(min ? 'bd.stateCost' : 'bd.cost'), v: r.cost, cls: 'tot' },
      { op: '', k: 'gross', label: t(min ? 'bd.minGross' : 'bd.gross'), v: r.G },
    );
    if (p.ee > .5 || !min) L.push({ op: '−', k: 'ee', label: t(min ? 'bd.minEe' : 'comp.ee'), v: p.ee, tax: p.ee });
    if (p.dep > .5) L.push({ op: '−', k: 'dep', label: t('comp.dep'), v: p.dep, tax: p.dep });
    L.push({ op: '=', k: 'net', label: t('bd.net'), v: r.net, cls: 'tot' });
    return L;
  }

  function zones(x) {
    const s = x.s, k = 12 / x.months(), fl = s.regime === 'freelance' ? s.fl : '', expat = !fl && s.region === 'expat';
    // The optional pension is counted on what is left after zakat, so its ceiling is met a little later.
    const z = P.zakat, cap = fl ? P.base.max / (1 - z.rate * (1 / z.turns + z.profit)) : P.base.max * k;
    const floor = P.base.min * k;
    return [
      !fl && !expat && { k: 'floor', kind: 'step', band: [floor, floor], args: [eur(P.base.min)] },
      (!fl || fl === 'gosi') && { k: 'cap', kind: 'relief', band: [cap, cap], args: [eur(P.base.max), fl || (expat ? 'expat' : 'nat')] },
    ];
  }

  return {
    GAPS: ['noCheck', 'newGosi', 'base', 'levy', 'dependants', 'flZakat', 'flGosi', 'flForeign', 'minPay', 'minPension', 'wages', 'notIncl'],
    P, SRC, REF_WAGES, POLITICIANS, ROW_DEFS, COMP_KEYS, COMP_COLORS, BASE_TIP,
    currency: 'SAR', nextStep: 400,
    regions: REGIONS, sizes: [], minRoles: MIN_ROLES, factors: [12], factorDigits: 0, vatStandard: 15,
    features: {},
    communes: false,
    local: null,
    state: { salary: 12000, factor: 12, minRole: 'min', commune: '', region: 'expat', local: 0, vatRate: 15, size: '' },
    urlFields: {
      status: ['region', 'str', REGIONS], role: ['minRole', 'str', MIN_ROLES],
    },
    minSalary: role => PAY[role],
    env: () => ({}),
    compute,
    own: (p, plain, env) => ({ net: computeMinister(p.lo, plain, env, p.regime).net, allow: 0 }),
    segLabels: {}, recvLabels: {},
    polNote: p => 'polNote.civil',
    polTipNote: p => 'polNote.civil',
    polSrc: p => t('src.pol.' + p.key),
    polNoteLink: 'pol',
    refKeys: ['noTax', 'gosi', 'old', 'expat', 'levy', 'fl', 'vat', 'minister', 'notIncl'],
    tips, breakdown, zones,
    freelance: { kinds: ['saudi', 'gosi', 'foreign'], noCommune: ['saudi', 'gosi', 'foreign'], taxKeys: ['zk', 'ir'],
      src: { saudi: ['zakat', 'zakatReg', 'freelance'], gosi: ['vol', 'zakat'], foreign: ['incomeTax', 'taxReg'] } },
  };
};
