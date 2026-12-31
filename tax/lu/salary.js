// Luxembourg salary rules for income year 2026. Loaded by ../index.html?country=lu.
window.TAX_COUNTRY = ({ t, eur, eur2, num, pct, int, vr, esc, link, sources }) => {
  const SIZES = ['m1', 'm2', 'm3', 'm4'];
  const MIN_ROLES = ['minister', 'pm'];
  const RENTS = ['none', 'low', 'mid', 'high'];

  const P = {
    // Art. 118 LIR, unchanged since income year 2025.
    brackets: [[13230, 0], [15435, .08], [17640, .09], [19845, .10], [22050, .11], [24255, .12], [26550, .14], [28845, .16],
      [31140, .18], [33435, .20], [35730, .22], [38025, .24], [40320, .26], [42615, .28], [44910, .30], [47205, .32],
      [49500, .34], [51795, .36], [54090, .38], [117450, .39], [176160, .40], [234870, .41], [Infinity, .42]],
    // Class 1a: income cut by a quarter of its shortfall to 79 380, marginal rate capped at the plain rate from 51 804.
    c1a: { ref: 79380, cap: 51804 },
    fe: { lo: .07, hi: .09, thr: { 1: 150000, '1a': 150000, 2: 300000 } },
    fo: 540, ds: 480, abat: 4500,
    cis: { min: 936, lo: 11265, mid: 40000, hi: 80000, base: 300, k: .029, max: 600, fade: .015 },
    co2: { max: 216, fade: .0054 },
    cissm: { mid: 3000, hi: 3600, max: 81 },
    // Art. 154sexdecies: monthly credit on regular pay, June to December 2026 only. [up to, base, slope from the previous step]
    cic: { months: 7, from: 1125, steps: [[1250, 0, 4 / 125], [2100, 4, 3 / 850], [4600, 7, 37 / 2500], [9500, 44, 0], [9925, 44, 4 / 425], [14175, 48, 0], [14916, 48, 3 / 356], [Infinity, 54.26, 0]] },
    cim: { max: 3504, lo: 60000, hi: 105000, k: .0612, min: 750 },
    // 2 703.74 a month until May, 2 771.33 from June.
    ssm: 5 * 2703.74 + 7 * 2771.33,
    ceiling: 164589.81,
    ee: { health: .0305, healthBonus: .028, pension: .085, dep: .014 },
    er: { health: .0305, healthBonus: .028, pension: .085, accident: .0065, stm: .0014 },
    mutual: { m1: .0023, m2: .0095, m3: .0156, m4: .0266 },
    // Self-employed: both shares, on at least the SSM; nothing due up to a third of it.
    ind: { health: .061, pension: .17, accident: .0065 },
    // A quarter of the SSM per month: 675.94 until May, 692.83 from June.
    depAllow: 5 * 675.94 + 7 * 692.83,
    // Amounts set at index 100 are multiplied by this: 968.04 until May 2026, 992.24 from June.
    index: (5 * 9.6804 + 7 * 9.9224) / 12,
    // REVIS a month at index 100. A quarter of gross pay doesn't count; health and care contributions come off the benefit.
    revis: { adult: 97.98, child: 30.42, lone: 8.99, home: 97.98, homeKids: 112.68, counted: .75, contrib: .028 + .014 },
    // Cost-of-living and energy allowances a year for 1 to 5 people, with the monthly pay limit at index 100.
    avc: { full: [1817, 2272, 2727, 3182, 3637], limit: 280, second: 140, more: 84, energy: [600, 750, 900, 1050, 1200], whole: 1.25, half: 1.3 },
    // Rent subsidy a month: [most, yearly net income where it starts to shrink, where it ends], incomes at index 100.
    sl: { single: [200, 3310, 4736], couple: [280, 4965, 7104], kids: [[360, 6289, 8998], [440, 7613, 10893], [520, 8937, 12787]], more: [993, 1421], min: 10, share: .25 },
    rent: { none: 0, low: 1200, mid: 1800, high: 2500 },
  };

  // Monthly gross: SSM since 1 June 2026, STATEC full-time median (2022, bonuses included), Eurostat full-time adjusted mean.
  const REF_WAGES = [
    { key: 'min', m: 2771.33, year: 2026, color: '--w-min' },
    { key: 'med', m: 58126 / 12, year: 2022, color: '--w-med' },
    { key: 'avg', m: 85609 / 12, year: 2025, color: '--w-avg' },
  ];

  // Index points times the point value at index 992.24 (since June 2026).
  const POINT = 25.0672518, POINT_NP = 23.7362898;
  const GOV = {
    pm: { points: 940, repr: 400 },
    minister: { points: 805, repr: 150 },
    mp: { points: 375, repr: 0 },
  };
  const govPay = role => 12 * GOV[role].points * POINT;
  const govRepr = role => 12 * GOV[role].repr * POINT_NP;
  const DOC_GOV = 'https://lequotidien.lu/a-la-une/les-salaires-de-vos-ministres-passes-au-crible/';
  const DOC_POINT = 'https://fonction-publique.public.lu/fr/carriere/parcours-remuneration/fonctionnaire/traitement.html';
  const DOC_MP = 'https://wdocs-pub.chd.lu/docs/exped/134/251/123530.pdf';
  const DOC_MPTAX = 'https://wdocs-pub.chd.lu/docs/compilation/docpa/pdf/6754_Dossier_Complet.pdf';
  const DOC_BCL = 'https://www.bcl.lu/fr/publications/rapports_annuels/2025/239623_BCL_RAPPORT_ANNUEL_2025_FR_CHAP02.pdf';
  const DOC_BCEE = 'https://www.spuerkeess.lu/fileadmin/mediatheque/documents/about_us/rapports_annuels/BCE_03350_25_BCEE_Rapport_et_bilan_2025_inside_WEB5.pdf';
  const POLITICIANS = [
    { kind: 'stat', key: 'pm', icon: '⭐', regime: 'pm', lo: govPay('pm'), hi: govPay('pm'), url: DOC_GOV },
    { kind: 'stat', key: 'minister', icon: '💼', regime: 'minister', lo: govPay('minister'), hi: govPay('minister'), url: DOC_GOV },
    { kind: 'stat', key: 'mp', icon: '🏛️', regime: 'mp', lo: govPay('mp'), hi: govPay('mp'), url: DOC_MP },
    { kind: 'gov', name: 'Gaston Reinesch', role: 'bcl', lo: 924932 / 3, hi: 924932 / 3, url: DOC_BCL },
    { kind: 'corp', name: 'Benoît Elvinger', role: 'bcee', lo: 1287563 / 5, hi: 1287563 / 5, url: DOC_BCEE },
  ];

  const SRC = {
    lir: 'https://impotsdirects.public.lu/dam-assets/fr/legislation/LIR/texte-coordonn-en-vigueur-au-1er-janvier-2026-ver-08052026.pdf',
    tarif: 'https://impotsdirects.public.lu/fr/az/t/tarif_pers.html',
    formulas: 'https://impotsdirects.public.lu/fr/baremes.html',
    classes: 'https://impotsdirects.public.lu/fr/az/c/class_resid.html',
    fe: 'https://impotsdirects.public.lu/fr/az/f/fond_empl.html',
    cis: 'https://impotsdirects.public.lu/fr/az/c/credit-impot-salaries/cis2026.html',
    cissm: 'https://impotsdirects.public.lu/fr/az/c/credit-impot-salaire-social-minimum/cism2025.html',
    cii: 'https://impotsdirects.public.lu/fr/az/c/CII/credit-indep-2026.html',
    cic: 'https://wdocs-pub.chd.lu/docs/compilation/docpa/pdf/8775_Dossier_Complet.pdf',
    ds: 'https://impotsdirects.public.lu/fr/az/d/depens_spe.html',
    budget: 'https://legilux.public.lu/eli/etat/leg/loi/2025/12/19/a591/jo',
    social: 'https://www.bdo.lu/getattachment/a441b97d-9eb0-40fe-91f8-b79bf0ee61a2/Parametres-sociaux-au-01-06-2026.pdf',
    ccss: 'https://ccss.public.lu/dam-assets/publications/2026/ccss-20260116-avis-80-99-fr-de.pdf',
    ccssInd: 'https://ccss.public.lu/dam-assets/publications/2026/ccss-20260313-avis-60-fr-de.pdf',
    base: 'https://ccss.public.lu/en/independants/cotisations-sociales/assiette-cotisation-adaptation.html',
    exempt: 'https://ccss.public.lu/dam-assets/formulaires/fr/ccss-formulaire-independant-dispense-FR.pdf',
    reduce: 'https://ccss.public.lu/dam-assets/formulaires/fr/ccss-formulaire-indep-reduction-cotisations-FR.pdf',
    dedInd: 'https://guichet.public.lu/fr/citoyens/fiscalite/declaration-impot-decompte/depenses-deductibles/securite-sociale.html',
    fte: 'https://ec.europa.eu/eurostat/databrowser/view/nama_10_fte/default/table?lang=en',
    statec: 'https://chronicle.lu/category/working-in-luxembourg/50606-luxembourg-average-salary-reaches-eur76k-median-salary-stands-at-eur58k-in-2022',
    vat: 'https://guichet.public.lu/fr/entreprises/fiscalite/tva/declaration-paiement/taux-tva.html',
    point: DOC_POINT,
    govPay: DOC_GOV,
    mpPay: DOC_MP,
    mpTax: DOC_MPTAX,
    bcl: DOC_BCL,
    bcee: DOC_BCEE,
    revis: 'https://fns.public.lu/dam-assets/baremes/2026/20260601-revis-ni-99224-barme-revis.pdf',
    revisRules: 'https://guichet.public.lu/fr/citoyens/aides/famille-education/revenus-modestes/revenu-inclusion-sociale-revis.html',
    avc: 'https://igss.gouvernement.lu/dam-assets/publications/param%C3%A8tres-sociaux/2026/par-soc-202606.pdf',
    rent: 'https://logement.public.lu/dam-assets/documents/legislation/lois/aides-loi-07-08-2023.pdf',
    childcare: 'https://guichet.public.lu/dam-assets/catalogue-pdf/famille/parents/garde-enfants/cheque-service/bareme-csa.pdf',
  };

  const progressive = x => {
    let tot = 0, lo = 0;
    for (const [hi, r] of P.brackets) { if (x > lo) tot += (Math.min(x, hi) - lo) * r; lo = hi; }
    return tot;
  };
  const bracketRows = x => {
    const rows = []; let lo = 0;
    for (const [hi, r] of P.brackets) { if (x > lo && r > 0) rows.push({ from: lo, to: Math.min(x, hi), r, amt: (Math.min(x, hi) - lo) * r }); lo = hi; }
    return rows;
  };
  function tax1a(x) {
    const { ref, cap } = P.c1a;
    if (x <= cap) return progressive(x - (ref - x) / 4);
    let tot = progressive(cap - (ref - cap) / 4), lo = cap;
    for (const [hi, r] of P.brackets) { if (hi > cap && x > lo) { tot += (Math.min(x, hi) - lo) * Math.max(r, .39); lo = hi; } }
    return tot;
  }
  const tariff = (x, cls) => x <= 0 ? 0 : cls === 2 ? 2 * progressive(x / 2) : cls === '1a' ? tax1a(x) : progressive(x);
  // Above the threshold the surcharge moves to 9% of the extra tax only, so there's no jump.
  function surcharge(I, x, cls) {
    const thr = P.fe.thr[cls];
    return x <= thr ? P.fe.lo * I : P.fe.hi * I - (P.fe.hi - P.fe.lo) * tariff(thr, cls);
  }

  function cisOf(G) {
    const c = P.cis;
    if (G < c.min || G >= c.hi) return { cis: 0, co2: 0 };
    const cis = G <= c.lo ? c.base + (G - c.min) * c.k : G <= c.mid ? c.max : c.max - (G - c.mid) * c.fade;
    const co2 = G <= c.mid ? P.co2.max : P.co2.max - (G - c.mid) * P.co2.fade;
    return { cis, co2 };
  }
  // Below the full-time minimum wage you work part-time, and the credit follows the hours.
  const partTime = m => Math.min(1, m / (P.ssm / 12));
  const cissmMonth = m => { const c = P.cissm; return m >= c.hi ? 0 : partTime(m) * (m <= c.mid ? c.max : c.max / (c.hi - c.mid) * (c.hi - m)); };
  // A 13th month above 3 000 € counts in the month it's paid, which then gets no CISSM.
  const cissmOf = (m, factor) => m > 0 ? (factor > 12 && m * (factor - 12) > 3000 ? 11 : 12) * cissmMonth(m) : 0;
  function cicOf(m) {
    if (m < P.cic.from) return 0;
    let lo = P.cic.from;
    for (const [hi, base, slope] of P.cic.steps) { if (m <= hi) return P.cic.months * (base + (m - lo) * slope) / 2; lo = hi; }
  }
  const cimOf = X => { const c = P.cim; return X < c.lo ? c.max : X <= c.hi ? c.max - (X - c.lo) * c.k : c.min; };

  function employeeSide(G, factor) {
    const m = G / factor, regular = Math.min(G, 12 * m), bonus = G - regular;
    const capReg = Math.min(regular, P.ceiling), capBonus = Math.min(bonus, P.ceiling - capReg), capped = capReg + capBonus;
    const health = P.ee.health * capReg + P.ee.healthBonus * capBonus;
    const pension = P.ee.pension * capped;
    const dep = G > 0 ? P.ee.dep * Math.max(0, G - P.depAllow * partTime(m)) : 0;
    const taxable = G - health - pension;
    const fo = G > 0 ? Math.min(P.fo, taxable) : 0;
    const ds = G > 0 ? Math.min(P.ds, taxable - fo) : 0;
    const { cis, co2 } = cisOf(G);
    const cissm = cissmOf(m, factor), cic = cicOf(m);
    return { G, m, regular, bonus, capReg, capBonus, capped, health, pension, ee: health + pension, sf: 0, dep, taxable, fo, ds, net: taxable - fo - ds, cis, co2, cissm, cic, insured: G > 0 };
  }

  // The flat 480 for special expenses doubles only when both partners are employees (art. 113).
  function freelanceSide(G, s, env) {
    const insured = G > P.ssm / 3;
    const base = insured ? Math.min(P.ceiling, Math.max(P.ssm, G)) : 0;
    const health = P.ind.health * base, pension = P.ind.pension * base, accident = P.ind.accident * base;
    const sf = health + pension + accident, dep = insured ? P.ee.dep * G : 0;
    const taxable = G - sf;
    const ds = s.household === 'joint' && env.partner.G > 0 ? 0 : Math.min(P.ds, taxable);
    const { cis, co2 } = insured ? cisOf(G) : { cis: 0, co2: 0 };
    return { G, m: G / 12, base, health, pension, accident, sf, ee: 0, dep, taxable, fo: 0, ds, net: taxable - ds, cis, co2, cissm: 0, cic: insured ? cicOf(G / 12) : 0, insured };
  }

  function erParts(u, s) {
    const e = P.er;
    return [
      { k: 'health', rate: e.health, v: e.health * u.capReg + e.healthBonus * u.capBonus },
      { k: 'pension', rate: e.pension, v: e.pension * u.capped },
      { k: 'accident', rate: e.accident, v: e.accident * u.capped },
      { k: 'stm', rate: e.stm, v: e.stm * u.capped },
      { k: 'mutual', rate: P.mutual[s.size], v: P.mutual[s.size] * u.capped },
    ];
  }

  // Household income tax for a given class and adjusted taxable income.
  function householdTax(X, cls) {
    X = Math.max(0, X);
    const I = tariff(X, cls), fe = surcharge(I, X, cls);
    return { X, cls, I, fe, tot: I + fe };
  }

  // Your share of a joint bill = the household with your pay minus the household without it.
  function incomeTaxes(u, s, env) {
    const couple = s.household === 'joint', kids = s.children;
    if (!couple) {
      const cls = kids > 0 ? '1a' : 1;
      const h = householdTax(u.net, cls);
      const cim = kids > 0 && u.G > 0 ? cimOf(h.X) : 0;
      return { ir: h.I, fe: h.fe, cim, h, without: null, cls };
    }
    const p = env.partner;
    const ab = u.insured && p.G > 0 ? Math.min(P.abat, u.net, p.net) : 0;
    const h = householdTax(u.net + p.net - ab, 2);
    const without = householdTax(p.net, 2);
    return { ir: h.I - without.I, fe: h.fe - without.fe, cim: 0, h, without, ab, cls: 2 };
  }

  // Monthly benefits of a household from its yearly pay and what is left of it after tax. No savings, no home of its own.
  function benefits(people, netPay, couple, kids, rentLevel) {
    const v = P.revis, a = P.avc, n = (couple ? 2 : 1) + kids, i = Math.min(n, 5) - 1;
    const revisMax = P.index * ((couple ? 2 : 1) * v.adult + kids * (v.child + (couple ? 0 : v.lone)) + (kids ? v.homeKids : v.home));
    const pay = people.reduce((tot, u) => tot + u.G, 0) / 12, month = people.reduce((tot, u) => tot + u.m, 0);
    const revis = Math.max(0, revisMax - v.counted * pay) * (1 - v.contrib);
    const limit = P.index * (a.limit + (n > 1 ? a.second : 0) + Math.max(0, n - 2) * a.more);
    const avc = revis > 0 ? a.full[i] / 12 : Math.max(0, a.full[i] / 12 - Math.max(0, month - limit));
    const energy = a.energy[i] / 12 * (revis > 0 || month <= a.whole * limit ? 1 : month <= a.half * limit ? .5 : 0);
    const rent = P.rent[rentLevel] || 0, net = netPay + 12 * revis;
    const [most, from, end] = kids ? P.sl.kids[Math.min(kids, 3) - 1].map((x, j) => x + (j ? Math.max(0, kids - 3) * P.sl.more[j - 1] : 0)) : P.sl[couple ? 'couple' : 'single'];
    const at = net / P.index, eligible = at <= end && rent > P.sl.share * net / 12;
    const sl = eligible ? Math.min(most, rent, most - (at - from) / (end - from) * (most - P.sl.min)) : 0;
    return { revisMax, revis, limit, avcFull: a.full[i], energyFull: a.energy[i], avc, energy, rent, slMost: most, slFrom: from * P.index, slEnd: end * P.index, net, sl, total: revis + avc + energy + sl };
  }

  // As for Germany and France, help for a household without any pay isn't counted as something your job takes away.
  function benefitShare(u, s, env, tax) {
    if (!s.pa) return { ben: 0, benDet: null, benWo: null };
    const couple = s.household === 'joint', p = couple ? env.partner : null, paid = p && p.G > 0;
    const kept = q => q.G - q.ee - q.sf - q.dep + q.cis + q.co2 + q.cissm + q.cic;
    const benDet = benefits(paid ? [u, p] : [u], kept(u) + (paid ? kept(p) : 0) + tax.cim - tax.h.tot, couple, s.children, s.rent);
    const benWo = paid ? benefits([p], kept(p) - tax.without.tot, couple, s.children, s.rent) : null;
    return { ben: 12 * (benDet.total - (benWo ? benWo.total : 0)), benDet, benWo };
  }

  function finish(G, u, er, s, env, extra = {}) {
    const tax = incomeTaxes(u, s, env);
    Object.assign(tax, benefitShare(u, s, env, tax));
    const cred = u.cis + u.co2 + u.cissm + u.cic + tax.cim;
    const allow = extra.allow || 0;
    const cost = G + er + allow;
    const net = G - u.ee - u.sf - u.dep - tax.ir - tax.fe + cred + tax.ben + allow;
    const vatShare = s.vatRate / (100 + s.vatRate);
    const vat = s.vat ? Math.max(0, net) * vatShare : 0;
    return { G, cost, net, u, tax, cred, allow, vatShare, ...extra,
      parts: { er, ee: u.ee, sf: u.sf, dep: u.dep, ir: tax.ir, fe: tax.fe, cred: -cred, ben: -tax.ben, vat } };
  }

  // Members of government and deputies: State pay in index points, modelled with employee contributions;
  // the State pays the employer's health and pension share. The representation allowance is tax-free.
  // Half of a deputy's pay counts as expenses, free of tax and pension contributions (art. 126 of the electoral law).
  function computeGov(pay, s, env, role) {
    const G = role === 'mp' ? pay / 2 : pay;
    const u = employeeSide(G, 12);
    const er = G > 0 ? (P.er.health * u.capReg + P.er.pension * u.capped) : 0;
    return finish(G, u, er, { ...s, pa: false }, env, { regime: 'minister', role, allow: G > 0 ? pay - G + govRepr(role) : 0 });
  }

  function compute(G, s, env) {
    if (s.regime === 'minister') return computeGov(G, s, env, s.minRole);
    if (s.regime === 'freelance') return finish(G, freelanceSide(G, s, env), 0, s, env, { regime: 'freelance' });
    const u = employeeSide(G, s.factor);
    const ers = G > 0 ? erParts(u, s) : [];
    const er = ers.reduce((tot, p) => tot + p.v, 0);
    return finish(G, u, er, s, env, { ers });
  }

  const COMP_KEYS = ['er', 'ee', 'sf', 'dep', 'ir', 'fe', 'cred', 'ben', 'vat'];
  const COMP_COLORS = { er: 'var(--k-er)', ee: 'var(--k-ee)', sf: 'var(--k-ee)', dep: 'var(--k-csg)', ir: 'var(--k-ir)', fe: 'var(--k-reg)', cred: 'var(--k-pa)', ben: 'var(--k-com)', vat: 'var(--k-vat)' };
  const ROW_DEFS = [
    { key: 'full', color: 'var(--c-full)', set: ['er', 'ee', 'sf', 'dep', 'ir', 'fe', 'cred', 'ben', 'vat'], base: 'cost' },
    { key: 'work', color: 'var(--c-work)', set: ['er', 'ee', 'sf', 'dep', 'ir', 'fe', 'cred', 'ben'], base: 'cost' },
    { key: 'employee', color: 'var(--c-emp)', set: ['ee', 'dep', 'ir', 'fe', 'cred', 'ben'], base: 'G' },
  ];
  const BASE_TIP = { cost: 'cost', G: 'gross' };

  function tips(x) {
    const s = x.s;
    const credRows = r => `<table>
      ${r.u.cis > 0 ? `<tr><td>${t(r.regime === 'freelance' ? 'tip.cii' : 'tip.cis')}</td><td>${eur2(r.u.cis)}</td></tr>` : ''}
      ${r.u.co2 > 0 ? `<tr><td>${t('tip.co2')}</td><td>${eur2(r.u.co2)}</td></tr>` : ''}
      ${r.u.cissm > 0 ? `<tr><td>${t('tip.cissmRow')}</td><td>${eur2(r.u.cissm)}</td></tr>` : ''}
      ${r.u.cic > 0 ? `<tr><td>${t('tip.cicRow')}</td><td>${eur2(r.u.cic)}</td></tr>` : ''}
      ${r.tax.cim > 0 ? `<tr><td>${t('tip.cimRow')}</td><td>${eur2(r.tax.cim)}</td></tr>` : ''}
      <tr class="t"><td>${t('total')}</td><td>${eur(r.cred)}</td></tr></table>`;
    const ministerTips = {
      gross: r => `<h4>${t('bd.minGross')}</h4><p>${t('tip.minGross', num(POINT, 4))}</p>${r ? `<p>${int(GOV[r.role].points)} × ${eur2(POINT)} × 12 = <b>${eur(govPay(r.role))}</b></p>` : ''}${sources('point', 'govPay')}`,
      allow: r => `<h4>${t('bd.allow')}</h4><p>${t('tip.allow')}</p>${r ? `<p>${int(GOV[r.role].repr)} × ${eur2(POINT_NP)} × 12 = <b>${eur(r.allow)}</b></p>` : ''}${sources('point', 'govPay')}`,
      cost: () => `<h4>${t('bd.stateCost')}</h4><p>${t('tip.stateCost')}</p>`,
      er: r => `<h4>${t('bd.minEr')}</h4><p>${t('tip.minEr')}</p>${r ? `<p><b>${eur(r.parts.er)}</b>${t('aYear')}</p>` : ''}`,
    };
    const tipBuilders = {
      ministerRules: () => `<h4>${t('ministerOn')}</h4><p>${t('tip.ministerRules')}</p>${sources('point', 'govPay')}`,
      factor12: () => `<h4>${t('tip.monthsPaid', 12)}</h4><p>${t('tip.f12')}</p>`,
      factor13: () => `<h4>${t('tip.monthsPaid', 13)}</h4><p>${t('tip.f13')}</p>`,
      joint: () => `<h4>${t('tip.jointH')}</h4><p>${t('tip.joint', eur(P.abat))}</p>${sources('classes', 'lir')}`,
      size: () => `<h4>${t('employerSize')}</h4><p>${t('tip.size')}</p>${sources('social')}`,
      gross: r => `<h4>${t('bd.gross')}</h4><p>${r ? t('tip.grossCalc', eur2(r.u.m), s.factor, eur(r.G)) : ''} ${t('tip.gross')}</p>`,
      cost: r => {
        if (!r) return `<h4>${t('tip.costH')}</h4><p>${t('tip.costShort')}</p>`;
        return `<h4>${t('bd.cost')}</h4><table>
          <tr><td>${t('bd.gross')}</td><td>${eur(r.G)}</td></tr>
          <tr><td>${t('comp.er')}</td><td>${eur(r.parts.er)}</td></tr>
          <tr class="t"><td>${t('tip.costH')}</td><td>${eur(r.cost)}</td></tr></table>
          <p class="m">${t('tip.costM')}</p>`;
      },
      er: r => {
        const list = r && r.ers ? r.ers : erParts(employeeSide(0, 12), s);
        return `<h4>${t('comp.er')}</h4><p>${t('tip.er', eur(P.ceiling))}</p>
          <table>${list.map(p => `<tr><td>${t('er.' + p.k)} ${pct(p.rate, 2)}</td><td>${r ? eur(p.v) : ''}</td></tr>`).join('')}
          ${r ? `<tr class="t"><td>${t('total')} ${pct(r.parts.er / Math.max(1, r.G), 2)}</td><td>${eur(r.parts.er)}</td></tr>` : ''}</table>
          <p class="m">${t('tip.erM')}</p>${sources('ccss', 'social')}`;
      },
      ee: r => `<h4>${t('comp.ee')}</h4><p>${t('tip.ee', eur(P.ceiling))}</p>${r ? `<table>
          <tr><td>${t('ee.health')}</td><td>${eur(r.u.health)}</td></tr>
          <tr><td>${t('ee.pension')} ${pct(P.ee.pension, 1)}</td><td>${eur(r.u.pension)}</td></tr>
          <tr class="t"><td>${t('youPay')}</td><td>${eur(r.u.ee)}</td></tr></table>` : ''}${sources('ccss', 'social')}`,
      dep: r => `<h4>${t('comp.dep')}</h4><p>${t('tip.dep', eur2(P.depAllow / 12))}</p>
          ${r ? `<p>${pct(P.ee.dep, 1)} × ${eur(r.parts.dep / P.ee.dep)} = <b>${eur(r.parts.dep)}</b></p>` : ''}${sources('social')}`,
      taxable: r => `<h4>${t('bd.taxable')}</h4><p>${t('tip.taxable', r ? ` = <b>${eur(r.u.taxable)}</b>` : '')}</p>`,
      fo: () => `<h4>${t('bd.fo')}</h4><p>${t('tip.fo', eur(P.fo))}</p>${sources('lir')}`,
      ds: () => `<h4>${t('bd.ds')}</h4><p>${t('tip.ds', eur(P.ds))}</p>${sources('ds')}`,
      abat: r => `<h4>${t('bd.abat')}</h4><p>${t('tip.abat', eur(P.abat))}</p>${r && r.tax.ab ? `<p><b>${eur(r.tax.ab)}</b></p>` : ''}${sources('lir')}`,
      npi: r => `<h4>${t('bd.npi')}</h4><p>${t('tip.npi', r ? ` = <b>${eur(r.u.net)}</b>` : '')}</p>`,
      ir: r => {
        if (!r) return `<h4>${t('comp.ir')}</h4><p>${t('tip.irShort')}</p>${sources('tarif', 'lir')}`;
        const h = r.tax.h, cls = r.tax.cls;
        const base = cls === 2 ? h.X / 2 : h.X;
        const br = cls === '1a' ? '' : bracketRows(base).map(b => `<tr><td>${eur(b.from)} – ${eur(b.to)} × ${pct(b.r, 0)}</td><td>${eur(b.amt)}</td></tr>`).join('');
        return `<h4>${t('comp.ir')}</h4><p>${t('tip.irClass.' + cls)}</p><table>
          <tr><td>${t('tip.irX')}</td><td>${eur(h.X)}</td></tr>
          ${cls === 2 ? `<tr><td>÷ 2</td><td>${eur(base)}</td></tr>` : ''}
          ${br}
          ${cls === 2 ? `<tr><td>× 2</td><td>${eur(h.I)}</td></tr>` : ''}
          <tr class="t"><td>${t('tip.irHousehold')}</td><td>${eur(h.I)}</td></tr>
          ${r.tax.without ? `<tr><td>− ${t('tip.irWithout')}</td><td>−${eur(r.tax.without.I)}</td></tr><tr class="t"><td>${t('tip.irYours')}</td><td>${eur(r.parts.ir)}</td></tr>` : ''}
          </table>${sources('tarif', 'lir', 'formulas')}`;
      },
      fe: r => `<h4>${t('comp.fe')}</h4><p>${t('tip.fe')}</p>${r ? `<p><b>${eur(r.parts.fe)}</b>${t('aYear')}</p>` : ''}${sources('fe', 'formulas')}`,
      cred: r => `<h4>${t('comp.cred')}</h4><p>${t('tip.cred')}</p>${r ? credRows(r) : ''}<p class="m">${t('tip.credM')}</p>${sources('cis', 'cissm', 'cic', 'lir', 'budget')}`,
      paToggle: () => `<h4>${t('comp.ben')}</h4><p>${t('tip.paToggle')}</p>${sources('revisRules', 'avc', 'rent')}`,
      rent: () => `<h4>${t('rentLevel')}</h4><p>${t('tip.rent')}</p>${sources('rent')}`,
      ben: r => {
        const d = r && r.tax.benDet, o = d && r.tax.benWo;
        const line = (label, v) => `<tr><td>${label}</td><td>${eur(v)}</td></tr>`;
        return `<h4>${t('comp.ben')}</h4><p>${t('tip.ben')}</p>${d ? `<table>
          ${['revis', 'avc', 'energy', 'sl'].filter(k => d[k] > .5).map(k => line(t('ben.' + k), d[k])).join('')}
          <tr class="t"><td>${t('tip.benMonth')}</td><td>${eur(d.total)}</td></tr>
          ${o && o.total > .5 ? line('− ' + t('tip.benWithout'), -o.total) : ''}
          <tr class="t"><td>${t('tip.benYear')}</td><td>${eur(r.tax.ben)}</td></tr></table>` : ''}<p class="m">${t('tip.benM')}</p>${sources('revis', 'revisRules', 'avc', 'rent')}`;
      },
      vat: r => `<h4>${t('tip.vatH')}</h4>
        <p>${t('tip.vat1', vr(s.vatRate) + '%', eur(100), eur(100 + s.vatRate, 2), eur(s.vatRate, 2))}</p>
        <p>${t('tip.vat2', vr(s.vatRate), vr(100 + s.vatRate), pct(x.vatShare(), 2))}</p>
        ${r ? `<p>${t('tip.vat3', eur(r.net), pct(x.vatShare(), 2), eur(r.parts.vat))}</p>` : ''}
        <p class="m">${t('tip.vatM')}</p>${sources('vat')}`,
      net: r => `<h4>${t('bd.net')}</h4><p>${t('tip.net', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('yourNetPay')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? t('tip.yoursCalc', eur(r.net - r.parts.vat), pct((r.net - r.parts.vat) / r.cost)) : ''}</p>`,
    };
    const turnover = () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`;
    const freelanceTips = {
      cost: turnover, gross: turnover,
      sf: r => `<h4>${t('comp.sf')}</h4><p>${t('tip.sf', eur(P.ssm), eur(P.ceiling), eur(P.ssm / 3))}</p>${r ? `<table>
          <tr><td>${t('tip.sfBase')}</td><td>${eur(r.u.base)}</td></tr>
          ${['health', 'pension', 'accident'].map(k => `<tr><td>${t('er.' + k)} ${pct(P.ind[k], 2)}</td><td>${eur(r.u[k])}</td></tr>`).join('')}
          <tr class="t"><td>${t('youPay')}</td><td>${eur(r.u.sf)}</td></tr></table>` : ''}${sources('ccssInd', 'base', 'exempt', 'reduce')}`,
      dep: r => `<h4>${t('comp.dep')}</h4><p>${t('tip.depInd')}</p>${r && r.u.insured ? `<p>${pct(P.ee.dep, 1)} × ${eur(r.G)} = <b>${eur(r.parts.dep)}</b></p>` : ''}${sources('ccssInd', 'dedInd')}`,
      taxable: r => `<h4>${t('bd.taxableInd')}</h4><p>${t('tip.taxableInd', r ? ` = <b>${eur(r.u.taxable)}</b>` : '')}</p>${sources('dedInd')}`,
      npi: r => `<h4>${t('bd.npi')}</h4><p>${t('tip.npiInd', r ? ` = <b>${eur(r.u.net)}</b>` : '')}</p>`,
      cred: r => `<h4>${t('comp.cred')}</h4><p>${t('tip.credInd')}</p>${r ? credRows(r) : ''}${sources('cii', 'cic', 'lir')}`,
      net: r => `<h4>${t('f.yourNetSalary')}</h4><p>${t('tip.netInd', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('f.yourNetPay')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? ` <b>${eur(r.net - r.parts.vat)}</b> (${pct((r.net - r.parts.vat) / r.cost)})` : ''}</p>`,
    };
    return { tipBuilders, ministerTips, freelanceTips };
  }

  function breakdown(r, x) {
    const p = r.parts, u = r.u, gov = r.regime === 'minister';
    if (r.regime === 'freelance') {
      const L = [
        { op: '', k: 'gross', label: t('f.basis.gross'), v: r.G },
        { op: '−', k: 'sf', label: t('comp.sf'), v: p.sf, tax: p.sf },
        { op: '=', k: 'taxable', label: t('bd.taxableInd'), v: u.taxable, cls: 'tot' },
      ];
      if (u.ds > 0) L.push({ op: '−', k: 'ds', label: t('bd.ds'), v: u.ds, cls: 'sub' });
      L.push({ op: '=', k: 'npi', label: t('bd.npi'), v: u.net, cls: 'sub' });
      if (r.tax.ab) L.push({ op: '−', k: 'abat', label: t('bd.abat'), v: r.tax.ab, cls: 'sub' });
      L.push(
        { op: '', k: 'taxable', label: t('bd.taxableInd'), v: u.taxable },
        { op: '−', k: 'dep', label: t('comp.dep'), v: p.dep, tax: p.dep },
        { op: '−', k: 'ir', label: `${t('comp.ir')} (${t('class.' + r.tax.cls)})`, v: p.ir, tax: p.ir },
        { op: '−', k: 'fe', label: t('comp.fe'), v: p.fe, tax: p.fe },
      );
      if (r.cred > .5) L.push({ op: '+', k: 'cred', label: t('comp.cred'), v: r.cred, tax: -r.cred });
      if (Math.abs(p.ben) > .5) L.push({ op: p.ben < 0 ? '+' : '−', k: 'ben', label: t('comp.ben'), v: Math.abs(p.ben), tax: p.ben });
      L.push({ op: '=', k: 'net', label: t('f.yourNetSalary'), v: r.net, cls: 'tot' });
      return L;
    }
    const L = [{ op: '', k: 'gross', label: t(gov ? 'bd.minGross' : 'bd.gross'), v: r.G }];
    L.push({ op: '+', k: 'er', label: t(gov ? 'bd.minEr' : 'comp.er'), v: p.er, tax: p.er, cls: 'sub' });
    if (gov && r.allow > 0) L.push({ op: '+', k: 'allow', label: t('bd.allow'), v: r.allow, cls: 'sub' });
    L.push(
      { op: '=', k: 'cost', label: t(gov ? 'bd.stateCost' : 'bd.cost'), v: r.cost, cls: 'tot' },
      { op: '', k: 'gross', label: t(gov ? 'bd.minGross' : 'bd.gross'), v: r.G },
      { op: '−', k: 'ee', label: t('comp.ee'), v: p.ee, tax: p.ee },
      { op: '=', k: 'taxable', label: t('bd.taxable'), v: u.taxable, cls: 'tot' },
      { op: '−', k: 'fo', label: t('bd.fo'), v: u.fo, cls: 'sub' },
      { op: '−', k: 'ds', label: t('bd.ds'), v: u.ds, cls: 'sub' },
      { op: '=', k: 'npi', label: t('bd.npi'), v: u.net, cls: 'sub' },
    );
    if (r.tax.ab) L.push({ op: '−', k: 'abat', label: t('bd.abat'), v: r.tax.ab, cls: 'sub' });
    L.push(
      { op: '', k: 'taxable', label: t('bd.taxable'), v: u.taxable },
      { op: '−', k: 'dep', label: t('comp.dep'), v: p.dep, tax: p.dep },
      { op: '−', k: 'ir', label: `${t('comp.ir')} (${t('class.' + r.tax.cls)})`, v: p.ir, tax: p.ir },
      { op: '−', k: 'fe', label: t('comp.fe'), v: p.fe, tax: p.fe },
    );
    if (r.cred > .5) L.push({ op: '+', k: 'cred', label: t('comp.cred'), v: r.cred, tax: -r.cred });
    if (Math.abs(p.ben) > .5) L.push({ op: p.ben < 0 ? '+' : '−', k: 'ben', label: t('comp.ben'), v: Math.abs(p.ben), tax: p.ben });
    if (gov && r.allow > 0) L.push({ op: '+', k: 'allow', label: t('bd.allow'), v: r.allow, cls: 'sub' });
    L.push({ op: '=', k: 'net', label: t('bd.net'), v: r.net, cls: 'tot' });
    return L;
  }

  function zones(x) {
    const s = x.s, env = x.env(), months = x.months(), fl = s.regime === 'freelance', cls = classOf(s), pn = env.partner.net;
    const side = m => fl ? freelanceSide(m * 12, s, env) : employeeSide(m * s.factor, s.factor);
    const income = m => { const u = side(m); return cls !== 2 ? u.net : u.net + pn - (u.insured && pn > 0 ? Math.min(P.abat, u.net, pn) : 0); };
    const half = cls === 2 ? 2 : 1, free = P.brackets[0][0], plain = P.brackets.find(([, r]) => r === .38)[0];
    const startAt = cls === '1a' ? (free + P.c1a.ref / 4) * .8 : free * half, endAt = cls === '1a' ? P.c1a.cap : plain * half;
    const third = P.ssm / 3 / 12, floor = fl ? third : 0;
    const at = X => x.firstMonthly(m => income(m) > X, floor);
    const start = at(Math.max(startAt, pn)), end = Math.max(start, at(endAt)), flat = end - start < 1;
    const at12 = v => v / months;
    const cim = cls === '1a' && [at(P.cim.lo), at(P.cim.hi)];
    const pm = cls === 2 ? env.partner.G / 12 : 0, zones = [];
    if (s.pa) {
      const at = m => compute(m * months, s, env).tax.benDet, d = at(.01), a = P.avc, zone = (k, kind, from, to, ...args) => to > 0 && zones.push({ k, kind, band: [Math.max(0, from), to], args });
      zone('revis', 'trap', 0, at12(12 * (d.revisMax / P.revis.counted - pm)), eur(d.revisMax), pct(P.revis.counted, 0), pm > 0, fl);
      zone('avc', 'trap', d.limit - pm, d.limit + d.avcFull / 12 - pm, eur(d.avcFull), eur(d.limit), pm > 0);
      const half = a.whole * d.limit - pm, none = a.half * d.limit - pm;
      zone('energy', 'cliff', half > 0 ? half : none, none, eur(d.energyFull), eur(d.energyFull / 2), half > 0);
      if (d.sl > 0) {
        const gone = x.firstMonthly(m => at(m).sl <= 0), loss = at(gone - .01).sl, shrink = x.firstMonthly(m => at(m).net > d.slFrom);
        if (gone > shrink + 50) zone('rent', 'trap', shrink, gone, eur(d.slMost), pm > 0);
        if (loss > P.sl.min + 1) zone('rentEnd', 'cliff', gone, gone, eur(loss), eur(d.rent), eur(d.rent / P.sl.share));
      }
    }
    const mix = (a, b) => zones.some(z => z.band[0] < b && z.band[1] > a) ? t('zoneMix') : '';
    return [
      ...zones,
      fl && { k: 'insured', kind: 'cliff', band: [third, third], args: [eur(P.ssm / 3), eur((P.ind.health + P.ind.pension + P.ind.accident) * P.ssm), eur(P.ssm)] },
      fl && { k: 'floor', kind: 'step', band: [P.ssm / 12, P.ssm / 12], args: [eur(P.ssm), pct(P.ind.health + P.ind.pension + P.ind.accident, 2)] },
      { k: 'climb', kind: 'step', band: [start, end], args: [t('class.' + cls), eur(startAt), eur(endAt), flat, pn > 0 ? eur(P.abat) : null, mix(start, end)] },
      !fl && { k: 'cissm', kind: 'trap', band: [P.cissm.mid, P.cissm.hi], args: [eur(P.cissm.max), pct(P.cissm.max / (P.cissm.hi - P.cissm.mid), 1), mix(P.cissm.mid, P.cissm.hi)] },
      { k: 'cis', kind: 'trap', band: [at12(P.cis.mid), at12(P.cis.hi)], args: [eur(P.cis.max + P.co2.max), eur(P.cis.mid), eur(P.cis.hi), pct(P.cis.fade + P.co2.fade, 1), fl, mix(at12(P.cis.mid), at12(P.cis.hi))] },
      cim && { k: 'cim', kind: 'trap', band: cim, args: [eur(P.cim.max), eur(P.cim.min), eur(P.cim.lo), eur(P.cim.hi), pct(P.cim.k, 1), mix(...cim)] },
      { k: 'ceiling', kind: 'relief', band: [at12(P.ceiling), at12(P.ceiling)], args: [eur(P.ceiling), fl] },
    ];
  }

  const classOf = s => s.household === 'joint' ? 2 : s.children > 0 ? '1a' : 1;

  // Social benefits a month on 1 January 2027, for the compare page and the map: see `social` in add_country.md.
  const SOCIAL = {
    minIncome: { name: 'revenu d\'inclusion sociale (REVIS)', single: 2018.22, couple: 3027.32, couple2: 3805.44, housing: 'separate', housingSingle: P.sl.single[0], from: '2027-01', src: ['https://fns.public.lu/dam-assets/baremes/2026/20260601-revis-ni-99224-barme-revis.pdf', 'https://igss.gouvernement.lu/dam-assets/publications/param%C3%A8tres-sociaux/2026/par-soc-202606.pdf', 'https://guichet.public.lu/fr/citoyens/aides/famille-education/revenus-modestes/revenu-inclusion-sociale-revis.html', 'https://guichet.public.lu/fr/citoyens/aides/logement-construction/aides-logement/subvention-loyer.html', 'https://www.cc.lu/fileadmin/user_upload/tx_ccavis/7296_PL_Texte.pdf', 'https://paperjam.lu/article/salaires-pensions-aides-ce-qui-change-au-1er-janvier'] },
    unemployment: { name: 'indemnité de chômage complet', rate: 80, base: 'gross', rateLater: null, laterFrom: null, min: null, max: 7191.5, atMedian: 3875.07, months: 12, needMonths: 6, needWithin: 12, from: '2027-01', src: ['https://guichet.public.lu/fr/citoyens/aides/travail/indemnites-chomage/residents/salarie.html', 'https://igss.gouvernement.lu/dam-assets/publications/param%C3%A8tres-sociaux/2026/par-soc-202606.pdf', 'https://www.missoc.org/missoc-database/comparative-tables/'] },
    child: { name: 'allocation pour l\'avenir des enfants', one: 361.18, two: 746.17, tested: false, until: 18, from: '2027-01', src: ['https://igss.gouvernement.lu/dam-assets/publications/param%C3%A8tres-sociaux/2026/par-soc-202606.pdf', 'https://cae.public.lu/fr/actualites/2026/reform-alloc-fam.html'] },
    leave: { motherWeeks: 20, motherPay: 100, fatherWeeks: 2, fatherPay: 100, sharedWeeks: 52, sharedPay: 99, from: '2027-01', src: ['https://guichet.public.lu/fr/entreprises/ressources-humaines/conges/situation-perso/conge-maternite.html', 'https://guichet.public.lu/fr/entreprises/ressources-humaines/conges/situation-perso/conge-paternite.html', 'https://guichet.public.lu/fr/entreprises/ressources-humaines/conges/situation-perso/conge-parental.html', 'https://igss.gouvernement.lu/dam-assets/publications/param%C3%A8tres-sociaux/2026/par-soc-202606.pdf', 'https://www.missoc.org/missoc-database/comparative-tables/'], fatherReserved: 28 },
    sick: { pay: 100, waitDays: 0, employerWeeks: 11, maxWeeks: 78, from: '2026-01', src: ['https://guichet.public.lu/fr/entreprises/ressources-humaines/sante/incapacite-travail/continuation-salaire.html', 'https://cns.public.lu/en/assure/droits-demarches/dossiers-thematiques/salaries-independants/indemnite-maladie-salaries.html'] },
    pension: { ageMen: 65, ageWomen: 65, floor: 2018.22, minFull: 2492.07, from: '2027-01', src: ['https://santesecu.public.lu/en/campagnes/2025/adaptations-regime-pension-janvier-2026.html', 'https://igss.gouvernement.lu/dam-assets/publications/param%C3%A8tres-sociaux/2026/par-soc-202606.pdf', 'https://www.missoc.org/missoc-database/comparative-tables/', 'https://gouvernement.lu/fr/actualites/toutes_actualites/communiques/2026/12-decembre/22-augmentation-pensions.html'] },
    health: { kind: 'insurance' },
    // No recent official source confirms these.
    unsure: ['minIncome.housingSingle', 'pension.minFull'],
  };

  return {
    social: SOCIAL,
    benParts: r => ({ ben: r.tax && r.tax.benDet && [r.tax.benDet, r.tax.benWo, 12, { revis: t('ben.revis'), avc: t('ben.avc'), energy: t('ben.energy'), sl: t('ben.sl') }] }),
    GAPS: ['next', 'reform', 'govPoints', 'mpPoints', 'govSocial', 'bank', 'mutual', 'accident', 'yearAvg', 'cic', 'class1a', 'flLow', 'flIcc', 'flVat', 'flPlan', 'benSimple', 'benIndex', 'benRevis', 'benRent', 'benNoPay', 'wages', 'notIncl'],
    P, SRC, REF_WAGES, POLITICIANS, ROW_DEFS, COMP_KEYS, COMP_COLORS, BASE_TIP,
    currency: 'EUR',
    communes: false, local: null,
    regions: [], sizes: SIZES, minRoles: MIN_ROLES, factors: [12, 13], factorDigits: 0, vatStandard: 17,
    features: { pa: true }, benefits: ['ben'], rents: RENTS,
    state: { salary: 5000, factor: 12, minRole: 'minister', commune: '', region: '', local: 0, vatRate: 17, size: 'm1', pa: true, rent: 'none' },
    urlFields: {
      months: ['factor', 'num', [12, 13]], size: ['size', 'str', SIZES], role: ['minRole', 'str', MIN_ROLES],
      benefits: ['pa', 'bool'], rent: ['rent', 'str', RENTS],
    },
    parseCommunes: () => [], communeLabel: () => '', communeTag: () => '', communeHint: () => '',
    partsHint: x => t('classHint', t('class.' + classOf(x.s))),
    minSalary: role => Math.round(govPay(role)),
    env: s => ({ partner: employeeSide(Math.max(0, s.partnerGross || 0), 12) }),
    compute,
    own: (p, plain, env) => { const r = computeGov(p.lo, plain, env, p.regime); return { net: r.net, allow: r.allow }; },
    segLabels: { cred: 'credLost', ben: 'benLost' }, recvLabels: { cred: 'credReceived', ben: 'benReceived' },
    polNote: p => 'polNote.' + p.regime,
    polTipNote: p => 'polTipNote.' + (p.role || p.key),
    polSrc: p => t('src.pol.' + (p.role || p.key)),
    polNoteLink: 'point',
    refKeys: ['ee', 'er', 'taxable', 'classes', 'credits', 'ben', 'freelance', 'vat', 'minister', 'notIncl'],
    tips, breakdown, zones,
    freelance: { kinds: ['pl'], src: { pl: ['ccssInd', 'base', 'cii'] } },
  };
};
