// French salary rules for income year 2026. Loaded by ../index.html?country=fr.
window.TAX_COUNTRY = ({ t, eur, eur2, num, pct, int, vr, esc, link, sources }) => {
  const REGIONS = ['metro', 'am'];
  const SIZES = ['micro', 'small', 'big'];
  const MIN_ROLES = ['se', 'minister', 'pm'];
  // Official housing zones 3, 2 and 1.
  const RENTS = ['none', 'low', 'mid', 'high'];
  const PASS = 48060;

  const P = {
    pass: PASS,
    // The RGDU keeps the SMIC of 1 Jan 2026 for the whole year, even after the June and December rises (décret 2026-509).
    rgdu: { tmin: .02, tdelta: { small: .3781, big: .3821 }, p: 1.75, smicYear: 12.02 * 1820 },
    er: {
      maladie: .13, vieilPlaf: .0855, vieilDeplaf: .0211, af: .0525, csa: .003, fnalSmall: .001, fnalBig: .005,
      atmp: .0208, chomage: .04, ags: .0025, aaT1: .0472, aaT2: .1295, cegT1: .0129, cegT2: .0162, cet: .0021,
      apec: .00036, dialogue: .00016, formMicro: .0055, formBig: .01, appr: .0068, apprAM: .0044, peec: .0045,
    },
    ee: { vieilPlaf: .069, vieilDeplaf: .004, aaT1: .0315, aaT2: .0864, cegT1: .0086, cegT2: .0108, cet: .0014, apec: .00024, am: .013 },
    csg: { ded: .068, nd: .024, crds: .005, base: .9825 },
    // Loi de finances 2027, art. 2 (texte adopté n° 413, 18 Dec 2026).
    brackets: [[11855, 0], [30230, .11], [86438, .30], [185919, .41], [Infinity, .45]],
    // Not in the law: 2025 bounds (509 and 14,555) raised like the first bracket, as art. 83 says.
    abat: { pct: .10, min: 520, max: 14875 },
    qf: { half: 1847, isoleFirst: 4356 },
    decote: { single: 915, couple: 1513, k: .4525 },
    minTax: 61,
    cehr: { single: [[250000, 0], [500000, .03], [Infinity, .04]], couple: [[500000, 0], [1000000, .03], [Infinity, .04]] },
    pa: { mf: 638.28, rate: .5985, bonMax: 240.63, bonLo: 59 * 12.51, bonHi: 138 * 12.51, min: 15 },
    rsa: { mf: 651.69, min: 6 },
    // Part of the fixed amount counted for free or helped housing, for 1, 2 and 3 or more people.
    homeFlat: [.12, .16 * 1.5, .165 * 1.8],
    // Housing help since 1 Oct 2026. Rent limits: single, couple, 1 child, then per extra child.
    al: {
      rent: { low: [275.25, 333.67, 374.13, 53.62], mid: [293.68, 359.47, 404.49, 58.88], high: [336.97, 406.40, 459.32, 66.65] },
      charges: 61.29, chargesKid: 13.90, share: .085, shareMin: 40.01, cut: 5, crds: .005, min: 10, both: 95, bothFrom: 12 * 478.16,
      free: { single: 5235, couple: 7501, kids: [8947, 9148, 9498, 9851, 10202, 10554], more: 346 },
      rate: { single: .0283, couple: .0315, kids: [.027, .0238, .0201, .0185, .0179, .0173], less: .0006 },
      rentRate: { from: .45, mid: .75, r1: .0045, r2: .0068 },
    },
    // Family benefits: yearly income limits for the fewest children that get them, then per extra child.
    af: { two: 152.25, more: 195.07, lims: [79980, 106604], limMore: 6664 },
    cf: { high: 297.27, base: 198.16, low: [22372, 27367], lowMore: 3729, top: [44735, 54724], topMore: 7456, bothFrom: 6306 },
    ars: { perKid: 426.87, lim: 22274, limKid: 6682, min: 15 },
    micro: { rate: .256, cfp: .002, abat: .34, abatMin: 305, max: 83600 },
    // Self-employed at the "réel": one base = profit before contributions minus 26%.
    ei: {
      abat: .26, abatMin: .0176 * PASS, abatMax: 1.3 * PASS,
      health: [[0, 0], [.2, 0], [.4, .015], [.6, .04], [1.1, .065], [2, .077], [3, .085]], healthTop: .065,
      ij: .005, ijMin: .4 * PASS, ijMax: 5 * PASS, pension: .1787, pensionTop: .0072, pensionMin: 450 * 12.02,
      compl: .081, complTop: .091, inv: .013, invMin: .115 * PASS, af: .031, afLo: 1.1 * PASS, afHi: 1.4 * PASS, cfp: .0025 * PASS,
    },
    flatTax: .314,
    ircantec: { eeA: .028, eeB: .0695, erA: .042, erB: .1255 },
  };

  // Monthly gross, full-time: SMIC since 1 Dec 2026, INSEE private-sector mean (2025) and median (INSEE's net median × gross mean ÷ net mean).
  const REF_WAGES = [
    { key: 'min', m: 1897.35, year: 2026, color: '--w-min' },
    { key: 'med', m: 2955, year: 2025, color: '--w-med' },
    { key: 'avg', m: 3693, year: 2025, color: '--w-avg' },
  ];

  // Index-linked public pay, frozen since the point d'indice of 1 Jan 2024 (5 931,95 € "hors échelle" average).
  const HE = 5931.95;
  const govMonthly = k => k * HE * 1.03 * 1.25;
  const GOV = {
    pm: govMonthly(2.1) * 12, minister: govMonthly(1.4) * 12, se: govMonthly(1.33) * 12,
    parl: 7637.39 * 12,
    // Monthly deductions from the assemblies' own pay sheets, at the base 7 637,39 €.
    mp: { pension: 828.66, other: 76.37 + 38.19 },
    senator: { pension: 1180.10, other: 40.34 },
    dfp: 7238.04, afm: 6600,
  };
  const DOC_GOV = 'https://www.senat.fr/reglement/pouvoirs_publics22.html';
  const DOC_MP = 'https://www.assemblee-nationale.fr/dyn/contenu/telechargement/631144/file/Fiche%207%20corrig%C3%A9e%20-%20Situation%20mat%C3%A9rielle%20du%20d%C3%A9put%C3%A9_actualis%C3%A9e%20080126.pdf';
  const DOC_SEN = 'https://www.senat.fr/connaitre-le-senat/role-et-fonctionnement/lindemnite-parlementaire.html';
  const CAP_DECREE = 'https://www.legifrance.gouv.fr/jorf/id/JORFARTI000026227479';
  const POLITICIANS = [
    { kind: 'stat', key: 'pm', icon: '⭐', regime: 'pm', lo: GOV.pm, hi: GOV.pm, url: DOC_GOV },
    { kind: 'stat', key: 'minister', icon: '💼', regime: 'minister', lo: GOV.minister, hi: GOV.minister, url: DOC_GOV },
    { kind: 'stat', key: 'se', icon: '📎', regime: 'se', lo: GOV.se, hi: GOV.se, url: DOC_GOV },
    { kind: 'stat', key: 'mp', icon: '🏛️', regime: 'mp', lo: GOV.parl, hi: GOV.parl, url: DOC_MP },
    { kind: 'stat', key: 'senator', icon: '🎩', regime: 'senator', lo: GOV.parl, hi: GOV.parl, url: DOC_SEN },
    { kind: 'gov', key: 'presAN', icon: '🔔', lo: 15335.89 * 12, hi: 15335.89 * 12, url: DOC_MP },
    { kind: 'gov', key: 'presSenat', icon: '🔔', lo: 15228.97 * 12, hi: 15228.97 * 12, url: DOC_SEN },
    { kind: 'gov', name: 'Emmanuel Moulin', role: 'bdf', lo: 315745, hi: 315745 + 6515 * 12, url: 'https://www.banque-france.fr/fr/rapport-annuel-2025-pdf' },
    { kind: 'gov', name: 'Olivier Sichel', role: 'cdc', lo: 400000, hi: 450000, url: 'https://www.caissedesdepots.fr/sites/cdc.fr/files/2026-04/Rapport_financier_2025_0.pdf' },
    { kind: 'gov', name: 'Marie-Anne Barbat-Layani', role: 'amf', lo: 231699, hi: 231699, url: 'https://www2.assemblee-nationale.fr/static/17/Annexes-DL/PLF2025-Jaunes/23-Jaune_AAPI.pdf' },
    { kind: 'corp', name: 'Stéphane Pallez', role: 'fdj', lo: 723187, hi: 1203187, url: 'https://www.fdjunited.com/wp-content/uploads/2026/04/AG2026Presentation.pdf' },
    { kind: 'corp', name: 'Bernard Fontana', role: 'edf', note: 'capped', lo: 450000, hi: 450000, url: 'https://www.edf.fr/sites/groupe/files/2026-04/2026-04-02-edf-urd-2025.pdf' },
    { kind: 'corp', name: 'Jean Castex', role: 'sncf', note: 'capped', lo: 450000, hi: 450000, url: 'https://www.groupe-sncf.com/medias-publics/2026-02/rapport-financier-annuel-2025-groupe-sncf.pdf' },
    { kind: 'corp', name: 'Marie-Ange Debon', role: 'laposte', note: 'capped', lo: 450000, hi: 450000, url: 'https://www.caissedesdepots.fr/sites/cdc.fr/files/2026-04/Rapport_financier_2025_0.pdf' },
    { kind: 'corp', name: 'Nicolas Dufourcq', role: 'bpi', note: 'capped', lo: 450000, hi: 450000, url: 'https://www.caissedesdepots.fr/sites/cdc.fr/files/2026-04/Rapport_financier_2025_0.pdf' },
    { kind: 'corp', name: 'Nicolas Maes', role: 'orano', note: 'capped', lo: 448625, hi: 448625, url: 'https://www.orano.group/finance-raa/2025/en/301/' },
    { kind: 'corp', name: 'Philippe Pascal', role: 'adp', note: 'capped', lo: 436849, hi: 436849, url: 'https://www.parisaeroport.fr/docs/default-source/groupe-fichiers/groupe-et-strategie/remuneration-mandataires-sociaux-au-titre-des-annees-2025-et-2026.pdf' },
    { kind: 'corp', name: 'Xavier Piechaczyk', role: 'ratp', note: 'capped', lo: 350000, hi: 450000, url: 'https://ratpgroup.com/api/media/rapport-financier-et-de-durabilite-annuel-2025---groupe-ratp.pdf' },
  ];

  const SRC = {
    rgdu: 'https://www.urssaf.fr/accueil/employeur/beneficier-exonerations/reduction-generale-cotisation.html',
    rgduDecree: 'https://www.fhf.fr/sites/default/files/2026-06/D%C3%A9cret%202026-509%20RGDU.pdf',
    spRates: 'https://entreprendre.service-public.gouv.fr/vosdroits/F24542',
    legisocial: 'https://www.legisocial.fr/reperes-sociaux/taux-cotisations-sociales-urssaf-2026.html',
    agirc: 'https://www.agirc-arrco.fr/storage/chiffrAA_2026_VF.pdf',
    deplaf: 'https://www.ffco.org/hausse-de-la-cotisation-patronale-deplafonnee-dassurance-vieillesse-au-1er-janvier-2026/',
    atmp: 'https://hayot-expertise.fr/blog/taux-at-mp-2026-tarification-reduire',
    ags: 'https://www.weblex.fr/weblex-actualite/ags-maintien-du-taux-au-1er-juillet-2026',
    am: 'https://calcunet.fr/articles/salaire-brut-net-alsace-moselle-2026/',
    vm: 'https://open.urssaf.fr/explore/dataset/table_taux_vmrr/',
    cog: 'https://www.insee.fr/fr/information/8740222',
    vmrr: 'https://www.banquedesterritoires.fr/versement-mobilite-regional-et-rural-le-decret-est-paru',
    lf2027: 'https://www.assemblee-nationale.fr/dyn/17/textes/l17t0413_texte-adopte-provisoire.pdf',
    bareme: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F1419',
    qf: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F2705',
    decote: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F34328',
    cehr: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F31130',
    pa: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F2882',
    paCaf: 'https://www.caf.fr/allocataires/aides-et-demarches/droits-et-prestations/vie-professionnelle/la-prime-d-activite',
    bmaf: 'https://www.caf.fr/professionnels/offres-et-services/accompagnement-des-allocataires/bareme-allocations-familiales',
    rsa: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F19778',
    al: 'https://github.com/openfisca/openfisca-france/tree/master/openfisca_france/parameters/prestations_sociales/aides_logement/allocations_logement/locatif',
    alHow: 'https://www.ecologie.gouv.fr/sites/default/files/documents/aides_personnelles_au_logement_elements_de_calcul_edition_2022.pdf',
    alCheck: 'https://calculexact.fr/apl/',
    alZone: 'https://github.com/openfisca/openfisca-france/blob/master/openfisca_france/assets/apl/20110914_zonage.csv',
    af: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F13213',
    cf: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F13214',
    ars: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F1878',
    smic: 'https://www.service-public.gouv.fr/particuliers/actualites/A17008',
    insee: 'https://www.insee.fr/fr/statistiques/9087193',
    tva: 'https://www.service-public.gouv.fr/professionnels-entreprises/vosdroits/F23567',
    govPay: DOC_GOV,
    govTax: 'https://bofip.impots.gouv.fr/bofip/10890-PGP.html/identifiant=ACTU-2017-00142',
    govPension: 'https://questions.assemblee-nationale.fr/dyn/15/questions/QANR5L15QE16295.pdf',
    ircantec: 'https://www.ircantec.retraites.fr/employeur/cotisations/taux-et-assiette',
    mpPay: DOC_MP,
    senPay: DOC_SEN,
    capDecree: CAP_DECREE,
    microRate: 'https://mon-entreprise.urssaf.fr/simulateurs/auto-entrepreneur',
    microMax: 'https://entreprendre.service-public.gouv.fr/vosdroits/F32353',
    eiReform: 'https://www.urssaf.fr/accueil/independant/comprendre-payer-cotisations/reforme-cotisations-independants.html',
    eiRates: 'https://www.weblex.fr/chiffres-cles/tableau-des-cotisations-sociales-dues-par-les-travailleurs-independants-annee-2026',
    sasu: 'https://mon-entreprise.urssaf.fr/simulateurs/sasu',
  };

  const bands = G => ({ T1: Math.min(G, PASS), T2: Math.min(Math.max(0, G - PASS), 7 * PASS), T4: Math.min(G, 4 * PASS) });
  const sum = list => list.reduce((tot, p) => tot + p.v, 0);
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const progressive = (x, br = P.brackets) => {
    let tot = 0, lo = 0;
    for (const [hi, r] of br) { if (x > lo) tot += (Math.min(x, hi) - lo) * r; lo = hi; }
    return tot;
  };
  const bracketRows = (x, br = P.brackets) => {
    const rows = []; let lo = 0;
    for (const [hi, r] of br) { if (x > lo) rows.push({ from: lo, to: Math.min(x, hi), r, amt: (Math.min(x, hi) - lo) * r }); lo = hi; }
    return rows;
  };
  const childParts = n => n <= 2 ? n / 2 : 1 + (n - 2);
  const partsOf = (couple, kids) => (couple ? 2 : 1) + childParts(kids) + (!couple && kids > 0 ? .5 : 0);

  function eeParts(G, s) {
    const { T1, T2, T4 } = bands(G), e = P.ee;
    return [
      { k: 'vieilPlaf', rate: e.vieilPlaf, base: T1 },
      { k: 'vieilDeplaf', rate: e.vieilDeplaf, base: G },
      { k: 'aaT1', rate: e.aaT1 + e.cegT1, base: T1 },
      { k: 'aaT2', rate: e.aaT2 + e.cegT2, base: T2 },
      { k: 'cet', rate: G > PASS ? e.cet : 0, base: T1 + T2 },
      { k: 'apec', rate: s.cadre || s.boss ? e.apec : 0, base: T4 },
      { k: 'am', rate: s.region === 'am' ? e.am : 0, base: G },
    ].filter(p => p.rate > 0 && p.base > 0).map(p => ({ ...p, v: p.rate * p.base }));
  }

  function erParts(G, s) {
    const { T1, T2, T4 } = bands(G), e = P.er;
    return [
      { k: 'maladie', rate: e.maladie, base: G },
      { k: 'vieilPlaf', rate: e.vieilPlaf, base: T1 },
      { k: 'vieilDeplaf', rate: e.vieilDeplaf, base: G },
      { k: 'af', rate: e.af, base: G },
      { k: 'csa', rate: e.csa, base: G },
      s.size === 'big' ? { k: 'fnalBig', rate: e.fnalBig, base: G } : { k: 'fnalSmall', rate: e.fnalSmall, base: T1 },
      { k: 'atmp', rate: e.atmp, base: G },
      { k: 'chomage', rate: s.boss ? 0 : e.chomage, base: T4 },
      { k: 'ags', rate: s.boss ? 0 : e.ags, base: T4 },
      { k: 'aaT1', rate: e.aaT1 + e.cegT1, base: T1 },
      { k: 'aaT2', rate: e.aaT2 + e.cegT2, base: T2 },
      { k: 'cet', rate: G > PASS ? e.cet : 0, base: T1 + T2 },
      { k: 'apec', rate: s.cadre || s.boss ? e.apec : 0, base: T4 },
      { k: 'dialogue', rate: s.boss ? 0 : e.dialogue, base: G },
      { k: 'formation', rate: s.size === 'micro' ? e.formMicro : e.formBig, base: G },
      { k: 'appr', rate: s.region === 'am' ? e.apprAM : e.appr, base: G },
      { k: 'peec', rate: s.size === 'big' ? e.peec : 0, base: G },
    ].filter(p => p.rate > 0 && p.base > 0).map(p => ({ ...p, v: p.rate * p.base }));
  }

  // RGDU coefficient: full at the SMIC, fading to the 2% floor at 3 SMIC, then nothing at all.
  function rgduCoef(G, s) {
    const r = P.rgdu, smic3 = 3 * r.smicYear;
    if (G <= 0 || G >= smic3) return 0;
    const td = s.size === 'big' ? r.tdelta.big : r.tdelta.small;
    const c = r.tmin + td * Math.pow(.5 * (smic3 / G - 1), r.p);
    // Payslips round c to 4 decimals; that's worth a few euros but makes the next-€ curve saw-toothed.
    return Math.min(r.tmin + td, c);
  }

  function finishEmployee(G, cot, csgBase) {
    const csgDed = P.csg.ded * csgBase, csgNd = P.csg.nd * csgBase, crds = P.csg.crds * csgBase;
    const taxable = G - cot - csgDed;
    const abat = G > 0 ? Math.min(taxable, Math.min(P.abat.max, Math.max(P.abat.min, P.abat.pct * taxable))) : 0;
    return { G, m: 0, cot, csgBase, csgDed, csgNd, crds, csg: csgDed + csgNd + crds, netSocial: G - cot - csgDed - csgNd - crds, taxable, abat, npi: Math.max(0, taxable - abat), res: G - cot - csgDed - csgNd - crds };
  }

  function employeeSide(G, s) {
    const cot = eeParts(G, s).reduce((tot, p) => tot + p.v, 0);
    const csgBase = P.csg.base * Math.min(G, 4 * PASS) + Math.max(0, G - 4 * PASS);
    return finishEmployee(G, cot, csgBase);
  }

  // Household income tax after the quotient familial cap, décote and CEHR.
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
    return { ir: (tax < P.minTax ? 0 : tax) + cehr, rni, parts, withQf, plain, capped, cap, beforeDecote, decote, cehr, small: tax > 0 && tax < P.minTax };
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

  const alRent = (zone, couple, kids) => { const l = P.al.rent[zone]; return kids ? l[2] + (kids - 1) * l[3] : l[couple ? 1 : 0]; };
  // Monthly housing help for a tenant at or above the rent limit, from the home's yearly taxable income.
  function housingHelp(R, zone, couple, kids) {
    if (zone === 'none') return 0;
    const a = P.al, rr = a.rentRate, who = couple ? 'couple' : 'single';
    const rent = alRent(zone, couple, kids), all = rent + a.charges + kids * a.chargesKid, rl = rent / alRent('mid', couple, kids);
    const free = kids ? a.free.kids[Math.min(kids, 6) - 1] + Math.max(0, kids - 6) * a.free.more : a.free[who];
    const rate = kids ? a.rate.kids[Math.min(kids, 6) - 1] - Math.max(0, kids - 6) * a.rate.less : a.rate[who];
    const rentRate = rr.r1 * clamp(rl - rr.from, 0, rr.mid - rr.from) + rr.r2 * Math.max(0, rl - rr.mid);
    const v = all - Math.max(a.share * all, a.shareMin) - (rate + rentRate) * Math.max(0, R - free);
    return v < a.min ? 0 : (v - a.cut) * (1 - a.crds);
  }

  // Just above a limit the benefit loses 1 € per € of income until it meets the next amount.
  const taper = (Y, lim, high, low) => Y <= lim ? high : Math.max(low, high - (Y - lim) / 12);
  function familyBenefits(Y, kids, twoPays, couple) {
    const { af: a, cf: c, ars: h } = P, m = kids - 3;
    const full = kids < 2 ? 0 : a.two + (kids - 2) * a.more, [l1, l2] = a.lims.map(l => l + (kids - 2) * a.limMore);
    const af = Y <= l2 ? taper(Y, l1, full, full / 2) : taper(Y, l2, full / 2, full / 4);
    const i = twoPays || !couple ? 1 : 0;
    const cf = kids < 3 ? 0 : Y <= c.low[i] + m * c.lowMore ? c.high : taper(Y, c.top[i] + m * c.topMore, c.base, 0);
    const ars = kids ? 12 * taper(Y, h.lim + kids * h.limKid, kids * h.perKid / 12, 0) : 0;
    return { af, cf, ars: ars < h.min ? 0 : ars / 12 };
  }

  // Everything the CAF pays per month. No savings, no other income, children aged 6 to 10.
  function benefits(earners, couple, kids, zone) {
    const p = P.pa, res = earners.map(u => Math.max(0, u.res) / 12), E = res.reduce((tot, m) => tot + m, 0);
    const Y = earners.reduce((tot, u) => tot + u.npi, 0), both = min => earners.length > 1 && earners.every(u => u.taxable >= min);
    const fam = familyBenefits(Y, kids, both(P.cf.bothFrom), couple);
    // The higher complément familial counts for its basic amount only.
    const counted = fam.af + Math.min(fam.cf, P.cf.base), size = P.homeFlat[Math.min(3, (couple ? 2 : 1) + kids) - 1];
    const flat = (mf, help) => Math.min(help, size * mf);
    // Pay doesn't count for housing help as long as the home gets RSA.
    const alMax = housingHelp(0, zone, couple, kids);
    let rsa = mfFor(P.rsa.mf, couple, kids) - E - counted - flat(P.rsa.mf, alMax);
    if (rsa < P.rsa.min) rsa = 0;
    const al = rsa ? alMax : housingHelp(Y - (both(P.al.bothFrom) ? P.al.both : 0), zone, couple, kids);
    const mf = mfFor(p.mf, couple, kids), bon = res.reduce((tot, m) => tot + bonif(m), 0), home = flat(p.mf, al);
    const top = mf + p.rate * E + bon - Math.max(mf, E + counted + home);
    return { ...fam, fam: fam.af + fam.cf + fam.ars, counted, rsa, al, mf, bon, home, E, Y, pa: E > 0 && top >= p.min ? top : 0 };
  }

  // Your share of household taxes and benefits = the household with your pay minus the household without it.
  function incomeTaxes(u, s, env) {
    const couple = s.household === 'joint', kids = s.children, pu = couple ? env.partner : null;
    const hh = householdTax(u.npi + (pu ? pu.npi : 0), couple, kids);
    const without = couple ? householdTax(pu.npi, true, kids) : null;
    const ir = Math.max(0, hh.ir - (without ? without.ir : 0));
    if (!s.pa || s.regime === 'minister') return { ir, hh, without, ben: null, pa: 0, al: 0, fam: 0 };
    const paid = pu && pu.G > 0, ben = benefits(paid ? [u, pu] : [u], couple, kids, s.rent), wo = benefits(paid ? [pu] : [], couple, kids, s.rent);
    // What a home without any pay would get isn't counted as taken away by the job. Family benefits are due without a job.
    if (!paid) Object.assign(wo, { rsa: 0, pa: 0, al: 0 });
    return { ir, hh, without, ben, wo, pa: 12 * (ben.rsa + ben.pa - wo.rsa - wo.pa), al: 12 * (ben.al - wo.al), fam: 12 * (ben.fam - wo.fam) };
  }

  // Members of government: CNAV + IRCANTEC on traitement + résidence, CSG/CRDS on all of it, taxed as a salary.
  function computeMinister(G, s, env, role = s.minRole) {
    const pb = G / 1.25, T1 = Math.min(pb, PASS), TB = Math.min(Math.max(0, pb - PASS), 7 * PASS), ir = P.ircantec;
    const cot = P.ee.vieilPlaf * T1 + P.ee.vieilDeplaf * pb + ir.eeA * T1 + ir.eeB * TB;
    const er = P.er.vieilPlaf * T1 + P.er.vieilDeplaf * pb + ir.erA * T1 + ir.erB * TB;
    const u = { ...finishEmployee(G, cot, G), pb, role };
    const tax = incomeTaxes(u, { ...s, regime: 'minister' }, env);
    const cost = G + er;
    const net = G - cot - u.csg - tax.ir;
    const vatShare = s.vatRate / (100 + s.vatRate);
    const vat = s.vat ? Math.max(0, net) * vatShare : 0;
    return { G, cost, net, u, tax, rgdu: 0, erGross: er, vatShare, regime: 'minister',
      parts: { er, vm: 0, sc: 0, sf: 0, ee: cot, csg: u.csg, ir: tax.ir, pa: 0, al: 0, fam: 0, vat } };
  }

  // Député or sénateur: own pension fund, CSG/CRDS on the full allowance, taxed as a salary.
  function computeParl(A, s, env, kind) {
    const d = GOV[kind], k = A / GOV.parl;
    const cot = 12 * k * (d.pension + d.other);
    const u = finishEmployee(A, cot, A);
    const tax = incomeTaxes(u, { ...s, pa: false }, env);
    return { net: A - cot - u.csg - tax.ir, taxes: cot + u.csg + tax.ir };
  }

  // Rate read off a list of [PASS multiples, rate] points: the whole base pays it.
  function slidingRate(points, base) {
    const x = base / PASS, i = points.findIndex(p => p[0] >= x);
    if (i < 0) return points[points.length - 1][1];
    if (i === 0) return points[0][1];
    const [x0, r0] = points[i - 1], [x1, r1] = points[i];
    return r0 + (r1 - r0) * (x - x0) / (x1 - x0);
  }

  function eiSide(G) {
    const e = P.ei, abat = clamp(e.abat * G, e.abatMin, e.abatMax), A = Math.max(0, G - abat), cap = 3 * PASS;
    const healthRate = slidingRate(e.health, Math.min(A, cap)), pens = Math.max(A, e.pensionMin);
    const afRate = e.af * clamp((A - e.afLo) / (e.afHi - e.afLo), 0, 1);
    const lines = [
      { k: 'health', rate: healthRate, base: Math.min(A, cap) },
      { k: 'healthTop', rate: e.healthTop, base: Math.max(0, A - cap) },
      { k: 'ij', rate: e.ij, base: clamp(A, e.ijMin, e.ijMax) },
      { k: 'pension', rate: e.pension, base: Math.min(pens, PASS) },
      { k: 'pensionTop', rate: e.pensionTop, base: Math.max(0, pens - PASS) },
      { k: 'compl', rate: e.compl, base: Math.min(A, PASS) },
      { k: 'complTop', rate: e.complTop, base: clamp(A - PASS, 0, 3 * PASS) },
      { k: 'inv', rate: e.inv, base: clamp(A, e.invMin, PASS) },
      { k: 'af', rate: afRate, base: A },
      { k: 'cfp', rate: .0025, base: PASS },
    ].map(p => ({ ...p, v: p.rate * p.base })).filter(p => p.v > 0);
    const csgDed = P.csg.ded * A, csg = csgDed + (P.csg.nd + P.csg.crds) * A;
    const sf = Math.min(sum(lines), Math.max(0, G - csg));
    const taxable = Math.max(0, G - sf - csgDed);
    return { G, lines, base: A, baseCut: G - A, sf, csg, csgBase: A, csgDed, csgNd: P.csg.nd * A, crds: P.csg.crds * A, abat: 0, taxable, npi: taxable, res: taxable };
  }

  function microSide(G) {
    const m = P.micro, sf = (m.rate + m.cfp) * G, abat = Math.min(G, Math.max(m.abatMin, m.abat * G));
    return { G, sf, csg: 0, abat, taxable: G - abat, npi: G - abat, res: G - abat };
  }

  // SASU: find the gross pay whose cost to the company uses up the whole turnover.
  const bossOf = s => ({ ...s, boss: true, size: 'micro' });
  function sasuSide(G, s) {
    const b = bossOf(s), costOf = B => B + sum(erParts(B, b));
    let lo = 0, pay = 0;
    for (const hi of [PASS, 4 * PASS, 8 * PASS, Infinity]) {
      if (hi === Infinity || costOf(hi) >= G) {
        const a = lo * (1 + 1e-9), c0 = costOf(a);
        pay = Math.max(lo, a + (G - c0) * 1000 / (costOf(a + 1000) - c0));
        break;
      }
      lo = hi;
    }
    return { ...employeeSide(pay, b), G: pay, sf: 0 };
  }

  function computeFreelance(G, s, env) {
    const fl = s.fl === 'ei' || s.fl === 'sasu' ? s.fl : 'micro';
    const u = { ...(fl === 'ei' ? eiSide(G) : fl === 'sasu' ? sasuSide(G, s) : microSide(G)), m: G / 12, fl };
    const tax = incomeTaxes(u, s, env), sasu = fl === 'sasu';
    const sc = sasu ? G - u.G : 0, ee = sasu ? u.cot : 0;
    const net = G - sc - u.sf - ee - u.csg - tax.ir + tax.pa + tax.al + tax.fam;
    const vatShare = s.vatRate / (100 + s.vatRate);
    return { G, cost: G, net, u, tax, vatShare, regime: 'freelance',
      parts: { er: 0, vm: 0, sc, sf: u.sf, ee, csg: u.csg, ir: tax.ir, pa: -tax.pa, al: -tax.al, fam: -tax.fam, vat: s.vat ? Math.max(0, net) * vatShare : 0 } };
  }

  function compute(G, s, env) {
    if (s.regime === 'minister') return computeMinister(G, s, env);
    if (s.regime === 'freelance') return computeFreelance(G, s, env);
    const u = employeeSide(G, s);
    u.m = G / s.factor;
    const tax = incomeTaxes(u, s, env);
    const ers = erParts(G, s);
    const erGross = ers.reduce((tot, p) => tot + p.v, 0);
    const coef = rgduCoef(G, s);
    const rgdu = coef * G;
    const er = Math.max(0, erGross - rgdu);
    const vm = s.size === 'micro' ? 0 : s.local / 100 * G;
    const cost = G + er + vm;
    const net = G - u.cot - u.csg - tax.ir + tax.pa + tax.al + tax.fam;
    const vatShare = s.vatRate / (100 + s.vatRate);
    const vat = s.vat ? Math.max(0, net) * vatShare : 0;
    return {
      G, cost, net, u, tax, ers, erGross, rgdu, coef, vatShare,
      parts: { er, vm, sc: 0, sf: 0, ee: u.cot, csg: u.csg, ir: tax.ir, pa: -tax.pa, al: -tax.al, fam: -tax.fam, vat },
    };
  }

  const COMP_KEYS = ['er', 'vm', 'sc', 'sf', 'ee', 'csg', 'ir', 'pa', 'al', 'fam', 'vat'];
  const COMP_COLORS = { er: 'var(--k-er)', vm: 'var(--k-vm)', sc: 'var(--k-er)', sf: 'var(--k-ee)', ee: 'var(--k-ee)', csg: 'var(--k-csg)', ir: 'var(--k-ir)', pa: 'var(--k-pa)', al: 'var(--k-reg)', fam: 'var(--k-com)', vat: 'var(--k-vat)' };
  const ROW_DEFS = [
    { key: 'full', color: 'var(--c-full)', set: ['er', 'vm', 'sc', 'sf', 'ee', 'csg', 'ir', 'pa', 'al', 'fam', 'vat'], base: 'cost' },
    { key: 'work', color: 'var(--c-work)', set: ['er', 'vm', 'sc', 'sf', 'ee', 'csg', 'ir', 'pa', 'al', 'fam'], base: 'cost' },
    { key: 'employee', color: 'var(--c-emp)', set: ['ee', 'csg', 'ir', 'pa', 'al', 'fam'], base: 'G' },
  ];
  const BASE_TIP = { cost: 'cost', G: 'gross' };
  const regionOf = dep => ['57', '67', '68'].includes(dep) ? 'am' : 'metro';

  function tips(x) {
    const s = x.s;
    const partRows = (list, label) => list.map(p => `<tr><td>${label(p.k)} ${pct(p.rate, p.rate < .001 ? 3 : 2)}${p.base !== (x.cur() && x.cur().G) ? ` × ${eur(p.base)}` : ''}</td><td>${eur(p.v)}</td></tr>`).join('');
    const ministerTips = {
      gross: r => `<h4>${t('bd.minGross')}</h4><p>${t('tip.minGross')}</p>${r ? `<table>
        <tr><td>${t('tip.minBase')}</td><td>${eur(r.u.pb / 1.03)}</td></tr>
        <tr><td>${t('tip.minRes')}</td><td>${eur(r.u.pb - r.u.pb / 1.03)}</td></tr>
        <tr><td>${t('tip.minFn')}</td><td>${eur(r.G - r.u.pb)}</td></tr>
        <tr class="t"><td>${t('total')}</td><td>${eur(r.G)}</td></tr></table>` : ''}${sources('govPay')}`,
      cost: () => `<h4>${t('bd.stateCost')}</h4><p>${t('tip.stateCost')}</p>`,
      er: r => `<h4>${t('bd.minEr')}</h4><p>${t('tip.minEr')}</p>${r ? `<p><b>${eur(r.parts.er)}</b>${t('aYear')}</p>` : ''}${sources('govPension', 'ircantec')}`,
      ee: r => `<h4>${t('bd.minEe')}</h4><p>${t('tip.minEe')}</p>${r ? `<p><b>${eur(r.parts.ee)}</b>${t('aYear')}</p>` : ''}${sources('govPension', 'ircantec')}`,
      pa: () => `<h4>${t('comp.pa')}</h4><p>${t('tip.minPa')}</p>`,
    };
    const tipBuilders = {
      ministerRules: () => `<h4>${t('ministerOn')}</h4><p>${t('tip.ministerRules')}</p>${sources('govPay', 'govTax', 'govPension')}`,
      factor12: () => `<h4>${t('tip.monthsPaid', 12)}</h4><p>${t('tip.f12')}</p>`,
      factor13: () => `<h4>${t('tip.monthsPaid', 13)}</h4><p>${t('tip.f13')}</p>`,
      factor14: () => `<h4>${t('tip.monthsPaid', 14)}</h4><p>${t('tip.f14')}</p>`,
      cadre: () => `<h4>${t('cadre')}</h4><p>${t('tip.cadre')}</p>${sources('agirc')}`,
      joint: () => `<h4>${t('tip.jointH')}</h4><p>${t('tip.joint')}</p>${sources('qf')}`,
      paToggle: () => `<h4>${t('includePa')}</h4><p>${t('tip.paToggle')}</p>${sources('rsa', 'pa', 'al', 'af', 'cf', 'ars')}`,
      rent: () => {
        const couple = s.household === 'joint', a = P.al, z = s.rent === 'none' ? (x.commune() || {}).rent || 'mid' : s.rent;
        return `<h4>${t('rentLevel')}</h4><p>${t('tip.rent', eur(alRent(z, couple, s.children)), t('rent.' + z), eur(housingHelp(0, z, couple, s.children)))}</p>${sources('al', 'alCheck', 'alZone')}`;
      },
      reg: () => `<h4>${t('region')}</h4><p>${t('tip.reg')}</p>${sources('am')}`,
      vmRule: () => `<h4>${t('comp.vm')}</h4><p>${t('tip.vm', num(x.localMax(), 2) + '%')}</p>${sources('vm', 'vmrr')}`,
      size: () => `<h4>${t('employerSize')}</h4><p>${t('tip.size')}</p>${sources('spRates', 'rgdu')}`,
      gross: r => `<h4>${t('bd.gross')}</h4><p>${r ? t('tip.grossCalc', eur2(r.u.m), s.factor, eur(r.G)) : ''} ${t('tip.gross')}</p>`,
      cost: r => {
        if (!r) return `<h4>${t('tip.costH')}</h4><p>${t('tip.costShort')}</p>`;
        return `<h4>${t('bd.cost')}</h4><table>
          <tr><td>${t('bd.gross')}</td><td>${eur(r.G)}</td></tr>
          <tr><td>${t('comp.er')}</td><td>${eur(r.parts.er)}</td></tr>
          ${r.parts.vm > 0 ? `<tr><td>${t('comp.vm')}</td><td>${eur(r.parts.vm)}</td></tr>` : ''}
          <tr class="t"><td>${t('tip.costH')}</td><td>${eur(r.cost)}</td></tr></table>
          <p class="m">${t('tip.costM')}</p>`;
      },
      er: r => {
        const G = r ? r.G : 0, list = r ? r.ers : erParts(1, s).map(p => ({ ...p, v: 0 }));
        return `<h4>${t('comp.er')}</h4><p>${t('tip.er')}</p>
          <table>${partRows(list, k => t('er.' + k))}
          ${r && r.rgdu > 0 ? `<tr><td>− ${t('bd.rgdu')}</td><td>−${eur(r.rgdu)}</td></tr>` : ''}
          ${r ? `<tr class="t"><td>${t('total')} ${pct(r.parts.er / G, 2)}</td><td>${eur(r.parts.er)}</td></tr>` : ''}</table>
          <p class="m">${t('tip.erM', pct(P.er.atmp, 2))}</p>
          ${sources('spRates', 'legisocial', 'agirc', 'deplaf', 'atmp', 'ags')}`;
      },
      rgdu: r => `<h4>${t('bd.rgdu')}</h4><p>${t('tip.rgdu', eur(3 * P.rgdu.smicYear), pct(P.rgdu.tmin + P.rgdu.tdelta[s.size === 'big' ? 'big' : 'small'], 2))}</p>
          ${r ? `<p>${t('tip.rgduCalc', pct(r.coef, 2), eur(r.G), eur(r.rgdu))}</p>` : ''}<p class="m">${t('tip.rgduM', eur(.02 * 3 * P.rgdu.smicYear))}</p>${sources('rgdu', 'rgduDecree')}`,
      vm: r => `<h4>${t('comp.vm')}</h4><p>${t('tip.vm', num(x.localMax(), 2) + '%')}</p>
          ${r ? `<p>${num(s.local, 2)}% × ${eur(r.G)} = <b>${eur(r.parts.vm)}</b>${s.size === 'micro' ? ' · ' + t('vmNotDue') : ''}</p>` : ''}${sources('vm', 'cog', 'vmrr')}`,
      ee: r => r ? `<h4>${t('comp.ee')}</h4><p>${t('tip.ee')}</p><table>${partRows(eeParts(r.G, s), k => t('ee.' + k))}
          <tr class="t"><td>${t('youPay')}</td><td>${eur(r.parts.ee)}</td></tr></table>${sources('spRates', 'agirc')}`
        : `<h4>${t('comp.ee')}</h4><p>${t('tip.ee')}</p>${sources('spRates', 'agirc')}`,
      csg: r => `<h4>${t('comp.csg')}</h4><p>${t('tip.csg')}</p>${r ? `<table>
          <tr><td>${t('tip.csgBase')}</td><td>${eur(r.u.csgBase)}</td></tr>
          <tr><td>${t('tip.csgDed')} ${pct(P.csg.ded, 1)}</td><td>${eur(r.u.csgDed)}</td></tr>
          <tr><td>${t('tip.csgNd')} ${pct(P.csg.nd, 1)}</td><td>${eur(r.u.csgNd)}</td></tr>
          <tr><td>CRDS ${pct(P.csg.crds, 1)}</td><td>${eur(r.u.crds)}</td></tr>
          <tr class="t"><td>${t('total')}</td><td>${eur(r.parts.csg)}</td></tr></table>` : ''}${sources('spRates')}`,
      netSocial: r => `<h4>${t('bd.netSocial')}</h4><p>${t('tip.netSocial', r ? ` <b>${eur(r.u.netSocial)}</b>, ${eur(r.u.netSocial / 12)}${t('aMonth')}` : '')}</p>`,
      taxable: r => `<h4>${t('bd.taxable')}</h4><p>${t('tip.taxable', r ? ` = <b>${eur(r.u.taxable)}</b>` : '')}</p>`,
      abat: r => `<h4>${t('bd.abat')}</h4><p>${t('tip.abat', eur(P.abat.min), eur(P.abat.max), r ? `: <b>${eur(r.u.abat)}</b>` : '')}</p>${sources('lf2027')}`,
      npi: r => `<h4>${t('bd.npi')}</h4><p>${t('tip.npi', r ? ` = <b>${eur(r.u.npi)}</b>` : '')}</p>`,
      ir: r => {
        if (!r) return `<h4>${t('comp.ir')}</h4><p>${t('tip.irShort')}</p>${sources('lf2027', 'bareme')}`;
        const h = r.tax.hh, per = h.rni / h.parts;
        const br = bracketRows(per).filter(b => b.r > 0).map(b => `<tr><td>${eur(b.from)} – ${eur(b.to)} × ${pct(b.r, 0)}</td><td>${eur(b.amt)}</td></tr>`).join('');
        return `<h4>${t('comp.ir')}</h4><p class="m">${t('tip.irM')}</p><table>
          <tr><td>${t('tip.irRni')}</td><td>${eur(h.rni)}</td></tr>
          <tr><td>÷ ${t('tip.irParts', num(h.parts, 1))}</td><td>${eur(per)}</td></tr>
          ${br}
          <tr class="t"><td>× ${num(h.parts, 1)}</td><td>${eur(h.withQf)}</td></tr>
          ${h.capped ? `<tr><td>${t('tip.irCap', eur(h.cap))}</td><td>${eur(h.beforeDecote)}</td></tr>` : ''}
          ${h.decote > 0 ? `<tr><td>− ${t('tip.decote')}</td><td>−${eur(h.decote)}</td></tr>` : ''}
          ${h.small ? `<tr><td>${t('tip.under61')}</td><td>0</td></tr>` : ''}
          ${h.cehr > 0 ? `<tr><td>+ CEHR</td><td>${eur(h.cehr)}</td></tr>` : ''}
          <tr class="t"><td>${t('tip.irHousehold')}</td><td>${eur(h.ir)}</td></tr>
          ${r.tax.without ? `<tr><td>− ${t('tip.irWithout')}</td><td>−${eur(r.tax.without.ir)}</td></tr><tr class="t"><td>${t('tip.irYours')}</td><td>${eur(r.parts.ir)}</td></tr>` : ''}
          </table>${sources('lf2027', 'bareme', 'qf', 'decote', 'cehr')}`;
      },
      pa: r => {
        const d = r && r.tax.ben, o = d && r.tax.wo;
        return `<h4>${t('comp.pa')}</h4><p>${t('tip.pa')}</p>${d ? `<table>
          <tr><td>${t('tip.rsaMf')}</td><td>${eur2(mfFor(P.rsa.mf, s.household === 'joint', s.children))}</td></tr>
          ${d.rsa ? `<tr class="t"><td>${t('tip.rsaMonth')}</td><td>${eur2(d.rsa)}</td></tr>` : ''}
          <tr><td>${t('tip.paMf')}</td><td>${eur2(d.mf)}</td></tr>
          <tr><td>+ ${pct(P.pa.rate, 2)} × ${eur2(d.E)}</td><td>${eur2(P.pa.rate * d.E)}</td></tr>
          <tr><td>+ ${t('tip.paBon')}</td><td>${eur2(d.bon)}</td></tr>
          <tr><td>− ${t('tip.paRes')}${d.counted || d.home ? ` (${t('tip.paAf', d.counted ? eur2(d.counted) : '', d.home ? eur2(d.home) : '')})` : ''}</td><td>−${eur2(Math.max(d.mf, d.E + d.counted + d.home))}</td></tr>
          <tr class="t"><td>${t('tip.paMonth')}</td><td>${eur2(d.pa)}</td></tr>
          ${o.rsa + o.pa ? `<tr><td>− ${t('tip.benWithout')}</td><td>−${eur2(o.rsa + o.pa)}</td></tr>` : ''}
          <tr class="t"><td>${t('tip.paYear')}</td><td>${eur(-r.parts.pa)}</td></tr></table>` : ''}
          <p class="m">${t('tip.paM')}</p>${sources('rsa', 'pa', 'paCaf')}`;
      },
      al: r => {
        const d = r && r.tax.ben, o = d && r.tax.wo, couple = s.household === 'joint';
        return `<h4>${t('comp.al')}</h4><p>${t('tip.al')}</p>${d && s.rent !== 'none' ? `<table>
          <tr><td>${t('tip.alMax')}</td><td>${eur2(housingHelp(0, s.rent, couple, s.children))}</td></tr>
          <tr><td>${t('tip.benIncome')}</td><td>${eur(d.Y)}</td></tr>
          <tr class="t"><td>${t('tip.alMonth')}</td><td>${eur2(d.al)}</td></tr>
          ${o.al ? `<tr><td>− ${t('tip.benWithout')}</td><td>−${eur2(o.al)}</td></tr>` : ''}
          <tr class="t"><td>${t('tip.paYear')}</td><td>${eur(-r.parts.al)}</td></tr></table>` : ''}
          <p class="m">${t('tip.alM')}</p>${sources('al', 'alHow', 'alCheck')}`;
      },
      fam: r => {
        const d = r && r.tax.ben, o = d && r.tax.wo;
        return `<h4>${t('comp.fam')}</h4><p>${t('tip.fam')}</p>${d && s.children ? `<table>
          <tr><td>${t('tip.benIncome')}</td><td>${eur(d.Y)}</td></tr>
          ${['af', 'cf', 'ars'].filter(k => o[k]).map(k => `<tr><td>${t('ben.' + k)}</td><td>${eur2(d[k])}</td></tr>`).join('')}
          <tr class="t"><td>${t('tip.famMonth')}</td><td>${eur2(d.fam)}</td></tr>
          <tr><td>${t('tip.benWithout')}</td><td>${eur2(o.fam)}</td></tr>
          <tr class="t"><td>${t('tip.famYear')}</td><td>${eur(r.parts.fam)}</td></tr></table>` : ''}
          <p class="m">${t('tip.famM')}</p>${sources('af', 'cf', 'ars')}`;
      },
      vat: r => `<h4>${t('tip.vatH')}</h4>
        <p>${t('tip.vat1', vr(s.vatRate) + '%', eur(100), eur(100 + s.vatRate, 2), eur(s.vatRate, 2))}</p>
        <p>${t('tip.vat2', vr(s.vatRate), vr(100 + s.vatRate), pct(x.vatShare(), 2))}</p>
        ${r ? `<p>${t('tip.vat3', eur(r.net), pct(x.vatShare(), 2), eur(r.parts.vat))}</p>` : ''}
        <p class="m">${t('tip.vatM')}</p>${sources('tva')}`,
      net: r => `<h4>${t('bd.net')}</h4><p>${t('tip.net', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('yourNetPay')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? t('tip.yoursCalc', eur(r.net - r.parts.vat), pct((r.net - r.parts.vat) / r.cost)) : ''}</p>`,
    };
    const row = (label, v, cls = '') => `<tr${cls}><td>${label}</td><td>${eur(v)}</td></tr>`;
    const tot = (label, v) => row(label, v, ' class="t"');
    const flTable = (r, rows) => r ? `<table>${rows()}</table>` : '';
    const pick = o => o[s.fl] || o.micro;
    const freelanceTips = {
      cost: () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`,
      gross: () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`,
      joint: () => `<h4>${t('tip.jointH')}</h4><p>${t('tip.joint')}</p><p class="m">${t('tip.jointFl')}</p>${sources('qf')}`,
      reg: () => `<h4>${t('region')}</h4><p>${t('tip.regFl')}</p>${sources('am')}`,
      sf: r => pick({
        micro: () => `<h4>${t('comp.sf')}</h4><p>${t('tip.sfMicro')}</p>${flTable(r, () => row(`${t('fl.contrib')} ${pct(P.micro.rate, 1)} × ${eur(r.G)}`, P.micro.rate * r.G) + row(`${t('ei.cfp')} ${pct(P.micro.cfp, 1)}`, P.micro.cfp * r.G) + tot(t('youPay'), r.parts.sf))}${sources('microRate')}`,
        ei: () => `<h4>${t('comp.sf')}</h4><p>${t('tip.sfEi')}</p>${flTable(r, () => row(t('bd.eiBase'), r.u.base) + partRows(r.u.lines || [], k => t('ei.' + k)) + tot(t('youPay'), r.parts.sf))}${sources('eiReform', 'eiRates')}`,
      })(),
      eiBase: r => `<h4>${t('bd.eiBase')}</h4><p>${t('tip.eiBase', eur(P.ei.abatMin), eur(P.ei.abatMax))}</p>${flTable(r, () => row(t('f.basis.gross'), r.G) + row('− ' + pct(P.ei.abat, 0), -(r.u.baseCut || 0)) + tot(t('bd.eiBase'), r.u.base || 0))}${sources('eiReform')}`,
      sc: r => `<h4>${t('comp.sc')}</h4><p>${t('tip.sc')}</p>${flTable(r, () => partRows(erParts(r.u.G, bossOf(s)), k => t('er.' + k)) + tot(t('total'), r.parts.sc))}<p class="m">${t('tip.scM', pct(P.er.atmp, 2))}</p>${sources('sasu', 'spRates')}`,
      sasuPay: r => `<h4>${t('bd.sasuPay')}</h4><p>${t('tip.sasuPay')}</p>${flTable(r, () => row(t('f.basis.gross'), r.G) + row('− ' + t('comp.sc'), -r.parts.sc) + tot(t('bd.sasuPay'), r.u.G))}`,
      ee: r => `<h4>${t('comp.ee')}</h4><p>${t('tip.eeSasu')}</p>${flTable(r, () => partRows(eeParts(r.u.G, bossOf(s)), k => t('ee.' + k)) + tot(t('youPay'), r.parts.ee))}${sources('sasu', 'agirc')}`,
      csg: r => s.fl === 'ei' ? `<h4>${t('comp.csg')}</h4><p>${t('tip.csgEi')}</p>${flTable(r, () => row(t('tip.csgBase'), r.u.csgBase) + row(`${t('tip.csgDed')} ${pct(P.csg.ded, 1)}`, r.u.csgDed) + row(`${t('tip.csgNd')} ${pct(P.csg.nd, 1)}`, r.u.csgNd) + row(`CRDS ${pct(P.csg.crds, 1)}`, r.u.crds) + tot(t('total'), r.parts.csg))}${sources('eiReform')}` : tipBuilders.csg(r),
      abat: r => s.fl === 'micro' ? `<h4>${t('bd.abatMicro')}</h4><p>${t('tip.abatMicro', eur(P.micro.abatMin))}</p>${flTable(r, () => tot(`${pct(P.micro.abat, 0)} × ${eur(r.G)}`, r.u.abat))}${sources('microMax')}` : tipBuilders.abat(r),
      taxable: r => s.fl === 'sasu' ? tipBuilders.taxable(r) : `<h4>${t('bd.npi')}</h4><p>${t('tip.taxable.' + s.fl)}</p>${r ? `<p><b>${eur(r.u.taxable)}</b></p>` : ''}`,
      pa: r => tipBuilders.pa(r) + `<p class="m">${t('tip.paFl.' + s.fl)}</p>`,
      yours: r => `<h4>${t(s.vat ? 'tip.yoursH' : 'f.yourNetPay')}</h4><p>${t(s.vat ? 'tip.yoursFlVat' : 'tip.yoursFl')}${r ? ` <b>${eur(r.net - r.parts.vat)}</b> (${pct((r.net - r.parts.vat) / r.cost)})` : ''}</p>`,
      net: r => `<h4>${t('f.yourNetSalary')}</h4><p>${t('tip.netFl', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
    };
    return { tipBuilders, ministerTips, freelanceTips };
  }

  const benefitLines = p => ['pa', 'al', 'fam'].filter(k => Math.abs(p[k]) > .5).map(k => ({ op: p[k] < 0 ? '+' : '−', k, label: t('comp.' + k), v: Math.abs(p[k]), tax: p[k] }));

  function breakdown(r, x) {
    const s = x.s, p = r.parts, u = r.u, c = x.commune();
    if (r.regime === 'freelance') return breakdownFreelance(r);
    const L = [{ op: '', k: 'gross', label: t(r.regime === 'minister' ? 'bd.minGross' : 'bd.gross'), v: r.G }];
    if (r.regime === 'minister') L.push({ op: '+', k: 'er', label: t('bd.minEr'), v: p.er, tax: p.er, cls: 'sub' });
    else {
      L.push({ op: '+', k: 'er', label: t('comp.er'), v: r.erGross, tax: r.erGross, cls: 'sub' });
      if (r.rgdu > 0) L.push({ op: '−', k: 'rgdu', label: t('bd.rgdu'), v: r.rgdu, tax: -r.rgdu, cls: 'sub' });
      if (p.vm > 0) L.push({ op: '+', k: 'vm', label: `${t('comp.vm')} (${num(s.local, 2)}%${c ? ', ' + c.name : ''})`, v: p.vm, tax: p.vm, cls: 'sub' });
    }
    L.push(
      { op: '=', k: 'cost', label: t(r.regime === 'minister' ? 'bd.stateCost' : 'bd.cost'), v: r.cost, cls: 'tot' },
      { op: '', k: 'gross', label: t(r.regime === 'minister' ? 'bd.minGross' : 'bd.gross'), v: r.G },
      { op: '−', k: 'ee', label: t(r.regime === 'minister' ? 'bd.minEe' : 'comp.ee'), v: p.ee, tax: p.ee },
      { op: '−', k: 'csg', label: t('comp.csg'), v: p.csg, tax: p.csg },
      { op: '=', k: 'netSocial', label: t('bd.netSocial'), v: u.netSocial, cls: 'tot' },
      { op: '+', k: 'taxable', label: t('bd.csgNd'), v: u.csgNd + u.crds, cls: 'sub' },
      { op: '=', k: 'taxable', label: t('bd.taxable'), v: u.taxable, cls: 'sub' },
      { op: '−', k: 'abat', label: t('bd.abat'), v: u.abat, cls: 'sub' },
      { op: '=', k: 'npi', label: t('bd.npi'), v: u.npi, cls: 'sub' },
      { op: '', k: 'netSocial', label: t('bd.netSocial'), v: u.netSocial },
      { op: '−', k: 'ir', label: t('comp.ir'), v: p.ir, tax: p.ir },
    );
    L.push(...benefitLines(p));
    L.push({ op: '=', k: 'net', label: t('bd.net'), v: r.net, cls: 'tot' });
    return L;
  }

  function breakdownFreelance(r) {
    const p = r.parts, u = r.u, L = [{ op: '', k: 'gross', label: t('f.basis.gross'), v: r.G }];
    if (u.fl === 'sasu') L.push(
      { op: '−', k: 'sc', label: t('comp.sc'), v: p.sc, tax: p.sc },
      { op: '=', k: 'sasuPay', label: t('bd.sasuPay'), v: u.G, cls: 'tot' },
      { op: '−', k: 'ee', label: t('comp.ee'), v: p.ee, tax: p.ee },
      { op: '−', k: 'csg', label: t('comp.csg'), v: p.csg, tax: p.csg },
      { op: '=', k: 'netSocial', label: t('bd.netSocial'), v: u.netSocial, cls: 'tot' },
      { op: '+', k: 'taxable', label: t('bd.csgNd'), v: u.csgNd + u.crds, cls: 'sub' },
      { op: '−', k: 'abat', label: t('bd.abat'), v: u.abat, cls: 'sub' },
      { op: '=', k: 'npi', label: t('bd.npi'), v: u.npi, cls: 'sub' },
    );
    else if (u.fl === 'ei') L.push(
      { op: '', k: 'eiBase', label: t('bd.eiBase'), v: u.base, cls: 'sub' },
      { op: '−', k: 'sf', label: t('comp.sf'), v: p.sf, tax: p.sf },
      { op: '−', k: 'csg', label: t('comp.csg'), v: p.csg, tax: p.csg },
      { op: '', k: 'taxable', label: t('bd.npi'), v: u.npi, cls: 'sub' },
    );
    else L.push(
      { op: '−', k: 'sf', label: t('comp.sf'), v: p.sf, tax: p.sf },
      { op: '', k: 'abat', label: t('bd.abatMicro'), v: u.abat, cls: 'sub' },
      { op: '', k: 'taxable', label: t('bd.npi'), v: u.npi, cls: 'sub' },
    );
    L.push({ op: '−', k: 'ir', label: t('comp.ir'), v: p.ir, tax: p.ir });
    L.push(...benefitLines(p));
    L.push({ op: '=', k: 'net', label: t('f.yourNetSalary'), v: r.net, cls: 'tot' });
    return L;
  }

  // Every threshold is searched on the model itself, so the zones follow the household and the status.
  function zones(x) {
    const s = x.s, months = x.months(), env = x.env(), free = s.regime === 'freelance', fl = free ? s.fl : '', emp = !free;
    const couple = s.household === 'joint', kids = s.children, parts = partsOf(couple, kids), partsTxt = num(parts, parts % 1 ? 1 : 0), RAISE = 100;
    const at = m => compute(m * months, s, env), find = test => x.firstMonthly(m => test(at(m)));
    const seen = m => m && m > RAISE / 5, spike = m => [m - RAISE, m];
    const Z = [];
    const step = (k, m, kind, ...args) => { if (seen(m)) Z.push({ k, kind, band: [m, m], args }); };

    if (emp) {
      const smic3 = 3 * P.rgdu.smicYear / months;
      Z.push({ k: 'rgdu', kind: 'trap', band: [P.rgdu.smicYear / months, smic3 - RAISE], args: [pct(P.rgdu.tmin + P.rgdu.tdelta[s.size === 'big' ? 'big' : 'small'], 0)] });
      Z.push({ k: 'smic3', kind: 'cliff', band: spike(smic3), args: [eur(P.rgdu.tmin * 3 * P.rgdu.smicYear), pct(P.rgdu.tmin, 0)] });
    }
    if (s.pa) {
      const ben = r => r.tax.ben, mine = r => Math.max(0, r.u.res) / 12, first = ben(at(.01)), two = couple && s.partnerGross > 0;
      const rsaEnd = first.rsa ? find(r => !ben(r).rsa) : 0;
      const alDrop = rsaEnd && ben(at(rsaEnd - 1)).al - ben(at(rsaEnd + 1)).al;
      if (seen(rsaEnd)) Z.push({ k: 'rsa', kind: 'trap', band: [0, rsaEnd], args: [pct(P.pa.rate, 0), alDrop > 1 ? eur(alDrop) : ''] });

      const lo = find(r => mine(r) >= P.pa.bonLo), hi = find(r => mine(r) >= P.pa.bonHi);
      const last = find(r => mine(r) > 100 && !ben(r).pa), end = last && ben(at(last - 5)).pa ? last : 0;
      if (s.rent !== 'none' && first.al) {
        // The prime grows as the last part of the housing help shrinks, so that part costs nothing while there is a prime.
        const gone = find(r => !ben(r).al), offset = find(r => ben(r).al <= ben(r).home), alEnd = end - offset > gone - end ? offset : gone;
        const alMax = ben(at(rsaEnd + 1)).al, alFrom = Math.max(rsaEnd, find(r => ben(r).al < alMax - .01));
        const mid = (alFrom + alEnd) / 2, left = alEnd < gone - 1 ? eur(ben(at(alEnd)).al) : '';
        if (alEnd > alFrom + RAISE / 2) Z.push({ k: 'al', kind: 'trap', band: [alFrom, alEnd], args: [pct((ben(at(mid)).al - ben(at(mid + 10)).al) / (10 * months / 12), 0), left, two] });
      }
      const turn = Math.max(rsaEnd, find(r => ben(r).E + ben(r).counted + ben(r).home >= ben(r).mf), fl === 'ei' ? find(r => r.u.base > P.ei.pensionMin) : 0);
      if (end > lo + RAISE) Z.push({ k: 'paBonus', kind: 'relief', band: [lo, Math.min(hi, end)], args: [eur(P.pa.bonMax), eur(P.pa.bonLo), eur(P.pa.bonHi), pct(P.pa.bonMax / (P.pa.bonHi - P.pa.bonLo), 0), end > hi] });
      if (end) Z.push({ k: 'paFade', kind: 'trap', band: [end > hi ? Math.max(hi, turn) : turn, end], args: [pct(1 - P.pa.rate, 0), eur(P.pa.min), couple] });

      if (kids) {
        const { af, cf, ars } = P, i = r => couple && !(two && r.u.taxable >= cf.bothFrom && env.partner.taxable >= cf.bothFrom) ? 0 : 1;
        const Y = r => ben(r).Y, top = i(at(1e4)), cfTop = cf.top[top] + (kids - 3) * cf.topMore, arsLim = ars.lim + kids * ars.limKid;
        const fade = (k, lim, done, ...args) => { const from = find(r => Y(r) > lim); if (Y(at(.01)) < lim && seen(from)) Z.push({ k, kind: 'trap', band: [from, find(done)], args: [eur(lim), ...args, two] }); };
        fade('ars', arsLim, r => !ben(r).ars, eur(kids * ars.perKid), kids);
        if (kids > 2) {
          const cfLow = cf.low[top] + (kids - 3) * cf.lowMore, drop = find(r => Y(r) > cfLow);
          if (ben(at(.01)).cf >= cf.high && seen(drop)) Z.push({ k: 'cfDrop', kind: 'cliff', band: spike(drop), args: [eur(cfLow), eur(cf.high), eur(cf.base), two] });
          fade('cfEnd', cfTop, r => !ben(r).cf, eur(cf.base));
        }
        if (kids > 1) af.lims.forEach((l, j) => {
          const full = (af.two + (kids - 2) * af.more) / 2 ** j;
          fade(j ? 'afQuarter' : 'afHalf', l + (kids - 2) * af.limMore, r => ben(r).af <= full / 2 + .001, eur(full), eur(full / 2));
        });
      }
    }

    // Income tax: where it starts, where the décote ends, then each bracket (or the cap on the children's parts).
    const without = r => r.tax.without ? r.tax.without.ir : 0;
    const start = find(r => r.tax.hh.ir > without(r)), noDecote = find(r => r.tax.hh.ir > 0 && r.tax.hh.decote <= 0);
    if (seen(start) && noDecote > start) Z.push({ k: 'decote', kind: 'trap', band: [start, noDecote], args: [eur(couple ? P.decote.couple : P.decote.single), couple, eur(P.brackets[0][0]), partsTxt, parts > 1, pct(P.brackets[1][1], 0), pct(P.brackets[1][1] * (1 + P.decote.k), 0)] });
    const slope = rni => (householdTax(rni + 50, couple, kids).ir - householdTax(rni, couple, kids).ir) / 50;
    [['b30', 2], ['b41', 3], ['b45', 4]].forEach(([k, i]) => {
      const rate = P.brackets[i][1], m = find(r => r.tax.hh.rni > 20000 && slope(r.tax.hh.rni) >= rate - .01);
      const hh = m && at(m).tax.hh;
      step(k, m, 'step', eur(P.brackets[i - 1][0]), pct(rate, 0), parts > 1 ? partsTxt : '', hh && hh.capped ? eur(hh.cap) : '', pct(P.brackets[i - 1][1], 0));
    });
    const cehr = (couple ? P.cehr.couple : P.cehr.single)[0][0];
    step('cehr', find(r => r.tax.hh.rni > cehr), 'step', eur(cehr), eur(2 * cehr), couple, pct(P.cehr.single[1][1], 0), pct(P.cehr.single[2][1], 0));

    if (fl !== 'ei' && fl !== 'micro') {
      const pay = r => r.u.G;
      step('abat', find(r => r.u.abat >= P.abat.max - .5), 'step', eur(P.abat.max));
      const pass = find(r => pay(r) > PASS * (1 + 1e-9));
      if (pass) Z.push({ k: 'pass', kind: 'cliff', band: spike(pass), args: [eur(PASS), eur((P.ee.cet + P.er.cet) * PASS), free] });
      step('pass8', find(r => pay(r) > 8 * PASS), 'relief', eur(8 * PASS));
    }
    if (fl === 'ei') {
      step('eiPass', find(r => r.u.base > PASS), 'relief', eur(PASS), pct(P.ei.pension, 2), pct(P.ei.pensionTop, 2));
      Z.push({ k: 'eiAf', kind: 'trap', band: [find(r => r.u.base > P.ei.afLo), find(r => r.u.base > P.ei.afHi)], args: [pct(P.ei.af, 1), eur(P.ei.afLo), eur(P.ei.afHi)] });
      step('eiHealth', find(r => r.u.base > 3 * PASS), 'relief', eur(3 * PASS), pct(P.ei.healthTop, 1));
      step('eiCut', find(r => r.u.baseCut >= P.ei.abatMax - .5), 'step', eur(P.ei.abatMax));
      step('eiPass4', find(r => r.u.base > 4 * PASS), 'relief', eur(4 * PASS), pct(P.ei.complTop, 1));
    }
    const max = fl === 'micro' ? P.micro.max / 12 : Infinity;
    return Z.filter(z => z.band[0] < max).map(z => ({ ...z, band: [z.band[0], Math.min(max, z.band[1])] }));
  }

  // Social benefits a month on 1 January 2027, for the compare page and the map: see `social` in add_country.md.
  const SOCIAL = {
    minIncome: { name: 'revenu de solidarité active (RSA)', single: P.rsa.mf, couple: 977.54, couple2: 1368.55, housing: 'separate', housingSingle: 351, from: '2026-04', src: ['https://www.service-public.gouv.fr/particuliers/vosdroits/F19778', 'https://calculexact.fr/apl/'] },
    unemployment: { name: 'allocation d\'aide au retour à l\'emploi (ARE)', rate: 57, base: 'gross', rateLater: null, laterFrom: null, min: 963.9, max: 9009, atMedian: 1661, months: 18, needMonths: 6, needWithin: 24, from: '2025-07', src: ['https://www.service-public.gouv.fr/particuliers/vosdroits/F14860', 'https://www.unedic.org/actualites/assurance-chomage-ce-qui-change-le-1er-septembre-2026', 'https://www.francetravail.org/files/live/sites/peorg/files/documents/Publications/DAC%20Allocaides%20_V1er%20juin%202026.pdf'] },
    child: { name: 'allocations familiales', one: 0, two: P.af.two, tested: true, until: 20, from: '2026-04', src: ['https://www.service-public.gouv.fr/particuliers/vosdroits/F13213'] },
    leave: { motherWeeks: 16, motherPay: 79, fatherWeeks: 4, fatherPay: 81, sharedWeeks: 17, sharedPay: 49, from: '2027-01', src: ['https://www.service-public.gouv.fr/particuliers/vosdroits/F2265', 'https://www.service-public.gouv.fr/particuliers/vosdroits/F207', 'https://www.service-public.gouv.fr/particuliers/vosdroits/F583', 'https://www.service-public.gouv.fr/particuliers/vosdroits/F3156', 'https://www.service-public.gouv.fr/particuliers/vosdroits/F39685', 'https://www.service-public.gouv.fr/particuliers/vosdroits/F32485', 'https://www.legisocial.fr/reperes-sociaux/montant-plafond-securite-sociale-2027.html'], fatherReserved: 13 },
    sick: { pay: 75, waitDays: 3, employerWeeks: 8.6, maxWeeks: 52, from: '2027-01', src: ['https://www.service-public.gouv.fr/particuliers/vosdroits/F3053'] },
    pension: { ageMen: 62.75, ageWomen: 62.75, floor: 1062.37, minFull: 903.93, from: '2027-01', src: ['https://www.service-public.gouv.fr/particuliers/vosdroits/F14043', 'https://www.service-public.gouv.fr/particuliers/vosdroits/F16871', 'https://legislation.lassuranceretraite.fr/Pdf/circulaire_cnav_2025_33_23122025.pdf', 'https://www.lassuranceretraite.fr/portail-info/hors-menu/actualites-nationales/retraite/2026/votre-retraite-en-2027-revaloris.html'] },
    health: { kind: 'insurance' },
    // No recent official source confirms these.
    unsure: ['minIncome.housingSingle', 'unemployment.max', 'leave.sharedPay', 'pension.floor', 'pension.minFull'],
  };

  return {
    social: SOCIAL,
    benParts: r => r.tax && r.tax.ben ? { pa: [r.tax.ben, r.tax.wo, 12, { rsa: 'RSA', pa: 'Prime d\'activité' }], fam: [r.tax.ben, r.tax.wo, 12, { af: t('ben.af'), cf: t('ben.cf'), ars: t('benName.ars') }] } : {},
    GAPS: ['lf', 'next', 'rgdu', 'atmp', 'vm', 'pa', 'rsa', 'al', 'alZone', 'fam', 'benYear', 'benCouple', 'css', 'care', 'paFl', 'kids', 'cehr', 'micro', 'ei', 'sasu', 'flOther', 'ministers', 'parl', 'companies', 'amf', 'wages', 'notIncl'],
    P, SRC, REF_WAGES, POLITICIANS, ROW_DEFS, COMP_KEYS, COMP_COLORS, BASE_TIP,
    regions: REGIONS, sizes: SIZES, rents: RENTS, minRoles: MIN_ROLES, factors: [12, 13, 14], factorDigits: 0, vatStandard: 20,
    benefits: ['pa', 'al', 'fam'],
    features: { cadre: true, pa: true, partsHint: true },
    state: { salary: 3000, factor: 12, minRole: 'minister', cadre: false, pa: true, commune: 'Paris|75', region: 'metro', local: 3.2, vatRate: 20, size: 'small', rent: 'high' },
    urlFields: {
      months: ['factor', 'num', [12, 13, 14]], cadre: ['cadre', 'bool'], pa: ['pa', 'bool'], rent: ['rent', 'str', RENTS],
      commune: ['commune', 'str'], region: ['region', 'str', REGIONS], vm: ['local', 'num'],
      size: ['size', 'str', SIZES], role: ['minRole', 'str', MIN_ROLES],
    },
    local: { label: 'vmLabel', tip: 'vmRule', digits: 2, step: .01, range: list => [0, list.length ? Math.max(...list.map(c => c.rate)) : 3.2], notDue: s => s.size === 'micro', hideInMinister: true, hideInFreelance: true },
    parseCommunes: list => list.map(([name, rate, dep, zone]) => ({ name, rate, rent: ['high', 'mid'][zone - 1] || 'low', sub: dep, id: name + '|' + dep, region: regionOf(dep) })),
    communeLabel: c => `${c.name} (${c.sub})`,
    communeTag: c => `${t('vmShort')} ${num(c.rate, 2)}%`,
    communeHint: c => `${t('region.' + c.region)} · ${t('vmShort')} ${num(c.rate, 2)}%`,
    partsHint: x => t('partsHint', num(x.cur() ? x.cur().tax.hh.parts : partsOf(x.s.household === 'joint', x.s.children), 1)),
    minSalary: role => Math.round(GOV[role]),
    env: s => ({ partner: employeeSide(Math.max(0, s.partnerGross || 0), { ...s, cadre: false }) }),
    compute,
    own: (p, plain, env) => ({ net: (p.regime === 'mp' || p.regime === 'senator' ? computeParl(p.lo, plain, env, p.regime) : computeMinister(p.lo, plain, env, p.regime)).net, allow: 0 }),
    segLabels: { pa: 'paLost', al: 'alLost', fam: 'famLost' }, recvLabels: { pa: 'paReceived', al: 'alReceived', fam: 'famReceived' },
    polNote: p => 'polNote.' + p.regime,
    polTipNote: p => 'polTipNote.' + (p.note || p.role || p.key),
    polSrc: p => t('src.pol.' + (p.role || p.key)),
    polNoteLink: 'capDecree',
    refKeys: ['er', 'rgdu', 'ee', 'taxable', 'qf', 'pa', 'vm', 'vat', 'minister', 'freelance', 'notIncl'],
    tips, breakdown, zones,
    freelance: { noCommune: ['micro', 'ei'], kinds: ['micro', 'ei', 'sasu'], max: { micro: P.micro.max }, src: { micro: ['microRate', 'microMax'], ei: ['eiReform', 'eiRates'], sasu: ['sasu'] }, hideCadre: true },
  };
};
