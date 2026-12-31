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
    // Citizen Account, a month: [full amount, home income ignored] per person, then the limit in proportion to the full amount.
    // The official calculator gives homes of more than six people no more than `most`.
    ca: { head: [720, 4310], adult: [360, 2155], child: [216, 1293], limit: 6857, floor: 400, most: { full: 2088, free: 12499, limit: 20001 } },
    // Social security pension: tops the home up to this line, counting half of what is earned and all of the Citizen Account.
    dam: { head: 1320, more: 660, counted: .5 },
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
    ca: 'https://www.hrsd.gov.sa/sites/default/files/2022-08/%D9%85%D9%82%D8%AF%D8%A7%D8%B1%20%D8%A7%D9%84%D8%AF%D8%B9%D9%85%20%D8%A7%D9%84%D9%85%D9%82%D8%AF%D9%85%20%D9%85%D9%86%20%D8%AE%D9%84%D8%A7%D9%84%20%D8%AD%D8%B3%D8%A7%D8%A8%20%D8%A7%D9%84%D9%85%D9%88%D8%A7%D8%B7%D9%86.pdf',
    dam: 'https://www.hrsd.gov.sa/sites/default/files/2023-03/%D8%AF%D9%84%D9%8A%D9%84%20%D8%A7%D9%84%D8%A3%D8%B3%D8%A6%D9%84%D8%A9%20%D8%A7%D9%84%D8%B4%D8%A7%D8%A6%D8%B9%D8%A9%20%D9%84%D9%86%D8%B8%D8%A7%D9%85%20%D8%A7%D9%84%D8%B6%D9%85%D8%A7%D9%86%20%D8%A7%D9%84%D8%A7%D8%AC%D8%AA%D9%85%D8%A7%D8%B9%D9%8A%20%D8%A7%D9%84%D9%85%D8%B7%D9%88%D8%B1_0.pdf',
    damNow: 'https://ajel.sa/guide/social-security/amount',
    caCalc: 'https://www.capsulaa.sa/saudi-arabia-services/%D8%AD%D8%A7%D8%B3%D8%A8%D8%A9-%D8%AD%D8%B3%D8%A7%D8%A8-%D8%A7%D9%84%D9%85%D9%88%D8%A7%D8%B7%D9%86-%D8%A7%D9%84%D8%AA%D9%82%D8%AF%D9%8A%D8%B1%D9%8A%D8%A9-%D8%A7%D9%84%D8%AC%D8%AF%D9%8A%D8%AF-%D8%AA/',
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

  const caOn = s => !!s.pa && s.regime !== 'minister' && (s.regime === 'freelance' ? s.fl !== 'foreign' : s.region !== 'expat');
  // The home's own amounts: full aid, income ignored, and the income where it stops.
  function caRule(s) {
    const c = P.ca, sum = i => c.head[i] + (s.household === 'joint' ? c.adult[i] : 0) + (s.children || 0) * c.child[i], full = sum(0);
    return full > c.most.full ? c.most : { full, free: sum(1), limit: c.limit * full / c.head[0] };
  }
  const caPaid = (c, income) => income <= c.free ? c.full : income > c.limit ? 0 : Math.max(P.ca.floor, c.full - (income - c.free) * c.full / (c.limit - c.free));
  // Two pays: the home's aid with your pay minus without it. A home without any other pay isn't compared with living on aid.
  function citizenAccount(G, s) {
    if (!caOn(s)) return null;
    const other = s.household === 'joint' ? Math.max(0, Number(s.partnerGross) || 0) / 12 : 0;
    const rule = caRule(s), income = G / 12 + other, paid = caPaid(rule, income), without = other > 0 ? caPaid(rule, other) : 0;
    const line = P.dam.head + P.dam.more * ((s.household === 'joint' ? 1 : 0) + (s.children || 0));
    const topUp = (inc, ca) => s.daman ? Math.max(0, line - ca - P.dam.counted * inc) : 0;
    const dam = topUp(income, paid), damWithout = other > 0 ? topUp(other, without) : 0;
    return { ...rule, other, income, paid, without, year: 12 * (paid - without), line, dam, damWithout, damYear: 12 * (dam - damWithout) };
  }

  // Ministers are Saudis in the civil pension scheme: 9% each side, taken here on the whole pay.
  function computeMinister(G, s, env, role = s.minRole) {
    const ee = P.civil.ee * G, er = P.civil.er * G;
    const net = G - ee;
    return { G, cost: G + er, net, u: { G, role }, regime: 'minister',
      parts: { er, levy: 0, ee, dep: 0, sf: 0, zk: 0, ir: 0, ca: 0, dam: 0, vat: withVat(s, net) } };
  }

  function computeFreelance(G, s) {
    const zakat = s.fl !== 'foreign';
    const base = zakat ? G / P.zakat.turns + P.zakat.profit * G : G;
    const zk = zakat ? Math.min(G, Math.max(P.zakat.rate * base, P.zakat.min)) : 0;
    const volBase = s.fl === 'gosi' ? Math.min(G - zk, P.base.max * 12) : 0;
    const sf = P.vol * volBase, ir = zakat ? 0 : P.foreign * G, ca = citizenAccount(G, s), aid = ca ? ca.year : 0, dam = ca ? ca.damYear : 0, net = G - zk - sf - ir + aid + dam;
    return { G, cost: G, net, regime: 'freelance', u: { G, kind: s.fl, base, volBase }, ca,
      parts: { er: 0, levy: 0, ee: 0, dep: 0, sf, zk, ir, ca: -aid, dam: -dam, vat: withVat(s, net) } };
  }

  function compute(G, s, env) {
    if (s.regime === 'freelance') return computeFreelance(G, s);
    if (s.regime === 'minister') return computeMinister(G, s, env);
    const g = gosi(G, s.region);
    const expat = s.region === 'expat' && G > 0;
    const levy = expat ? P.levy * 12 : 0;
    const nDep = expat ? dependents(s) : 0;
    const dep = nDep * P.dep * 12;
    const ca = citizenAccount(G, s), aid = ca ? ca.year : 0, dam = ca ? ca.damYear : 0;
    const net = G - g.ee - dep + aid + dam;
    return { G, cost: G + g.er + levy, net, u: { G, m: G / s.factor, nDep }, g, ca,
      parts: { er: g.er, levy, ee: g.ee, dep, sf: 0, zk: 0, ir: 0, ca: -aid, dam: -dam, vat: withVat(s, net) } };
  }

  const COMP_KEYS = ['er', 'levy', 'ee', 'dep', 'sf', 'zk', 'ir', 'ca', 'dam', 'vat'];
  const COMP_COLORS = { er: 'var(--k-er)', levy: 'var(--k-vm)', ee: 'var(--k-ee)', dep: 'var(--k-csg)', sf: 'var(--k-ee)', zk: 'var(--k-reg)', ir: 'var(--k-ir)', ca: 'var(--k-pa)', dam: 'var(--k-com)', vat: 'var(--k-vat)' };
  const ROW_DEFS = [
    { key: 'full', color: 'var(--c-full)', set: ['er', 'levy', 'ee', 'dep', 'sf', 'zk', 'ir', 'ca', 'dam', 'vat'], base: 'cost' },
    { key: 'work', color: 'var(--c-work)', set: ['er', 'levy', 'ee', 'dep', 'sf', 'zk', 'ir', 'ca', 'dam'], base: 'cost' },
    { key: 'employee', color: 'var(--c-emp)', set: ['ee', 'dep', 'ca', 'dam'], base: 'G' },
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
      paToggle: () => `<h4>${t('comp.ca')}</h4><p>${t('tip.paToggle')}</p>${sources('ca', 'caCalc')}`,
      ca: r => {
        const c = r && r.ca;
        return `<h4>${t('comp.ca')}</h4><p>${t('tip.ca', eur(P.ca.floor))}</p>${c ? `<table>
          ${row(t('tip.caFull'), c.full)}${row(t('tip.caFree'), c.free)}${row(t('tip.caLimit'), c.limit)}${row(t('tip.caIncome'), c.income)}
          ${tot(t('tip.caPaid'), c.paid)}
          ${c.without ? row('− ' + t('tip.caWithout'), -c.without) : ''}
          ${tot(t('tip.caYear'), c.year)}</table>` : ''}${sources('ca', 'caCalc')}`;
      },
      daman: () => `<h4>${t('comp.dam')}</h4><p>${t('tip.daman')}</p>${sources('dam', 'damNow')}`,
      dam: r => {
        const c = r && r.ca;
        return `<h4>${t('comp.dam')}</h4><p>${t('tip.dam')}</p>${c && s.daman ? `<table>
          ${row(t('tip.damLine'), c.line)}${row('− ' + t('tip.damPay'), -P.dam.counted * c.income)}${row('− ' + t('comp.ca'), -c.paid)}
          ${tot(t('tip.damPaid'), c.dam)}
          ${c.damWithout ? row('− ' + t('tip.caWithout'), -c.damWithout) : ''}
          ${tot(t('tip.caYear'), c.damYear)}</table>` : ''}${sources('dam', 'damNow')}`;
      },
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
    const aid = ['ca', 'dam'].filter(k => Math.abs(p[k]) > .5).map(k => ({ op: p[k] < 0 ? '+' : '−', k, label: t('comp.' + k), v: Math.abs(p[k]), tax: p[k] }));
    if (r.regime === 'freelance') return [
      { op: '', k: 'gross', label: t('f.basis.gross'), v: r.G },
      ...['zk', 'sf', 'ir'].filter(k => p[k] > 0).map(k => ({ op: '−', k, label: t('comp.' + k), v: p[k], tax: p[k] })),
      ...aid,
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
    L.push(...aid, { op: '=', k: 'net', label: t('bd.net'), v: r.net, cls: 'tot' });
    return L;
  }

  function zones(x) {
    const s = x.s, k = 12 / x.months(), fl = s.regime === 'freelance' ? s.fl : '', expat = !fl && s.region === 'expat';
    // The optional pension is counted on what is left after zakat, so its ceiling is met a little later.
    const z = P.zakat, cap = fl ? P.base.max / (1 - z.rate * (1 / z.turns + z.profit)) : P.base.max * k;
    const floor = P.base.min * k;
    const c = caOn(s) ? citizenAccount(0, s) : null, shift = m => (m - c.other) * k;
    const flat = c && c.limit - (c.limit - c.free) * P.ca.floor / c.full, fade = c && shift(flat) > 0 ? [Math.max(shift(c.free), .01), shift(flat)] : null, end = c && shift(c.limit);
    const damEnd = c && s.daman ? ((c.line - caPaid(c, 0)) / P.dam.counted - c.other) * k : 0;
    const home = [s.household === 'joint', s.children, c && c.other > 0];
    return [
      damEnd > 0 && { k: 'dam', kind: 'trap', band: [.01, damEnd], args: [eur(c.line), pct(P.dam.counted, 0), ...home] },
      fade && { k: 'caFade', kind: 'trap', band: fade, args: [eur(c.full), eur(c.free), pct(c.full / (c.limit - c.free), 0), eur(P.ca.floor), ...home] },
      end > 0 && { k: 'caEnd', kind: 'cliff', band: [end, end], args: [eur(c.limit), eur(P.ca.floor), ...home] },
      !fl && !expat && { k: 'floor', kind: 'step', band: [floor, floor], args: [eur(P.base.min)] },
      (!fl || fl === 'gosi') && { k: 'cap', kind: 'relief', band: [cap, cap], args: [eur(P.base.max), fl || (expat ? 'expat' : 'nat')] },
    ];
  }

  // Social benefits a month on 1 January 2027, for the compare page and the map: see `social` in add_country.md.
  const SOCIAL = {
    minIncome: { name: 'الضمان الاجتماعي المطور (Daman)', single: 1820, couple: 2480, couple2: 3800, housing: 'none', housingSingle: null, from: '2027-01', src: ['https://www.hrsd.gov.sa/media-center/news/الضمان-الاجتماعي-توسع-نوعي', 'https://sabq.org/article/dya1veu', 'https://ajel.sa/guide/social-security/increase-500', 'https://www.hrsd.gov.sa/sites/default/files/2023-03/%D8%AF%D9%84%D9%8A%D9%84%20%D8%A7%D9%84%D8%A3%D8%B3%D8%A6%D9%84%D8%A9%20%D8%A7%D9%84%D8%B4%D8%A7%D8%A6%D8%B9%D8%A9%20%D9%84%D9%86%D8%B8%D8%A7%D9%85%20%D8%A7%D9%84%D8%B6%D9%85%D8%A7%D9%86%20%D8%A7%D9%84%D8%A7%D8%AC%D8%AA%D9%85%D8%A7%D8%B9%D9%8A%20%D8%A7%D9%84%D9%85%D8%B7%D9%88%D8%B1_0.pdf'] },
    unemployment: { name: 'ساند (SANED)', rate: 60, base: 'gross', rateLater: 50, laterFrom: 4, min: 2000, max: 9000, atMedian: 6662, months: 12, needMonths: 12, needWithin: 36, from: '2024-07', src: ['https://misa.gov.sa/app/uploads/2025/07/Social-Insurance-Law.pdf', 'https://www.issa.int/sites/default/files/documents/2025-10/Saudi%20Arabia.pdf'] },
    child: { name: 'حساب المواطن (Citizen Account)', one: 400, two: 932, tested: true, until: 18, from: '2026-01', src: ['https://www.hrsd.gov.sa/sites/default/files/2022-08/%D9%85%D9%82%D8%AF%D8%A7%D8%B1%20%D8%A7%D9%84%D8%AF%D8%B9%D9%85%20%D8%A7%D9%84%D9%85%D9%82%D8%AF%D9%85%20%D9%85%D9%86%20%D8%AE%D9%84%D8%A7%D9%84%20%D8%AD%D8%B3%D8%A7%D8%A8%20%D8%A7%D9%84%D9%85%D9%88%D8%A7%D8%B7%D9%86.pdf', 'https://www.capsulaa.sa/saudi-arabia-services/%D8%AD%D8%A7%D8%B3%D8%A8%D8%A9-%D8%AD%D8%B3%D8%A7%D8%A8-%D8%A7%D9%84%D9%85%D9%88%D8%A7%D8%B7%D9%86-%D8%A7%D9%84%D8%AA%D9%82%D8%AF%D9%8A%D8%B1%D9%8A%D8%A9-%D8%A7%D9%84%D8%AC%D8%AF%D9%8A%D8%AF-%D8%AA/', 'https://saudigazette.com.sa/article/666535/saudi-arabia/king-salman-extends-citizen-account-program-and-additional-support-for-a-full-year'] },
    leave: { motherWeeks: 12, motherPay: 100, fatherWeeks: 0.4, fatherPay: 100, sharedWeeks: 0, sharedPay: 0, from: '2025-07', src: ['https://www.clydeco.com/en/insights/2025/04/ksa-labour-law-amendments-leave-entitlement', 'https://misa.gov.sa/app/uploads/2025/07/Social-Insurance-Law.pdf', 'https://noqta.tn/en/blog/saudi-maternity-leave-article-151-gosi-2026'], fatherReserved: 0.4 },
    sick: { pay: 100, waitDays: 0, employerWeeks: 12.9, maxWeeks: 12.9, from: '2024-01', src: ['https://www.issa.int/sites/default/files/documents/2025-10/Saudi%20Arabia.pdf'] },
    pension: { ageMen: 58, ageWomen: 58, floor: 1820, minFull: 1983.75, from: '2027-01', src: ['https://www.issa.int/sites/default/files/documents/2025-10/Saudi%20Arabia.pdf', 'https://misa.gov.sa/app/uploads/2025/07/Social-Insurance-Law.pdf', 'https://ajel.sa/guide/social-security/amount', 'https://sabq.org/article/dya1veu'] },
    health: { kind: 'tax' },
    // No recent official source confirms these.
    unsure: ['child.one', 'child.two'],
  };

  return {
    social: SOCIAL,
    GAPS: ['noCheck', 'newGosi', 'base', 'levy', 'dependants', 'flZakat', 'flGosi', 'flForeign', 'minPay', 'minPension', 'wages', 'ca', 'caYear', 'dam', 'notIncl'],
    P, SRC, REF_WAGES, POLITICIANS, ROW_DEFS, COMP_KEYS, COMP_COLORS, BASE_TIP,
    currency: 'SAR', nextStep: 400,
    regions: REGIONS, sizes: [], minRoles: MIN_ROLES, factors: [12], factorDigits: 0, vatStandard: 15,
    benefits: ['ca', 'dam'], options: [{ key: 'daman', show: s => s.regime === 'freelance' ? s.fl !== 'foreign' : s.region !== 'expat' }],
    features: { pa: true },
    communes: false,
    local: null,
    state: { salary: 12000, factor: 12, minRole: 'min', commune: '', region: 'expat', local: 0, vatRate: 15, size: '', pa: true, daman: false },
    urlFields: {
      status: ['region', 'str', REGIONS], role: ['minRole', 'str', MIN_ROLES], benefits: ['pa', 'bool'], pension: ['daman', 'bool'],
    },
    minSalary: role => PAY[role],
    env: () => ({}),
    compute,
    own: (p, plain, env) => ({ net: computeMinister(p.lo, plain, env, p.regime).net, allow: 0 }),
    segLabels: { ca: 'caLost', dam: 'damLost' }, recvLabels: { ca: 'caReceived', dam: 'damReceived' },
    polNote: p => 'polNote.civil',
    polTipNote: p => 'polNote.civil',
    polSrc: p => t('src.pol.' + p.key),
    polNoteLink: 'pol',
    refKeys: ['noTax', 'gosi', 'old', 'expat', 'levy', 'ca', 'fl', 'vat', 'minister', 'notIncl'],
    tips, breakdown, zones,
    freelance: { kinds: ['saudi', 'gosi', 'foreign'], noCommune: ['saudi', 'gosi', 'foreign'], taxKeys: ['zk', 'ir'],
      src: { saudi: ['zakat', 'zakatReg', 'freelance'], gosi: ['vol', 'zakat'], foreign: ['incomeTax', 'taxReg'] } },
  };
};
