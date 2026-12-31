// Andorran salary rules for income year 2026. Loaded by ../index.html?country=ad.
window.TAX_COUNTRY = ({ t, eur, eur2, num, pct, int, vr, esc, link, sources }) => {
  const INF = Infinity;
  const MIN_ROLES = ['minister', 'pm'];
  const KINDS = ['flat', 'real'];

  const P = {
    ee: { gen: .03, pen: .035 },
    er: { gen: .07, pen: .085 },
    exp: { rate: .03, max: 2500 },
    min: 24000, minSpouse: 40000,
    kid: 1000,
    rate: .10,
    bonus: { share: .5, max: 800 },
    // Family benefit: a share of the LECS (the minimum wage) per child, under a limit in LECS for the home, children under 14.
    fam: { share: .1, partner: .7, child: .5, lone: .2, lecs: (1525.33 + 1568.67) / 2 },
    // Reference table: rates on net work income for a single person.
    brackets: [[24000, 0], [40000, .05], [INF, .10]],
    // Self-employed CASS: 22% of a notional base, a share of last year's average salary set by net business income.
    self: {
      rate: .22, avg: 2672.52, smi: [1525.33, 1568.67],
      tiers: [[12000, .5], [18000, .625], [24000, .75], [40000, 1], [50000, 1.25], [INF, 1.375]],
      flat: .40, flatMax: 300000, flatMaxDegree: 150000,
    },
  };
  const MIN_WAGE = 1568.67;
  // Below 100% the base can't go under the minimum wage, which rose on 1 July.
  const TIERS = P.self.tiers.map(([upTo, share]) => {
    const base = share < 1 ? P.self.smi.reduce((a, m) => a + Math.max(m, share * P.self.avg), 0) / 2 : share * P.self.avg;
    return { upTo, share, base, fee: base * 12 * P.self.rate };
  });

  // Monthly gross: minimum wage from 1 July 2026, median and mean of September 2026.
  const REF_WAGES = [
    { key: 'min', m: MIN_WAGE, year: 2026, color: '--w-min' },
    { key: 'med', m: 2278.67, year: 2026, color: '--w-med' },
    { key: 'avg', m: 2753.71, year: 2026, color: '--w-avg' },
  ];

  // Monthly gross, paid 13 times a year. Govern: transparency portal (2024 level). Consell General: 2025 table.
  const PAY = { pm: 7474.88, minister: 6354.85, sindic: 7669.45, mpFull: 4689.44, mp: 2344.72 };
  const YEAR = Object.fromEntries(Object.entries(PAY).map(([k, m]) => [k, m * 13]));
  const DOC_PM = 'https://transparencia.ad/en/personal-i-retribucions/cap-de-govern';
  const DOC_MIN = 'https://www.transparencia.ad/en/personal-i-retribucions/ministeri-de-finances';
  const DOC_CG = 'https://seu.consellgeneral.ad/documentPublic/download/1835';
  const pol = (key, icon, url) => ({ kind: 'stat', key, icon, regime: 'official', lo: YEAR[key], hi: YEAR[key], url });
  const POLITICIANS = [
    pol('sindic', '🏛️', DOC_CG), pol('pm', '⭐', DOC_PM), pol('minister', '💼', DOC_MIN), pol('mpFull', '🪑', DOC_CG), pol('mp', '🪑', DOC_CG),
  ];

  const SRC = {
    law: 'https://www.consellgeneral.ad/ca/arxiu/arxiu-de-lleis-i-textos-aprovats-en-legislatures-anteriors/vi-legislatura-2011-2015/copy_of_lleis-aprovades/llei-5-2014-del-24-d2019abril-de-l2019impost-sobre-la-renda-de-les-persones-fisiques/at_download/PDF',
    guide: 'https://www.govern.ad/documents/d/guest/guia_irpf',
    cass: 'https://www.consellgeneral.ad/fitxers/documents/lleis-2008/llei-17-2008.pdf',
    minWage: 'https://www.cass.ad/sites/default/files/arxius/Circular%20informativa%20salari%20m%C3%ADnim%20a%20partir%20de%20l%271%20de%20juliol%20del%202026.pdf',
    wages: 'https://www.diariandorra.ad/nacional/261215/salari-mitja-creix-5-3-setembre-i-situa-2-753-euros_211099.html',
    vat: 'https://www.govern.ad/ca/impost-general-indirecte',
    selfTiers: 'https://www.cass.ad/sites/default/files/documentsvaris/CASS_Quadriptic%20compte%20propi_calendari_0.pdf',
    selfLaw: 'https://www.consellgeneral.ad/fitxers/documents/lleis-2023/llei-11-2023-del-30-de-gener-de-mesures-per-al-treballador-per-compte-propi',
    selfBase: 'https://www.cass.ad/sites/default/files/arxius/CASS_COMPLEMENT%20ART99%20COMPTE%20PROPI%20fitxa%2009-07-2026.pdf',
    fam: 'https://www.govern.ad/ca/tematiques/ajuts-i-subvencions/afers-socials-i-igualtat',
    famRule: 'https://www.cleiss.fr/docs/regimes/regime_andorre.html',
    famIncome: 'https://www.cass.ad/sites/default/files/documents/DLFE-1330.pdf',
    polPay: DOC_PM,
    mpPay: DOC_CG,
  };

  const employee = G => {
    const gen = P.ee.gen * G, pen = P.ee.pen * G, ins = gen + pen;
    const exp = Math.min(P.exp.rate * G, P.exp.max);
    return { G, gen, pen, ins, exp, N: Math.max(0, G - ins - exp) };
  };
  const employerSide = G => {
    const gen = P.er.gen * G, pen = P.er.pen * G;
    return { gen, pen, er: gen + pen };
  };

  // One taxpayer. The bonus is always worked out on the plain 24,000 minimum, before family reductions.
  function personTax(N, M, fam) {
    const minUsed = Math.min(N, M), famUsed = Math.min(Math.max(0, N - M), fam);
    const base = Math.max(0, N - M - fam);
    const quota = P.rate * base;
    const bonusMax = Math.min(P.bonus.max, P.bonus.share * P.rate * Math.max(0, N - P.min));
    const bonus = Math.min(bonusMax, quota);
    return { N, M, minUsed, fam, famUsed, base, quota, bonusMax, bonus, tax: quota - bonus };
  }

  // A spouse with little or no income hands over the unused part of their minimum, up to 40,000 between the two.
  const minFor = (mine, other) => other ? Math.max(P.min, P.minSpouse - Math.min(other.N, P.min)) : P.min;

  function householdTax(mine, partner, kids) {
    const share = partner ? .5 : 1;
    const fam = kids * P.kid * share;
    const me = personTax(mine.N, minFor(mine, partner), fam);
    const meNoKids = personTax(mine.N, minFor(mine, partner), 0);
    const them = partner ? personTax(partner.N, minFor(partner, mine), fam) : null;
    const themNoKids = partner ? personTax(partner.N, minFor(partner, mine), 0) : null;
    const pre = meNoKids.tax + (themNoKids ? themNoKids.tax : 0);
    const total = me.tax + (them ? them.tax : 0);
    return { me, them, meNoKids, themNoKids, pre, total };
  }

  const none = employee(0);

  // Your share = the household with your pay minus the household without it.
  function incomeTaxes(u, s, env) {
    const couple = s.household === 'joint', pu = couple ? env.partner : null;
    const hh = householdTax(u, pu, s.children);
    const wo = couple ? householdTax(none, pu, s.children) : null;
    const preWo = wo ? wo.pre : 0, totWo = wo ? wo.total : 0;
    const ir = hh.pre - preWo;
    const kids = (hh.total - hh.pre) - (totWo - preWo);
    return { hh, wo, ir, kids };
  }

  // Yearly income counted for the family benefit: pay or turnover after CASS.
  const counted = u => u.G - (u.ins || 0) - (u.fee || 0);
  const famLimit = (couple, kids) => 12 * P.fam.lecs * (1 + (couple ? P.fam.partner : P.fam.lone) + P.fam.child * kids);
  const famYear = kids => 12 * P.fam.share * P.fam.lecs * kids;

  // Help for a home without any pay isn't counted as something your job takes away.
  function familyBenefit(u, s, env) {
    if (!s.pa || !s.children || s.regime === 'minister') return { ben: 0 };
    const couple = s.household === 'joint', theirs = couple ? counted(env.partner) : 0, limit = famLimit(couple, s.children);
    const paid = v => v > 0 && v < limit ? famYear(s.children) : 0;
    const income = counted(u) + theirs, benWith = paid(income), benWithout = paid(theirs);
    return { ben: benWith - benWithout, fam: { income, limit, benWith, benWithout } };
  }

  // The tier depends on last year's net income; we assume last year looked like this one.
  function selfEmployed(G, kind) {
    const flat = kind !== 'real', exp = flat ? P.self.flat * G : 0;
    const tier = TIERS.find(b => (flat ? G - exp : G - b.fee) < b.upTo);
    const fee = Math.min(G, tier.fee);
    return { G, flat, tier, exp, fee, m: G / 12, N: flat ? G - exp : G - fee };
  }

  function computeFreelance(G, s, env) {
    const u = selfEmployed(G, s.fl), tax = Object.assign(incomeTaxes(u, s, env), familyBenefit(u, s, env));
    const net = G - u.fee - tax.ir - tax.kids + tax.ben, vatShare = s.vatRate / (100 + s.vatRate);
    return { G, cost: G, net, u, tax, vatShare, regime: 'freelance',
      parts: { er: 0, sf: u.fee, ee: 0, ir: tax.ir, kids: tax.kids, ben: -tax.ben, vat: s.vat ? Math.max(0, net) * vatShare : 0 } };
  }

  function compute(G, s, env) {
    if (s.regime === 'freelance') return computeFreelance(G, s, env);
    const u = employee(G);
    u.m = G / s.factor;
    const tax = Object.assign(incomeTaxes(u, s, env), familyBenefit(u, s, env));
    const emp = employerSide(G);
    const net = G - u.ins - tax.ir - tax.kids + tax.ben;
    const vatShare = s.vatRate / (100 + s.vatRate);
    const vat = s.vat ? Math.max(0, net) * vatShare : 0;
    return { G, cost: G + emp.er, net, u, tax, emp, vatShare, regime: s.regime === 'minister' ? 'minister' : undefined,
      parts: { er: emp.er, sf: 0, ee: u.ins, ir: tax.ir, kids: tax.kids, ben: -tax.ben, vat } };
  }

  const COMP_KEYS = ['er', 'sf', 'ee', 'ir', 'kids', 'ben', 'vat'];
  const COMP_COLORS = { er: 'var(--k-er)', sf: 'var(--k-ee)', ee: 'var(--k-ee)', ir: 'var(--k-ir)', kids: 'var(--k-reg)', ben: 'var(--k-pa)', vat: 'var(--k-vat)' };
  const ROW_DEFS = [
    { key: 'full', color: 'var(--c-full)', set: ['er', 'sf', 'ee', 'ir', 'kids', 'ben', 'vat'], base: 'cost' },
    { key: 'work', color: 'var(--c-work)', set: ['er', 'sf', 'ee', 'ir', 'kids', 'ben'], base: 'cost' },
    { key: 'employee', color: 'var(--c-emp)', set: ['ee', 'ir', 'kids', 'ben'], base: 'G' },
  ];
  const BASE_TIP = { cost: 'cost', G: 'gross' };

  // Gross pay whose net work income reaches N (the 3% expense cap binds above 83,333).
  const grossFor = N => {
    const g = N / (1 - P.ee.gen - P.ee.pen - P.exp.rate);
    return g * P.exp.rate <= P.exp.max ? g : (N + P.exp.max) / (1 - P.ee.gen - P.ee.pen);
  };

  function tips(x) {
    const s = x.s;
    const row = (label, v) => `<tr><td>${label}</td><td>${eur(v)}</td></tr>`;
    const tot = (label, v) => `<tr class="t"><td>${label}</td><td>${eur(v)}</td></tr>`;
    const irTable = (p, label) => `${label ? `<tr><td colspan="2"><b>${label}</b></td></tr>` : ''}
      ${row(t('bd.taxable'), p.N)}
      ${row('− ' + t('bd.minimum'), -p.minUsed)}
      ${row(`${pct(P.rate, 0)} × ${eur(p.base)}`, p.quota)}
      ${p.bonus > .005 ? row('− ' + t('bd.bonus'), -p.bonus) : ''}
      ${tot(t('tip.irPre'), p.tax)}`;
    const ministerTips = {
      gross: () => `<h4>${t('bd.minGross')}</h4><p>${t('tip.minGross')}</p>${sources('polPay')}`,
      cost: () => `<h4>${t('bd.stateCost')}</h4><p>${t('tip.stateCost')}</p>`,
    };
    const tipBuilders = {
      ministerRules: () => `<h4>${t('ministerOn')}</h4><p>${t('tip.ministerRules', eur2(PAY.pm), eur2(PAY.minister))}</p>${sources('polPay')}`,
      factor12: () => `<h4>${t('tip.monthsPaid', 12)}</h4><p>${t('tip.f12')}</p>`,
      factor14: () => `<h4>${t('tip.monthsPaid', 14)}</h4><p>${t('tip.f14')}</p>`,
      joint: () => `<h4>${t('tip.jointH')}</h4><p>${t('tip.joint', eur(P.min), eur(P.minSpouse))}</p>${sources('guide')}`,
      gross: r => `<h4>${t('bd.gross')}</h4><p>${r ? t('tip.grossCalc', eur2(r.u.m), s.factor, eur(r.G)) : ''} ${t('tip.gross')}</p>`,
      cost: r => {
        if (!r) return `<h4>${t('tip.costH')}</h4><p>${t('tip.costShort')}</p>`;
        return `<h4>${t('bd.cost')}</h4><table>${row(t('bd.gross'), r.G)}${row(t('comp.er'), r.parts.er)}${tot(t('tip.costH'), r.cost)}</table><p class="m">${t('tip.costM')}</p>`;
      },
      er: r => `<h4>${t('comp.er')}</h4><p>${t('tip.er')}</p>${r ? `<table>
          ${row(`${t('bd.erGen')} ${pct(P.er.gen, 0)} × ${eur(r.G)}`, r.emp.gen)}
          ${row(`${t('bd.erPen')} ${pct(P.er.pen, 1)} × ${eur(r.G)}`, r.emp.pen)}
          ${tot(`${t('total')} ${pct(r.parts.er / r.G, 1)}`, r.parts.er)}</table>` : ''}${sources('cass')}`,
      erGen: () => `<h4>${t('bd.erGen')}</h4><p>${t('tip.erGen')}</p>${sources('cass')}`,
      erPen: () => `<h4>${t('bd.erPen')}</h4><p>${t('tip.erPen')}</p>${sources('cass')}`,
      ee: r => `<h4>${t('comp.ee')}</h4><p>${t('tip.ee')}</p>${r ? `<table>
          ${row(`${t('bd.eeGen')} ${pct(P.ee.gen, 0)} × ${eur(r.G)}`, r.u.gen)}
          ${row(`${t('bd.eePen')} ${pct(P.ee.pen, 1)} × ${eur(r.G)}`, r.u.pen)}
          ${tot(t('youPay'), r.u.ins)}</table>` : ''}${sources('cass')}`,
      eeGen: () => `<h4>${t('bd.eeGen')}</h4><p>${t('tip.eeGen')}</p>${sources('cass')}`,
      eePen: () => `<h4>${t('bd.eePen')}</h4><p>${t('tip.eePen')}</p>${sources('cass')}`,
      exp: r => `<h4>${t('bd.exp')}</h4><p>${t('tip.exp', eur(P.exp.max))}</p>${sources('guide')}`,
      taxable: r => `<h4>${t('bd.taxable')}</h4><p>${t('tip.taxable', eur(P.exp.max))}</p>${r ? `<table>
          ${row(t('bd.gross'), r.G)}${row('− ' + t('comp.ee'), -r.u.ins)}${row('− ' + t('bd.exp'), -r.u.exp)}${tot(t('bd.taxable'), r.u.N)}</table>` : ''}${sources('guide')}`,
      minimum: () => `<h4>${t('bd.minimum')}</h4><p>${t('tip.minimum', eur(P.min), eur(P.minSpouse))}</p>${sources('guide')}`,
      bonus: () => `<h4>${t('bd.bonus')}</h4><p>${t('tip.bonus', eur(P.min), eur(P.bonus.max), eur(P.min + P.bonus.max / (P.bonus.share * P.rate)))}</p>${sources('guide', 'law')}`,
      ir: r => {
        if (!r) return `<h4>${t('comp.ir')}</h4><p>${t('tip.irShort', eur(P.min), eur(40000))}</p>${sources('guide', 'law')}`;
        const h = r.tax.hh;
        return `<h4>${t('comp.ir')}</h4><p class="m">${t('tip.irM')}</p><table>
          ${irTable(h.meNoKids, h.them ? t('tip.irYou') : '')}
          ${h.them ? irTable(h.themNoKids, t('tip.irPartner')) : ''}
          ${h.them ? `${tot(t('tip.irHousehold'), h.pre)}${row('− ' + t('tip.irWithout'), -r.tax.wo.pre)}${tot(t('tip.irYours'), r.parts.ir)}` : ''}
          </table>${sources('guide', 'law')}`;
      },
      kids: r => {
        const h = r && r.tax.hh;
        return `<h4>${t('comp.kids')}</h4><p>${t('tip.kids', eur(P.kid), eur(P.kid * P.rate))}</p>${h && s.children ? `<table>
          ${row(t('tip.kidsBase', s.children), h.me.fam)}
          ${row(t('tip.kidsUsedMe'), h.me.famUsed)}
          ${h.them ? row(t('tip.kidsUsedThem'), h.them.famUsed) : ''}
          ${tot(t('tip.irYours'), -r.parts.kids)}</table>` : ''}${sources('guide')}`;
      },
      paToggle: () => `<h4>${t('comp.ben')}</h4><p>${t('tip.paToggle')}</p>${sources('fam', 'famRule')}`,
      ben: r => {
        const d = r && r.tax.fam;
        return `<h4>${t('comp.ben')}</h4><p>${t('tip.ben', eur2(P.fam.share * P.fam.lecs), eur2(P.fam.lecs))}</p>${d ? `<table>
          ${row(t('tip.benIncome'), d.income / 12)}${row(t('tip.benLimit'), d.limit / 12)}${tot(t('tip.benYear'), d.benWith)}
          ${d.benWithout ? `${row('− ' + t('tip.benWithout'), -d.benWithout)}${tot(t('tip.irYours'), -r.parts.ben)}` : ''}</table>` : ''}<p class="m">${t('tip.benM')}</p>${sources('fam', 'famRule', 'famIncome')}`;
      },
      vat: r => `<h4>${t('tip.vatH')}</h4>
        <p>${t('tip.vat1', vr(s.vatRate) + '%', eur(100), eur(100 + s.vatRate, 2), eur(s.vatRate, 2))}</p>
        <p>${t('tip.vat2', vr(s.vatRate), vr(100 + s.vatRate), pct(x.vatShare(), 2))}</p>
        ${r ? `<p>${t('tip.vat3', eur(r.net), pct(x.vatShare(), 2), eur(r.parts.vat))}</p>` : ''}
        <p class="m">${t('tip.vatM')}</p>${sources('vat')}`,
      net: r => `<h4>${t('bd.net')}</h4><p>${t('tip.net', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('yourNetPay')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? t('tip.yoursCalc', eur(r.net - r.parts.vat), pct((r.net - r.parts.vat) / r.cost)) : ''}</p>`,
    };
    const freelanceTips = {
      cost: () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`,
      gross: () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`,
      sf: r => `<h4>${t('comp.sf')}</h4><p>${t('tip.sf', eur(P.self.avg))}</p><table>
          <tr><td><b>${t('tip.sfNet')}</b></td><td><b>${t('tip.sfFee')}</b></td></tr>
          ${TIERS.map((b, i) => `<tr${r && r.u.tier === b ? ' class="t"' : ''}><td>${b.upTo === INF ? t('tip.sfOver', eur(TIERS[i - 1].upTo)) : t('tip.sfUpTo', eur(b.upTo))} (${pct(b.share, 1)})</td><td>${eur(b.fee)}</td></tr>`).join('')}</table>
          <p class="m">${t('tip.sfM')}</p>${sources('selfTiers', 'selfLaw', 'selfBase')}`,
      flatExp: r => `<h4>${t('bd.flatExp')}</h4><p>${t('tip.flatExp', eur(P.self.flatMax), eur(P.self.flatMaxDegree))}</p>${r ? `<table>${tot(`${pct(P.self.flat, 0)} × ${eur(r.G)}`, r.u.exp)}</table>` : ''}${sources('guide')}`,
      taxable: r => `<h4>${t('bd.netBiz')}</h4><p>${t(s.fl === 'real' ? 'tip.netBizReal' : 'tip.netBizFlat')}</p>${r ? `<table>
          ${row(t('f.basis.gross'), r.G)}${r.u.flat ? row('− ' + t('bd.flatExp'), -r.u.exp) : row('− ' + t('comp.sf'), -r.u.fee)}${tot(t('bd.netBiz'), r.u.N)}</table>` : ''}${sources('guide')}`,
      net: r => `<h4>${t('f.yourNetSalary')}</h4><p>${t('f.tip.net')}${r ? ` <b>${eur(r.net)}</b> (${eur(r.net / 12)} ${t('aMonth')})` : ''}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('f.yourNetPay')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? ` <b>${eur(r.net - r.parts.vat)}</b> (${pct((r.net - r.parts.vat) / r.cost)})` : ''}</p>`,
    };
    return { tipBuilders, ministerTips, freelanceTips };
  }

  function breakdown(r, x) {
    if (r.regime === 'freelance') return breakdownFreelance(r);
    const p = r.parts, min = r.regime === 'minister', me = r.tax.hh.meNoKids;
    const L = [
      { op: '', k: 'gross', label: t(min ? 'bd.minGross' : 'bd.gross'), v: r.G },
      { op: '+', k: 'erGen', label: t('bd.erGen'), v: r.emp.gen, tax: r.emp.gen, cls: 'sub' },
      { op: '+', k: 'erPen', label: t('bd.erPen'), v: r.emp.pen, tax: r.emp.pen, cls: 'sub' },
      { op: '=', k: 'cost', label: t(min ? 'bd.stateCost' : 'bd.cost'), v: r.cost, cls: 'tot' },
      { op: '', k: 'gross', label: t(min ? 'bd.minGross' : 'bd.gross'), v: r.G },
      { op: '−', k: 'eeGen', label: t('bd.eeGen'), v: r.u.gen, tax: r.u.gen },
      { op: '−', k: 'eePen', label: t('bd.eePen'), v: r.u.pen, tax: r.u.pen },
      { op: '', k: 'exp', label: t('bd.exp'), v: r.u.exp, cls: 'sub' },
      { op: '', k: 'taxable', label: t('bd.taxable'), v: r.u.N, cls: 'sub' },
      { op: '', k: 'minimum', label: t('bd.minimum'), v: me.minUsed, cls: 'sub' },
    ];
    if (me.bonus > .5) L.push({ op: '', k: 'bonus', label: t('bd.bonus'), v: me.bonus, cls: 'sub' });
    L.push({ op: p.ir < 0 ? '+' : '−', k: 'ir', label: t('comp.ir'), v: Math.abs(p.ir), tax: p.ir });
    if (Math.abs(p.kids) > .5) L.push({ op: p.kids < 0 ? '+' : '−', k: 'kids', label: t(p.kids < 0 ? 'kidsReceived' : 'kidsLost'), v: Math.abs(p.kids), tax: p.kids });
    if (Math.abs(p.ben) > .5) L.push({ op: p.ben < 0 ? '+' : '−', k: 'ben', label: t('comp.ben'), v: Math.abs(p.ben), tax: p.ben });
    L.push({ op: '=', k: 'net', label: t('bd.net'), v: r.net, cls: 'tot' });
    return L;
  }

  function breakdownFreelance(r) {
    const p = r.parts, me = r.tax.hh.meNoKids, sf = { op: '−', k: 'sf', label: t('comp.sf'), v: p.sf, tax: p.sf };
    const L = [
      { op: '', k: 'gross', label: t('f.basis.gross'), v: r.G }, sf,
      ...(r.u.flat ? [{ op: '', k: 'flatExp', label: t('bd.flatExp'), v: r.u.exp, cls: 'sub' }] : []),
      { op: '', k: 'taxable', label: t('bd.netBiz'), v: r.u.N, cls: 'sub' },
      { op: '', k: 'minimum', label: t('bd.minimum'), v: me.minUsed, cls: 'sub' },
    ];
    if (me.bonus > .5) L.push({ op: '', k: 'bonus', label: t('bd.bonus'), v: me.bonus, cls: 'sub' });
    L.push({ op: p.ir < 0 ? '+' : '−', k: 'ir', label: t('comp.ir'), v: Math.abs(p.ir), tax: p.ir });
    if (Math.abs(p.kids) > .5) L.push({ op: p.kids < 0 ? '+' : '−', k: 'kids', label: t(p.kids < 0 ? 'kidsReceived' : 'kidsLost'), v: Math.abs(p.kids), tax: p.kids });
    if (Math.abs(p.ben) > .5) L.push({ op: p.ben < 0 ? '+' : '−', k: 'ben', label: t('comp.ben'), v: Math.abs(p.ben), tax: p.ben });
    L.push({ op: '=', k: 'net', label: t('f.yourNetSalary'), v: r.net, cls: 'tot' });
    return L;
  }

  const bonusEnd = P.min + P.bonus.max / (P.bonus.share * P.rate);

  // Net income where tax starts: the bonus also wipes out the first tax above a raised tax-free amount.
  const taxStart = free => {
    const inBonus = 2 * free - P.min;
    return inBonus < bonusEnd ? inBonus : free + P.bonus.max / P.rate;
  };

  function zones(x) {
    const s = x.s, fl = s.regime === 'freelance', flat = s.fl !== 'real', months = x.months();
    const partner = s.household === 'joint' ? x.env().partner : null;
    const fam = s.children * P.kid * (partner ? .5 : 1), free = minFor(null, partner) + fam;
    const at = N => (!fl ? grossFor(N) : flat ? N / (1 - P.self.flat) : N + TIERS.find(b => N < b.upTo).fee) / months;
    const list = [], start = taxStart(free), end = bonusEnd;
    const steps = [{ k: 'taxStart', N: start, args: [eur(free), start < end] }];
    if (start < end) steps.push({ k: 'fullRate', N: end, args: [eur(P.min), eur(end), eur(P.bonus.max)] });

    if (fl) {
      const low = TIERS[0].fee / months;
      list.push({ k: 'floor', kind: 'trap', band: [0, low], args: [eur(TIERS[0].fee)] });
      TIERS.slice(0, -1).forEach((b, i) => {
        const m = (flat ? b.upTo / (1 - P.self.flat) : b.upTo + b.fee) / months;
        // A tax step next to a tier jump shares its zone.
        const j = steps.findIndex(z => Math.abs(at(z.N) - m) < 250);
        const with_ = j < 0 ? '' : steps.splice(j, 1)[0].k;
        list.push({ k: 'tier' + (i + 1), kind: 'cliff', band: [m, m], args: [eur(b.upTo), eur(b.fee), eur(TIERS[i + 1].fee), with_] });
      });
    }
    // Your first euros take back the tax-free amount your partner was using.
    if (partner) {
      const lost = P.minSpouse - P.min, fp = partner.N - fam;
      const spare = personTax(partner.N, P.min, 0).bonusMax / P.rate;
      const lo = Math.max(0, P.minSpouse - (fp - spare));
      if (lost - lo >= 1500) list.push({ k: 'spouse', kind: 'trap', band: [at(lo), at(lost)], args: [eur(P.min), eur((lost - lo) * P.rate)] });
    }
    if (s.pa && s.children) {
      const joint = !!partner, limit = famLimit(joint, s.children), left = limit - (joint ? counted(partner) : 0);
      const m = left > 0 && x.firstMonthly(g => counted(fl ? selfEmployed(g * months, s.fl) : employee(g * months)) >= left);
      if (m) list.push({ k: 'ben', kind: 'cliff', band: [m, m], args: [eur(famYear(s.children)), eur(limit / 12), joint && s.partnerGross > 0] });
    }
    return [...list, ...steps.map(z => ({ k: z.k, kind: 'step', band: [at(z.N), at(z.N)], args: z.args }))];
  }

  // Social benefits a month on 1 January 2027, for the compare page and the map: see `social` in add_country.md.
  const SOCIAL = {
    minIncome: { name: 'ajuts econòmics ocasionals', single: null, couple: null, couple2: null, housing: 'separate', housingSingle: null, from: '2027-01', src: ['https://www.consellgeneral.ad/ca/arxiu/arxiu-de-lleis-i-textos-aprovats-en-legislatures-anteriors/vi-legislatura-2011-2015/copy_of_lleis-aprovades/llei-6-2014-del-24-d2019abril-de-serveis-socials-i-sociosanitaris/at_download/PDF', 'https://www.alto.ad/business/rental-assistance-drops-affordable-housing--260521', 'https://immigrantinvest.com/insider/andorra-minimum-wage-rise-2027/'] },
    unemployment: { name: 'prestació per desocupació involuntària', rate: 72, base: 'flat', rateLater: null, laterFrom: null, min: null, max: null, atMedian: 1641.47, months: 6, needMonths: 36, needWithin: 60, from: '2027-01', src: ['https://www.cleiss.fr/docs/regimes/regime_andorre.html', 'https://www.issa.int/sites/default/files/documents/2024-12/Andorra.pdf', 'https://www.cass.ad/sites/default/files/arxius/Circular%20informativa%20salari%20m%C3%ADnim%20a%20partir%20de%20l%271%20de%20juliol%20del%202026.pdf', 'https://immigrantinvest.com/insider/andorra-minimum-wage-rise-2027/'] },
    child: { name: 'prestació familiar per fill a càrrec', one: 164.15, two: 328.29, tested: true, until: 18, from: '2027-01', src: ['https://www.consellgeneral.ad/ca/arxiu/arxiu-de-lleis-i-textos-aprovats-en-legislatures-anteriors/vi-legislatura-2011-2015/copy_of_lleis-aprovades/llei-6-2014-del-24-d2019abril-de-serveis-socials-i-sociosanitaris/at_download/PDF', 'https://www.cleiss.fr/docs/regimes/regime_andorre.html', 'https://www.cass.ad/sites/default/files/arxius/Circular%20informativa%20salari%20m%C3%ADnim%20a%20partir%20de%20l%271%20de%20juliol%20del%202026.pdf', 'https://immigrantinvest.com/insider/andorra-minimum-wage-rise-2027/'] },
    leave: { motherWeeks: 20, motherPay: 100, fatherWeeks: 10, fatherPay: 100, sharedWeeks: 0, sharedPay: 0, fatherReserved: 10, from: '2027-01', src: ['https://www.cass.ad/sites/default/files/arxius/CASS_prestaci%C3%B3%20econ%C3%B2mica%20per%20paternitat_persona%20assalariada_fitxa%2004-08-2026_0.pdf', 'https://www.cleiss.fr/docs/regimes/regime_andorre.html', 'https://www.issa.int/sites/default/files/documents/2024-12/Andorra.pdf'] },
    sick: { pay: 47.7, waitDays: 3, employerWeeks: 0, maxWeeks: 156, from: '2024-01', src: ['https://www.cleiss.fr/docs/regimes/regime_andorre.html', 'https://www.issa.int/sites/default/files/documents/2024-12/Andorra.pdf'] },
    pension: { ageMen: 65, ageWomen: 65, floor: 1641.47, minFull: null, from: '2027-01', src: ['https://www.consellgeneral.ad/ca/arxiu/arxiu-de-lleis-i-textos-aprovats-en-legislatures-anteriors/vi-legislatura-2011-2015/copy_of_lleis-aprovades/llei-6-2014-del-24-d2019abril-de-serveis-socials-i-sociosanitaris/at_download/PDF', 'https://www.issa.int/sites/default/files/documents/2024-12/Andorra.pdf', 'https://www.cass.ad/sites/default/files/arxius/20260720_WEB_Presentaci%C3%B3_Jubilaci%C3%B3.pdf', 'https://www.cass.ad/sites/default/files/arxius/Circular%20informativa%20salari%20m%C3%ADnim%20a%20partir%20de%20l%271%20de%20juliol%20del%202026.pdf', 'https://immigrantinvest.com/insider/andorra-minimum-wage-rise-2027/'] },
    health: { kind: 'insurance' },
    // No recent official source confirms these.
    unsure: ['pension.floor', 'unemployment.atMedian', 'unemployment.months', 'child.one', 'child.two', 'sick.pay'],
  };

  return {
    social: SOCIAL,
    GAPS: ['rules2025', 'next', 'flYear', 'flFlat', 'flLeft', 'singleParent', 'kidsAge', 'benRule', 'benRent', 'minWage', 'wages', 'govPay', 'mpPay', 'notIncl'],
    P, SRC, REF_WAGES, POLITICIANS, ROW_DEFS, COMP_KEYS, COMP_COLORS, BASE_TIP,
    currency: 'EUR', nextStep: 100,
    regions: [], sizes: [], minRoles: MIN_ROLES, factors: [12, 14], factorDigits: 0, vatStandard: 4.5,
    features: { pa: true }, benefits: ['ben'],
    communes: false,
    local: null,
    state: { salary: 2800, factor: 12, minRole: 'minister', commune: '', region: '', local: 0, vatRate: 4.5, size: '', pa: true },
    urlFields: { benefits: ['pa', 'bool'], role: ['minRole', 'str', MIN_ROLES] },
    minSalary: role => YEAR[role],
    env: s => ({ partner: employee(Math.max(0, Number(s.partnerGross) || 0)) }),
    compute,
    own: (p, plain, env) => ({ net: compute(p.lo, { ...plain, regime: 'minister' }, env).net, allow: 0 }),
    segLabels: { kids: 'kidsLost', ben: 'benLost' }, recvLabels: { kids: 'kidsReceived', ben: 'benReceived' },
    polNote: p => 'polNote.' + p.key,
    polTipNote: p => 'polNote.' + p.key,
    polSrc: p => t(p.url === DOC_CG ? 'src.mpPay' : 'src.polPay'),
    polNoteLink: 'polPay',
    refKeys: ['er', 'ee', 'self', 'ir', 'kids', 'vat', 'minister', 'ben', 'notIncl'],
    tips, breakdown, zones,
    freelance: { kinds: KINDS, max: { flat: P.self.flatMax }, src: { flat: ['guide', 'selfTiers'], real: ['guide', 'selfLaw'] } },
  };
};
