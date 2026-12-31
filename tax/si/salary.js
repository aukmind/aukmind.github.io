// Slovenian salary rules for income year 2026. Loaded by ../index.html?country=si.
window.TAX_COUNTRY = ({ t, eur, eur2, num, pct, int, vr, esc, link, sources }) => {
  const INF = Infinity;
  const MIN_ROLES = ['mp', 'minister', 'pm'];
  const AGES = ['adult', 'young'];
  const BONUS = ['bonus', 'none'];
  const KINDS = ['norm', 'sp'];
  const RENTS = ['none', 'low', 'mid', 'high'];

  const P = {
    // Net annual tax base bands.
    brackets: [[9721.43, .16], [28592.44, .26], [57184.88, .33], [82346.23, .39], [INF, .50]],
    general: 5551.93,
    add: { max: 20832.39, slope: 1.17259, limit: 17766.18 },
    young: 1443.50,
    kids: [2995.83, 3256.77, 5432.02, 7607.27, 9782.51],
    kidStep: 2175.25,
    dep: 2995.83,
    ee: { piz: .155, zz: .0636, other: .0024, ltc: .01 },
    er: { piz: .0885, zz: .0709, other: .0016, ltc: .01 },
    // Mandatory health contribution: 37.17 a month in January and February, 39.36 from March.
    ozp: 2 * 37.17 + 10 * 39.36,
    ozpM: 39.36,
    regres: 1481.88,
    winter: 740.94,
    // Self-employed: they pay both shares on 75% of profit before contributions, between 60% and 350% of the 2025 average wage.
    self: { share: .75, min: 1521.62, max: 8876.11 },
    norm: { rate: .8, upTo: 60000, tax: [[72000, .20], [INF, .35]], limit: 120000 },
    // Child benefit: [monthly income per person up to, 1st, 2nd, 3rd and later child], for a child in primary school or younger.
    cb: [[241.49, 147.69, 162.45, 177.24], [402.50, 126.26, 139.58, 152.82], [483.01, 96.24, 107.56, 118.85], [563.50, 75.91, 86.61, 97.51],
      [711.12, 62.06, 72.42, 82.72], [858.67, 39.32, 49.21, 59.05], [1100.20, 29.52, 39.32, 49.21], [1328.28, 25.70, 35.53, 45.35]],
    // Social assistance (DSP): the basic amount from March 2026 and each person's share of it, by hours worked a month (under 60, 60 to 128, more).
    dsp: { base: 507.43, first: [1, 1.26, 1.51], second: [.57, .7, .83], child: .59, hours: [60, 128], cbFree: .2 },
    // Rent subsidy: euros per m² by region, the largest home that counts for 1 to 6 people then per extra one.
    rent: { rate: { low: 5, mid: 7, high: 8 }, area: [30, 45, 55, 65, 75, 85, 6], alone: .1, keep: .3, cap: .85 },
    // Parents' share of the kindergarten price in each child benefit class, and the average price for ages 3 to 6 from September 2026.
    care: { share: [0, .10, .20, .30, .35, .43, .53, .66, .77], price: 576.08 },
  };
  const EE = P.ee.piz + P.ee.zz + P.ee.other + P.ee.ltc;
  const ER = P.er.piz + P.er.zz + P.er.other + P.er.ltc;
  const MIN_WAGE = 1481.88, FULL_TIME = 40 * 52 / 12;

  // Monthly gross: minimum wage 2026, SURS median and mean for September 2026.
  const REF_WAGES = [
    { key: 'min', m: MIN_WAGE, year: 2026, color: '--w-min' },
    { key: 'med', m: 2333, year: 2026, color: '--w-med' },
    { key: 'avg', m: 2711.48, year: 2026, color: '--w-avg' },
  ];

  // Monthly basic salary from 1 June 2026, the first step of the new pay scale for the new term. Ministers and MPs are a range of grades.
  const ROLE = {
    pm: { m: 7136, lo: 7136, hi: 7136 },
    minister: { m: 6712, lo: 6259, hi: 6712 },
    mp: { m: 4971, lo: 4971, hi: 6342 },
  };
  const DOC_PAY = 'https://n1info.si/novice/slovenija/novoizvoljeni-poslanci-bodo-imeli-visje-place-za-koliko-in-kdaj-se-jim-bodo-povisale/';
  const POLITICIANS = [
    { kind: 'stat', key: 'pm', icon: '⭐', regime: 'pm', lo: ROLE.pm.lo * 12, hi: ROLE.pm.hi * 12, url: DOC_PAY },
    { kind: 'stat', key: 'minister', icon: '💼', regime: 'minister', lo: ROLE.minister.lo * 12, hi: ROLE.minister.hi * 12, url: DOC_PAY },
    { kind: 'stat', key: 'mp', icon: '🏛️', regime: 'mp', lo: ROLE.mp.lo * 12, hi: ROLE.mp.hi * 12, url: DOC_PAY },
  ];

  const SRC = {
    rates: 'https://www.racunovodstvo.net/zakonodaja/predpis/14411/pravilnik-o-dolocitvi-usklajenih-zneskov-olajsav-enacbe-za-dolocitev-olajsave-in-lestvice-za-odmero-dohodnine-za-leto-2026',
    allow: 'https://data.si/blog/dohodninske-olajsave-2026/',
    contrib: 'https://taxsummaries.pwc.com/slovenia/individual/other-taxes',
    ltc: 'https://data.si/blog/dolgotrajna-oskrba-koliko-bo-znasal-prispevek/',
    ozp: 'https://www.iracunovodstvo.eu/nova-visina-obveznega-zdravstvenega-prispevka-od-1-marca-2026/',
    regres: 'https://data.si/blog/obdavcitev-regresa/',
    winter: 'https://www.racunovodstvo.net/tabelice/173/zimski-regres',
    minWage: 'https://www.gov.si/novice/2026-01-28-dolocen-znesek-minimalne-place-za-2026/',
    wages: 'https://data.si/blog/povprecna-septembrska-placa/',
    vat: 'https://taxsummaries.pwc.com/slovenia/corporate/other-taxes',
    addAllow: 'https://www.racunovodstvo.net/zakonodaja/zdoh/111-clen',
    dep: 'https://www.racunovodstvo.net/zakonodaja/zdoh/115-clen',
    norm: 'https://www.gov.si/novice/2025-11-24-novosti-pri-ugotavljanju-davcne-osnove-z-upostevanjem-normiranih-odhodkov-v-letu-2026/',
    normLimit: 'https://www.gov.si/novice/2026-03-12-omilitev-pogojev-za-vstop-v-sistem-normiranih-odhodkov/',
    selfBase: 'https://www.racunovodstvo.net/zakonodaja/zpiz/145-clen',
    selfPay: 'https://data.si/blog/prispevki-za-s-p/',
    referendum: 'https://tax-fin-lex.si/Home/Novica/38148',
    cb: 'https://www.gov.si/teme/otroski-dodatek/',
    dsp: 'https://www.gov.si/teme/denarna-socialna-pomoc/',
    dspLaw: 'https://www.racunovodstvo.net/zakonodaja/zsvarpre/26-clen',
    means: 'https://www.racunovodstvo.net/zakonodaja/zupjs/12-clen',
    rentHelp: 'https://www.gov.si/teme/subvencija-najemnine/',
    rentLaw: 'https://www.racunovodstvo.net/zakonodaja/sz-1/120a-clen',
    rentRates: 'https://www.uradni-list.si/glasilo-uradni-list-rs/vsebina/2025-01-3175',
    care: 'https://www.gov.si/teme/znizano-placilo-vrtca/',
    polPay: DOC_PAY,
    payLaw: 'https://www.gov.si/assets/ministrstva/MJU/Nov-placni-sistem/Pojasnila/Uskladitev-osnovnih-plac-in-placne-lestvice-s-1.-aprilom-2026.docx',
  };

  const employee = G => {
    const piz = P.ee.piz * G, zz = P.ee.zz * G, other = P.ee.other * G, ltc = P.ee.ltc * G;
    const ozp = G > 0 ? P.ozp : 0;
    const ins = piz + zz + other + ltc + ozp;
    return { G, piz, zz, other, ltc, ozp, ins, own: G - ins };
  };
  const employerSide = G => {
    const piz = P.er.piz * G, zz = P.er.zz * G, other = P.er.other * G, ltc = P.er.ltc * G;
    return { piz, zz, other, ltc, er: piz + zz + other + ltc };
  };

  const rawTax = base => {
    let tax = 0, lo = 0;
    for (const [hi, r] of P.brackets) { if (base > lo) tax += r * (Math.min(base, hi) - lo); lo = hi; }
    return tax;
  };
  const addAllow = G => G > 0 && G < P.add.limit ? Math.max(0, P.add.max - P.add.slope * G) : 0;
  const kidTotal = n => {
    let sum = 0;
    for (let i = 0; i < n; i++) sum += i < P.kids.length ? P.kids[i] : P.kids[P.kids.length - 1] + P.kidStep * (i - P.kids.length + 1);
    return sum;
  };

  const normTax = base => { let tax = 0, lo = 0; for (const [hi, k] of P.norm.tax) { if (base > lo) tax += k * (Math.min(base, hi) - lo); lo = hi; } return tax; };
  const normCosts = G => P.norm.rate * Math.min(G, P.norm.upTo);

  // s.p.: contributions on profit before contributions. A flat-rate s.p. (norm) pays a final tax of its own, outside the yearly return.
  function selfEmployed(G, kind) {
    const norm = kind === 'norm', costs = norm ? normCosts(G) : 0, profit = G - costs, flat = norm ? normTax(profit) : 0;
    const base = 12 * Math.min(P.self.max, Math.max(P.self.min, P.self.share * profit / 12));
    const piz = (P.ee.piz + P.er.piz) * base, zz = (P.ee.zz + P.er.zz) * base, other = (P.ee.other + P.er.other) * base, ltc = (P.ee.ltc + P.er.ltc) * base;
    const due = piz + zz + other + ltc + P.ozp, ins = Math.min(due, G - flat);
    return { G, m: G / 12, kind, costs, profit, flat, contribBase: base, piz, zz, other, ltc, ozp: P.ozp, due, ins, own: G - ins, outside: norm };
  }

  // One taxpayer. Allowances only lower the base: nothing is paid out below zero tax.
  function personTax(p, { young = false, spouse = false, kids = 0 } = {}) {
    if (!p.G || p.outside) return { G: 0, ins: 0, preBase: 0, base: 0, general: 0, add: 0, young: 0, spouse: 0, kids: 0, tax: 0, preTax: 0 };
    const general = P.general, add = addAllow(p.G), yg = young ? P.young : 0, sp = spouse ? P.dep : 0;
    const preBase = Math.max(0, p.G - p.ins - general - add - yg - sp);
    const base = Math.max(0, preBase - kids);
    return { G: p.G, ins: p.ins, preBase, base, general, add, young: yg, spouse: sp, kids: preBase - base, preTax: rawTax(preBase), tax: rawTax(base) };
  }

  // Parents can split the child allowance as they like; the household keeps the split with the lowest tax (convex in the split).
  function householdTax(mine, partner, kids, young) {
    const K = kidTotal(kids);
    if (!partner) {
      const me = personTax(mine, { young, kids: K });
      return { me, them: null, total: me.tax, pre: me.preTax, kidsMine: K };
    }
    // Art. 115: only a partner with no job and no business counts as a dependant.
    const spMe = !partner.G, spThem = !mine.G;
    const f = x => personTax(mine, { young, spouse: spMe, kids: x }).tax + personTax(partner, { spouse: spThem, kids: K - x }).tax;
    let lo = 0, hi = K;
    for (let i = 0; i < 80 && hi - lo > .01; i++) {
      const a = lo + (hi - lo) / 3, b = hi - (hi - lo) / 3;
      if (f(a) <= f(b)) hi = b; else lo = a;
    }
    const x = Math.round((lo + hi) / 2 * 100) / 100;
    const me = personTax(mine, { young, spouse: spMe, kids: x }), them = personTax(partner, { spouse: spThem, kids: K - x });
    return { me, them, total: me.tax + them.tax, pre: me.preTax + them.preTax, kidsMine: x };
  }

  const none = employee(0);

  // Child benefit a year, from the household's income after tax, contributions and flat-rate costs, per person per month.
  const cbClass = per => { const i = P.cb.findIndex(c => per <= c[0]); return i < 0 ? P.cb.length : i; };
  const cbMonth = (cls, n) => { let sum = 0; for (let i = 0; i < n && cls < P.cb.length; i++) sum += P.cb[cls][Math.min(i, 2) + 1]; return sum; };
  function childBenefit(mine, partner, tax, kids) {
    const own = Math.max(0, mine.G - (mine.costs || 0) - mine.ins - (mine.flat || 0));
    const per = Math.max(0, own + (partner ? partner.own : 0) - tax) / 12 / (kids + (partner ? 2 : 1)), cls = cbClass(per);
    return { per, cls, year: 12 * cbMonth(cls, kids) };
  }

  const areaFor = n => P.rent.area[Math.min(n, 6) - 1] + Math.max(0, n - 6) * P.rent.area[6];
  const rentFor = (level, n) => (P.rent.rate[level] || 0) * areaFor(n);
  // 0, 1 or 2: under 60 hours a month, 60 to 128, or more. Part-time hours are worked out at the minimum wage; a business counts as full time.
  const workLevel = p => {
    if (!p.G) return 0;
    const h = p.kind ? FULL_TIME : FULL_TIME * p.G / 12 / MIN_WAGE;
    return h < P.dsp.hours[0] ? 0 : h > P.dsp.hours[1] ? 2 : 1;
  };

  // Monthly help for the household: social assistance, then rent subsidy (which counts it as income), and the discount on one kindergarten place.
  function benefits(people, tax, s, cb) {
    const D = P.dsp, R = P.rent, kids = s.children, n = people.length + kids;
    const levels = people.map(workLevel).sort((a, b) => b - a);
    const need = D.base * (D.first[levels[0]] + (levels.length > 1 ? D.second[levels[1]] : 0) + D.child * kids);
    const pay = Math.max(0, people.reduce((a, p) => a + p.own - (p.flat || 0), 0) - tax) / 12;
    const counted = pay + (cb ? Math.max(0, cb.year / 12 - D.cbFree * P.cb[0][1]) : 0);
    const dsp = Math.max(0, need - counted);
    const rentMax = rentFor(s.rent, n), basic = D.base * (1 + (people.length > 1 ? D.second[0] : 0) + D.child * kids + (n === 1 ? R.alone : 0));
    const rentIncome = counted + dsp, rent = Math.min(R.cap * rentMax, Math.max(0, basic + rentMax - (1 - R.keep) * rentIncome));
    const top = P.care.share[P.care.share.length - 1], fee = s.care && kids ? P.care.share[cb.cls] * P.care.price : 0;
    const care = s.care && kids ? top * P.care.price - fee : 0;
    return { need, pay, counted, dsp, rentMax, basic, rentIncome, rent, fee, care, total: dsp + rent + care };
  }

  // Your share = the household with your pay minus the household without it. Help for a home without any pay isn't counted as something your job takes away.
  function incomeTaxes(u, s, env) {
    const couple = s.household === 'joint', pu = couple ? env.partner : null, young = s.regime !== 'freelance' && s.region === 'young';
    const hh = householdTax(u, pu, s.children, young);
    const wo = couple ? householdTax(none, pu, s.children, young) : null;
    const preWo = wo ? wo.pre : 0, totWo = wo ? wo.total : 0;
    const ir = hh.pre - preWo + (u.flat || 0);
    const kids = (hh.total - hh.pre) - (totWo - preWo);
    let cb = 0, cbd = null, ben = 0, bend = null;
    if (s.pa && s.regime !== 'minister') {
      const paid = pu && pu.G > 0, people = pu ? [u, pu] : [u], share = s.children > 0;
      const w = share ? childBenefit(u, pu, hh.total, s.children) : null, o = share && paid ? childBenefit(none, pu, totWo, s.children) : null;
      if (w) { cb = (o ? o.year : 0) - w.year; cbd = { ...w, without: o }; }
      const b = benefits(people, hh.total, s, w), bo = paid ? benefits([none, pu], totWo, s, o) : null;
      ben = 12 * ((bo ? bo.total : 0) - b.total);
      bend = { ...b, without: bo };
    }
    return { hh, wo, ir, kids, cb, cbd, ben, bend };
  }

  function computeFreelance(G, s, env) {
    const u = selfEmployed(G, s.fl), tax = incomeTaxes(u, s, env);
    const net = G - u.ins - tax.ir - tax.kids - tax.cb - tax.ben, vatShare = s.vatRate / (100 + s.vatRate);
    return { G, cost: G, net, bonus: 0, u, tax, vatShare, regime: 'freelance',
      parts: { er: 0, ee: 0, sf: u.ins, ir: tax.ir, kids: tax.kids, cb: tax.cb, ben: tax.ben, vat: s.vat ? Math.max(0, net) * vatShare : 0 } };
  }

  function compute(G, s, env) {
    if (s.regime === 'freelance') return computeFreelance(G, s, env);
    const u = employee(G);
    u.m = G / s.factor;
    const tax = incomeTaxes(u, s, env);
    const emp = employerSide(G);
    const bonus = G > 0 && s.size !== 'none' ? P.regres + P.winter : 0;
    const net = G + bonus - u.ins - tax.ir - tax.kids - tax.cb - tax.ben;
    const vatShare = s.vatRate / (100 + s.vatRate);
    const vat = s.vat ? Math.max(0, net) * vatShare : 0;
    return { G, cost: G + bonus + emp.er, net, bonus, u, tax, emp, vatShare, regime: s.regime === 'minister' ? 'minister' : undefined,
      parts: { er: emp.er, ee: u.ins, sf: 0, ir: tax.ir, kids: tax.kids, cb: tax.cb, ben: tax.ben, vat } };
  }

  const COMP_KEYS = ['er', 'ee', 'sf', 'ir', 'kids', 'cb', 'ben', 'vat'];
  const COMP_COLORS = { er: 'var(--k-er)', ee: 'var(--k-ee)', sf: 'var(--k-ee)', ir: 'var(--k-ir)', kids: 'var(--k-pa)', cb: 'var(--k-vm)', ben: 'var(--k-reg)', vat: 'var(--k-vat)' };
  const ROW_DEFS = [
    { key: 'full', color: 'var(--c-full)', set: ['er', 'ee', 'sf', 'ir', 'kids', 'cb', 'ben', 'vat'], base: 'cost' },
    { key: 'work', color: 'var(--c-work)', set: ['er', 'ee', 'sf', 'ir', 'kids', 'cb', 'ben'], base: 'cost' },
    { key: 'employee', color: 'var(--c-emp)', set: ['ee', 'ir', 'kids', 'cb', 'ben'], base: 'G' },
  ];
  const BASE_TIP = { cost: 'cost', G: 'gross' };

  function tips(x) {
    const s = x.s;
    const row = (label, v) => `<tr><td>${label}</td><td>${eur(v)}</td></tr>`;
    const tot = (label, v) => `<tr class="t"><td>${label}</td><td>${eur(v)}</td></tr>`;
    const brTable = base => {
      let lo = 0, out = '';
      for (const [hi, r] of P.brackets) {
        if (base > lo) out += row(`${pct(r, 0)} × ${eur(Math.min(base, hi) - lo)}`, r * (Math.min(base, hi) - lo));
        lo = hi;
      }
      return out;
    };
    const irTable = (p, label) => `${label ? `<tr><td colspan="2"><b>${label}</b></td></tr>` : ''}
      ${row(t(s.regime === 'freelance' && label !== t('tip.irPartner') ? 'f.basis.gross' : 'tip.irIncome'), p.G)}
      ${row('− ' + t('tip.irContrib'), -p.ins)}
      ${row('− ' + t('bd.general'), -p.general)}
      ${p.add ? row('− ' + t('bd.addAllow'), -p.add) : ''}
      ${p.young ? row('− ' + t('bd.young'), -p.young) : ''}
      ${p.spouse ? row('− ' + t('bd.spouse'), -p.spouse) : ''}
      ${tot(t('bd.base'), p.preBase)}
      ${brTable(p.preBase)}
      ${tot(t('tip.irPre'), p.preTax)}`;
    const ministerTips = {
      gross: () => `<h4>${t('bd.minGross')}</h4><p>${t('tip.minGross')}</p>${sources('polPay')}`,
      cost: () => `<h4>${t('bd.stateCost')}</h4><p>${t('tip.stateCost')}</p>`,
    };
    const tipBuilders = {
      ministerRules: () => `<h4>${t('ministerOn')}</h4><p>${t('tip.ministerRules')}</p>${sources('polPay', 'payLaw')}`,
      factor12: () => `<h4>${t('tip.monthsPaid', 12)}</h4><p>${t('tip.f12')}</p>`,
      reg: () => `<h4>${t('region')}</h4><p>${t('tip.reg', eur(P.young))}</p>${sources('allow')}`,
      size: () => `<h4>${t('employerSize')}</h4><p>${t('tip.size', eur(P.regres), eur(P.winter))}</p>${sources('regres', 'winter')}`,
      joint: () => `<h4>${t('tip.jointH')}</h4><p>${t('tip.joint', eur(P.dep))}</p>${sources('dep', 'allow')}`,
      gross: r => `<h4>${t('bd.gross')}</h4><p>${r ? t('tip.grossCalc', eur2(r.u.m), s.factor, eur(r.G)) : ''} ${t('tip.gross')}</p>`,
      cost: r => {
        if (!r) return `<h4>${t('tip.costH')}</h4><p>${t('tip.costShort')}</p>`;
        return `<h4>${t('bd.cost')}</h4><table>${row(t('bd.gross'), r.G)}${r.bonus ? row(t('bd.bonus'), r.bonus) : ''}${row(t('comp.er'), r.parts.er)}${tot(t('tip.costH'), r.cost)}</table><p class="m">${t('tip.costM')}</p>`;
      },
      bonus: () => `<h4>${t('bd.bonus')}</h4><p>${t('tip.size', eur(P.regres), eur(P.winter))}</p>${sources('regres', 'winter')}`,
      er: r => `<h4>${t('comp.er')}</h4><p>${t('tip.er')}</p>${r ? `<table>
          ${row(`${t('bd.erPiz')} ${pct(P.er.piz, 2)}`, r.emp.piz)}
          ${row(`${t('bd.erZz')} ${pct(P.er.zz, 2)}`, r.emp.zz)}
          ${row(`${t('bd.erOther')} ${pct(P.er.other, 2)}`, r.emp.other)}
          ${row(`${t('bd.ltc')} ${pct(P.er.ltc, 0)}`, r.emp.ltc)}
          ${tot(`${t('total')} ${pct(ER, 1)}`, r.parts.er)}</table>` : ''}${sources('contrib', 'ltc')}`,
      erPiz: () => `<h4>${t('bd.erPiz')}</h4><p>${t('tip.erPiz')}</p>${sources('contrib')}`,
      erZz: () => `<h4>${t('bd.erZz')}</h4><p>${t('tip.erZz')}</p>${sources('contrib')}`,
      erOther: () => `<h4>${t('bd.erOther')}</h4><p>${t('tip.erOther')}</p>${sources('contrib')}`,
      erLtc: () => `<h4>${t('bd.ltc')}</h4><p>${t('tip.ltc')}</p>${sources('ltc')}`,
      ee: r => `<h4>${t('comp.ee')}</h4><p>${t('tip.ee', eur2(P.ozpM))}</p>${r ? `<table>
          ${row(`${t('bd.eePiz')} ${pct(P.ee.piz, 1)}`, r.u.piz)}
          ${row(`${t('bd.eeZz')} ${pct(P.ee.zz, 2)}`, r.u.zz)}
          ${row(`${t('bd.eeOther')} ${pct(P.ee.other, 2)}`, r.u.other)}
          ${row(`${t('bd.ltc')} ${pct(P.ee.ltc, 0)}`, r.u.ltc)}
          ${row(t('bd.ozp'), r.u.ozp)}
          ${tot(t('youPay'), r.u.ins)}</table>` : ''}${sources('contrib', 'ltc', 'ozp')}`,
      eePiz: () => `<h4>${t('bd.eePiz')}</h4><p>${t('tip.eePiz')}</p>${sources('contrib')}`,
      eeZz: () => `<h4>${t('bd.eeZz')}</h4><p>${t('tip.eeZz')}</p>${sources('contrib')}`,
      eeOther: () => `<h4>${t('bd.eeOther')}</h4><p>${t('tip.eeOther')}</p>${sources('contrib')}`,
      eeLtc: () => `<h4>${t('bd.ltc')}</h4><p>${t('tip.ltc')}</p>${sources('ltc')}`,
      ozp: () => `<h4>${t('bd.ozp')}</h4><p>${t('tip.ozp', eur2(37.17), eur2(P.ozpM), eur2(P.ozp))}</p>${sources('ozp')}`,
      general: () => `<h4>${t('bd.general')}</h4><p>${t('tip.general', eur(P.general))}</p>${sources('rates')}`,
      addAllow: r => `<h4>${t('bd.addAllow')}</h4><p>${t('tip.addAllow', eur(P.add.max), num(P.add.slope, 5), eur(P.add.limit))}</p>${sources('rates', 'addAllow')}`,
      young: () => `<h4>${t('bd.young')}</h4><p>${t('tip.reg', eur(P.young))}</p>${sources('allow')}`,
      spouse: () => `<h4>${t('bd.spouse')}</h4><p>${t('tip.joint', eur(P.dep))}</p>${sources('allow')}`,
      base: () => `<h4>${t('bd.base')}</h4><p>${t('tip.base')}</p>${sources('rates')}`,
      ir: r => {
        if (!r) return `<h4>${t('comp.ir')}</h4><p>${t('tip.irShort')}</p>${sources('rates')}`;
        const h = r.tax.hh;
        return `<h4>${t('comp.ir')}</h4><p class="m">${t('tip.irM')}</p><table>
          ${irTable(h.me, h.them ? t('tip.irYou') : '')}
          ${h.them ? irTable(h.them, t('tip.irPartner')) : ''}
          ${h.them ? `${tot(t('tip.irHousehold'), h.pre)}${row('− ' + t('tip.irWithout'), -r.tax.wo.pre)}${tot(t('tip.irYours'), r.parts.ir)}` : ''}
          </table>${sources('rates')}`;
      },
      kids: r => {
        const h = r && r.tax.hh;
        return `<h4>${t('comp.kids')}</h4><p>${t('tip.kids', eur(P.kids[0]), eur(P.kids[1]), eur(P.kids[2]), eur(P.kidStep))}</p>${h && s.children ? `<table>
          ${row(t('tip.kidsAll', s.children), kidTotal(s.children))}
          ${h.them ? row(t('tip.kidsMine'), h.kidsMine) : ''}
          ${row(t('tip.kidsUsedMe'), h.me.kids)}
          ${h.them ? row(t('tip.kidsUsedThem'), h.them.kids) : ''}
          ${tot(t('tip.kidsSaved'), -r.parts.kids)}</table>` : ''}${sources('allow')}`;
      },
      paToggle: () => `<h4>${t('comp.ben')}</h4><p>${t('tip.paToggle')}</p>${sources('dsp', 'cb', 'rentHelp', 'care')}`,
      rent: () => {
        const n = (s.household === 'joint' ? 2 : 1) + s.children, R = P.rent.rate;
        return `<h4>${t('rentLevel')}</h4><p>${t('tip.rent', eur(R.low), eur(R.mid), eur(R.high))}</p>${s.rent !== 'none' ? `<p>${t('tip.rentYours', eur(rentFor(s.rent, n)), areaFor(n))}</p>` : ''}${sources('rentHelp', 'rentRates')}`;
      },
      care: () => `<h4>${t('opt.care')}</h4><p>${t('tip.care', eur2(P.care.price), pct(P.care.share[P.care.share.length - 1], 0))}</p>${sources('care')}`,
      ben: r => {
        const d = r && r.tax.bend, o = d && d.without;
        return `<h4>${t('comp.ben')}</h4><p>${t('tip.ben')}</p>${d ? `<table>
          ${row(t('tip.benNeed'), d.need)}${row(t('tip.benCounted'), d.counted)}
          ${['dsp', 'rent', 'care'].filter(k => d[k] > .5).map(k => row('+ ' + t('ben.' + k), d[k])).join('')}
          ${tot(t('tip.benMonth'), d.total)}
          ${o ? row('− ' + t('tip.benWithout'), -o.total) : ''}
          ${tot(t('tip.benYear'), -r.parts.ben)}</table>` : ''}<p class="m">${t('tip.benM')}</p>${sources('dsp', 'dspLaw', 'means', 'rentHelp', 'rentLaw', 'care')}`;
      },
      cb: r => {
        const d = r && r.tax.cbd;
        return `<h4>${t('comp.cb')}</h4><p>${t('tip.cb', eur(P.cb[P.cb.length - 1][0]))}</p>${d ? `<table>
          ${row(t('tip.cbPer'), d.per)}
          ${row(t('tip.cbWith'), d.year)}
          ${d.without ? row(t('tip.cbWithout'), d.without.year) : ''}
          ${tot(t('tip.cbYours'), -r.parts.cb)}</table>` : ''}${sources('cb')}`;
      },
      vat: r => `<h4>${t('tip.vatH')}</h4>
        <p>${t('tip.vat1', vr(s.vatRate) + '%', eur(100), eur(100 + s.vatRate, 2), eur(s.vatRate, 2))}</p>
        <p>${t('tip.vat2', vr(s.vatRate), vr(100 + s.vatRate), pct(x.vatShare(), 2))}</p>
        ${r ? `<p>${t('tip.vat3', eur(r.net), pct(x.vatShare(), 2), eur(r.parts.vat))}</p>` : ''}
        <p class="m">${t('tip.vatM')}</p>${sources('vat')}`,
      net: r => `<h4>${t('bd.net')}</h4><p>${t('tip.net', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('yourNetPay')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? t('tip.yoursCalc', eur(r.net - r.parts.vat), pct((r.net - r.parts.vat) / r.cost)) : ''}</p>`,
    };
    const flRate = (ee, er, d = 2) => pct(ee + er, d);
    const freelanceTips = {
      cost: () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`,
      gross: () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`,
      costs: r => `<h4>${t('bd.costs')}</h4><p>${t('tip.costs', pct(P.norm.rate, 0), eur(P.norm.upTo), eur(P.norm.rate * P.norm.upTo))}</p>${sources('norm')}`,
      profit: () => `<h4>${t('bd.profit')}</h4><p>${t('tip.profit')}</p>${sources('norm')}`,
      sfBase: () => `<h4>${t('bd.sfBase')}</h4><p>${t('tip.sfBase', eur(P.self.min), eur(P.self.max))}</p>${sources('selfBase', 'selfPay')}`,
      sf: r => `<h4>${t('comp.sf')}</h4><p>${t('tip.sf', pct(EE + ER, 1), eur((EE + ER) * P.self.min + P.ozpM))}</p>${r ? `<table>
          ${row(t('bd.sfBase'), r.u.contribBase)}
          ${row(`${t('bd.eePiz')} ${flRate(P.ee.piz, P.er.piz)}`, r.u.piz)}
          ${row(`${t('bd.sfZz')} ${flRate(P.ee.zz, P.er.zz)}`, r.u.zz)}
          ${row(`${t('bd.eeOther')} ${flRate(P.ee.other, P.er.other)}`, r.u.other)}
          ${row(`${t('bd.ltc')} ${flRate(P.ee.ltc, P.er.ltc, 0)}`, r.u.ltc)}
          ${row(t('bd.ozp'), r.u.ozp)}
          ${tot(t('tip.sfDue'), r.u.due)}</table>${r.u.due > r.u.ins + 1 ? `<p class="m">${t('tip.sfShort')}</p>` : ''}` : ''}${sources('selfBase', 'selfPay', 'ltc', 'ozp')}`,
      general: () => `<h4>${t('bd.general')}</h4><p>${t('tip.general', eur(P.general))}</p>${sources('rates')}`,
      base: () => `<h4>${t('bd.base')}</h4><p>${t('tip.flBase')}</p>${sources('rates')}`,
      kids: s.fl === 'norm' ? () => `<h4>${t('comp.kids')}</h4><p>${t('tip.normKids')}</p>${sources('norm', 'allow')}` : tipBuilders.kids,
      ir: r => {
        if (s.fl !== 'norm') return tipBuilders.ir(r);
        const T = P.norm.tax, h = r && r.tax.hh, lost = r ? r.parts.ir - r.u.flat : 0;
        return `<h4>${t('comp.ir')}</h4><p>${t('tip.normIr', pct(T[0][1], 0), eur(T[0][0]), pct(T[1][1], 0))}</p>${r ? `<table>
          ${row(t('bd.profit'), r.u.profit)}
          ${row(`${pct(T[0][1], 0)} × ${eur(Math.min(r.u.profit, T[0][0]))}`, T[0][1] * Math.min(r.u.profit, T[0][0]))}
          ${r.u.profit > T[0][0] ? row(`${pct(T[1][1], 0)} × ${eur(r.u.profit - T[0][0])}`, T[1][1] * (r.u.profit - T[0][0])) : ''}
          ${h.them && Math.abs(lost) > .5 ? row(t('tip.normSpouse'), lost) : ''}
          ${tot(t('youPay'), r.parts.ir)}</table>` : ''}${sources('norm', 'normLimit')}`;
      },
      net: r => `<h4>${t('f.yourNetSalary')}</h4><p>${t('tip.flNet', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('f.yourNetSalary')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? ` <b>${eur(r.net - r.parts.vat)}</b> (${pct((r.net - r.parts.vat) / r.cost)})` : ''}</p>`,
    };
    return { tipBuilders, ministerTips, freelanceTips };
  }

  function familyLines(p) {
    const L = [];
    if (Math.abs(p.kids) > .5) L.push({ op: p.kids < 0 ? '+' : '−', k: 'kids', label: t(p.kids < 0 ? 'kidsReceived' : 'kidsLost'), v: Math.abs(p.kids), tax: p.kids });
    if (Math.abs(p.cb) > .5) L.push({ op: p.cb < 0 ? '+' : '−', k: 'cb', label: t(p.cb < 0 ? 'cbReceived' : 'cbLost'), v: Math.abs(p.cb), tax: p.cb });
    if (Math.abs(p.ben) > .5) L.push({ op: p.ben < 0 ? '+' : '−', k: 'ben', label: t(p.ben < 0 ? 'benReceived' : 'benLost'), v: Math.abs(p.ben), tax: p.ben });
    return L;
  }

  function freelanceBreakdown(r) {
    const p = r.parts, u = r.u, me = r.tax.hh.me, norm = u.kind === 'norm';
    const L = [{ op: '', k: 'gross', label: t('f.basis.gross'), v: r.G }];
    if (norm) L.push({ op: '', k: 'costs', label: t('bd.costs'), v: u.costs, cls: 'sub' }, { op: '', k: 'profit', label: t('bd.profit'), v: u.profit, cls: 'sub' });
    L.push({ op: '', k: 'sfBase', label: t('bd.sfBase'), v: u.contribBase, cls: 'sub' }, { op: '−', k: 'sf', label: t('comp.sf'), v: p.sf, tax: p.sf });
    if (!norm) {
      L.push({ op: '', k: 'general', label: t('bd.general'), v: me.general, cls: 'sub' });
      if (me.add) L.push({ op: '', k: 'addAllow', label: t('bd.addAllow'), v: me.add, cls: 'sub' });
      if (me.spouse) L.push({ op: '', k: 'spouse', label: t('bd.spouse'), v: me.spouse, cls: 'sub' });
      L.push({ op: '', k: 'base', label: t('bd.base'), v: me.preBase, cls: 'sub' });
    }
    L.push({ op: p.ir < 0 ? '+' : '−', k: 'ir', label: t('comp.ir'), v: Math.abs(p.ir), tax: p.ir }, ...familyLines(p));
    L.push({ op: '=', k: 'net', label: t('f.yourNetSalary'), v: r.net, cls: 'tot' });
    return L;
  }

  function breakdown(r, x) {
    if (r.regime === 'freelance') return freelanceBreakdown(r);
    const p = r.parts, min = r.regime === 'minister', me = r.tax.hh.me, u = r.u, e = r.emp;
    const L = [
      { op: '', k: 'gross', label: t(min ? 'bd.minGross' : 'bd.gross'), v: r.G },
    ];
    if (r.bonus) L.push({ op: '+', k: 'bonus', label: t('bd.bonus'), v: r.bonus, cls: 'sub' });
    L.push(
      { op: '+', k: 'erPiz', label: t('bd.erPiz'), v: e.piz, tax: e.piz, cls: 'sub' },
      { op: '+', k: 'erZz', label: t('bd.erZz'), v: e.zz, tax: e.zz, cls: 'sub' },
      { op: '+', k: 'erOther', label: t('bd.erOther'), v: e.other, tax: e.other, cls: 'sub' },
      { op: '+', k: 'erLtc', label: t('bd.ltc'), v: e.ltc, tax: e.ltc, cls: 'sub' },
      { op: '=', k: 'cost', label: t(min ? 'bd.stateCost' : 'bd.cost'), v: r.cost, cls: 'tot' },
      { op: '', k: 'gross', label: t(min ? 'bd.minGross' : 'bd.gross'), v: r.G },
      { op: '−', k: 'eePiz', label: t('bd.eePiz'), v: u.piz, tax: u.piz },
      { op: '−', k: 'eeZz', label: t('bd.eeZz'), v: u.zz, tax: u.zz },
      { op: '−', k: 'eeOther', label: t('bd.eeOther'), v: u.other, tax: u.other },
      { op: '−', k: 'eeLtc', label: t('bd.ltc'), v: u.ltc, tax: u.ltc },
      { op: '−', k: 'ozp', label: t('bd.ozp'), v: u.ozp, tax: u.ozp },
      { op: '', k: 'general', label: t('bd.general'), v: me.general, cls: 'sub' },
    );
    if (me.add) L.push({ op: '', k: 'addAllow', label: t('bd.addAllow'), v: me.add, cls: 'sub' });
    if (me.young) L.push({ op: '', k: 'young', label: t('bd.young'), v: me.young, cls: 'sub' });
    if (me.spouse) L.push({ op: '', k: 'spouse', label: t('bd.spouse'), v: me.spouse, cls: 'sub' });
    L.push({ op: '', k: 'base', label: t('bd.base'), v: me.preBase, cls: 'sub' });
    L.push({ op: p.ir < 0 ? '+' : '−', k: 'ir', label: t('comp.ir'), v: Math.abs(p.ir), tax: p.ir });
    L.push(...familyLines(p));
    if (r.bonus) L.push({ op: '+', k: 'bonus', label: t('bd.bonus'), v: r.bonus });
    L.push({ op: '=', k: 'net', label: t('bd.net'), v: r.net, cls: 'tot' });
    return L;
  }

  function zones(x) {
    const s = x.s, env = x.env(), yr = x.months(), fl = s.regime === 'freelance', norm = fl && s.fl === 'norm', sp = fl && !norm;
    const couple = s.household === 'joint', step = 100, cap = norm ? P.norm.limit / yr : INF;
    const at = (m, st = s) => compute(m * yr, st, env), noCb = { ...s, pa: false };
    const next = (m, st) => { const a = at(Math.max(1, m), st), b = at(Math.max(1, m) + step, st); return (b.cost - b.net - a.cost + a.net) / (b.cost - a.cost); };
    const seen = z => {
      if (z.band[1] >= cap - 1) return false;
      const st = z.kind === 'cliff' ? s : noCb, before = next(z.band[0] - 1.5 * step, st), all = [next(z.band[1] + .15 * step, st)];
      for (let k = 0; k <= 10; k++) all.push(next(z.band[0] + (z.band[1] - z.band[0]) * k / 10, st));
      if (z.kind === 'cliff') all.push(next(Math.max(1, z.band[0] - step / 2), st));
      return Math.max(...all.map(v => Math.abs(v - before))) >= .02;
    };
    // A tax step inside a benefit zone can be invisible on the real curve.
    const drawn = z => {
      const before = next(z.band[0] - 1.5 * step, s), after = next(z.band[1] + .15 * step, s), all = [];
      for (let k = 0; k <= 20; k++) all.push(next(z.band[0] + (z.band[1] - z.band[0]) * k / 20, s));
      const peak = Math.max(...all);
      return z.kind === 'trap' ? peak > Math.min(before, after) + .02 : z.kind === 'relief' ? before - Math.min(...all, after) >= .02 : Math.max(peak, after) - before >= .02;
    };
    const first = test => x.firstMonthly(m => test(at(m, noCb)));
    const point = (k, m, ...args) => m && { k, kind: 'step', band: [m, m], args };
    const list = [];
    // Monthly pay where the household moves to the next child benefit step.
    const paid = s.pa && s.regime !== 'minister', care = paid && s.care && s.children > 0;
    const ben = m => at(m).tax.bend, scan = [];
    if (paid) for (let m = 1; m <= 8000; m += 20) scan.push([m, ben(m)]);
    // The benefits can come back after a jump, so look for the last pay that still gets them.
    const lastPay = test => {
      const i = scan.findLastIndex(([, d]) => test(d));
      if (i < 0 || i === scan.length - 1) return 0;
      let [lo] = scan[i], [hi] = scan[i + 1];
      for (let k = 0; k < 30; k++) { const mid = (lo + hi) / 2; if (test(ben(mid))) lo = mid; else hi = mid; }
      return hi;
    };
    const topupEnd = lastPay(d => d.dsp > .5), rentEnd = lastPay(d => d.rent > .5), rentFull = lastPay(d => d.rent > P.rent.cap * d.rentMax - .5 && d.rentMax > 0);
    const hidden = m => m <= topupEnd;
    if (topupEnd > 150) {
      const start = scan.find(([, d]) => d.counted > 0 && d.dsp > 0);
      list.push({ k: 'topup', kind: 'trap', band: [start[0] < 50 ? 0 : start[0], topupEnd], args: [eur(ben(topupEnd - 1).need), couple, s.children, fl ? eur((EE + ER) * P.self.min + P.ozpM) : ''] });
    }
    if (!fl) P.dsp.hours.forEach((h, i) => {
      const m = MIN_WAGE * h / FULL_TIME - .02, more = paid && ben(m + .04).dsp - ben(m).dsp;
      if (more > 1) list.push({ k: 'hours' + h, kind: 'relief', band: [m, m], args: [h, eur(more)] });
    });
    const rentStart = Math.max(topupEnd, rentFull);
    if (rentEnd > rentStart + 50) list.push({ k: 'rentFade', kind: 'trap', band: [rentStart, rentEnd], args: [eur(ben(rentStart + .01).rent), pct(1 - P.rent.keep, 0), s.children > 0, couple && env.partner.G > 0] });
    const cliffs = paid && s.children ? P.cb.map(([lim], i) => ({ i, lim, m: x.firstMonthly(m => at(m).tax.cbd.per > lim) })).filter(c => c.m > 1) : [];

    if (fl) {
      const full = first(r => r.u.ins >= r.u.due - .5), grow = first(r => r.u.contribBase > 12 * P.self.min + 1), top = first(r => r.u.contribBase >= 12 * P.self.max - 1);
      list.push({ k: 'floor', kind: 'trap', band: [0, full], args: [eur((EE + ER) * P.self.min + P.ozpM), eur(P.self.min)] });
      if (norm) list.push(point('normCap', P.norm.upTo / yr, eur(P.norm.upTo), pct(P.norm.rate, 0), pct(P.norm.tax[0][1], 0)));
      list.push(point('sfGrow', grow, eur(P.self.min), pct(P.self.share, 0), pct(EE + ER, 1), pct(P.self.share * (EE + ER), 0)));
      if (sp) list.push({ k: 'sfTop', kind: 'relief', band: [top, top], args: [eur(P.self.max)] });
    }
    if (!norm) {
      const start = first(r => r.tax.hh.me.base > .5), limit = P.add.limit / yr;
      if (start && start < limit - step / 2) list.push({ k: 'addAllow', kind: 'trap', band: [start, limit], args: [eur(P.add.limit), num(P.add.slope, 2), pct(P.brackets[0][1], 0), pct(P.brackets[0][1] * (1 + P.add.slope), 0), fl] });
      else list.push(point('taxStart', start, pct(P.brackets[0][1], 0), s.children > 0));
      P.brackets.slice(0, -1).forEach(([lim, lo], i) => {
        const hi = P.brackets[i + 1][1], m = first(r => r.tax.hh.me.base > lim + .5);
        list.push(point('b' + Math.round(hi * 100), m, eur(lim), pct(lo, 0), pct(hi, 0), couple && env.partner.G > 0 && s.children > 0, cliffs.some(c => Math.abs(c.m - m) < 1.6 * step)));
      });
    }

    cliffs.forEach(({ i, m, lim }) => {
      const less = cbMonth(i, s.children) - cbMonth(i + 1, s.children), left = cbMonth(i + 1, s.children);
      const soft = m < topupEnd ? 'dsp' : ben(m - .01).rent > 0 && ben(m + .01).rent > ben(m - .01).rent ? 'rent' : '', F = P.care, fee = care ? (F.share[i + 1] - F.share[i]) * F.price : 0;
      if (fee || soft !== 'dsp') list.push({ k: 'cb' + (i + 1), kind: 'cliff', band: [m, m], args: [eur2(lim), eur2(less), left ? eur2(left) : null, fee ? eur2(fee) : '', soft] });
    });
    const mine = /^(topup|hours|rentFade)/;
    return list.filter(z => z && (mine.test(z.k) || (seen(z) && (z.kind === 'cliff' || !hidden(z.band[1])))) && (z.kind === 'cliff' || drawn(z)));
  }

  // Social benefits a month on 1 January 2027, for the compare page and the map: see `social` in add_country.md.
  const SOCIAL = {
    minIncome: { name: 'denarna socialna pomoč', single: P.dsp.base, couple: 796.67, couple2: 1395.43, housing: 'separate', housingSingle: 204, from: '2026-04', src: ['https://www.gov.si/teme/denarna-socialna-pomoc/', 'https://www.gov.si/teme/subvencija-najemnine/', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'] },
    unemployment: { name: 'denarno nadomestilo za primer brezposelnosti', rate: 80, base: 'gross', rateLater: 60, laterFrom: 4, min: 1037.32, max: 1926.44, atMedian: 1866.4, months: 6, needMonths: 10, needWithin: 24, from: '2026-01', src: ['https://www.gov.si/novice/2026-02-05-po-dvigu-minimalne-place-visje-minimalne-urne-postavke-in-nadomestilo-za-brezposelnost/', 'https://www.racunovodstvo.net/zakonodaja/zutd/60-clen', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'] },
    child: { name: 'otroški dodatek', one: P.cb[3][1], two: 203.8, tested: true, until: 18, from: '2026-03', src: ['https://www.gov.si/teme/otroski-dodatek/', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'] },
    leave: { motherWeeks: 15, motherPay: 100, fatherWeeks: 2.1, fatherPay: 100, sharedWeeks: 45.7, sharedPay: 100, from: '2026-01', src: ['https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'], fatherReserved: 10.7 },
    sick: { pay: 80, waitDays: 0, employerWeeks: 6, maxWeeks: null, from: '2026-01', src: ['https://www.racunovodstvo.net/zakonodaja/zzvzz/31-clen', 'https://api.zzzs.si/zzzs/info/egradiva.nsf/0/204cd87fe006471dc1257528004955f4/$FILE/Zlo%C5%BEenka%20Pravica%20do%20nadomestila%20pla%C4%8De%20januar%202024.pdf', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'] },
    pension: { ageMen: 65, ageWomen: 65, floor: 745.92, minFull: 826.15, from: '2026-04', src: ['https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en', 'https://www.gov.si/teme/varstveni-dodatek/', 'https://www.gov.si/novice/2026-02-17-pokojnine-bodo-visje-za-42-odstotka/'] },
    health: { kind: 'insurance' },
    // No recent official source confirms these.
    unsure: ['minIncome.housingSingle'],
  };

  return {
    social: SOCIAL,
    benParts: r => ({ ben: r.tax && r.tax.bend && [r.tax.bend, r.tax.bend.without, 12, { dsp: t('ben.dsp'), rent: t('ben.rent'), care: t('ben.care') }] }),
    GAPS: ['next', 'norm', 'flBase', 'flStart', 'cb', 'benHours', 'benIncome', 'benSimple', 'benRent', 'benCare', 'benSp', 'benOut', 'dep', 'polStep', 'polSrc', 'wages', 'bonus', 'young', 'notIncl'],
    P, SRC, REF_WAGES, POLITICIANS, ROW_DEFS, COMP_KEYS, COMP_COLORS, BASE_TIP,
    currency: 'EUR', nextStep: 100,
    regions: AGES, sizes: BONUS, minRoles: MIN_ROLES, factors: [12], factorDigits: 0, vatStandard: 22,
    features: { pa: true },
    benefits: ['cb', 'ben'], rents: RENTS, options: [{ key: 'care', show: s => s.children > 0 }],
    communes: false,
    local: null,
    state: { salary: 2700, factor: 12, minRole: 'minister', commune: '', region: 'adult', pa: true, local: 0, vatRate: 22, size: 'bonus', rent: 'none', care: false },
    urlFields: { age: ['region', 'str', AGES], bonus: ['size', 'str', BONUS], cb: ['pa', 'bool'], rent: ['rent', 'str', RENTS], care: ['care', 'bool'], role: ['minRole', 'str', MIN_ROLES] },
    minSalary: role => ROLE[role].m * 12,
    env: s => ({ partner: employee(Math.max(0, Number(s.partnerGross) || 0)) }),
    compute,
    own: (p, plain, env) => ({ net: compute(p.lo, { ...plain, regime: 'minister' }, env).net, allow: 0 }),
    segLabels: { kids: 'kidsLost', cb: 'cbLost', ben: 'benLost' }, recvLabels: { kids: 'kidsReceived', cb: 'cbReceived', ben: 'benReceived' },
    polNote: p => 'polNote.' + p.regime,
    polTipNote: p => 'polTipNote.' + (p.role || p.key),
    polSrc: p => t('src.pol.' + (p.role || p.key)),
    polNoteLink: 'polPay',
    refKeys: ['er', 'ee', 'freelance', 'ir', 'kids', 'cb', 'ben', 'bonus', 'vat', 'minister', 'notIncl'],
    tips, breakdown, zones,
    freelance: { kinds: KINDS, max: { norm: P.norm.limit }, noCommune: KINDS, src: { norm: ['norm', 'normLimit', 'selfBase', 'referendum'], sp: ['selfBase', 'selfPay', 'rates'] } },
  };
};
