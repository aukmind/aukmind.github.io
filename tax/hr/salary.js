// Croatian salary rules for income year 2026. Loaded by ../index.html?country=hr.
window.TAX_COUNTRY = ({ t, eur, eur2, num, pct, int, vr, esc, link, sources }) => {
  const MIN_ROLES = ['mp', 'minister', 'dpm', 'pm'];
  // The shell's employer-size row is used for the worker's age: the youth cut in ZPD art. 46(2).
  const AGES = ['std', 'u30', 'u25'];
  // The region row says whether the 50% assisted-area cut applies (ZPD art. 24(5), 46(1)); a municipality sets it.
  const AREAS = ['std', 'pp'];

  const P = {
    // ZPD art. 14: 600 € a month; children and dependants as coefficients of it.
    ded: 600 * 12,
    kids: [.5, .7, 1, 1.4, 1.9, 2.5, 3.2, 4, 4.9],
    depCoef: .5,
    depMax: 6 * 600,
    thr: 60000,
    youth: { std: 0, u30: .5, u25: 1 },
    areaCut: .5,
    // Zakon o doprinosima: pension pillars from pay, health on top; ceiling for pension only (NN 150/25).
    mio1: .15, mio2: .05, health: .165, maxM: 11958,
    relief: { full: 300, lo: 700, hi: 1300 },
    // Doplatak za djecu: % of the budget base (441.44 €) by household income per member, monthly.
    dz: { base: 441.44, bands: [[.2, .14], [.4, .125], [.6, .11], [1, .09], [1.4, .07]], extra: 66.36 },
    // Zajamčena minimalna naknada (ZMN), 2026: each person's share of the base, and what comes with it (housing help, energy help).
    zmn: { base: 170, single: 1, adult: .7, child: .95, lone: 1.45, loneChild: 1.15, cap: 1.5 * 1050, home: .3, energy: 70 },
    // Self-employed: monthly contribution base = coefficient x 1,993 € (NN 150/25); lump-sum tax by turnover band (ZPD art. 82).
    fl: {
      pausal: { base: 797.20, bands: [11300, 15300, 19900, 30600, 40000, 50000, 60000], share: .15, rate: .12 },
      obrt: { base: 1295.45 },
    },
    // Default rates when a city made no decision (ZPD art. 19.a(5)); the reference table shows these.
    brackets: [[60000, .20], [Infinity, .30]],
  };

  // Minimum wage: NN 132/25. Median: DZS, June 2026. Mean: DZS, January to August 2026 (NN 136/26).
  const REF_WAGES = [
    { key: 'min', m: 1050, year: 2026, color: '--w-min' },
    { key: 'med', m: 1850, year: 2026, color: '--w-med' },
    { key: 'avg', m: 2166, year: 2026, color: '--w-avg' },
  ];

  // Officials: base × coefficient (law art. 12), before the 0.5% per year of service.
  const POL_BASE = 947.18, COEF = { pres: 9.30, pm: 7.86, speaker: 7.86, dpm: 7.14, minister: 6.42, mp: 5.27 };
  const GOV = Object.fromEntries(Object.entries(COEF).map(([k, c]) => [k, Math.round(POL_BASE * c * 12)]));
  const DOC_GOV = 'https://www.zakon.hr/z/519/zakon-o-obvezama-i-pravima-drzavnih-duznosnika';
  const POLITICIANS = [['pres', '🏰'], ['pm', '⭐'], ['speaker', '🔔'], ['dpm', '🎖️'], ['minister', '💼'], ['mp', '🏛️']]
    .map(([key, icon]) => ({ kind: 'stat', key, icon, regime: key === 'pm' ? 'pm' : 'minister', lo: GOV[key], hi: GOV[key], url: DOC_GOV }));

  const SRC = {
    zpd: 'https://www.zakon.hr/z/85/zakon-o-porezu-na-dohodak',
    rates: 'https://porezna-uprava.gov.hr/hr/porezne-stope-godisnjeg-poreza-na-dohodak/4764',
    groups: 'https://narodne-novine.nn.hr/clanci/sluzbeni/2024_01_3_60.html',
    doprinosi: 'https://www.zakon.hr/z/365/zakon-o-doprinosima',
    bases: 'https://narodne-novine.nn.hr/clanci/sluzbeni/2025_12_150_2237.html',
    relief: 'https://vlada.gov.hr/UserDocsImages/2016/Sjednice/2023/Svibanj/220%20sjednica%20VRH/Izmjene%20poreznih%20propisa.pdf',
    dz: 'https://www.zakon.hr/z/475/zakon-o-doplatku-za-djecu',
    pausal: 'https://porezna-uprava.gov.hr/hr/obrtnici-pausalisti/4564',
    dzBase: 'https://www.rrif.hr/pravo_na_doplatak_za_djecu_u_2026_godini-2495-vijest/',
    minWage: 'https://narodne-novine.nn.hr/clanci/sluzbeni/2025_10_132_1931.html',
    wages: 'https://narodne-novine.nn.hr/eli/sluzbeni/2026/136/1684',
    median: 'https://podaci.dzs.hr/media/v4pkjwnm/rad-2026-1-1_6-prosje%C4%8Dne-mjese%C4%8Dne-neto-i-bruto-pla%C4%87e-zaposlenih-u-2026.pdf',
    vat: 'https://taxsummaries.pwc.com/croatia/individual/other-taxes',
    zmn: 'https://www.zakon.hr/z/222/zakon-o-socijalnoj-skrbi',
    zmnBase: 'https://narodne-novine.nn.hr/eli/sluzbeni/2026/5/27/pdf',
    zmnEx: 'https://vlada.gov.hr/UserDocsImages/2016/Sjednice/2026/Sijecanj/138_sjednica_VRH/Povecanje_naknada_u_sustavu_socijalne_skrbi.pdf',
    energy: 'https://narodne-novine.nn.hr/clanci/sluzbeni/2026_09_101_1210.html',
    govPay: DOC_GOV,
    govBase: 'https://narodne-novine.nn.hr/clanci/sluzbeni/2024_07_88_1532.html',
  };

  const pos = v => Math.max(0, v);
  let HI = {};

  // From the tenth child each step grows by 0.1 more (4.9, 5.9, 7.0, ...).
  const kidsCoef = n => {
    const k = [...P.kids];
    while (k.length < n) k.push(2 * k[k.length - 1] - k[k.length - 2] + .1);
    return k.slice(0, n).reduce((a, b) => a + b, 0);
  };

  function rates(s) {
    const lo = s.local / 100;
    const hi = HI[s.commune] != null ? HI[s.commune] / 100 : Math.min(.33, Math.max(.25, lo + .10));
    return { lo, hi };
  }

  // Monthly cut of the pillar I base for low pay (Zakon o doprinosima art. 21.a).
  const relief = m => m <= P.relief.lo ? Math.min(m, P.relief.full) : m <= P.relief.hi ? .5 * (P.relief.hi - m) : 0;

  function contributions(G, s) {
    const m = pos(G) / 12, capped = Math.min(m, P.maxM), cut = relief(m);
    const only1 = !!s.cadre;
    const r1 = only1 ? P.mio1 + P.mio2 : P.mio1;
    return {
      m, cut: 12 * cut,
      mio1: 12 * r1 * pos(capped - cut),
      mio2: only1 ? 0 : 12 * P.mio2 * capped,
      er: P.health * pos(G),
      r1,
    };
  }

  // Income tax of one person, given the extra deductions (children, dependants) they claim.
  function incomeTax(G, extra, s, age) {
    const c = contributions(G, s);
    const doh = pos(G) - c.mio1 - c.mio2;
    const ded = Math.min(doh, P.ded + extra);
    const base = pos(doh - P.ded - extra);
    const { lo, hi } = rates(s);
    const loTax = lo * Math.min(base, P.thr), hiTax = hi * pos(base - P.thr);
    const youth = (P.youth[age] || 0) * loTax;
    const area = s.region === 'pp' ? P.areaCut * (loTax + hiTax - youth) : 0;
    return { c, doh, ded, base, lo, hi, loTax, hiTax, youth, area, tax: loTax + hiTax - youth - area };
  }

  // Self-employed: fixed contributions, then the lump-sum tax (pausal) or the city's rates on what is left (obrt).
  function freelancer(G, extra, s) {
    const lump = s.fl === 'pausal', F = P.fl[lump ? 'pausal' : 'obrt'], year = 12 * F.base;
    const due = year * (P.mio1 + P.mio2 + P.health), k = Math.min(1, pos(G) / due), r1 = s.cadre ? P.mio1 + P.mio2 : P.mio1;
    const c = { m: G / 12, cut: 0, mio1: k * r1 * year, mio2: s.cadre ? 0 : k * P.mio2 * year, zdr: k * P.health * year, er: 0, r1, year };
    const doh = pos(G - due);
    if (lump) {
      const band = G > 0 ? F.bands.find(b => G <= b + 1e-6) || F.bands[F.bands.length - 1] : 0;
      const base = F.share * band, tax = Math.min(doh, F.rate * base);
      return { c, doh, ded: 0, base: 0, lump: base, band, lo: F.rate, hi: 0, loTax: tax, hiTax: 0, youth: 0, area: 0, tax, forBenefit: pos(base - tax) };
    }
    const base = pos(doh - P.ded - extra), { lo, hi } = rates(s);
    const loTax = lo * Math.min(base, P.thr), hiTax = hi * pos(base - P.thr);
    return { c, doh, ded: Math.min(doh, P.ded + extra), base, lo, hi, loTax, hiTax, youth: 0, area: 0, tax: loTax + hiTax };
  }

  // Household income tax with the children's and dependants' deductions put where they save the most (ZPD art. 17(5)).
  function household(Gu, Gp, s, age, couple) {
    const mine = s.regime === 'freelance' ? (g, extra) => freelancer(g, extra, s) : (g, extra) => incomeTax(g, extra, s, age);
    const kids = kidsCoef(s.children) * P.ded;
    const depU = couple && Gp <= P.depMax ? P.depCoef * P.ded : 0;
    const depP = couple && Gu <= P.depMax ? P.depCoef * P.ded : 0;
    if (!couple) {
      const u = mine(Gu, kids);
      return { u, p: null, kidsU: kids, kids, depU: 0, tax: u.tax };
    }
    const roomU = mine(Gu, 0).base, roomP = incomeTax(Gp, 0, s, 'std').base;
    const cands = [0, kids, kids / 2, Math.min(kids, roomU - depU), kids - Math.min(kids, roomP - depP)].map(v => Math.min(kids, pos(v)));
    let best = null;
    for (const x of cands) {
      const u = mine(Gu, x + depU), p = incomeTax(Gp, kids - x + depP, s, 'std');
      if (!best || u.tax + p.tax < best.tax - 1e-9) best = { u, p, kidsU: x, kids, depU, tax: u.tax + p.tax };
    }
    return best;
  }

  function childBenefit(s, income, couple) {
    const n = s.pa && s.regime !== 'minister' ? s.children : 0;
    if (!n) return { month: 0, perMember: 0, rate: 0 };
    const perMember = pos(income) / 12 / ((couple ? 2 : 1) + n);
    const band = P.dz.bands.find(([to]) => perMember <= to * P.dz.base + 1e-9);
    const rate = band ? band[1] : 0;
    return { month: rate ? n * rate * P.dz.base + Math.min(2, pos(n - 2)) * P.dz.extra : 0, perMember, rate };
  }

  // Monthly guaranteed minimum for a home without savings: what is missing up to the limit, plus the housing and energy help that come with it.
  function minimum(s, income, couple) {
    const Z = P.zmn, n = s.children;
    const share = couple ? 2 * Z.adult + n * Z.child : n ? Z.lone + n * Z.loneChild : Z.single;
    const need = Math.min(Z.cap, Z.base * share), counted = pos(income) / 12, zmn = pos(need - counted);
    const home = Z.home * zmn, energy = zmn > 0 ? Z.energy : 0;
    return { need, counted, zmn, home, energy, total: zmn + home + energy };
  }

  function compute(G, s, env) {
    const fl = s.regime === 'freelance', min = s.regime === 'minister' || s.regime === 'pm', age = min ? 'std' : s.size;
    const couple = s.household === 'joint';
    const Gp = couple ? pos((env && env.partnerGross) || 0) : 0;
    const hh = household(G, Gp, s, age, couple);
    const hh0 = couple ? household(0, Gp, s, age, couple) : { tax: 0 };
    const c = hh.u.c, zdr = c.zdr || 0;
    const pd = hh.tax - hh0.tax;
    const left = G - c.mio1 - c.mio2 - zdr;
    const netOf = h => h.p ? Gp - h.p.c.mio1 - h.p.c.mio2 - h.p.tax : 0;
    // The lump-sum scheme counts for its fixed income, not for the real one.
    const dz = childBenefit(s, (hh.u.forBenefit ?? left - hh.u.tax) + netOf(hh), couple);
    // Your share = with your pay minus without it. A partner you support has no pay of their own to compare with.
    dz.without = couple && Gp > P.depMax ? childBenefit(s, netOf(hh0), couple).month : 0;
    dz.v = 12 * (dz.month - dz.without);
    let ben = null;
    if (s.pa && !min) {
      ben = minimum(s, left - hh.u.tax + netOf(hh), couple);
      ben.wo = Gp > 0 ? minimum(s, netOf(hh0), couple) : null;
      ben.without = ben.wo ? ben.wo.total : 0;
      ben.v = 12 * (ben.total - ben.without);
    }
    const cost = G + c.er;
    const net = left - pd + dz.v + (ben ? ben.v : 0);
    const vatShare = s.vatRate / (100 + s.vatRate);
    const vat = s.vat ? pos(net) * vatShare : 0;
    return {
      G, cost, net, u: hh.u, hh, pd, dz, ben, age, couple, vatShare, regime: fl ? 'freelance' : min ? 'minister' : undefined,
      parts: { er: c.er, mio1: c.mio1, mio2: c.mio2, zdr, pd, dz: -dz.v, zmn: ben ? -ben.v : 0, vat },
    };
  }

  const COMP_KEYS = ['er', 'mio1', 'mio2', 'zdr', 'pd', 'dz', 'zmn', 'vat'];
  const COMP_COLORS = { er: 'var(--k-er)', mio1: 'var(--k-ee)', mio2: 'var(--k-csg)', zdr: 'var(--k-er)', pd: 'var(--k-com)', dz: 'var(--k-pa)', zmn: 'var(--k-reg)', vat: 'var(--k-vat)' };
  const ROW_DEFS = [
    { key: 'full', color: 'var(--c-full)', set: COMP_KEYS, base: 'cost' },
    { key: 'work', color: 'var(--c-work)', set: COMP_KEYS.filter(k => k !== 'vat'), base: 'cost' },
    { key: 'employee', color: 'var(--c-emp)', set: ['mio1', 'mio2', 'pd', 'dz', 'zmn'], base: 'G' },
  ];
  const BASE_TIP = { cost: 'cost', G: 'gross' };
  const p0 = r => pct(r, Math.round(r * 1e4) % 100 ? (Math.round(r * 1e4) % 10 ? 2 : 1) : 0);

  function tips(x) {
    const s = x.s;
    const ministerTips = {
      gross: () => `<h4>${t('bd.minGross')}</h4><p>${t('tip.minGross', eur2(POL_BASE), num(COEF[s.minRole], 2), eur(GOV[s.minRole] / 12))}</p>${sources('govPay', 'govBase')}`,
      cost: () => `<h4>${t('bd.stateCost')}</h4><p>${t('tip.stateCost')}</p>`,
    };
    const tipBuilders = {
      ministerRules: () => `<h4>${t('ministerOn')}</h4><p>${t('tip.ministerRules', eur2(POL_BASE), COEF)}</p>${sources('govPay', 'govBase')}`,
      factor12: () => `<h4>${t('tip.monthsPaid', 12)}</h4><p>${t('tip.f12')}</p>`,
      joint: () => `<h4>${t('tip.jointH')}</h4><p>${t('tip.joint', eur(P.depMax))}</p>${sources('zpd')}`,
      cadre: () => `<h4>${t('cadre')}</h4><p>${t('tip.cadre')}</p>${sources('doprinosi')}`,
      paToggle: () => `<h4>${t('comp.zmn')}</h4><p>${t('tip.paToggle')}</p><p>${t('tip.dzToggle', eur2(1.4 * P.dz.base))}</p>${sources('zmn', 'dz', 'dzBase')}`,
      zmn: r => {
        const d = r && r.ben, line = (label, v) => `<tr><td>${label}</td><td>${eur(v)}</td></tr>`;
        return `<h4>${t('comp.zmn')}</h4><p>${t('tip.zmn', p0(P.zmn.home), eur(P.zmn.energy))}</p>${d ? `<table>
          ${line(t('tip.zmnNeed'), d.need)}${line(t('tip.zmnCounted'), d.counted)}
          ${['zmn', 'home', 'energy'].filter(k => d[k] > .5).map(k => line('+ ' + t('zmn.' + k), d[k])).join('')}
          ${d.without ? line('− ' + t('tip.dzWithout'), -d.without) : ''}
          <tr class="t"><td>${t('tip.dzYours')}</td><td>${eur(d.v)}</td></tr></table>` : ''}${sources('zmn', 'zmnBase', 'zmnEx', 'energy')}`;
      },
      pdRule: () => `<h4>${t('pdLabel')}</h4><p>${t('tip.pdRule')}</p>${sources('rates', 'zpd')}`,
      size: () => `<h4>${t('employerSize')}</h4><p>${t('tip.size')}</p>${sources('zpd')}`,
      reg: () => `<h4>${t('region')}</h4><p>${t('tip.reg')}</p>${sources('groups', 'zpd')}`,
      gross: r => `<h4>${t('bd.gross')}</h4><p>${r ? t('tip.grossCalc', eur2(r.G / 12), 12, eur(r.G)) : ''} ${t('tip.gross')}</p>`,
      cost: r => {
        if (!r) return `<h4>${t('tip.costH')}</h4><p>${t('tip.costShort')}</p>`;
        return `<h4>${t('bd.cost')}</h4><table>
          <tr><td>${t('bd.gross')}</td><td>${eur(r.G)}</td></tr>
          <tr><td>${t('comp.er')}</td><td>${eur(r.parts.er)}</td></tr>
          <tr class="t"><td>${t('tip.costH')}</td><td>${eur(r.cost)}</td></tr></table>`;
      },
      er: r => `<h4>${t('comp.er')}</h4><p>${t('tip.er')}</p>
          ${r && r.G > 0 ? `<p>16.5% × ${eur(r.G)} = <b>${eur(r.parts.er)}</b></p>` : ''}${sources('doprinosi')}`,
      mio1: r => `<h4>${t('comp.mio1')}</h4><p>${t('tip.mio1', eur(P.maxM), eur(P.relief.full), eur(P.relief.lo), eur(P.relief.hi))}</p>
          ${r ? `<table><tr><td>${t('tip.base')}</td><td>${eur(Math.min(r.G, 12 * P.maxM))}</td></tr>
            ${r.u.c.cut > 0 ? `<tr><td>− ${t('bd.relief')}</td><td>−${eur(r.u.c.cut)}</td></tr>` : ''}
            <tr class="t"><td>${p0(r.u.c.r1)}</td><td>${eur(r.parts.mio1)}</td></tr></table>` : ''}${sources('doprinosi', 'relief')}`,
      relief: r => `<h4>${t('bd.relief')}</h4><p>${t('tip.relief', eur(P.relief.full), eur(P.relief.lo), eur(P.relief.hi))}</p>${r ? `<p><b>${eur(r.u.c.cut)}</b>${t('aYear')}</p>` : ''}${sources('relief')}`,
      mio2: r => `<h4>${t('comp.mio2')}</h4><p>${t('tip.mio2', eur(P.maxM))}</p>${r && r.parts.mio2 ? `<p><b>${eur(r.parts.mio2)}</b>${t('aYear')}</p>` : ''}${sources('doprinosi')}`,
      doh: r => `<h4>${t('bd.doh')}</h4><p>${t('tip.doh')}</p>${r ? `<p><b>${eur(r.u.doh)}</b></p>` : ''}`,
      ded: r => `<h4>${t('bd.ded')}</h4><p>${t('tip.ded', eur(P.ded / 12), eur(P.depMax))}</p>
          ${r ? `<table><tr><td>${t('tip.dedBasic')}</td><td>${eur(P.ded)}</td></tr>
            ${r.hh.kidsU > 0 ? `<tr><td>${t('tip.dedKids', s.children)}</td><td>${eur(r.hh.kidsU)}</td></tr>` : ''}
            ${r.hh.depU > 0 ? `<tr><td>${t('tip.dedDep')}</td><td>${eur(r.hh.depU)}</td></tr>` : ''}
            ${r.hh.kids - r.hh.kidsU > .5 ? `<tr><td>${t('tip.dedPartner')}</td><td>${eur(r.hh.kids - r.hh.kidsU)}</td></tr>` : ''}</table>` : ''}${sources('zpd')}`,
      base: r => `<h4>${t('bd.base')}</h4><p>${t('tip.baseTxt', eur(P.thr))}</p>${r ? `<p><b>${eur(r.u.base)}</b></p>` : ''}`,
      pd: r => {
        const c = x.commune();
        if (!r) return `<h4>${t('comp.pd')}</h4><p>${t('tip.pdShort')}</p>${sources('rates', 'zpd')}`;
        const u = r.u;
        return `<h4>${t('comp.pd')}</h4><p>${t('tip.pd', c && esc(c.name), p0(u.lo), p0(u.hi), eur(P.thr))}</p><table>
          <tr><td>${p0(u.lo)} × ${eur(Math.min(u.base, P.thr))}</td><td>${eur(u.loTax)}</td></tr>
          ${u.hiTax > 0 ? `<tr><td>${p0(u.hi)} × ${eur(u.base - P.thr)}</td><td>${eur(u.hiTax)}</td></tr>` : ''}
          ${u.youth > 0 ? `<tr><td>− ${t('bd.youth')}</td><td>−${eur(u.youth)}</td></tr>` : ''}
          ${u.area > 0 ? `<tr><td>− ${t('bd.area')}</td><td>−${eur(u.area)}</td></tr>` : ''}
          ${r.couple && Math.abs(r.pd - u.tax) > .5 ? `<tr><td>${t('tip.pdPartner')}</td><td>${eur(r.pd - u.tax)}</td></tr>` : ''}
          <tr class="t"><td>${t('youPay')}</td><td>${eur(r.parts.pd)}</td></tr></table>${sources('rates', 'zpd')}`;
      },
      youth: () => `<h4>${t('bd.youth')}</h4><p>${t('tip.size')}</p>${sources('zpd')}`,
      area: () => `<h4>${t('bd.area')}</h4><p>${t('tip.reg')}</p>${sources('groups', 'zpd')}`,
      dz: r => `<h4>${t('comp.dz')}</h4><p>${t('tip.dz', eur(P.dz.base), eur(1.4 * P.dz.base), eur(.14 * P.dz.base), eur(.07 * P.dz.base), eur(P.dz.extra))}</p>
          ${r && (r.dz.month || r.dz.without) ? `<table>
          <tr><td>${t('tip.dzMember')}</td><td>${eur(r.dz.perMember)}${t('aMonth')}</td></tr>
          <tr><td>${t('tip.dzHome', p0(r.dz.rate))}</td><td>${eur(12 * r.dz.month)}</td></tr>
          ${r.dz.without ? `<tr><td>− ${t('tip.dzWithout')}</td><td>−${eur(12 * r.dz.without)}</td></tr>` : ''}
          <tr class="t"><td>${t('tip.dzYours')}</td><td>${eur(r.dz.v)}</td></tr></table>` : ''}${sources('dz', 'dzBase')}`,
      vat: r => `<h4>${t('tip.vatH')}</h4>
        <p>${t('tip.vat1', vr(s.vatRate) + '%', eur(100), eur(100 + s.vatRate, 2), eur(s.vatRate, 2))}</p>
        <p>${t('tip.vat2', vr(s.vatRate), vr(100 + s.vatRate), pct(x.vatShare(), 2))}</p>
        ${r ? `<p>${t('tip.vat3', eur(r.net), pct(x.vatShare(), 2), eur(r.parts.vat))}</p>` : ''}
        <p class="m">${t('tip.vatM')}</p>${sources('vat')}`,
      net: r => `<h4>${t('bd.net')}</h4><p>${t('tip.net', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('yourNetPay')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? t('tip.yoursCalc', eur(r.net - r.parts.vat), pct((r.net - r.parts.vat) / r.cost)) : ''}</p>`,
    };
    const flBase = r => `<tr><td>${t('tip.flBase')}</td><td>${eur2(r.u.c.year / 12)} × 12</td></tr>`;
    const own = (k, rate) => r => `<h4>${t('comp.' + k)}</h4><p>${t('f.tip.' + k)}</p>${r ? `<table>${flBase(r)}<tr class="t"><td>${p0(rate(r))}</td><td>${eur(r.parts[k])}</td></tr></table>` : ''}${sources('bases', 'doprinosi')}`;
    const lump = s.fl === 'pausal';
    const freelanceTips = {
      cost: () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`,
      gross: () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`,
      mio1: own('mio1', r => r.u.c.r1), mio2: own('mio2', () => P.mio2), zdr: own('zdr', () => P.health),
      cadre: () => `<h4>${t('cadre')}</h4><p>${t('f.tip.cadre')}</p>${sources('doprinosi')}`,
      reg: () => `<h4>${t('region')}</h4><p>${t('f.tip.reg')}</p>${sources('zpd')}`,
      doh: r => `<h4>${t('bd.doh')}</h4><p>${t('f.tip.doh')}</p>${r ? `<p><b>${eur(r.u.doh)}</b></p>` : ''}`,
      net: r => `<h4>${t('f.yourNetSalary')}</h4><p>${t('f.tip.net', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('f.yourNetPay')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? ` <b>${eur(r.net - r.parts.vat)}</b> (${pct((r.net - r.parts.vat) / r.cost)})` : ''}</p>`,
    };
    if (lump) freelanceTips.pd = r => `<h4>${t('comp.pd')}</h4><p>${t('tip.pausal', p0(P.fl.pausal.rate), p0(P.fl.pausal.share))}</p><table>
        ${P.fl.pausal.bands.map(b => { const row = `${eur(P.fl.pausal.rate * P.fl.pausal.share * b)}`; return `<tr${r && r.u.band === b ? ' class="t"' : ''}><td>${t('tip.upTo', eur(b))}</td><td>${row}</td></tr>`; }).join('')}
        ${r && Math.abs(r.pd - r.u.tax) > .5 ? `<tr><td>${t('tip.pdPartner')}</td><td>${eur(r.pd - r.u.tax)}</td></tr>` : ''}</table>${sources('pausal', 'zpd')}`;
    return { tipBuilders, ministerTips, freelanceTips };
  }

  function breakdown(r, x) {
    const p = r.parts, u = r.u, c = x.commune(), min = r.regime === 'minister';
    const fl = r.regime === 'freelance', lump = fl && u.lump != null;
    const L = fl ? [{ op: '', k: 'gross', label: t('f.basis.gross'), v: r.G }] : [
      { op: '', k: 'gross', label: t(min ? 'bd.minGross' : 'bd.gross'), v: r.G },
      { op: '+', k: 'er', label: t('comp.er'), v: p.er, tax: p.er, cls: 'sub' },
      { op: '=', k: 'cost', label: t(min ? 'bd.stateCost' : 'bd.cost'), v: r.cost, cls: 'tot' },
      { op: '', k: 'gross', label: t(min ? 'bd.minGross' : 'bd.gross'), v: r.G },
    ];
    if (u.c.cut > 0) L.push({ op: '', k: 'relief', label: t('bd.relief'), v: u.c.cut, cls: 'sub' });
    L.push({ op: '−', k: 'mio1', label: `${t('comp.mio1')} (${p0(u.c.r1)})`, v: p.mio1, tax: p.mio1 });
    if (p.mio2 > 0) L.push({ op: '−', k: 'mio2', label: `${t('comp.mio2')} (${p0(P.mio2)})`, v: p.mio2, tax: p.mio2 });
    if (fl) L.push({ op: '−', k: 'zdr', label: `${t('comp.zdr')} (${p0(P.health)})`, v: p.zdr, tax: p.zdr });
    if (lump) L.push({ op: '−', k: 'pd', label: `${t('bd.pausal')} (${t('tip.upTo', eur(u.band))})`, v: u.tax, tax: u.tax });
    else {
    L.push({ op: '=', k: 'doh', label: t('bd.doh'), v: u.doh, cls: 'sub' });
    L.push({ op: '−', k: 'ded', label: t('bd.ded'), v: u.ded, cls: 'sub' });
    L.push({ op: '=', k: 'base', label: t('bd.base'), v: u.base, cls: 'sub' });
    L.push({ op: '−', k: 'pd', label: `${t('bd.pdGross')} (${p0(u.lo)}${u.hiTax > 0 ? ' / ' + p0(u.hi) : ''}${c ? ', ' + c.name : ''})`, v: u.loTax + u.hiTax, tax: u.loTax + u.hiTax });
    }
    if (u.youth > 0) L.push({ op: '+', k: 'youth', label: t('bd.youth'), v: u.youth, tax: -u.youth, cls: 'sub' });
    if (u.area > 0) L.push({ op: '+', k: 'area', label: t('bd.area'), v: u.area, tax: -u.area, cls: 'sub' });
    const shift = r.pd - u.tax;
    if (Math.abs(shift) > .5) L.push({ op: shift > 0 ? '−' : '+', k: 'pd', label: t('tip.pdPartner'), v: Math.abs(shift), tax: shift, cls: 'sub' });
    if (Math.abs(r.dz.v) > .5) L.push({ op: r.dz.v > 0 ? '+' : '−', k: 'dz', label: t(r.dz.v > 0 ? 'comp.dz' : 'dzLost'), v: Math.abs(r.dz.v), tax: p.dz });
    if (Math.abs(p.zmn) > .5) L.push({ op: p.zmn < 0 ? '+' : '−', k: 'zmn', label: t(p.zmn < 0 ? 'zmnReceived' : 'zmnLost'), v: Math.abs(p.zmn), tax: p.zmn });
    L.push({ op: '=', k: 'net', label: t(fl ? 'f.yourNetSalary' : 'bd.net'), v: r.net, cls: 'tot' });
    return L;
  }

  function zones(x) {
    const s = x.s, env = x.env(), yr = x.months(), at = m => compute(m * yr, s, env), fl = s.regime === 'freelance';
    const next = m => { const a = at(Math.max(1, m)), b = at(Math.max(1, m) + 100); return (b.cost - b.net - a.cost + a.net) / (b.cost - a.cost); };
    // The help is gone for good past this pay: household income only goes up with it.
    const end = at(1).ben?.zmn > 0 ? x.firstMonthly(m => at(m).ben.zmn <= 0) : 0;
    const fee = fl ? P.fl[s.fl === 'pausal' ? 'pausal' : 'obrt'].base * (P.mio1 + P.mio2 + P.health) : 0;
    const list = taxZones(x).filter(z => {
      if (z.band[1] <= end) return false;
      if (z.kind !== 'step') return true;
      const before = next(z.band[0] - 150);
      return Math.max(next(z.band[0]), next(z.band[1] + 15)) - before >= .02;
    });
    if (end) list.unshift({ k: 'zmn', kind: 'trap', band: [0, end], args: [eur(at(end - .01).ben.need), p0(P.zmn.home), eur(P.zmn.energy), fl ? eur(fee) : '', !fl && end < REF_WAGES[0].m ? eur(REF_WAGES[0].m) : ''] });
    return list;
  }

  function taxZones(x) {
    const s = x.s, k = 12 / x.months(), env = x.env(), fl = s.regime === 'freelance', lump = fl && s.fl === 'pausal';
    const couple = s.household === 'joint', at = m => compute(m * x.months(), s, env);
    const F = P.fl[lump ? 'pausal' : 'obrt'], fee = fl ? F.base * (P.mio1 + P.mio2 + P.health) : 0;
    const dep = P.depMax / 12 * k, up = m => at(m + 1).pd - at(m).pd;
    const L = [];
    // Your partner loses the deduction for supporting you.
    const lost = couple ? at(dep + .01).pd - at(dep).pd : 0;
    if (lost > 20) L.push({ k: 'depLost', kind: 'cliff', band: [dep, dep], args: [eur(P.depMax), eur(P.depCoef * P.ded / 12), eur(lost / 12)] });
    if (fl) L.push({ k: 'fixedFee', kind: 'relief', band: [fee, fee], args: [eur(fee), eur2(F.base), lump] });
    if (lump) {
      const b = F.bands, tax = v => eur(v * F.share * F.rate);
      L.push({ k: 'bands', kind: 'trap', band: [b[0] / 12, b[b.length - 2] / 12], args: [tax(b[0]), tax(b[b.length - 1]), b.slice(0, -1).map(v => eur(v / 12)).join(' · '), s.pa && s.children > 0] });
      return L;
    }
    if (!fl) L.push({ k: 'relief', kind: 'trap', band: [P.relief.lo * k, P.relief.hi * k], args: [eur(P.relief.full), p0(contributions(12000, s).r1)] });
    const deducted = s.children > 0 || (couple && env.partnerGross <= P.depMax);
    const free = m => at(m).hh.u.base > 0 && up(m) > .5;
    const start = fl || s.size !== 'u25' ? x.firstMonthly(free, dep + 1) : null;
    if (start) L.push({ k: 'taxStart', kind: 'step', band: [start, start], args: [eur(P.ded / 12), deducted, p0(rates(s).lo), !fl && s.size === 'u30', fl] });
    const top = x.firstMonthly(m => at(m).u.base > P.thr);
    if (top) L.push({ k: 'top', kind: 'step', band: [top, top], args: [eur(P.thr), p0(rates(s).lo), p0(rates(s).hi), !fl && s.size !== 'std'] });
    if (!fl) L.push({ k: 'cap', kind: 'relief', band: [P.maxM * k, P.maxM * k], args: [p0(P.mio1 + P.mio2)] });
    if (s.pa && s.regime !== 'minister' && s.children > 0) {
      const cross = P.dz.bands.map(([to]) => x.firstMonthly(m => at(m).dz.perMember > to * P.dz.base) || 0).filter(m => m > Math.max(dep, fee)).sort((a, b) => a - b);
      const end = at(1).dz.perMember <= 1.4 * P.dz.base ? cross.pop() : 0;
      if (cross.length) L.push({ k: 'dzDown', kind: cross.length > 1 ? 'trap' : 'cliff', band: [cross[0], cross[cross.length - 1]], args: [cross.map(m => x.fmtM(m, 10)).join(' · ')] });
      if (end) L.push({ k: 'dzEnd', kind: 'cliff', band: [end, end], args: [eur2(1.4 * P.dz.base), eur(at(end - .01).dz.month)] });
    }
    return L;
  }

  // Social benefits a month on 1 January 2027, for the compare page and the map: see `social` in add_country.md.
  const SOCIAL = {
    minIncome: { name: 'zajamčena minimalna naknada', single: P.zmn.base, couple: 238, couple2: 561, housing: 'separate', housingSingle: 51, from: '2026-01', src: ['https://vlada.gov.hr/UserDocsImages/2016/Sjednice/2026/Sijecanj/138_sjednica_VRH/Povecanje_naknada_u_sustavu_socijalne_skrbi.pdf', 'https://www.zakon.hr/z/222/zakon-o-socijalnoj-skrbi', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'] },
    unemployment: { name: 'novčana naknada za nezaposlene', rate: 60, base: 'gross', rateLater: 35, laterFrom: 4, min: 429.38, max: 1014.3, atMedian: 1014.3, months: 7, needMonths: 9, needWithin: 24, from: '2026-01', src: ['https://hzz.hr/usluge/novcana-naknada-za-nezaposlene/', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'] },
    child: { name: 'doplatak za djecu', one: 30.9, two: 79.46, tested: true, until: 15, from: '2026-01', src: ['https://www.rrif.hr/pravo_na_doplatak_za_djecu_u_2026_godini-2495-vijest/', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'] },
    leave: { motherWeeks: 30, motherPay: 69, fatherWeeks: 4, fatherPay: 69, sharedWeeks: 34.7, sharedPay: 69, from: '2026-01', src: ['https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'], fatherReserved: 12.7 },
    sick: { pay: 70, waitDays: 0, employerWeeks: 6, maxWeeks: null, from: '2026-01', src: ['https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en', 'https://dnevnik.hr/vijesti/hrvatska/hzzo-objavio-nove-naknade-za-bolovanje---964978.html'] },
    pension: { ageMen: 65, ageWomen: 64.25, floor: 221, minFull: 663.2, from: '2027-01', src: ['https://www.teb.hr/novosti/2026/odluka-o-najnizoj-mirovini-za-jednu-godinu-mirovinskog-staza-od-1-srpnja-2026-nar-nov-br-9526/', 'https://informator.hr/vijesti/uskladena-nacionalna-naknada-za-starije-osobe-od-1-sijecnja-iznosi-160-22-eura', 'https://www.zakon.hr/z/222/zakon-o-socijalnoj-skrbi', 'https://vlada.gov.hr/UserDocsImages/2016/Sjednice/2026/Sijecanj/138_sjednica_VRH/Povecanje_naknada_u_sustavu_socijalne_skrbi.pdf', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'] },
    health: { kind: 'insurance' },
    // No recent official source confirms these.
    unsure: ['minIncome.housingSingle', 'sick.pay', 'pension.floor'],
  };

  return {
    social: SOCIAL,
    benParts: r => ({ zmn: r.ben && [r.ben, r.ben.wo, 12, { zmn: t('zmn.zmn'), home: t('zmn.home'), energy: t('zmn.energy') }] }),
    GAPS: ['next', 'seniority', 'polBase', 'areas', 'dz', 'zmn', 'zmnLone', 'zmnFl', 'zmnOut', 'kinder', 'hiRate', 'flScope', 'flCosts', 'flDz', 'notIncl'],
    P, SRC, REF_WAGES, POLITICIANS, ROW_DEFS, COMP_KEYS, COMP_COLORS, BASE_TIP,
    currency: 'EUR', nextStep: 100,
    regions: AREAS, sizes: AGES, minRoles: MIN_ROLES, factors: [12], factorDigits: 0, vatStandard: 25,
    features: { cadre: true, pa: true },
    benefits: ['dz', 'zmn'],
    state: { salary: 2166, factor: 12, minRole: 'minister', cadre: false, pa: true, commune: '1333', region: 'std', local: 23, vatRate: 25, size: 'std' },
    urlFields: {
      pillar1: ['cadre', 'bool'], dz: ['pa', 'bool'], area: ['region', 'str', AREAS],
      commune: ['commune', 'str'], rate: ['local', 'num'], age: ['size', 'str', AGES], role: ['minRole', 'str', MIN_ROLES],
    },
    local: { label: 'pdLabel', tip: 'pdRule', digits: 1, step: .1, range: () => [15, 23], notDue: () => false, hideInMinister: false },
    parseCommunes: list => {
      HI = Object.fromEntries(list.map(([, , hi, code]) => [code, hi]));
      return list.map(([name, rate, hi, code, county, kind, cut]) => ({ name, rate, hi, kind, region: cut ? 'pp' : 'std', sub: county, id: code }));
    },
    communeLabel: c => c.name,
    communeTag: c => `${num(c.rate, c.rate % 1 ? 1 : 0)}% / ${num(c.hi, c.hi % 1 ? 1 : 0)}%`,
    communeHint: c => t('pdHint', t('kind.' + c.kind), num(c.rate, c.rate % 1 ? 1 : 0) + '%', num(c.hi, c.hi % 1 ? 1 : 0) + '%', c.region === 'pp'),
    minSalary: role => GOV[role],
    env: s => ({ partnerGross: pos(Number(s.partnerGross) || 0) }),
    compute,
    own: (p, plain, env) => ({ net: compute(p.lo, { ...plain, regime: 'minister' }, env).net, allow: 0 }),
    segLabels: { dz: 'dzLost', zmn: 'zmnLost' }, recvLabels: { dz: 'dzReceived', zmn: 'zmnReceived' },
    polNote: p => 'polNote.' + p.regime,
    polTipNote: p => 'polTipNote.' + p.key,
    polSrc: () => t('src.govPay'),
    polNoteLink: 'govPay',
    refKeys: ['contrib', 'tax', 'ded', 'dz', 'zmn', 'vat', 'fl', 'minister', 'notIncl'],
    tips, breakdown, zones,
    freelance: { kinds: ['pausal', 'obrt'], max: { pausal: P.fl.pausal.bands[P.fl.pausal.bands.length - 1] }, noCommune: ['pausal'], src: { pausal: ['pausal', 'bases', 'zpd'], obrt: ['bases', 'zpd'] } },
  };
};
