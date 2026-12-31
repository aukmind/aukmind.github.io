// Monaco salary rules for 2026. Loaded by ../index.html?country=mc.
window.TAX_COUNTRY = ({ t, eur, eur2, num, pct, int, vr, esc, link, sources }) => {
  const INF = Infinity;
  // Residents pay no income tax; French nationals, and anyone living in France, are taxed by France. Only the last group gets French benefits.
  const REGIONS = ['res', 'fr', 'live'];
  const RENTS = ['none', 'mid'];
  const MIN_ROLES = ['ms'];

  // Caisses Sociales de Monaco, rates and ceilings from 1 October 2026 (unemployment: 1 January 2026).
  const P = {
    ccss: { er: .1345, cap: 10000 * 12 },
    car: { ee: .0685, er: .0839, cap: 6276 * 12 },
    cmrc: { ta: 4067 * 12, tbMult: 8, a: .1002, b: .2429, eeShare: .4 },
    chom: { ee: .024, er: .04, cap: 16020 * 12 },
    civil: { pen: .06 },
    // French rules for 2026 income (loi de finances 2027), as in ../fr/salary.js.
    brackets: [[11855, 0], [30230, .11], [86438, .30], [185919, .41], [INF, .45]],
    abat: { pct: .10, min: 520, max: 14875 },
    qf: { half: 1847, isoleFirst: 4356 },
    decote: { single: 915, couple: 1513, k: .4525 },
    minTax: 61,
    cehr: { single: [[250000, 0], [500000, .03], [INF, .04]], couple: [[500000, 0], [1000000, .03], [INF, .04]] },
    // French benefits per month, as in ../fr/salary.js. Rent limits are those of zone 2, where Monaco's neighbours are.
    pa: { mf: 638.28, rate: .5985, bonMax: 240.63, bonLo: 59 * 12.51, bonHi: 138 * 12.51, min: 15 },
    rsa: { mf: 651.69, min: 6 },
    homeFlat: [.12, .16 * 1.5, .165 * 1.8],
    al: {
      rent: [293.68, 359.47, 404.49, 58.88], charges: 61.29, chargesKid: 13.90, share: .085, shareMin: 40.01, cut: 5, crds: .005, min: 10, both: 95, bothFrom: 12 * 478.16,
      free: { single: 5235, couple: 7501, kids: [8947, 9148, 9498, 9851, 10202, 10554], more: 346 },
      rate: { single: .0283, couple: .0315, kids: [.027, .0238, .0201, .0185, .0179, .0173], less: .0006 }, rentRate: .00305,
    },
    // Monaco family allowance for a child of 6 to 10.
    af: 315.20,
    // Self-employed, per year (four quarters at the rates of 1 October 2026).
    camti: 1128 * 4,
    carti: { c1: 564.84 * 4, c2: 1129.68 * 4, c4: 2259.36 * 4, isb: 1129.68 * 4 },
    class1Max: 3000 * 12,
    // Flat deduction instead of real costs, for people taxed by France: liberal work, or commercial services.
    micro: { abat: .34, abatTrade: .50, abatMin: 305, max: 83600 },
    // Profit tax: the owner's own pay is deductible up to a scale by slice of turnover (ordonnance 373 of 2006), plus 15% for costs.
    isb: { rate: .25, slice: 125000, unit: 67680, k: [.75, .8], turn: 7, extra: .15 },
  };
  const KINDS = ['c2', 'c1', 'c4', 'isb'];
  // French SMIC from 1 December 2026 on Monaco's 169-hour month; the 5% indemnity comes on top, free of contributions.
  const MIN_WAGE = 2114.19;

  const REF_WAGES = [
    { key: 'min', m: MIN_WAGE, year: 2026, color: '--w-min' },
    { key: 'med', m: 3475, year: 2025, color: '--w-med' },
    { key: 'avg', m: 5195, year: 2025, color: '--w-avg' },
  ];

  const DOC_MS = 'https://en.wikipedia.org/wiki/Minister_of_State_(Monaco)';
  const ROLE = { ms: { y: 180000 } };
  const POLITICIANS = [
    { kind: 'stat', key: 'ms', icon: '⭐', regime: 'ms', lo: ROLE.ms.y, hi: ROLE.ms.y, url: DOC_MS },
  ];

  const SRC = {
    csm: 'https://www.caisses-sociales.mc/accueil/employeur/employeur/employeur-a-titre-professionnel/cotisations',
    csmLetter: 'https://www.caisses-sociales.mc/content/download/3439/file/CSM-Lettre-Information-Employeurs-2026.pdf',
    cmrc: 'https://www.caisses-sociales.mc/media/multimedia/lightbox/specificites-cmrc',
    smic: 'https://legimonaco.mc/tnc/autre-texte-reglementaire/2026/11-26-2026-16@2026.12.01',
    wages: 'https://imsee.mc/thematiques/emploi/publications/infographie-les-salaires-dans-le-secteur-prive',
    noTax: 'https://www.monaco-consulate.com/?page_id=887',
    convention: 'https://legimonaco.mc/tai/convention/1963/05-18-tai1l000235@2005.08.01',
    lf2027: 'https://www.assemblee-nationale.fr/dyn/17/textes/l17t0413_texte-adopte-provisoire.pdf',
    bofip: 'https://bofip.impots.gouv.fr/bofip/12995-PGP.html/identifiant=BOI-INT-CVB-MCO-10-20210602',
    bareme: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F1419',
    qf: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F2705',
    decote: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F34328',
    rsa: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F19778',
    pa: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F2882',
    al: 'https://github.com/openfisca/openfisca-france/tree/master/openfisca_france/parameters/prestations_sociales/aides_logement/allocations_logement/locatif',
    alHow: 'https://www.ecologie.gouv.fr/sites/default/files/documents/aides_personnelles_au_logement_elements_de_calcul_edition_2022.pdf',
    adi: 'https://www.caf.fr/sites/default/files/medias/061/Vie-professionnelle/ADI-maj-juillet-2025.pdf',
    civil: 'https://legimonaco.mc/tnc/loi/1982/07-28-1.049@2026.08.01',
    vat: 'https://www.service-public.gouv.fr/professionnels-entreprises/vosdroits/F23567',
    polPay: DOC_MS,
    tiRates: 'https://www.caisses-sociales.mc/accueil/travailleur-independant/travailleur-independant/cotisations',
    tiLetter: 'https://www.caisses-sociales.mc/content/download/3108/file/CSM-Lettre-Information-Travailleurs-Independants-2026.pdf',
    tiCleiss: 'https://www.cleiss.fr/docs/cotisations/monaco.html',
    micro: 'https://entreprendre.service-public.gouv.fr/vosdroits/F32353',
    isb: 'https://legimonaco.mc/tnc/ordonnance/1964/03-19-3.152/',
    isbPay: 'https://legimonaco.mc/tnc/ordonnance/2006/01-26-373/',
  };

  const progressive = (x, br = P.brackets) => {
    let tot = 0, lo = 0;
    for (const [hi, r] of br) { if (x > lo) tot += (Math.min(x, hi) - lo) * r; lo = hi; }
    return tot;
  };
  const childParts = n => n <= 2 ? n / 2 : 1 + (n - 2);
  const partsOf = (couple, kids) => (couple ? 2 : 1) + childParts(kids) + (!couple && kids > 0 ? .5 : 0);

  const bands = G => {
    const ta = P.cmrc.ta, tb = ta * P.cmrc.tbMult;
    return { A: Math.min(G, ta), B: Math.min(Math.max(0, G - ta), tb - ta), car: Math.min(G, P.car.cap), chom: Math.min(G, P.chom.cap), ccss: Math.min(G, P.ccss.cap) };
  };

  function finish(G, ee) {
    const taxable = Math.max(0, G - ee);
    const abat = G > 0 ? Math.min(taxable, Math.min(P.abat.max, Math.max(P.abat.min, P.abat.pct * taxable))) : 0;
    return { taxable, abat, npi: Math.max(0, taxable - abat) };
  }

  function employee(G) {
    const b = bands(G), c = P.cmrc;
    const car = P.car.ee * b.car, cmrcA = c.a * c.eeShare * b.A, cmrcB = c.b * c.eeShare * b.B, chom = P.chom.ee * b.chom;
    const ins = car + cmrcA + cmrcB + chom;
    return { G, b, car, cmrcA, cmrcB, cmrc: cmrcA + cmrcB, chom, ins, ...finish(G, ins) };
  }
  function employerSide(G) {
    const b = bands(G), c = P.cmrc, ers = 1 - c.eeShare;
    const ccss = P.ccss.er * b.ccss, car = P.car.er * b.car, cmrc = c.a * ers * b.A + c.b * ers * b.B, chom = P.chom.er * b.chom;
    return { ccss, car, cmrc, chom, er: ccss + car + cmrc + chom };
  }
  // Monaco civil servants pay 6% for their pension; applied here to the whole pay.
  function civil(G) {
    const ins = P.civil.pen * G;
    return { G, ins, pen: ins, ...finish(G, ins) };
  }

  // French household income tax after the quotient familial cap, décote and CEHR.
  function householdTax(rni, couple, kids) {
    const base = couple ? 2 : 1, isole = !couple && kids > 0;
    const parts = partsOf(couple, kids);
    const halves = Math.round((parts - base) * 2);
    const cap = isole ? P.qf.isoleFirst + Math.max(0, halves - 2) * P.qf.half : halves * P.qf.half;
    const withQf = parts * progressive(rni / parts);
    const plain = base * progressive(rni / base);
    const capped = halves > 0 && plain - withQf > cap;
    const beforeDecote = capped ? plain - cap : withQf;
    const D = couple ? P.decote.couple : P.decote.single;
    const decote = Math.max(0, Math.min(beforeDecote, D - P.decote.k * beforeDecote));
    const tax = beforeDecote - decote;
    const cehr = progressive(rni, couple ? P.cehr.couple : P.cehr.single);
    return { ir: (tax < P.minTax ? 0 : tax) + cehr, rni, parts, withQf, capped, cap, beforeDecote, decote, cehr };
  }

  // Your share = the household with your pay minus the household without it.
  function incomeTax(u, s, env) {
    if (s.region === 'res') return { ir: 0 };
    const couple = s.household === 'joint', pn = couple ? env.partner.npi : 0;
    const hh = householdTax(u.npi + pn, couple, s.children);
    const without = couple ? householdTax(pn, couple, s.children) : null;
    return { hh, without, ir: hh.ir - (without ? without.ir : 0) };
  }

  const bonif = m => {
    const p = P.pa;
    return m <= p.bonLo ? 0 : m >= p.bonHi ? p.bonMax : p.bonMax * (m - p.bonLo) / (p.bonHi - p.bonLo);
  };
  // 2nd person +50%, 3rd and 4th +30%, every child after the second +40%.
  function mfFor(base, couple, kids) {
    let k = couple ? 1.5 : 1;
    for (let i = 1; i <= Math.min(kids, 2); i++) k += (couple ? 2 : 1) + i === 2 ? .5 : .3;
    return base * (k + Math.max(0, kids - 2) * .4);
  }

  const alRent = (couple, kids) => { const l = P.al.rent; return kids ? l[2] + (kids - 1) * l[3] : l[couple ? 1 : 0]; };
  // Monthly housing help for a tenant at or above the rent limit, from the home's yearly taxable income.
  function housingHelp(R, rent, couple, kids) {
    if (rent === 'none') return 0;
    const a = P.al, who = couple ? 'couple' : 'single', all = alRent(couple, kids) + a.charges + kids * a.chargesKid;
    const free = kids ? a.free.kids[Math.min(kids, 6) - 1] + Math.max(0, kids - 6) * a.free.more : a.free[who];
    const rate = kids ? a.rate.kids[Math.min(kids, 6) - 1] - Math.max(0, kids - 6) * a.rate.less : a.rate[who];
    const v = all - Math.max(a.share * all, a.shareMin) - (rate + a.rentRate) * Math.max(0, R - free);
    return v < a.min ? 0 : (v - a.cut) * (1 - a.crds);
  }

  // What the CAF pays per month to a home in France with pay from Monaco. The Monaco family allowance counts as income.
  function benefits(earners, couple, kids, rent) {
    const p = P.pa, res = earners.map(u => (u.regime === 'fl' ? u.npi : u.G - u.ins) / 12), E = res.reduce((tot, m) => tot + m, 0), fam = kids * P.af;
    const Y = earners.reduce((tot, u) => tot + u.npi, 0) - (earners.length > 1 && earners.every(u => (u.taxable ?? u.npi) >= P.al.bothFrom) ? P.al.both : 0);
    const size = P.homeFlat[Math.min(3, (couple ? 2 : 1) + kids) - 1], flat = (mf, help) => Math.min(help, size * mf), alMax = housingHelp(0, rent, couple, kids);
    let rsa = mfFor(P.rsa.mf, couple, kids) - E - fam - flat(P.rsa.mf, alMax);
    if (rsa < P.rsa.min) rsa = 0;
    // Pay doesn't count for housing help as long as the home gets RSA.
    const al = rsa ? alMax : housingHelp(Y, rent, couple, kids), home = flat(p.mf, al);
    const mf = mfFor(p.mf, couple, kids), bon = res.reduce((tot, m) => tot + bonif(m), 0);
    const top = mf + p.rate * E + bon - Math.max(mf, E + fam + home);
    return { rsa, al, mf, bon, home, fam, E, Y, mine: res[0] || 0, pa: E > 0 && top >= p.min ? top : 0 };
  }

  // What a home without any pay would get isn't counted as taken away by the job.
  function addBenefits(tax, u, s, env) {
    if (!s.pa || s.region !== 'live' || s.regime === 'minister') return Object.assign(tax, { ben: null, pa: 0, al: 0 });
    const couple = s.household === 'joint', paid = couple && env.partner.G > 0, ben = benefits(paid ? [u, env.partner] : [u], couple, s.children, s.rent);
    const wo = paid ? benefits([env.partner], couple, s.children, s.rent) : { rsa: 0, pa: 0, al: 0 };
    return Object.assign(tax, { ben, wo, pa: 12 * (ben.rsa + ben.pa - wo.rsa - wo.pa), al: 12 * (ben.al - wo.al) });
  }

  // Slice 1 allows one unit, slices 2 to 7 add 0.75 each, later ones 0.8.
  const ownerPay = G => {
    const i = P.isb, n = Math.max(1, Math.ceil(G / i.slice));
    return i.unit * (1 + i.k[0] * (Math.min(n, i.turn) - 1) + i.k[1] * Math.max(0, n - i.turn)) * (1 + i.extra);
  };

  function freelancer(G, s) {
    const camti = Math.min(G, P.camti), carti = Math.min(G - camti, P.carti[s.fl] || P.carti.c2), sf = camti + carti, profit = G - sf;
    const trade = s.fl === 'isb', allow = trade ? Math.min(profit, ownerPay(G)) : 0, isbBase = trade ? profit - allow : 0, isb = P.isb.rate * isbBase;
    // France: the flat deduction or the real contributions and profit tax, whichever leaves less to tax.
    const flatRate = trade ? P.micro.abatTrade : P.micro.abat, real = sf + isb;
    const flat = Math.min(G, Math.max(P.micro.abatMin, flatRate * G)), micro = G <= P.micro.max && flat > real, cut = micro ? flat : real;
    return { G, regime: 'fl', m: G / 12, camti, carti, sf, profit, allow, isbBase, isb, flatRate, micro, cut, npi: G - cut };
  }

  const vatOf = (s, net) => s.vat ? Math.max(0, net) * s.vatRate / (100 + s.vatRate) : 0;

  function compute(G, s, env) {
    if (s.regime === 'freelance') {
      const u = freelancer(G, s), tax = addBenefits(incomeTax(u, s, env), u, s, env), net = G - u.sf - u.isb - tax.ir + tax.pa + tax.al;
      return { G, cost: G, net, u, tax, regime: 'freelance', parts: { er: 0, sf: u.sf, ee: 0, isb: u.isb, ir: tax.ir, pa: -tax.pa, al: -tax.al, vat: vatOf(s, net) } };
    }
    if (s.regime === 'minister') {
      const u = civil(G), tax = addBenefits(incomeTax(u, s, env), u, s, env), net = G - u.ins - tax.ir + tax.pa + tax.al;
      return { G, cost: G, net, u, tax, regime: 'minister', parts: { er: 0, sf: 0, ee: u.ins, isb: 0, ir: tax.ir, pa: -tax.pa, al: -tax.al, vat: vatOf(s, net) } };
    }
    const u = employee(G);
    u.m = G / s.factor;
    const emp = employerSide(G), tax = addBenefits(incomeTax(u, s, env), u, s, env), net = G - u.ins - tax.ir + tax.pa + tax.al;
    return { G, cost: G + emp.er, net, u, emp, tax, parts: { er: emp.er, sf: 0, ee: u.ins, isb: 0, ir: tax.ir, pa: -tax.pa, al: -tax.al, vat: vatOf(s, net) } };
  }

  const COMP_KEYS = ['er', 'sf', 'ee', 'isb', 'ir', 'pa', 'al', 'vat'];
  const COMP_COLORS = { er: 'var(--k-er)', sf: 'var(--k-ee)', ee: 'var(--k-ee)', isb: 'var(--k-reg)', ir: 'var(--k-ir)', pa: 'var(--k-pa)', al: 'var(--k-com)', vat: 'var(--k-vat)' };
  const ROW_DEFS = [
    { key: 'full', color: 'var(--c-full)', set: ['er', 'sf', 'ee', 'isb', 'ir', 'pa', 'al', 'vat'], base: 'cost' },
    { key: 'work', color: 'var(--c-work)', set: ['er', 'sf', 'ee', 'isb', 'ir', 'pa', 'al'], base: 'cost' },
    { key: 'employee', color: 'var(--c-emp)', set: ['ee', 'ir', 'pa', 'al'], base: 'G' },
  ];
  const BASE_TIP = { cost: 'cost', G: 'gross' };

  function tips(x) {
    const s = x.s;
    const row = (label, v) => `<tr><td>${label}</td><td>${eur(v)}</td></tr>`;
    const tot = (label, v) => `<tr class="t"><td>${label}</td><td>${eur(v)}</td></tr>`;
    const capped = (rate, base, d = 2) => `${pct(rate, d)} × ${eur(base)}`;
    const irTip = r => {
      if (s.region === 'res') return `<h4>${t('comp.ir')}</h4><p>${t('tip.irNone')}</p>${sources('noTax', 'convention')}`;
      if (!r || !r.tax.hh) return `<h4>${t('comp.ir')}</h4><p>${t('tip.irShort')}</p>${sources('convention', 'lf2027', 'bareme')}`;
      const h = r.tax.hh;
      return `<h4>${t('comp.ir')}</h4><p class="m">${t('tip.irM')}</p><table>
        ${row(t('tip.irRni'), h.rni)}
        <tr><td>÷ ${t('tip.irParts', num(h.parts, 1))}</td><td>${eur(h.rni / h.parts)}</td></tr>
        ${row(`× ${num(h.parts, 1)}`, h.withQf)}
        ${h.capped ? row(t('tip.irCapped'), h.beforeDecote) : ''}
        ${h.decote > 0 ? row('− ' + t('tip.decote'), -h.decote) : ''}
        ${h.cehr > 0 ? row('+ CEHR', h.cehr) : ''}
        ${tot(t('tip.irHousehold'), h.ir)}
        ${r.tax.without ? `${row('− ' + t('tip.irWithout'), -r.tax.without.ir)}${tot(t('tip.irYours'), r.parts.ir)}` : ''}
        </table>${sources('convention', 'lf2027', 'qf', 'decote')}`;
    };
    const ministerTips = {
      gross: () => `<h4>${t('bd.minGross')}</h4><p>${t('tip.minGross')}</p>${sources('polPay')}`,
      cost: () => `<h4>${t('bd.stateCost')}</h4><p>${t('tip.stateCost')}</p>`,
      ee: r => `<h4>${t('bd.minEe')}</h4><p>${t('tip.minEe')}</p>${r ? `<table>${row(capped(P.civil.pen, r.G, 0), r.parts.ee)}</table>` : ''}${sources('civil')}`,
      er: () => `<h4>${t('comp.er')}</h4><p>${t('tip.minEr')}</p>`,
      ir: irTip,
    };
    const tipBuilders = {
      ministerRules: () => `<h4>${t('ministerOn')}</h4><p>${t('tip.ministerRules')}</p>${sources('polPay', 'civil')}`,
      factor12: () => `<h4>${t('tip.monthsPaid', 12)}</h4><p>${t('tip.f12')}</p>`,
      factor13: () => `<h4>${t('tip.monthsPaid', 13)}</h4><p>${t('tip.f13')}</p>`,
      paToggle: () => `<h4>${t('includePa')}</h4><p>${t('tip.paToggle')}</p>${sources('adi', 'rsa', 'pa', 'al')}`,
      rent: () => `<h4>${t('rentLevel')}</h4><p>${t('tip.rent', eur(alRent(s.household === 'joint', s.children)), eur(housingHelp(0, 'mid', s.household === 'joint', s.children)))}</p>${sources('al')}`,
      pa: r => {
        const d = r && r.tax.ben, o = d && r.tax.wo;
        return `<h4>${t('comp.pa')}</h4><p>${t('tip.pa')}</p>${d ? `<table>
          ${row(t('tip.benPay'), d.E)}${d.fam ? row(t('tip.benFam'), d.fam) : ''}${d.home ? row(t('tip.benHome'), d.home) : ''}
          ${d.rsa ? tot(t('tip.rsaMonth'), d.rsa) : ''}${tot(t('tip.paMonth'), d.pa)}
          ${o.rsa + o.pa ? row('− ' + t('tip.benWithout'), -o.rsa - o.pa) : ''}${tot(t('tip.paYear'), -r.parts.pa)}</table>` : ''}${sources('rsa', 'pa', 'adi')}`;
      },
      al: r => {
        const d = r && r.tax.ben, o = d && r.tax.wo;
        return `<h4>${t('comp.al')}</h4><p>${t('tip.al')}</p>${d ? `<table>
          ${row(t('tip.benIncome'), d.Y)}${tot(t('tip.alMonth'), d.al)}
          ${o.al ? row('− ' + t('tip.benWithout'), -o.al) : ''}${tot(t('tip.paYear'), -r.parts.al)}</table>` : ''}${sources('al', 'alHow')}`;
      },
      joint: () => `<h4>${t('tip.jointH')}</h4><p>${t('tip.joint')}</p>${sources('qf')}`,
      reg: () => `<h4>${t('region')}</h4><p>${t('tip.reg')}</p>${sources('convention', 'noTax')}`,
      gross: r => `<h4>${t('bd.gross')}</h4><p>${r && r.u.m != null ? t('tip.grossCalc', eur2(r.u.m), s.factor, eur(r.G)) : ''} ${t('tip.gross')}</p>`,
      cost: r => {
        if (!r) return `<h4>${t('tip.costH')}</h4><p>${t('tip.costShort')}</p>`;
        return `<h4>${t('bd.cost')}</h4><table>${row(t('bd.gross'), r.G)}${row(t('comp.er'), r.parts.er)}${tot(t('tip.costH'), r.cost)}</table><p class="m">${t('tip.costM')}</p>`;
      },
      er: r => `<h4>${t('comp.er')}</h4><p>${t('tip.er')}</p>${r && r.emp ? `<table>
          ${row(`${t('bd.erCcss')} ${capped(P.ccss.er, r.u.b.ccss)}`, r.emp.ccss)}
          ${row(`${t('bd.erCar')} ${capped(P.car.er, r.u.b.car)}`, r.emp.car)}
          ${row(t('bd.erCmrc'), r.emp.cmrc)}
          ${row(`${t('bd.erChom')} ${capped(P.chom.er, r.u.b.chom, 0)}`, r.emp.chom)}
          ${tot(`${t('total')} ${pct(r.parts.er / r.G, 1)}`, r.parts.er)}</table>` : ''}${sources('csm', 'csmLetter')}`,
      erCcss: () => `<h4>${t('bd.erCcss')}</h4><p>${t('tip.erCcss', eur(P.ccss.cap / 12))}</p>${sources('csm')}`,
      erCar: () => `<h4>${t('bd.erCar')}</h4><p>${t('tip.erCar', eur(P.car.cap / 12))}</p>${sources('csm')}`,
      erCmrc: () => `<h4>${t('bd.erCmrc')}</h4><p>${t('tip.cmrc', eur(P.cmrc.ta / 12), eur(P.cmrc.ta * P.cmrc.tbMult / 12))}</p>${sources('csm', 'cmrc')}`,
      erChom: () => `<h4>${t('bd.erChom')}</h4><p>${t('tip.chom', eur(P.chom.cap / 12))}</p>${sources('csm')}`,
      ee: r => `<h4>${t('comp.ee')}</h4><p>${t('tip.ee')}</p>${r && r.u.b ? `<table>
          ${row(`${t('bd.eeCar')} ${capped(P.car.ee, r.u.b.car)}`, r.u.car)}
          ${row(`${t('bd.eeCmrc')} A ${capped(P.cmrc.a * P.cmrc.eeShare, r.u.b.A, 3)}`, r.u.cmrcA)}
          ${r.u.b.B > 0 ? row(`${t('bd.eeCmrc')} B ${capped(P.cmrc.b * P.cmrc.eeShare, r.u.b.B, 3)}`, r.u.cmrcB) : ''}
          ${row(`${t('bd.eeChom')} ${capped(P.chom.ee, r.u.b.chom, 1)}`, r.u.chom)}
          ${tot(t('youPay'), r.u.ins)}</table>` : ''}${sources('csm', 'csmLetter')}`,
      eeCar: () => `<h4>${t('bd.eeCar')}</h4><p>${t('tip.eeCar', eur(P.car.cap / 12))}</p>${sources('csm')}`,
      eeCmrc: () => `<h4>${t('bd.eeCmrc')}</h4><p>${t('tip.cmrc', eur(P.cmrc.ta / 12), eur(P.cmrc.ta * P.cmrc.tbMult / 12))}</p>${sources('csm', 'cmrc')}`,
      eeChom: () => `<h4>${t('bd.eeChom')}</h4><p>${t('tip.chom', eur(P.chom.cap / 12))}</p>${sources('csm')}`,
      taxable: r => `<h4>${t('bd.taxable')}</h4><p>${t('tip.taxable')}</p>${sources('bareme')}`,
      abat: r => `<h4>${t('bd.abat')}</h4><p>${t('tip.abat', eur(P.abat.min), eur(P.abat.max), r ? `: <b>${eur(r.u.abat)}</b>` : '')}</p>${sources('bareme')}`,
      ir: irTip,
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
      sf: r => `<h4>${t('comp.sf')}</h4><p>${t('tip.sf')}</p>${r ? `<table>${row(t('bd.camti'), r.u.camti)}${row(t('bd.carti'), r.u.carti)}${tot(t('youPay'), r.u.sf)}</table>` : ''}${sources('tiRates', 'tiLetter')}`,
      camti: () => `<h4>${t('bd.camti')}</h4><p>${t('tip.camti', eur(P.camti / 4))}</p>${sources('tiRates', 'tiLetter')}`,
      carti: () => `<h4>${t('bd.carti')}</h4><p>${t('tip.carti', eur2(P.carti.c1 / 4), eur2(P.carti.c4 / 4), eur(P.class1Max / 12))}</p>${sources('tiLetter', 'tiCleiss')}`,
      isb: r => `<h4>${t('comp.isb')}</h4><p>${t('tip.isb', pct(P.isb.rate, 0))}</p>${r ? `<table>${row(t('bd.profit'), r.u.profit)}${row('− ' + t('bd.ownerPay'), -r.u.allow)}${tot(`${pct(P.isb.rate, 0)} × ${eur(r.u.isbBase)}`, r.u.isb)}</table>` : ''}${sources('isb', 'isbPay')}`,
      ownerPay: () => `<h4>${t('bd.ownerPay')}</h4><p>${t('tip.ownerPay', eur(P.isb.unit), eur(P.isb.slice), eur(P.isb.unit * P.isb.k[0]), pct(P.isb.extra, 0))}</p>${sources('isbPay', 'isb')}`,
      isbBase: () => `<h4>${t('bd.isbBase')}</h4><p>${t('tip.isbBase')}</p>${sources('isb')}`,
      taxable: r => `<h4>${t('bd.flTaxable')}</h4><p>${t('tip.flTaxable')}</p>${r ? `<table>${row(t('f.basis.gross'), r.G)}${row('− ' + t(r.u.micro ? 'bd.flat' : 'bd.real', pct(r.u.flatRate, 0)), -r.u.cut)}${tot(t('bd.flTaxable'), r.u.npi)}</table>` : ''}${sources('micro')}`,
      flat: r => `<h4>${t(r && !r.u.micro ? 'bd.real' : 'bd.flat', r ? pct(r.u.flatRate, 0) : '')}</h4><p>${t('tip.flat', pct(s.fl === 'isb' ? P.micro.abatTrade : P.micro.abat, 0), eur(P.micro.max))}</p>${sources('micro', 'bofip')}`,
      pa: r => tipBuilders.pa(r) + `<p class="m">${t('tip.paFl')}</p>`,
      net: r => `<h4>${t('f.yourNetSalary')}</h4><p>${t('tip.flNet', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
      yours: r => `<h4>${t('tip.yoursH')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? ` <b>${eur(r.net - r.parts.vat)}</b> (${pct((r.net - r.parts.vat) / r.cost)})` : ''}</p>`,
    };
    return { tipBuilders, ministerTips, freelanceTips };
  }

  const benefitLines = p => ['pa', 'al'].filter(k => Math.abs(p[k]) > .5).map(k => ({ op: p[k] < 0 ? '+' : '−', k, label: t('comp.' + k), v: Math.abs(p[k]), tax: p[k] }));

  function breakdown(r, x) {
    const p = r.parts, min = r.regime === 'minister', u = r.u;
    if (r.regime === 'freelance') return [
      { op: '', k: 'gross', label: t('f.basis.gross'), v: r.G },
      { op: '−', k: 'camti', label: t('bd.camti'), v: u.camti, tax: u.camti },
      { op: '−', k: 'carti', label: t('bd.carti'), v: u.carti, tax: u.carti },
      ...(x.s.fl === 'isb' ? [
        { op: '', k: 'ownerPay', label: t('bd.ownerPay'), v: u.allow, cls: 'sub' },
        { op: '', k: 'isbBase', label: t('bd.isbBase'), v: u.isbBase, cls: 'sub' },
        { op: '−', k: 'isb', label: t('comp.isb'), v: p.isb, tax: p.isb },
      ] : []),
      ...(x.s.region !== 'res' ? [
        { op: '', k: 'flat', label: t(u.micro ? 'bd.flat' : 'bd.real', pct(u.flatRate, 0)), v: u.cut, cls: 'sub' },
        { op: '', k: 'taxable', label: t('bd.flTaxable'), v: u.npi, cls: 'sub' },
        { op: p.ir < 0 ? '+' : '−', k: 'ir', label: t('comp.ir'), v: Math.abs(p.ir), tax: p.ir },
      ] : []),
      ...benefitLines(p),
      { op: '=', k: 'net', label: t('f.yourNetSalary'), v: r.net, cls: 'tot' },
    ];
    const L = [{ op: '', k: 'gross', label: t(min ? 'bd.minGross' : 'bd.gross'), v: r.G }];
    if (!min) L.push(
      { op: '+', k: 'erCcss', label: t('bd.erCcss'), v: r.emp.ccss, tax: r.emp.ccss, cls: 'sub' },
      { op: '+', k: 'erCar', label: t('bd.erCar'), v: r.emp.car, tax: r.emp.car, cls: 'sub' },
      { op: '+', k: 'erCmrc', label: t('bd.erCmrc'), v: r.emp.cmrc, tax: r.emp.cmrc, cls: 'sub' },
      { op: '+', k: 'erChom', label: t('bd.erChom'), v: r.emp.chom, tax: r.emp.chom, cls: 'sub' },
    );
    L.push(
      { op: '=', k: 'cost', label: t(min ? 'bd.stateCost' : 'bd.cost'), v: r.cost, cls: 'tot' },
      { op: '', k: 'gross', label: t(min ? 'bd.minGross' : 'bd.gross'), v: r.G },
    );
    if (min) L.push({ op: '−', k: 'ee', label: t('bd.minEe'), v: p.ee, tax: p.ee });
    else L.push(
      { op: '−', k: 'eeCar', label: t('bd.eeCar'), v: u.car, tax: u.car },
      { op: '−', k: 'eeCmrc', label: t('bd.eeCmrc'), v: u.cmrc, tax: u.cmrc },
      { op: '−', k: 'eeChom', label: t('bd.eeChom'), v: u.chom, tax: u.chom },
    );
    if (x.s.region !== 'res') L.push(
      { op: '', k: 'taxable', label: t('bd.taxable'), v: u.taxable, cls: 'sub' },
      { op: '', k: 'abat', label: t('bd.abat'), v: u.abat, cls: 'sub' },
      { op: p.ir < 0 ? '+' : '−', k: 'ir', label: t('comp.ir'), v: Math.abs(p.ir), tax: p.ir },
    );
    L.push(...benefitLines(p), { op: '=', k: 'net', label: t('bd.net'), v: r.net, cls: 'tot' });
    return L;
  }

  // Contribution ceilings for employees, the profit tax scale, and French income tax for those France taxes.
  function zones(x) {
    const s = x.s, months = x.months(), env = x.env(), free = s.regime === 'freelance', isb = free && s.fl === 'isb', Z = [];
    const step = (k, m, kind, ...args) => { if (m && m > 20) Z.push({ k, kind, band: [m, m], args }); };
    if (!free) {
      const c = P.cmrc, both = k => pct(P[k].ee + P[k].er, 2);
      step('cmrcB', c.ta / months, 'step', eur(c.ta / 12), pct(c.a, 2), pct(c.b, 2));
      step('carCap', P.car.cap / months, 'relief', eur(P.car.cap / 12), both('car'));
      step('ccssCap', P.ccss.cap / months, 'relief', eur(P.ccss.cap / 12), pct(P.ccss.er, 2));
      step('chomCap', P.chom.cap / months, 'relief', eur(P.chom.cap / 12), both('chom'));
      step('cmrcEnd', c.ta * c.tbMult / months, 'relief', eur(c.ta * c.tbMult / 12), pct(c.b, 2), s.region !== 'res');
    } else {
      const sf = P.camti + (P.carti[s.fl] || P.carti.c2);
      Z.push({ k: 'fixed', kind: 'trap', band: [0, sf / 12], args: [eur(sf)] });
    }
    if (isb) {
      const { slice, rate } = P.isb, sf = P.camti + P.carti.isb;
      for (let n = 1; n <= 2; n++) {
        const start = ownerPay(n * slice) + sf;
        if (start < n * slice) step(n === 1 ? 'isbStart' : 'isbAgain', Math.max(start, (n - 1) * slice) / 12, 'step', pct(rate, 0), eur(ownerPay(n * slice)));
        step(n === 1 ? 'isbSlice' : 'isbSlice2', n * slice / 12, 'relief', eur(slice), eur(ownerPay((n + 1) * slice) - ownerPay(n * slice)), pct(rate, 0));
      }
    }
    if (s.region === 'res') return Z;

    const couple = s.household === 'joint', kids = s.children, parts = partsOf(couple, kids), partsTxt = num(parts, parts % 1 ? 1 : 0);
    const at = m => compute(m * months, s, env), find = test => x.firstMonthly(m => test(at(m)));
    if (at(1).tax.ben) {
      const flat = free && (P.camti + P.carti[s.fl]) / (isb ? P.micro.abatTrade : P.micro.abat) / 12, kept = (a, b) => (at(b).net - at(a).net) / (b - a) / 12;
      if (free && kept(flat + 5, flat + 100) - kept(flat - 100, flat - 5) > .03) step('flat', flat, 'relief', pct(isb ? P.micro.abatTrade : P.micro.abat, 0));
      const ben = r => r.tax.ben, first = ben(at(.01)), two = couple && s.partnerGross > 0;
      const rsaEnd = first.rsa ? find(r => !ben(r).rsa) : 0;
      const alDrop = rsaEnd && ben(at(rsaEnd - 1)).al - ben(at(rsaEnd + 1)).al;
      if (rsaEnd > 20) Z.push({ k: 'rsa', kind: 'trap', band: [0, rsaEnd], args: [pct(P.pa.rate, 0), alDrop > 1 ? eur(alDrop) : ''] });

      const lo = find(r => ben(r).mine >= P.pa.bonLo), hi = find(r => ben(r).mine >= P.pa.bonHi);
      const last = find(r => ben(r).mine > 100 && !ben(r).pa), end = last && ben(at(last - 5)).pa ? last : 0;
      if (s.rent !== 'none' && first.al) {
        // The prime grows as the last part of the housing help shrinks, so that part costs nothing while there is a prime.
        const gone = find(r => !ben(r).al), offset = find(r => ben(r).al <= ben(r).home), alEnd = end - offset > gone - end ? offset : gone;
        const alMax = ben(at(rsaEnd + 1)).al, alFrom = Math.max(rsaEnd, find(r => ben(r).al < alMax - .01));
        const mid = (alFrom + alEnd) / 2, left = alEnd < gone - 1 ? eur(ben(at(alEnd)).al) : '';
        if (alEnd > alFrom + 100 / 2) Z.push({ k: 'al', kind: 'trap', band: [alFrom, alEnd], args: [pct((ben(at(mid)).al - ben(at(mid + 10)).al) / (10 * months / 12), 0), left, two] });
      }
      const turn = Math.max(rsaEnd, find(r => ben(r).E + ben(r).fam + ben(r).home >= ben(r).mf));
      if (end > lo + 100) Z.push({ k: 'paBonus', kind: 'relief', band: [lo, Math.min(hi, end)], args: [eur(P.pa.bonMax), eur(P.pa.bonLo), eur(P.pa.bonHi), pct(P.pa.bonMax / (P.pa.bonHi - P.pa.bonLo), 0), end > hi] });
      if (end) Z.push({ k: 'paFade', kind: 'trap', band: [end > hi ? Math.max(hi, turn) : turn, end], args: [pct(1 - P.pa.rate, 0), eur(P.pa.min), couple] });
    }
    const without = r => r.tax.without ? r.tax.without.ir : 0;
    const start = find(r => r.tax.hh.ir > without(r)), noDecote = find(r => r.tax.hh.ir > 0 && r.tax.hh.decote <= 0);
    const cap = free ? P.micro.max / 12 : 0;
    // The end of the basic pension can fall where the tax starts: the two cancel out, so the tax zone tells both.
    const pension = Z.findIndex(z => z.k === 'carCap' && Math.abs(z.band[0] - start) < 100), masked = pension >= 0 && noDecote > start;
    if (masked) Z.splice(pension, 1);
    if (start > 20 && noDecote > start) Z.push({ k: 'decote', kind: 'trap', band: [start, start < cap && noDecote >= cap ? cap - 120 : noDecote], args: [eur(couple ? P.decote.couple : P.decote.single), couple, eur(P.brackets[0][0]), partsTxt, parts > 1, pct(P.brackets[1][1], 0), pct(P.brackets[1][1] * (1 + P.decote.k), 0), masked ? pct(P.car.ee + P.car.er, 2) : ''] });
    const slope = rni => (householdTax(rni + 50, couple, kids).ir - householdTax(rni, couple, kids).ir) / 50;
    [['b30', 2], ['b41', 3], ['b45', 4]].forEach(([k, i]) => {
      const rate = P.brackets[i][1], m = find(r => r.tax.hh.rni > 20000 && slope(r.tax.hh.rni) >= rate - .01), hh = m && at(m).tax.hh;
      step(k, m, 'step', eur(P.brackets[i - 1][0]), pct(rate, 0), parts > 1 ? partsTxt : '', hh && hh.capped ? eur(hh.cap) : '', pct(P.brackets[i - 1][1], 0));
    });
    const cehr = (couple ? P.cehr.couple : P.cehr.single)[0][0];
    step('cehr', find(r => r.tax.hh.rni > cehr), 'step', eur(cehr), eur(2 * cehr), couple, pct(P.cehr.single[1][1], 0), pct(P.cehr.single[2][1], 0));
    if (free) step('microEnd', P.micro.max / 12, 'cliff', eur(P.micro.max), pct(isb ? P.micro.abatTrade : P.micro.abat, 0), eur(P.camti + P.carti[s.fl]));
    else step('abat', find(r => r.u.abat >= P.abat.max - .5), 'step', eur(P.abat.max));
    return Z;
  }

  // Social benefits a month on 1 January 2027, for the compare page and the map: see `social` in add_country.md.
  const SOCIAL = {
    minIncome: { name: 'revenu minimum', single: 1145.15, couple: 2099.45, couple2: 2599.45, housing: 'separate', housingSingle: null, from: '2026-06', src: ['https://legimonaco.mc/tnc/arrete-ministeriel/2021/02-18-2021-149/', 'https://legimonaco.mc/tnc/ordonnance/2020/12-18-8.435/', 'https://monservicepublic.gouv.mc/en/themes/housing/aid-loans-and-subsidies/housing-aid/general-information-regarding-housing-benefits-and-allowances'] },
    unemployment: { name: 'allocation d\'aide au retour à l\'emploi (ARE)', rate: 57, base: 'gross', rateLater: null, laterFrom: null, min: 963.9, max: 9006, atMedian: 1954, months: 18, needMonths: 6, needWithin: 24, from: '2025-07', src: ['https://www.francetravail.fr/candidat/mes-droits-aux-aides-et-allocati/allocations-et-aides--les-repons/jhabite-a-monaco-quels-sont-mes.html', 'https://s3.eusc-de-east-1.amazonaws.eu/unedic-eks-prod-cms/2026/07/15/unedic_parametres_utiles_juillet2026-vf_uid_6a5757953d941.pdf', 'https://www.cleiss.fr/docs/regimes/regime_monaco_s.html'] },
    child: { name: 'allocations familiales', one: 262.7, two: 577.9, tested: false, until: 21, from: '2026-10', src: ['https://www.cleiss.fr/docs/regimes/regime_monaco_s.html', 'https://www.en.caisses-sociales.mc/home/disabled/disabled/family-benefits/residence-in-monaco/family-allowances'] },
    leave: { motherWeeks: 18, motherPay: 90, fatherWeeks: 3, fatherPay: 90, sharedWeeks: 0, sharedPay: 0, fatherReserved: 3, from: '2026-10', src: ['https://www.cleiss.fr/docs/regimes/regime_monaco_s.html'] },
    sick: { pay: 45, waitDays: 3, employerWeeks: 0, maxWeeks: 156, from: '2026-10', src: ['https://www.cleiss.fr/docs/regimes/regime_monaco_s.html'] },
    pension: { ageMen: 65, ageWomen: 65, floor: 1622.3, minFull: 1438.27, from: '2026-10', src: ['https://legimonaco.mc/tnc/arrete-ministeriel/2026/09-30-2026-551/', 'https://legimonaco.mc/tnc/ordonnance/2019/03-15-7.398/', 'https://monservicepublic.gouv.mc/en/themes/social-health-and-families/aid/retired-and-elderly-people/how-to-apply-for-a-monthly-retirement-allowance', 'https://www.cleiss.fr/docs/regimes/regime_monaco_s.html'] },
    health: { kind: 'insurance' },
    // No recent official source confirms these.
    unsure: ['pension.floor'],
  };

  return {
    social: SOCIAL,
    benParts: r => r.tax && r.tax.ben ? { pa: [r.tax.ben, r.tax.wo, 12, { rsa: 'RSA', pa: 'Prime d\'activité' }] } : {},
    GAPS: ['noCheck', 'octRates', 'cgcs', 'frBill', 'frRule', 'benFr', 'benFam', 'benMc', 'flBase', 'flFr', 'flIsb', 'msPay', 'msPension', 'wages', 'notIncl'],
    P, SRC, REF_WAGES, POLITICIANS, ROW_DEFS, COMP_KEYS, COMP_COLORS, BASE_TIP,
    currency: 'EUR', nextStep: 100,
    regions: REGIONS, sizes: [], minRoles: MIN_ROLES, factors: [12, 13], factorDigits: 0, vatStandard: 20,
    benefits: ['pa', 'al'], rents: RENTS,
    features: { pa: true },
    showBenefits: s => s.region === 'live',
    communes: false,
    local: null,
    state: { salary: 3500, factor: 12, minRole: 'ms', commune: '', region: 'res', local: 0, vatRate: 20, size: '', pa: true, rent: 'mid' },
    urlFields: { status: ['region', 'str', REGIONS], benefits: ['pa', 'bool'], rent: ['rent', 'str', RENTS], role: ['minRole', 'str', MIN_ROLES] },
    minSalary: role => ROLE[role].y,
    env: s => ({ partner: employee(Math.max(0, Number(s.partnerGross) || 0)) }),
    compute,
    own: (p, plain, env) => ({ net: compute(p.lo, { ...plain, regime: 'minister' }, env).net, allow: 0 }),
    segLabels: { pa: 'paLost', al: 'alLost' }, recvLabels: { pa: 'paReceived', al: 'alReceived' },
    polNote: p => 'polNote.' + p.regime,
    polTipNote: p => 'polNote.' + p.regime,
    polSrc: p => t('src.pol.' + p.key),
    polNoteLink: 'polPay',
    refKeys: ['noTax', 'fr', 'ccss', 'car', 'cmrc', 'chom', 'vat', 'minister', 'freelance', 'ben', 'notIncl'],
    tips, breakdown, zones,
    freelance: { kinds: KINDS, max: { c1: P.class1Max }, taxKeys: ['isb'], src: { c2: ['tiRates', 'tiLetter'], c1: ['tiLetter', 'tiCleiss'], c4: ['tiRates', 'tiLetter'], isb: ['isb', 'isbPay'] } },
  };
};
