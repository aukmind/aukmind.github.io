// Belgian salary rules for income year 2026. Loaded by ../index.html?country=be.
window.TAX_COUNTRY = ({ t, eur, eur2, num, pct, int, vr, esc, link, sources }) => {
  const REGIONS = ['vl', 'wal', 'bru'], SIZES = ['small', 'mid', 'big'];

  const INF = Infinity;
  const P = {
    brackets: [[16720, .25], [29510, .40], [51070, .45], [INF, .50]],
    // The tax-free amount is worth tax on its own scale (art. 134 § 2 WIB 92).
    freeBrackets: [[11750, .25], [16720, .30], [27860, .40], [51070, .45], [INF, .50]],
    taxFree: 11550,
    child: [0, 2130, 5130, 11440, 18510], childExtra: 7070, under3: 740, childRefundMax: 550,
    singleParent: 1980, lowParent: { max: 1290, full: 19720, end: 24990, min: 4200 },
    profPct: .30, profMax: 6070,
    mqPct: .30, mqMax: 11780,
    ee: .1307,
    er: { basic: .1988, wageMod: .0512, ten: .0169, fsoSmall: .0032, fsoBig: .0037, tempUnemp: .0009, riskGroups: .0010, accidents: .0002, asbestos: .0001 * 3 / 4 },
    wbA: { max: 127.54, lo: 2937.93, hi: 3403.62, k: .2739 },
    wbB: { max: 171.99, lo: 2300.62, hi: 2937.93, k: .2699 },
    fwb: { a: .3314, b: .63, max: 2000 },
    struct: [[.14, 11687.74], [.16, 9738.14]],
    job: { max: 650, min: 50, lo: 2235, hi: 3234.99, extra: 50 },
    // Yearly special contribution on household income: [from, amount there, rate above].
    bbsz: {
      single: [[18592.02, 0, .05], [21070.96, 123.95, .013], [37344, 335.50, .04009], [40997.26, 481.96, .012996], [60181.95, 731.28, 0]],
      joint: [[18592.02, 0, .05], [21070.96, 123.95, .013], [60181.95, 632.39, 0], [74688, 632.39, .013629], [81944, 731.28, 0]],
    },
    fl: {
      soc: [[75024.54, .205], [110562.42, .1416]], socMin: 17374.08, fee: .0395,
      lowCredit: { max: 910, from: 6710, full: 8960, fade: 22400, end: 29120 },
      dirPct: .03, dirMax: 3200,
      company: 409.30, minPay: 51000, corpLow: .20, corpCap: 100000, corp: .25, div: .18,
    },
    autonomy: .24957,
    surcharge: { vl: .33257, wal: .33257, bru: .32591 },
    // Monthly amounts since 1 September 2026: one of a couple, single, with a child. extra is a year.
    ris: { max: [911.56, 1367.34, 1847.89], keep: 321.99, extra: [155, 250, 310] },
    // Child benefit everyone gets, per child a month, since 1 September 2026: minors (Brussels: up to 11 years old), then from 18.
    kidBase: { vl: 190.66, wal: 200.51, bru: 194.04 },
    kidBase18: { vl: 190.66, wal: 213.44, bru: 206.98 },
    // The most the CPAS takes off an adult child's leefloon for child benefit.
    kidRisCut: 240,
    // Yearly gross taxable income limits and monthly amount per child; big: 3 children or more.
    kidSup: {
      vl: [{ to: 42020.32, few: 76.09, big: 111.83 }, { to: 49023.71, bigTo: 79041.20, few: 38.53, big: 88.01 }],
      wal: [{ to: 34453.81, few: 71.15, big: 71.15 + 45.28, lone: 25.87 }, { to: 55599.36, few: 32.34, big: 32.34 + 25.87, lone: 25.87 }],
      bru: [{ to: 41399.40, one: 51.74, few: 90.55, big: 142.30, loneFew: 12.94, loneBig: 25.87 }, { to: 60095.91, one: 0, few: 32.34, big: 93.14 }],
    },
    bim: { base: 28054.93, more: 5193.74, lone: 29236.66, loneMore: 5412.51 },
    care: {
      days: 220,
      vl: { rate: .000385, rate2: .000380, low: 22737.04, full: 23937.05, mid: 55894.97, midMax: 21.22, high: 79975.17, highMax: 28.07, step: 3700, from: 28.67, add: .60, max: 37.06, min: 6.68, minWork: 4.01, sibling: 4.18, floor: 2.11 },
      one: { base: [[1041, .035], [4163, .128], [6765, .135], [INF, .24]], cut: [[1041, .021], [4163, .09], [6765, .108], [INF, .216]], perDay: 20, max: 46.84, selfMonths: 13.3 },
      relief: .45, reliefLone: .30, reliefDay: 17.30,
    },
  };
  const MIN_WAGE = 2233.61;

  // Monthly gross, full-time: legal minimum (NAR, 1 Jul 2026) and Statbel's latest wage survey (2022).
  const REF_WAGES = [
    { key: 'min', m: MIN_WAGE, year: 2026, color: '--w-min' },
    { key: 'med', m: 3728, year: 2022, color: '--w-med' },
    { key: 'avg', m: 4076, year: 2022, color: '--w-avg' },
  ];

  const GOV = {
    minister: { salary: 254433.93, holFix: 1545.01, holPct: .011, eoyFix: 480.03, eoyPct: .025, repr: 392.45 * 12, reprPM: 784.91 * 12, housing: 1962.28 * 12 },
    mp: { pay: 107888.16, pension: .085, expenses: 31798.56, forfait: [[7720, .287], [15340, .10], [25530, .05], [INF, .03]], forfaitMax: 5340 },
  };
  const MIN_TOTAL = GOV.minister.salary * (1 + GOV.minister.holPct + GOV.minister.eoyPct) + GOV.minister.holFix + GOV.minister.eoyFix;
  const DOC_MINISTERS = 'https://www.lachambre.be/FLWB/PDF/56/0918/56K0918001.pdf';
  const DOC_MP = 'https://www.lachambre.be/kvvcr/pdf_sections/depute/statut%20du%20membre.pdf';

  // Total declared gross pay for 2024, all mandates, from Cumuleo (federal declaration 2026). Brackets give a range;
  // pub is the part paid by the public company itself.
  const CUMULEO_RANKING = 'https://www.cumuleo.be/cumul-mandats/remuneration-2024.php';
  const POLITICIANS = [
    { kind: 'stat', key: 'pm', icon: '⭐', regime: 'pm', lo: MIN_TOTAL, hi: MIN_TOTAL, url: DOC_MINISTERS },
    { kind: 'stat', key: 'minister', icon: '💼', regime: 'minister', lo: MIN_TOTAL, hi: MIN_TOTAL, url: DOC_MINISTERS },
    { kind: 'stat', key: 'mp', icon: '🏛️', regime: 'mp', lo: GOV.mp.pay, hi: GOV.mp.pay, url: DOC_MP },
    { kind: 'gov', name: 'Pierre Wunsch', role: 'bnb', lo: 572602, hi: 699998, url: CUMULEO_RANKING },
    { kind: 'gov', name: 'Maxime Prévot', role: 'prevot', lo: 365752.40, hi: 533182.40, url: CUMULEO_RANKING },
    { kind: 'gov', name: 'Alexander De Croo', role: 'decroo', regime: 'pm', lo: 279463.46, hi: 279463.46, url: CUMULEO_RANKING },
    { kind: 'gov', name: 'Bart De Wever', role: 'dewever', lo: 261862.39, hi: 390590.39, url: 'https://www.cumuleo.be/mandataire/11423-bart-de-wever.php' },
    { kind: 'gov', name: 'Paul Magnette', role: 'magnette', lo: 198582.27, hi: 327313.27, url: 'https://www.cumuleo.be/mandataire/11386-paul-magnette.php' },
    { kind: 'corp', name: 'Marc Raisière', role: 'belfius', lo: 1149512.78, hi: 1149512.78, pub: 1149512.78, url: 'https://www.cumuleo.be/mandataire/27590-marc-raisiere.php' },
    { kind: 'corp', name: 'Philippe Lallemand', role: 'ethias', lo: 667710.26, hi: 716749.26, pub: 655448.26, url: 'https://www.cumuleo.be/mandataire/4643-philippe-lallemand.php' },
    { kind: 'corp', name: 'Dirk Terweduwe', role: 'credendo', lo: 520992.45, hi: 527120.45, pub: 474402.61, url: 'https://www.cumuleo.be/mandataire/11832-dirk-terweduwe.php' },
    { kind: 'corp', name: 'Sophie Dutordoir', role: 'sncb', lo: 401655.84, hi: 505861.84, pub: 377130.84, url: 'https://www.cumuleo.be/mandataire/11601-sophie-dutordoir.php' },
    { kind: 'corp', name: 'Jannie Haek', role: 'lottery', lo: 393881.02, hi: 393881.02, pub: 393881.02, url: 'https://www.cumuleo.be/mandataire/5451-jannie-haek.php' },
    { kind: 'corp', name: 'Benoît Gilson', role: 'infrabel', lo: 373066.97, hi: 379194.97, pub: 373065.97, url: 'https://www.cumuleo.be/mandataire/32482-benoit-gilson.php' },
    { kind: 'corp', name: 'Koenraad Van Loo', role: 'sfpi', lo: 313280, hi: 417486, pub: 283255, url: 'https://www.cumuleo.be/mandataire/1193-koenraad-van-loo.php' },
    { kind: 'corp', name: 'Geoffray Robert', role: 'skeyes', lo: 310498.40, hi: 310498.40, pub: 310498.40, url: 'https://www.cumuleo.be/mandataire/31509-geoffray-robert.php' },
    { kind: 'corp', name: 'Audrey Hanard', role: 'bpost', lo: 280819.52, hi: 308216.52, pub: 158217.52, url: 'https://www.cumuleo.be/mandataire/34411-audrey-hanard.php' },
  ];

  const SRC = {
    rates: 'https://fin.belgium.be/en/private-individuals/tax-return/income/tax-rates',
    code: 'https://wetwetwet.be/nl/wib92/a/134',
    reform: 'https://www.dekamer.be/FLWB/PDF/56/1243/56K1243009.pdf',
    indexed: 'https://www.practicali.be/blog/geindexeerde-bedragen-aj-2027',
    mq: 'https://wetwetwet.be/nl/wib92/a/88',
    regional: 'https://docs.vlaamsparlement.be/files/pfile?id=1908771',
    autonomy: 'https://news.belgium.be/nl/vaststelling-van-de-definitieve-autonomiefactor-het-kader-van-de-wet-betreffende-de-financiering',
    communal: 'https://fin.belgium.be/nl/particulieren/belastingaangifte/aanslagbiljet/gemeentebelasting',
    statbel: 'https://statbel.fgov.be/nl/over-statbel/methodologie/classificaties/geografie',
    rszContrib: 'https://www.socialsecurity.be/employer/instructions/dmfa/nl/latest/instructions/socialsecuritycontributions/contributions.html',
    vbo2026: 'https://www.vbo-feb.be/nl/nieuws/de-sociale-nieuwigheden-op-1-januari-2026/',
    vboQ1: 'https://www.vbo-feb.be/nl/nieuws/sociale-bijdragen-eerste-kwartaal-2026/',
    struct: 'https://www.socialsecurity.be/employer/instructions/dmfa/nl/latest/instructions/deductions/structuralreduction_targetgroupreductions/structuralreduction.html',
    structCalc: 'https://www.securex.be/nl/lex4you/werkgever/themas/loonbeleid-optimaliseren/rsz-kortingen-alle-gewesten/de-berekening-van-het-theoretisch-verminderingsbedrag',
    wb: 'https://www.securex.be/nl/lex4you/werkgever/actuele-bedragen/sociaalrechtelijke-bedragen/werkbonus',
    minWage: 'https://www.securex.be/nl/lex4you/werkgever/actuele-bedragen/sociaalrechtelijke-bedragen/nationaal-gmmi',
    wages: 'https://statbel.fgov.be/en/themes/work-training/wages-and-labourcost/overview-belgian-wages-and-salaries',
    fwb: 'https://www.securex.be/nl/lex4you/werkgever/nieuws/fiscale-werkbonus-versterkt-vanaf-inkomstenjaar-2026',
    job: 'https://www.vlaanderen.be/Decision/6A96748C0FB962A9B5CC0323',
    wbRsz: 'https://www.socialsecurity.be/employer/instructions/dmfa/nl/latest/instructions/deductions/workers_reductions/workbonus.html',
    bbsz: 'https://www.socialsecurity.be/employer/instructions/dmfa/nl/latest/instructions/special_contributions/other_specialcontributions/specialsocialsecuritycontribution.html',
    bbszLaw: 'https://www.ejustice.just.fgov.be/cgi_loi/change_lg.pl?language=nl&la=N&cn=1994033031&table_name=wet',
    flSoc: 'https://socialsecurity.belgium.be/sites/default/files/content/docs/nl/sociaal-beleid-vorm-geven/zelfstandigen/bijdragennota_2026_tabel_nl.pdf',
    flCosts: 'https://www.sbb.be/nl/node/753',
    flExample: 'https://numb3rs.be/blog/netto-overhouden-zelfstandige-2026.html',
    lowCredit: 'https://wetwetwet.be/nl/wib92/a/289ter',
    corp: 'https://www.kbc.be/private-banking/nl/nieuws/ondernemen/Minimumbezoldiging-bedrijfsleiders-aangescherpt-op-twee-punten.html',
    dividend: 'https://www.practicali.be/blog/begrotingsakkoord-sleutelt-aan-vvprbis-en-liquidatiereserves',
    company: 'https://www.sbb.be/nl/magazine/vennootschapsbijdrage',
    vat: 'https://news.belgium.be/nl/hervorming-van-bepaalde-btw-tarieven',
    vatGuide: 'https://www.accountable.eu/nl-be/blog/btw-tarieven-belgie/',
    ris: 'https://www.uvcw.be/aide-sociale/etudes/art-3768',
    risAdult: 'https://www.mi-is.be/fr/reglementations/circulaire-du-16-janvier-2026-relative-la-modification-de-larticle-34-de-larrete',
    risRules: 'https://www.ejustice.just.fgov.be/cgi_loi/change_lg.pl?language=nl&la=N&cn=2002071138&table_name=wet',
    kid_vl: 'https://www.vlaanderen.be/vlaams-groeipakket/toeslagen/sociale-toeslag',
    kid_wal: 'https://www.parentia.be/fr/wallonie/allocations-familiales/montants/nouveau-systeme',
    kid_bru: 'https://www.parentia.be/fr/brussels/allocations-familiales/montants/nouveau-systeme',
    kidBase_vl: 'https://www.vlaanderen.be/vlaams-groeipakket/bedragen-en-betaaldata',
    kidBase_wal: 'https://www.famiwal.be/vos-allocations-familiales/vos-allocations-familiales-de-base',
    kidBase_bru: 'https://famiris.brussels/fr/faq/paiements-allocations-familiales/montants-allocations-familiales/',
    bim: 'https://www.inami.fgov.be/nl/thema-s/verzorging-kosten-en-terugbetaling/financiele-toegankelijkheid/verhoogde-tegemoetkoming-grensbedragen-van-de-inkomsten',
    careVl: 'https://publicaties.vlaanderen.be/view-file/86705',
    careOne: 'https://berchem.brussels/wp-content/uploads/2026/02/PFP-circulaire.pdf',
    careTax: 'https://wetwetwet.be/nl/wib92/a/145/35',
    cumuleoRanking: 'https://www.cumuleo.be/cumul-mandats/remuneration-2024.php',
    ministers: DOC_MINISTERS,
    mpStatute: DOC_MP,
    bosaHoliday: 'https://bosa.belgium.be/sites/default/files/publications/documents/PP_vakantiegeld_2026_berekening_NL.pdf',
    bosaEoy: 'https://bosa.belgium.be/sites/default/files/documents/20251127_PP_Eindejaarstoelage_berekeningNL.pdf',
    dmfaMps: 'https://www.socialsecurity.be/employer/instructions/dmfa/fr/latest/instructions/persons/specific/mps.html',
    cumuleoDeWever: 'https://www.cumuleo.be/mandataire/11423-bart-de-wever.php',
    cumuleoMagnette: 'https://www.cumuleo.be/mandataire/11386-paul-magnette.php',
  };

  const scale = (x, br) => {
    let t = 0, lo = 0;
    for (const [hi, r] of br) { if (x > lo) t += (Math.min(x, hi) - lo) * r; lo = hi; }
    return t;
  };
  const progressive = x => scale(x, P.brackets);
  const freeTax = x => scale(x, P.freeBrackets);
  const bracketRows = x => {
    const rows = []; let lo = 0;
    for (const [hi, r] of P.brackets) { if (x > lo) rows.push({ from: lo, to: Math.min(x, hi), r, amt: (Math.min(x, hi) - lo) * r }); lo = hi; }
    return rows;
  };
  const childSupp = (n, u3) => (n <= 4 ? P.child[n] : P.child[4] + (n - 4) * P.childExtra) + u3 * P.under3;

  // Below the minimum wage the job must be part-time: discounts are those of a minimum-wage job, pro rata.
  const workShare = m => Math.min(1, m / MIN_WAGE);
  function workBonus(m, pay) {
    const f = workShare(m), S = m > 0 ? m / f : 0;
    const band = b => m <= 0 ? 0 : f * (S <= b.lo ? b.max : S < b.hi ? b.max - b.k * (S - b.lo) : 0);
    const A = Math.min(band(P.wbA), P.ee * pay), B = Math.min(band(P.wbB), P.ee * pay - A);
    return { A, B };
  }

  function employeeSide(G, factor) {
    const m = G / factor;
    const hol = Math.max(0, factor - 13);
    const holExempt = Math.max(0, hol - .85) * m;
    const eeBase = G - holExempt;
    const erBase = G - hol * m;
    const sscGross = P.ee * eeBase;
    // The 13th month is paid with a normal month, so one bigger pay slip a year.
    const usual = workBonus(m, m), last = workBonus(m, factor >= 13 ? 2 * m : m);
    const wbA = 11 * usual.A + last.A, wbB = 11 * usual.B + last.B, wb = wbA + wbB;
    const ssc = sscGross - wb;
    const taxable = G - ssc;
    const prof = Math.min(P.profPct * taxable, P.profMax);
    const fwb = Math.min(P.fwb.max, P.fwb.a * wbA + P.fwb.b * wbB);
    return { m, hol: hol * m, holExempt, eeBase, erBase, sscGross, wb, ssc, taxable, prof, npi: taxable - prof, credit: fwb };
  }

  function singleTax(npi, ctx) {
    const cs = childSupp(ctx.children, ctx.under3), n = ctx.children, L = P.lowParent;
    const low = n > 0 && npi >= L.min ? L.max * Math.min(1, Math.max(0, (L.end - npi) / (L.end - L.full))) : 0;
    const own = P.taxFree + (n > 0 ? P.singleParent : 0), withKids = own + cs, allow = withKids + low;
    const base = progressive(npi), red = freeTax(allow);
    const kidRefund = Math.min(P.childRefundMax * n, Math.max(0, freeTax(withKids) - Math.max(base, freeTax(own))));
    const refund = kidRefund + Math.max(0, red - Math.max(base, freeTax(withKids)));
    return { tax: Math.max(0, base - red), refund, kidRefund, base, red, allow, low: low / L.max };
  }

  // Both partners' tax. The law gives the child extra and the marital quotient the way that costs the couple least.
  function jointTax(mine, other, cs, n) {
    const total = mine + other, low = Math.min(mine, other);
    const share = Math.max(0, Math.min(P.mqPct * total, P.mqMax) - low);
    let best = null;
    for (const q of share > 0 ? [share, 0] : [0]) for (const kidsOnMe of cs > 0 ? [mine >= other, mine < other] : [true]) {
      const a = mine >= other ? mine - q : mine + q, b = total - a;
      const inc = kidsOnMe ? [a, b] : [b, a], free = [P.taxFree + cs, P.taxFree];
      const spare = [Math.max(0, free[0] - inc[0]), Math.max(0, free[1] - inc[1])];
      const give = Math.min(spare[0], Math.max(0, inc[1] - free[1]));
      free[0] += spare[1] - give; free[1] += give - spare[1];
      const base = inc.map(progressive), red = free.map(freeTax);
      const tax = Math.max(0, base[0] - red[0]) + Math.max(0, base[1] - red[1]);
      const refund = Math.min(P.childRefundMax * n, Math.max(0, red[0] - Math.max(base[0], freeTax(free[0] - cs))));
      if (!best || tax - refund < best.tax - best.refund - .001) best = { tax, refund, q, mine: a };
    }
    return best;
  }

  // Your share of a couple's bill = the bill with your income − the bill on your partner's income alone.
  function personalTax(npi, s, env, gt) {
    // The extra for a child under 3 can't be combined with the tax cut for crèche fees.
    const under3 = own => gt != null && careKids(s) && !careFree(own + (s.household === 'joint' ? env.partner.taxable : 0), s) ? 0 : s.under3;
    if (s.household !== 'joint') { const c = singleTax(npi, { ...s, under3: under3(gt) }); return { ...c, joint: false, mine: npi }; }
    const other = env.partner.npi;
    const withYou = jointTax(npi, other, childSupp(s.children, under3(gt)), s.children);
    const without = other > 0 ? jointTax(0, other, childSupp(s.children, under3(0)), s.children) : { tax: 0, refund: 0 };
    return { joint: true, tax: withYou.tax - without.tax, refund: withYou.refund - without.refund, mine: withYou.mine, withYou, without };
  }

  function bbszDue(income, rows) {
    let due = 0;
    for (const [from, amt, r] of rows) if (income > from) due = amt + r * (income - from);
    return due;
  }
  // Due on the income of the whole household as soon as one of its members is an employee.
  function special(npi, s, env, employee) {
    const partner = s.household === 'joint' ? env.partner.npi : 0;
    if (!employee && !partner) return 0;
    if (s.household !== 'joint') return bbszDue(npi, P.bbsz.single);
    return bbszDue(npi + partner, P.bbsz.joint) - bbszDue(partner, P.bbsz.joint);
  }

  const bimLimit = s => {
    const b = P.bim, lone = s.household !== 'joint' && s.children > 0, more = s.children + (s.household === 'joint' ? 1 : 0);
    return lone ? b.lone + more * b.loneMore : b.base + more * b.more;
  };
  // Children of 18 and over can have their own leefloon.
  const adults = s => Math.min(+s.kids18 || 0, s.children), minors = s => s.children - adults(s);
  // Children in a crèche: those under 3, or one if none is filled in.
  const careKids = s => s.pa && s.care && minors(s) > 0 ? Math.min(minors(s), Math.max(1, s.under3)) : 0;
  const careFree = (gt, s) => s.region !== 'vl' && gt <= bimLimit(s);

  // Child supplement per month for the household. In Wallonia the BIM status gives the first amount too.
  const kidLimits = s => {
    const big = s.children > 2;
    return P.kidSup[s.region].map((k, i) => i === 0 && s.region === 'wal' ? Math.max(k.to, bimLimit(s)) : big && k.bigTo || k.to);
  };
  function kidSupplement(gt, s) {
    const n = s.children, tier = kidLimits(s).findIndex(to => gt <= to);
    if (!n || tier < 0) return 0;
    const k = P.kidSup[s.region][tier], lone = s.household !== 'joint';
    return n * ((n === 1 && k.one != null ? k.one : n > 2 ? k.big : k.few) + (lone ? k.lone || (n > 2 ? k.loneBig : n > 1 ? k.loneFew : 0) || 0 : 0));
  }

  // Crèche fee a year, full-time, before the tax cut.
  function careFee(people, gt, cash, s) {
    const n = careKids(s), c = P.care;
    if (!n || careFree(gt, s)) return { day: 0, year: 0 };
    let day;
    if (s.region === 'vl') {
      const v = c.vl, x = people.reduce((a, p) => a + p.npi, 0);
      const working = people.length === (s.household === 'joint' ? 2 : 1) && people.every(p => p.half);
      if (x < v.low && working) day = v.minWork;
      else if (x <= v.mid) day = Math.min(v.midMax, Math.max(v.min, x * v.rate * (1 - (x < v.low ? .25 : Math.max(0, Math.ceil((v.full - .01 - x) / 50) / 100)))));
      else if (x <= v.high) day = Math.min(v.highMax, x * v.rate2);
      else day = Math.min(v.max, v.from + v.add * Math.floor((x - v.high - .005) / v.step));
      day = Math.max(v.floor, day - v.sibling * (n - 1));
    } else {
      const o = c.one, all = people.reduce((a, p) => a + p.cash, 0);
      const month = all > 0 ? people.reduce((a, p) => a + p.cash / p.months, 0) * Math.max(0, cash) / all : 0;
      day = Math.min(o.max, scale(month, s.household !== 'joint' || n > 1 || s.children > 2 ? o.cut : o.base) / o.perDay);
    }
    return { day, year: n * day * c.days };
  }

  // Leefloon of the adult children, a month (circular of 16 January 2026): each has the cohabitant rate, less their child benefit
  // and their part of what the parents have above that rate each. The free part of a wage only counts while the parent has a leefloon.
  function adultChildRis(n, supplement, parents, heads, s) {
    const R = P.ris, rate = R.max[0], own = Math.min(P.kidRisCut, P.kidBase18[s.region] + supplement) + Math.max(0, parents - heads * rate) / n;
    return own < rate ? n * (rate - Math.max(0, own - R.extra[0] / 12)) : 0;
  }

  // What a household gets a month, and what the crèche costs it a year. people: cash after contributions, gross taxable, net taxable.
  function household(people, tax, bbsz, s) {
    const R = P.ris, couple = s.household === 'joint', kids = minors(s) > 0, n18 = adults(s), cat = kids ? 2 : couple || n18 ? 0 : 1;
    const state = tax.tax * (1 - P.autonomy) * (1 + P.surcharge[s.region]), town = 1 + s.local / 100;
    const gt = people.reduce((a, p) => a + p.gt, 0), kidRefund = tax.kidRefund ?? tax.refund;
    const cash = people.reduce((a, p) => a + p.cash + p.credit, 0) - state * town - bbsz + tax.refund - kidRefund;
    const need = R.max[cat] * (couple && !kids ? 2 : 1);
    const kept = people.reduce((a, p) => a + Math.min(R.keep, p.cash / 12), 0);
    const counted = Math.max(0, (cash + people.reduce((a, p) => a + p.job, 0)) / 12 - kept);
    const ris = s.regime !== 'freelance' && counted < need ? need - Math.max(0, counted - R.extra[cat] / 12) : 0;
    const kid = kidSupplement(gt, s), kidRis = n18 && s.regime !== 'freelance' ? adultChildRis(n18, kid / s.children, (ris ? counted : counted + kept) + ris, couple ? 2 : 1, s) : 0, fee = careFee(people, gt, cash, s), c = P.care;
    const spent = careKids(s) * c.days * Math.min(fee.day, c.reliefDay);
    const relief = Math.min(c.relief * spent, state) * town + (tax.low || 0) * c.reliefLone * spent;
    return { ris, kid, kidRis, total: ris + kid + kidRis, need, counted, kept, gt, limits: kidLimits(s), fee: fee.year, day: fee.day, relief, care: fee.year - relief };
  }

  // Your share = the household with your pay − without it. A household without any pay isn't something your job takes away.
  function benefitShare(me, pit, s, env, employee) {
    if (!s.pa) return { ben: 0, care: 0, hh: null, wo: null };
    const joint = s.household === 'joint', p = joint && env.partner.npi > 0 ? env.partner : null;
    const partner = p && { cash: p.taxable, gt: p.taxable, npi: p.npi, credit: p.credit, job: jobBonus(p.m, s), months: 13.92, half: workShare(p.m) >= .5 };
    const due = x => bbszDue(x, P.bbsz[joint ? 'joint' : 'single']), other = p ? p.npi : 0;
    const hh = household(p ? [me, partner] : [me], joint ? pit.withYou : pit, employee || p ? due(me.npi + other) : 0, s);
    const wo = p ? household([partner], pit.without, due(other), s) : null;
    return { ben: 12 * (hh.total - (wo ? wo.total : 0)), care: hh.care - (wo ? wo.care : careFloor(s)), hh, wo };
  }
  // Without any pay a crèche place is free in Wallonia and Brussels, and costs the minimum in Flanders.
  const careFloor = s => careFee([], 0, 0, s).year;

  function erParts(s) {
    const e = P.er, big = s.size === 'big';
    return [
      { label: t('er.basic'), rate: e.basic },
      { label: t('er.wageMod'), rate: e.wageMod },
      ...(s.size === 'small' ? [] : [{ label: t('er.ten'), rate: e.ten }]),
      { label: t('er.fso', big), rate: big ? e.fsoBig : e.fsoSmall },
      { label: t('er.tempUnemp'), rate: e.tempUnemp },
      { label: t('er.riskGroups'), rate: e.riskGroups },
      { label: t('er.accidents'), rate: e.accidents },
      { label: t('er.asbestos'), rate: e.asbestos },
    ];
  }

  // Credits are paid back when they exceed the tax, and the town takes its share before they come off.
  function incomeTaxes(npi, s, env, credit = 0, gt = null) {
    const pit = personalTax(npi, s, env, gt), keep = 1 - P.autonomy, sur = P.surcharge[s.region];
    const fedBefore = pit.tax * keep, credits = credit + pit.refund;
    return { pit, fedBefore, credits, federal: fedBefore - credits, regional: fedBefore * sur, communal: fedBefore * (1 + sur) * s.local / 100 };
  }
  const vatOf = (net, s) => { const vatShare = s.vatRate / (100 + s.vatRate); return { vatShare, vat: s.vat ? Math.max(0, net) * vatShare : 0 }; };
  const NONE = { er: 0, sf: 0, cs: 0, vb: 0, ee: 0, fed: 0, reg: 0, com: 0, div: 0, bbsz: 0, job: 0, ben: 0, care: 0 };

  // Federal minister, from the Chamber's summary of the 3 Feb 2025 circular and BOSA's payroll guides.
  // G is the yearly taxable total: salary + holiday pay + end-of-year allowance.
  function computeMinister(G, s, env, pm = s.minRole === 'pm') {
    const m = GOV.minister;
    const salary = Math.max(0, (G - m.holFix - m.eoyFix) / (1 + m.holPct + m.eoyPct));
    const hol = G > 0 ? Math.min(G, m.holFix + m.holPct * salary) : 0;
    // 13.07% only on holiday pay; no contribution on the salary, none from the state as employer.
    const ee = P.ee * hol;
    const taxable = G - ee;
    const prof = Math.min(P.profPct * taxable, P.profMax);
    const u = { m: G / 12, hol, holExempt: 0, eeBase: hol, erBase: 0, sscGross: ee, wb: 0, ssc: ee, taxable, prof, npi: taxable - prof, credit: 0, salary, eoy: G - salary - hol };
    const { pit, fedBefore, credits, federal, regional, communal } = incomeTaxes(u.npi, s, env);
    const allow = G > 0 ? (pm ? m.reprPM : m.repr) + m.housing : 0;
    const cost = G + allow;
    const net = G - ee - federal - regional - communal + allow;
    const { vat, vatShare } = vatOf(net, s);
    return {
      G, cost, net, u, pit, fedBefore, credits, allow, structRed: 0, erRate: 0, vatShare, regime: 'minister',
      parts: { ...NONE, ee, fed: federal, reg: regional, com: communal, vat },
    };
  }

  // Federal MP, from the Chamber member statute: 8.5% pension contribution, taxed as profits, 28% tax-free expenses.
  function computeMP(A, s, env) {
    const m = GOV.mp;
    const pension = m.pension * A;
    const taxable = A - pension;
    let prof = 0, lo = 0;
    for (const [hi, r] of m.forfait) { if (taxable > lo) prof += (Math.min(taxable, hi) - lo) * r; lo = hi; }
    prof = Math.min(prof, m.forfaitMax);
    const { federal, regional, communal } = incomeTaxes(taxable - prof, s, env);
    return { net: A - pension - federal - regional - communal + m.expenses, allow: m.expenses, taxes: pension + federal + regional + communal };
  }

  // Flemish job bonus, paid the year after to people living in Flanders.
  function jobBonus(m, s) {
    const J = P.job, S = Math.max(m, MIN_WAGE);
    if (s.region !== 'vl' || m <= 0 || S >= J.hi) return 0;
    return workShare(m) * (J.extra + J.max - (J.max - J.min) * Math.max(0, S - J.lo) / (J.hi - J.lo));
  }

  const selfContrib = income => {
    let c = 0, lo = 0; const x = Math.max(income, P.fl.socMin);
    for (const [hi, r] of P.fl.soc) { if (x > lo) c += (Math.min(x, hi) - lo) * r; lo = hi; }
    return c * (1 + P.fl.fee);
  };
  // Contributions are due on income after contributions and flat-rate costs, so solve for what is left.
  function selfEmployed(pay, pct, max) {
    const costs = x => Math.min(pct * x, max);
    let lo = 0, hi = pay;
    for (let i = 0; i < 60; i++) { const x = (lo + hi) / 2; if (x + selfContrib(x - costs(x)) > pay) hi = x; else lo = x; }
    const left = pay > selfContrib(0) ? lo : 0, prof = costs(left);
    return { contrib: pay - left, taxable: left, prof, npi: left - prof };
  }
  function lowCredit(npi) {
    const C = P.fl.lowCredit;
    return C.max * Math.max(0, Math.min(1, (npi - C.from) / (C.full - C.from), (C.end - npi) / (C.end - C.fade)));
  }

  function computeFreelance(G, s, env) {
    const F = P.fl, bv = s.fl === 'bv';
    let pay = G, company = 0, profit = 0, vb = 0;
    if (bv) {
      company = Math.min(G, F.company);
      // Lowest pay that still gives the 20% rate: the legal minimum, or as much as the profit left.
      pay = Math.min(F.minPay, (G - company) / 2);
      profit = G - company - pay;
      vb = F.corpLow * Math.min(profit, F.corpCap) + F.corp * Math.max(0, profit - F.corpCap);
    }
    const u = { m: G / 12, pay, company, profit, ...(bv ? selfEmployed(pay, F.dirPct, F.dirMax) : selfEmployed(pay, P.profPct, P.profMax)) };
    u.credit = lowCredit(u.npi);
    const { pit, fedBefore, credits, federal, regional, communal } = incomeTaxes(u.npi, s, env, u.credit, bv ? u.taxable : u.npi * 1.25);
    const bbsz = special(u.npi, s, env, false), payout = profit - vb, div = F.div * payout;
    // The offices turn a sole trader's net income into gross with 100/80.
    const own = benefitShare({ cash: u.taxable + payout - div, gt: bv ? u.taxable : u.npi * 1.25, npi: u.npi, credit: u.credit, job: 0, months: P.care.one.selfMonths, half: true }, pit, s, env, false);
    const net = u.taxable - federal - regional - communal - bbsz + payout - div + own.ben - own.care;
    const { vat, vatShare } = vatOf(net, s);
    return {
      G, cost: G, net, u, pit, fedBefore, credits, payout, own, vatShare, regime: 'freelance', fl: bv ? 'bv' : 'sole', structRed: 0, erRate: 0,
      parts: { ...NONE, sf: u.contrib, cs: company, vb, fed: federal, reg: regional, com: communal, div, bbsz, ben: -own.ben, care: own.care, vat },
    };
  }

  function compute(G, s, env) {
    if (s.regime === 'minister') return computeMinister(G, s, env);
    if (s.regime === 'freelance') return computeFreelance(G, s, env);
    const u = employeeSide(G, s.factor);
    const { pit, fedBefore, credits, federal, regional, communal } = incomeTaxes(u.npi, s, env, u.credit, u.taxable);
    const bbsz = special(u.npi, s, env, true), job = -jobBonus(u.m, s);
    const own = benefitShare({ cash: u.taxable, gt: u.taxable, npi: u.npi, credit: u.credit, job: -job, months: s.factor, half: workShare(u.m) >= .5 }, pit, s, env, true);

    const erRate = erParts(s).reduce((t, p) => t + p.rate, 0);
    const f = workShare(u.m), q = f > 0 ? u.erBase / 4 / f : 0;
    const structRed = 4 * f * P.struct.reduce((t, [k, S]) => t + Math.max(0, k * (S - q)), 0);
    const er = Math.max(0, erRate * u.erBase - structRed);

    const net = G - u.ssc - federal - regional - communal - bbsz - job + own.ben - own.care;
    const { vat, vatShare } = vatOf(net, s);
    return {
      G, cost: G + er, net, u, pit, fedBefore, credits, own, structRed, structQ: q, erRate, vatShare,
      parts: { ...NONE, er, ee: u.ssc, fed: federal, reg: regional, com: communal, bbsz, job, ben: -own.ben, care: own.care, vat },
    };
  }

  const COMP_KEYS = ['er', 'sf', 'cs', 'vb', 'ee', 'fed', 'reg', 'com', 'div', 'bbsz', 'job', 'ben', 'care', 'vat'];
  const COMP_COLORS = { er: 'var(--k-er)', sf: 'var(--k-ee)', cs: 'var(--k-vat)', vb: 'var(--k-er)', ee: 'var(--k-ee)', fed: 'var(--k-fed)', reg: 'var(--k-reg)', com: 'var(--k-com)', div: 'var(--k-vm)', bbsz: 'var(--k-bbsz)', job: 'var(--k-csg)', ben: 'var(--k-pa)', care: 'var(--k-vm)', vat: 'var(--k-vat)' };
  const WORK_KEYS = COMP_KEYS.filter(k => k !== 'vat');
  const ROW_DEFS = [
    { key: 'full', color: 'var(--c-full)', set: COMP_KEYS, base: 'cost' },
    { key: 'work', color: 'var(--c-work)', set: WORK_KEYS, base: 'cost' },
    { key: 'employee', color: 'var(--c-emp)', set: ['ee', 'fed', 'reg', 'com', 'bbsz', 'job', 'ben', 'care'], base: 'G' },
  ];
  const BASE_TIP = { cost: 'cost', G: 'gross' };
  function tips(x) {
    const s = x.s;
    const ministerTips = {
      gross: r => `<h4>${t('bd.minGross')}</h4><p>${t('tip.minGross', eur(GOV.minister.salary))}</p>${r ? `<table>
        <tr><td>${t('tip.minSalary')}</td><td>${eur(r.u.salary)}</td></tr>
        <tr><td>${t('tip.minHol')}</td><td>${eur(r.u.hol)}</td></tr>
        <tr><td>${t('tip.minEoy')}</td><td>${eur(r.u.eoy)}</td></tr>
        <tr class="t"><td>${t('total')}</td><td>${eur(r.G)}</td></tr></table>` : ''}${sources('ministers', 'bosaHoliday', 'bosaEoy')}`,
      allow: r => `<h4>${t('bd.allow')}</h4><p>${t('tip.allow', eur(GOV.minister.repr / 12, 2), eur(GOV.minister.reprPM / 12, 2), eur(GOV.minister.housing / 12, 2))}</p>${r ? `<p><b>${eur(r.allow)}</b>${t('aYear')}</p>` : ''}${sources('ministers')}`,
      cost: () => `<h4>${t('bd.stateCost')}</h4><p>${t('tip.stateCost')}</p>`,
      er: () => `<h4>${t('comp.er')}</h4><p>${t('tip.minEr')}</p>${sources('dmfaMps')}`,
      ee: r => `<h4>${t('bd.minSoc')}</h4><p>${t('tip.minEe')}</p>${r ? `<p>${pct(P.ee, 2)} × ${eur(r.u.hol)} = <b>${eur(r.parts.ee)}</b></p>` : ''}${sources('dmfaMps', 'bosaHoliday', 'bosaEoy')}`,
      bbsz: () => `<h4>${t('comp.bbsz')}</h4><p>${t('tip.minBbsz')}</p>`,
    };
    const tipBuilders = {
      ministerRules: () => `<h4>${t('ministerOn')}</h4><p>${t('tip.ministerRules')}</p>${sources('ministers', 'bosaHoliday', 'dmfaMps')}`,
      factor12: () => `<h4>${t('tip.monthsPaid', 12)}</h4><p>${t('tip.f12')}</p>`,
      'factor13.85': () => `<h4>${t('tip.monthsPaid', num(13.85, 2))}</h4><p>${t('tip.f1385')}</p><p class="m">${t('tip.f1385m')}</p>`,
      'factor13.92': () => `<h4>${t('tip.monthsPaid', num(13.92, 2))}</h4><p>${t('tip.f1392')}</p><p class="m">${t('tip.f1392m')}</p>${sources('rszContrib')}`,
      joint: () => `<h4>${t('tip.jointH')}</h4><p>${t('tip.joint', eur(P.mqMax))}</p>${sources('mq', 'code', 'reform')}`,
      gross: r => `<h4>${t('bd.gross')}</h4><p>${r ? t('tip.grossCalc', eur2(r.u.m), num(s.factor, 2), eur(r.G)) : ''} ${t('tip.gross')}</p>`,
      cost: r => {
        if (!r) return `<h4>${t('tip.costH')}</h4><p>${t('tip.costShort')}</p>`;
        return `<h4>${t('bd.cost')}</h4><table>
          <tr><td>${t('bd.gross')}</td><td>${eur(r.G)}</td></tr>
          <tr><td>${t('comp.er')}</td><td>${eur(r.parts.er)}</td></tr>
          <tr class="t"><td>${t('tip.costH')}</td><td>${eur(r.cost)}</td></tr></table>
          <p class="m">${t('tip.costM')}</p>`;
      },
      er: r => {
        const parts = erParts(s);
        const base = r ? r.u.erBase : null;
        const rowsHtml = parts.map(p => `<tr><td>${p.label} ${pct(p.rate, p.rate < .001 ? 4 : 2)}</td><td>${base != null ? eur(p.rate * base) : ''}</td></tr>`).join('');
        return `<h4>${t('comp.er')}</h4>
          <p>${r ? t('tip.er', eur(base), eur(r.u.hol)) : t('tip.er')}</p>
          <table>${rowsHtml}
          ${r && r.structRed > 0 ? `<tr><td>− ${t('tip.structShort')}</td><td>−${eur(r.structRed)}</td></tr>` : ''}
          <tr class="t"><td>${t('total')} ${pct(r && base ? r.parts.er / base : parts.reduce((t, p) => t + p.rate, 0), 2)}</td><td>${r ? eur(r.parts.er) : ''}</td></tr></table>
          <p class="m">${t('tip.erM')}</p>
          ${sources('vboQ1', 'vbo2026', 'rszContrib')}`;
      },
      struct: r => {
        return `<h4>${t('tip.structH')}</h4><p>${t('tip.struct')}</p>
          ${r ? `<p>${t('tip.structCalc', eur2(r.structQ), eur2(r.structRed / 4), eur(r.structRed))}</p>` : ''}${sources('struct', 'structCalc')}`;
      },
      ee: r => `<h4>${t('comp.ee')}</h4>
        <p>${t('tip.ee')}</p>
        ${r ? `<table>
          <tr><td>${pct(P.ee, 2)} × ${eur(r.u.eeBase)}</td><td>${eur(r.u.sscGross)}</td></tr>
          ${r.u.holExempt > 0 ? `<tr><td colspan="2" class="m">${t('tip.eeExempt', eur(r.u.holExempt))}</td></tr>` : ''}
          ${r.u.wb > 0 ? `<tr><td>− ${t('wb')}</td><td>−${eur(r.u.wb)}</td></tr>` : ''}
          <tr class="t"><td>${t('youPay')}</td><td>${eur(r.u.ssc)}</td></tr></table>` : ''}
        ${sources('rszContrib', 'wbRsz')}`,
      wb: r => `<h4>${t('wb')}</h4><p>${t('tip.wb')}</p>
        ${r ? `<p>${t('tip.wbCalc', eur2(r.u.m), eur(r.u.wb), eur(r.u.credit))}</p>` : ''}${sources('wbRsz', 'fwb')}`,
      taxable: r => `<h4>${t('bd.taxable')}</h4><p>${t('tip.taxable', r ? ` = ${eur(r.G)} − ${eur(r.u.ssc)} = <b>${eur(r.u.taxable)}</b>` : '')}</p>`,
      prof: r => `<h4>${t('bd.prof')}</h4><p>${t('tip.prof', eur(P.profMax), r ? `: min(30% × ${eur(r.u.taxable)}, ${eur(P.profMax)}) = <b>${eur(r.u.prof)}</b>` : '')}</p>${sources('rates', 'indexed')}`,
      npi: r => `<h4>${t('bd.npi')}</h4><p>${t('tip.npi', r ? ` = <b>${eur(r.u.npi)}</b>` : '')}</p>`,
      fed: r => {
        const keep = pct(1 - P.autonomy, 3);
        if (!r) return `<h4>${t('comp.fed')}</h4><p>${t('tip.fedShort', keep)}</p>${sources('rates', 'autonomy')}`;
        const d = r.pit;
        let body;
        if (!d.joint) {
          const br = bracketRows(r.u.npi).map(b => `<tr><td>${eur(b.from)} – ${eur(b.to)} × ${pct(b.r, 0)}</td><td>${eur(b.amt)}</td></tr>`).join('');
          body = `<table>${br}
            <tr class="t"><td>${t('tip.taxOn', eur(r.u.npi))}</td><td>${eur(d.base)}</td></tr>
            <tr><td>− ${t('tip.allowance', eur(d.allow))}</td><td>−${eur(Math.min(d.red, d.base))}</td></tr>
            <tr class="t"><td>${t('tip.basicTax')}</td><td>${eur(d.tax)}</td></tr>
            <tr><td>${t('tip.fedShare', keep)}</td><td>${eur(r.fedBefore)}</td></tr></table>`;
        } else {
          body = `<p>${t('tip.fedJoint', eur(d.withYou.tax), eur(d.without.tax), eur(d.tax), eur(d.withYou.q))}</p>
            <p>${t('tip.fedShare', keep)} = <b>${eur(r.fedBefore)}</b></p>`;
        }
        const cr = Math.abs(r.credits) > .5 ? `<p>− ${t('bd.credits')}: ${eur(r.credits)} → <b>${eur(r.parts.fed)}</b></p>` : '';
        return `<h4>${t('comp.fed')}</h4><p class="m">${t('tip.fedM', eur(P.taxFree), pct(P.autonomy, 3))}</p>${body}${cr}${sources('rates', 'code', 'autonomy')}`;
      },
      credits: r => `<h4>${t('bd.credits')}</h4><p>${t(s.regime === 'freelance' ? 'tip.creditsFl' : 'tip.credits', eur(P.fwb.max), eur(P.childRefundMax), eur(P.fl.lowCredit.max), eur(P.fl.lowCredit.fade), eur(P.fl.lowCredit.end))}</p>
        ${r ? `<table>${r.u.credit > .5 ? `<tr><td>${t(s.regime === 'freelance' ? 'tip.lowCredit' : 'tip.fwb')}</td><td>${eur(r.u.credit)}</td></tr>` : ''}
          ${Math.abs(r.pit.refund) > .5 ? `<tr><td>${t('tip.childRefund')}</td><td>${eur(r.pit.refund)}</td></tr>` : ''}
          <tr class="t"><td>${t('total')}</td><td>${eur(r.credits)}</td></tr></table>` : ''}${s.regime === 'freelance' ? sources('lowCredit', 'code') : sources('fwb', 'code')}`,
      kids18: () => `<h4>${t('opt.kids18')}</h4><p>${t('tip.kids18', eur(P.ris.max[0], 2), eur(P.kidRisCut))}</p>${sources('risAdult', 'ris')}`,
      paToggle: () => `<h4>${t('comp.ben')}</h4><p>${t('tip.paToggle')}</p>${sources('ris', 'risRules', 'kid_' + s.region)}`,
      ben: r => {
        const d = r && r.own && r.own.hh, o = d && r.own.wo, n = s.children, tier = d ? d.limits.findIndex(to => d.gt <= to) : -1, fl = s.regime === 'freelance';
        return `<h4>${t('comp.ben')}</h4><p>${t('tip.ben', n, t('region.' + s.region), fl)}</p>${d ? `<table>
          ${fl ? '' : `<tr><td>${t('tip.benNeed')}</td><td>${eur(d.need)}</td></tr>
          <tr><td>${t('tip.benCounted')}</td><td>${eur(d.counted)}</td></tr>
          <tr class="t"><td>${t('ben.ris')}</td><td>${eur(d.ris)}</td></tr>`}
          ${d.kidRis > .5 ? `<tr class="t"><td>${t('ben.kidRis', adults(s))}</td><td>${eur(d.kidRis)}</td></tr>` : ''}
          ${n ? `<tr><td>${t('tip.benGt')}</td><td>${eur(d.gt)}</td></tr>
          ${tier >= 0 ? `<tr><td>${t('tip.benLimit')}</td><td>${eur(d.limits[tier])}</td></tr>` : ''}
          <tr class="t"><td>${t('ben.kid')}</td><td>${eur(d.kid)}</td></tr>` : ''}
          ${o && o.total > .5 ? `<tr><td>− ${t('tip.benWithout')}</td><td>−${eur(o.total)}</td></tr>` : ''}
          <tr class="t"><td>${t('tip.benYear')}</td><td>${eur(-r.parts.ben)}</td></tr></table>` : ''}<p class="m">${t('tip.benM', n, eur(P.ris.keep), fl)}</p>${sources(...(fl ? [] : ['ris', 'risRules', ...(adults(s) ? ['risAdult'] : [])]), ...(n ? ['kid_' + s.region, 'kidBase_' + s.region] : []), ...(n && s.region === 'wal' ? ['bim'] : []))}`;
      },
      care: r => {
        const d = r && r.own && careKids(s) ? r.own.hh : null, vl = s.region === 'vl';
        return `<h4>${t('comp.care')}</h4><p>${t('tip.care', vl, careKids(s) || Math.max(1, s.under3), P.care.days, eur(bimLimit(s)))}</p>${d ? `<table>
          <tr><td>${t('tip.careDay')}</td><td>${eur2(d.day)}</td></tr>
          <tr><td>${t('tip.careYear', careKids(s))}</td><td>${eur(d.fee)}</td></tr>
          <tr><td>− ${t('tip.careRelief')}</td><td>−${eur(d.relief)}</td></tr>
          ${d.care - r.parts.care > .5 ? `<tr><td>− ${t('tip.careWithout')}</td><td>−${eur(d.care - r.parts.care)}</td></tr>` : ''}
          <tr class="t"><td>${t('tip.careShare')}</td><td>${eur(r.parts.care)}</td></tr></table>` : ''}<p class="m">${t('tip.careM', pct(P.care.relief, 0), eur2(P.care.reliefDay))}</p>${sources(...(vl ? ['careVl'] : ['careOne', 'bim']), 'careTax')}`;
      },
      job: r => `<h4>${t('recv.job')}</h4><p>${t('tip.job', eur(P.job.max + P.job.extra), eur(P.job.lo), eur(P.job.min + P.job.extra), eur2(P.job.hi))}</p>${r ? `<p><b>${eur(-r.parts.job)}</b>${t('aYear')}</p>` : ''}${sources('job')}`,
      reg: r => {
        const sur = P.surcharge[s.region];
        return `<h4>${t('comp.reg')}</h4><p>${t('tip.reg', pct(sur, 3), t('region.' + s.region))}</p>
          ${r ? `<p>${eur(r.pit.tax)} × ${pct(1 - P.autonomy, 3)} × ${pct(sur, 3)} = <b>${eur(r.parts.reg)}</b></p>` : ''}
          <p class="m">${t('tip.regM')}</p>${sources('regional', 'autonomy')}`;
      },
      com: r => `<h4>${t('comp.com')}</h4><p>${t('tip.com', x.commune() && esc(x.commune().name), x.commune() && num(x.commune().rate, 1) + '%', num(x.localRange()[0], 1) + '%', num(x.localRange()[1], 1) + '%')}</p>
        ${r ? `<p>(${eur(r.fedBefore)} + ${eur(r.parts.reg)}) × ${num(s.local, 1)}% = <b>${eur(r.parts.com)}</b></p>` : ''}
        <p class="m">${t('tip.comM')}</p>${sources('communal', 'statbel')}`,
      bbsz: r => {
        const joint = s.household === 'joint', other = joint ? x.env().partner.npi : 0, rows = P.bbsz[joint ? 'joint' : 'single'];
        return `<h4>${t('comp.bbsz')}</h4><p>${t('tip.bbsz', eur2(rows[4][1]))}</p>
          ${r ? `<p>${other ? t('tip.bbszTwo', eur(r.u.npi + other), eur(bbszDue(r.u.npi + other, rows)), eur(bbszDue(other, rows)), eur(r.parts.bbsz)) : t('tip.bbszOne', eur(r.u.npi), eur(r.parts.bbsz))}</p>` : ''}${sources('bbszLaw', 'bbsz')}`;
      },
      vat: r => `<h4>${t('tip.vatH')}</h4>
        <p>${t('tip.vat1', vr(s.vatRate) + '%', eur(100), eur(100 + s.vatRate, 2), eur(s.vatRate, 2))}</p>
        <p>${t('tip.vat2', vr(s.vatRate), vr(100 + s.vatRate), pct(x.vatShare(), 2))}</p>
        ${r ? `<p>${t('tip.vat3', eur(r.net), pct(x.vatShare(), 2), eur(r.parts.vat))}</p>` : ''}
        <p class="m">${t('tip.vatM')}</p>${sources('vat', 'vatGuide')}`,
      net: r => `<h4>${t('bd.net')}</h4><p>${t('tip.net', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('yourNetPay')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? t('tip.yoursCalc', eur(r.net - r.parts.vat), pct((r.net - r.parts.vat) / r.cost)) : ''}</p>`,
    };
    const F = P.fl, bv = s.fl === 'bv';
    const row = (label, v) => `<tr><td>${label}</td><td>${eur(v)}</td></tr>`;
    const tot = (label, v) => `<tr class="t"><td>${label}</td><td>${eur(v)}</td></tr>`;
    const freelanceTips = {
      cost: () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`,
      gross: () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`,
      pay: r => `<h4>${t('bd.pay')}</h4><p>${t('tip.pay', eur(F.minPay))}</p>${r ? `<p><b>${eur(r.u.pay)}</b>${t('aYear')}</p>` : ''}${sources('corp')}`,
      profit: r => `<h4>${t('bd.profit')}</h4><p>${t('tip.profit')}</p>${r ? `<table>${row(t('f.basis.gross'), r.G)}${row('− ' + t('comp.cs'), r.u.company)}${row('− ' + t('bd.pay'), r.u.pay)}${tot(t('bd.profit'), r.u.profit)}</table>` : ''}`,
      cs: () => `<h4>${t('comp.cs')}</h4><p>${t('tip.cs', eur2(F.company))}</p>${sources('company')}`,
      vb: r => `<h4>${t('comp.vb')}</h4><p>${t('tip.vb', pct(F.corpLow, 0), eur(F.corpCap), pct(F.corp, 0), eur(F.minPay))}</p>${r ? `<table>${row(t('bd.profit'), r.u.profit)}${tot(t('comp.vb'), r.parts.vb)}</table>` : ''}${sources('corp')}`,
      div: r => `<h4>${t('comp.div')}</h4><p>${t('tip.div', pct(F.div, 0))}</p>${r ? `<table>${tot(`${pct(F.div, 0)} × ${eur(r.payout)}`, r.parts.div)}</table>` : ''}${sources('dividend')}`,
      sf: r => `<h4>${t('comp.sf')}</h4><p>${t('tip.sf', pct(F.soc[0][1], 1), eur(F.soc[0][0]), pct(F.soc[1][1], 2), eur(F.soc[1][0]), eur(selfContrib(0) / 4), pct(F.fee, 2))}</p>
        ${r ? `<table>${row(t('bd.npi'), r.u.npi)}${tot(t('comp.sf'), r.parts.sf)}</table>` : ''}${sources('flSoc')}`,
      taxable: r => `<h4>${t('bd.taxable')}</h4><p>${t(bv ? 'tip.taxableBv' : 'tip.taxableSole')}</p>${r ? `<p><b>${eur(r.u.taxable)}</b>${t('aYear')}</p>` : ''}`,
      prof: r => `<h4>${t('bd.prof')}</h4><p>${bv ? t('tip.profBv', pct(F.dirPct, 0), eur(F.dirMax)) : t('tip.profSole', pct(P.profPct, 0), eur(P.profMax))}</p>${r ? `<p><b>${eur(r.u.prof)}</b>${t('aYear')}</p>` : ''}${sources(...(bv ? ['indexed'] : ['flCosts', 'indexed']))}`,
      npi: r => `<h4>${t('bd.npi')}</h4><p>${t('tip.npiFl', r ? ` = <b>${eur(r.u.npi)}</b>` : '')}</p>`,
      net: r => `<h4>${t('f.yourNetSalary')}</h4><p>${t(bv ? 'tip.netBv' : 'tip.netSole')}${r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : ''}</p>`,
      payout: r => `<h4>${t('bd.payout')}</h4><p>${t('tip.payout', pct(F.div, 0))}</p>${r ? `<table>${row(t('bd.profit'), r.u.profit)}${row('− ' + t('comp.vb'), r.parts.vb)}${row('− ' + t('comp.div'), r.parts.div)}${tot(t('bd.payout'), r.payout - r.parts.div)}</table>` : ''}${sources('dividend')}`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('f.yourNetPay')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? ` <b>${eur(r.net - r.parts.vat)}</b> (${pct((r.net - r.parts.vat) / r.cost)})` : ''}</p>`,
    };
    return { tipBuilders, ministerTips, freelanceTips };
  }

  function breakdown(r, x) {
    const s = x.s, p = r.parts, u = r.u, c = x.commune();
    const levels = [
      { op: '', k: 'taxable', label: t('bd.taxable'), v: u.taxable },
      { op: '−', k: 'fed', label: t('comp.fed'), v: r.fedBefore, tax: r.fedBefore },
      { op: '−', k: 'reg', label: `${t('comp.reg')} (${t('region.' + s.region)})`, v: p.reg, tax: p.reg },
      { op: '−', k: 'com', label: `${t('comp.com')} (${num(s.local, 1)}%${c ? ', ' + c.name : ''})`, v: p.com, tax: p.com },
      ...(Math.abs(r.credits) > .5 ? [{ op: r.credits > 0 ? '+' : '−', k: 'credits', label: t(r.credits > 0 ? 'bd.credits' : 'bd.creditsLost'), v: Math.abs(r.credits), tax: -r.credits, cls: 'sub' }] : []),
    ];
    const own = [
      ...(Math.abs(p.ben) > .5 ? [{ op: p.ben < 0 ? '+' : '−', k: 'ben', label: t(p.ben < 0 ? 'comp.ben' : 'benLost'), v: Math.abs(p.ben), tax: p.ben, cls: 'sub' }] : []),
      ...(Math.abs(p.care) > .5 ? [{ op: p.care < 0 ? '+' : '−', k: 'care', label: t(p.care < 0 ? 'careLess' : 'comp.care'), v: Math.abs(p.care), tax: p.care, cls: 'sub' }] : []),
    ];
    const special = Math.abs(p.bbsz) > .5 ? [{ op: '−', k: 'bbsz', label: t('comp.bbsz'), v: p.bbsz, tax: p.bbsz }] : [];
    const income = [
      { op: '=', k: 'taxable', label: t('bd.taxable'), v: u.taxable, cls: 'tot' },
      { op: '−', k: 'prof', label: t('bd.prof'), v: u.prof, cls: 'sub' },
      { op: '=', k: 'npi', label: t('bd.npi'), v: u.npi, cls: 'sub' },
    ];
    if (r.regime === 'freelance') return [
      { op: '', k: 'gross', label: t('f.basis.gross'), v: r.G },
      ...(r.fl === 'bv' ? [
        { op: '−', k: 'cs', label: t('comp.cs'), v: p.cs, tax: p.cs },
        { op: '−', k: 'pay', label: t('bd.pay'), v: u.pay, cls: 'sub' },
        { op: '=', k: 'profit', label: t('bd.profit'), v: u.profit, cls: 'tot' },
        { op: '−', k: 'vb', label: t('comp.vb'), v: p.vb, tax: p.vb },
        { op: '−', k: 'div', label: t('comp.div'), v: p.div, tax: p.div },
        { op: '=', k: 'payout', label: t('bd.payout'), v: r.payout - p.div, cls: 'tot' },
        { op: '', k: 'pay', label: t('bd.pay'), v: u.pay },
      ] : []),
      { op: '−', k: 'sf', label: t('comp.sf'), v: p.sf, tax: p.sf },
      ...income, ...levels, ...special,
      ...(r.fl === 'bv' ? [{ op: '+', k: 'payout', label: t('bd.payout'), v: r.payout - p.div, cls: 'sub' }] : []),
      ...own,
      { op: '=', k: 'net', label: t('f.yourNetSalary'), v: r.net, cls: 'tot' },
    ];
    if (r.regime === 'minister') return [
      { op: '', k: 'gross', label: t('bd.minGross'), v: r.G },
      { op: '+', k: 'allow', label: t('bd.allow'), v: r.allow, cls: 'sub' },
      { op: '=', k: 'cost', label: t('bd.stateCost'), v: r.cost, cls: 'tot' },
      { op: '', k: 'gross', label: t('bd.minGross'), v: r.G },
      { op: '−', k: 'ee', label: t('bd.minSoc'), v: p.ee, tax: p.ee },
      ...income, ...levels,
      { op: '+', k: 'allow', label: t('bd.allow'), v: r.allow, cls: 'sub' },
      { op: '=', k: 'net', label: t('bd.net'), v: r.net, cls: 'tot' },
    ];
    const L = [
      { op: '', k: 'gross', label: t('bd.gross'), v: r.G },
      { op: '+', k: 'er', label: t('comp.er'), v: p.er + r.structRed, tax: p.er + r.structRed, cls: 'sub' },
    ];
    if (r.structRed > 0) L.push({ op: '−', k: 'struct', label: t('bd.struct'), v: r.structRed, tax: -r.structRed, cls: 'sub' });
    L.push(
      { op: '=', k: 'cost', label: t('bd.cost'), v: r.cost, cls: 'tot' },
      { op: '', k: 'gross', label: t('bd.gross'), v: r.G },
      { op: '−', k: 'ee', label: `${t('comp.ee')} (${pct(P.ee, 2)})`, v: u.sscGross, tax: u.sscGross },
    );
    if (u.wb > 0) L.push({ op: '+', k: 'wb', label: t('bd.wb'), v: u.wb, tax: -u.wb, cls: 'sub' });
    L.push(
      ...income, ...levels,
      ...special,
      ...(p.job < 0 ? [{ op: '+', k: 'job', label: t('recv.job'), v: -p.job, tax: p.job, cls: 'sub' }] : []),
      ...own,
      { op: '=', k: 'net', label: t('bd.net'), v: r.net, cls: 'tot' },
    );
    return L;
  }

  // Every threshold is a legal amount turned into monthly pay (or turnover) by running the model backwards.
  function zones(x) {
    const s = x.s, env = x.env(), months = x.months(), fl = s.regime === 'freelance', bv = fl && s.fl === 'bv';
    const run = m => compute(m * months, s, env);
    const at = test => x.firstMonthly(m => test(run(m)));
    const npiAt = v => at(r => r.u.npi >= v);
    const joint = s.household === 'joint', two = joint && env.partner.npi > 0, F = P.fl;
    const point = (k, kind, m, args) => m != null && { k, kind, band: [m, m], args };
    const area = (k, kind, a, b, args) => a != null && b != null && { k, kind, band: [a, b], args };
    const myBracket = i => at(r => r.pit.mine > P.brackets[i][0] && r.u.npi > P.brackets[i][0]);
    // Tax starts, or the refund for children starts to shrink: whichever comes first.
    const bill = m => { const { tax, refund } = run(m).pit; return tax - refund; };
    let low = 0;
    for (let m = 50; m <= 8000; m += 50) if (bill(m) < bill(low) - 1) low = m;
    const floor = bill(low), start = two ? 0 : x.firstMonthly(m => bill(m) > floor + 1, low);
    const later = m => m != null && m > start + 100 ? m : null;
    const hh = m => run(m).own.hh;
    // Null when it is so without your pay already.
    const cross = test => s.pa && !test(hh(.01)) ? x.firstMonthly(m => test(hh(m))) : null;
    const risEnd = s.pa && hh(.01).ris > 0 ? x.firstMonthly(m => hh(m).ris <= 0) : 0;
    const refund = m => { const { pit } = run(m); return pit.joint ? pit.withYou.refund : pit.kidRefund; };
    const Zb = [];
    if (risEnd > 100) Zb.push(area('topup', 'trap', x.firstMonthly(m => hh(m).kept >= P.ris.keep * (two ? 2 : 1) - .01), risEnd, [minors(s), joint, eur(P.ris.keep), eur(hh(.01).need), two, refund(risEnd * .7) > refund(risEnd) + 10]));
    const kid0 = s.pa ? hh(.01).kidRis : 0, kidRisEnd = kid0 > 1 ? x.firstMonthly(m => hh(m).kidRis <= 0) : 0;
    const kidRisFrom = kidRisEnd ? x.firstMonthly(m => hh(m).kidRis < hh(Math.max(.01, risEnd - 1)).kidRis - 1, risEnd ? risEnd - 1 : 0) : 0;
    if (kidRisEnd > kidRisFrom + 50) Zb.push(area('kidRis', 'trap', kidRisFrom, kidRisEnd, [adults(s), eur(P.ris.max[0]), joint, risEnd > 0, eur(P.ris.keep)]));
    const limits = s.pa && s.children ? kidLimits(s) : [], bim = bimLimit(s), feeKids = careKids(s), vlg = s.region === 'vl';
    const bimAt = feeKids && !vlg ? cross(d => d.gt > bim) : null;
    let kidBim = 0;
    limits.forEach((to, i) => {
      const m = cross(d => d.gt > to), both = d => d.kid + d.kidRis, loss = m == null ? 0 : both(hh(m - .5)) - both(hh(m + .5));
      if (loss < 1) return;
      if (bimAt != null && Math.abs(to - bim) < 1) { kidBim = loss; return; }
      const next = kidSupplement(to + 1, s);
      Zb.push(point(i ? 'kidEnd' : 'kidLow', 'cliff', m, [eur(loss), eur(loss * 12), eur(to), s.children, next > 0, two, i === 0 && s.region === 'wal' && to === bim]));
    });
    if (bimAt != null) Zb.push(point('bim', 'cliff', bimAt, [eur((hh(bimAt + .5).care - hh(bimAt - .5).care) / 12), eur(bim), kidBim ? eur(kidBim) : '', feeKids, two]));
    if (feeKids) {
      const v = P.care.vl, o = P.care.one, npiSum = m => run(m).u.npi + (joint ? env.partner.npi : 0), top = v.high + v.step * Math.ceil((v.max - v.from) / v.add);
      const from = vlg ? (npiSum(.01) >= v.full ? .01 : x.firstMonthly(m => npiSum(m) >= v.full)) : bimAt ?? .01;
      const to = vlg ? x.firstMonthly(m => npiSum(m) >= top) : x.firstMonthly(m => hh(m).day >= o.max - .001);
      if (vlg && npiSum(.01) < v.low) Zb.push(area('careRise', 'trap', x.firstMonthly(m => npiSum(m) >= v.low), from, [eur((hh(from).care - hh(x.firstMonthly(m => npiSum(m) >= v.low) - 1).care) / 12), feeKids]));
      if (to > from + 50) Zb.push(area('careFee', 'trap', from, to, [vlg, eur(hh(to).fee / 12), feeKids]));
    }
    const Z = two ? [] : [point('start', 'step', start, [eur(P.taxFree), joint, s.children, eur(P.brackets[0][0])])];
    if (two) Z.push(area('mqLost', 'trap', at(r => r.u.npi > 0), npiAt(Math.min(P.mqMax, env.partner.npi * P.mqPct / (1 - P.mqPct))), [eur(P.mqMax)]));
    // With children the free amount moves between partners, which can hide this step.
    const work = m => { const a = run(m), b = run(m + 100); return (b.cost - b.net - a.cost + a.net) / (b.cost - a.cost); };
    const cap = joint && !two ? npiAt(P.mqMax / P.mqPct) : null;
    if (cap && work(cap + 15) - work(cap - 150) > .02) Z.push(point('mqCap', 'step', cap, [eur(P.mqMax)]));
    if (!joint && s.children > 0) Z.push(area('parent', Math.max(risEnd, kidRisEnd) > npiAt(P.lowParent.full) - 200 ? 'step' : 'trap', npiAt(P.lowParent.full), npiAt(P.lowParent.end), [eur(P.lowParent.max)]));
    // The extra starts all at once, so the raise that crosses this line brings money in.
    const kidsIn = !joint && s.children > 0 ? npiAt(P.lowParent.min) : null;
    if (kidsIn) Z.push(area('parentIn', 'relief', Math.max(0, kidsIn - 100), kidsIn, [eur(P.lowParent.max), eur(P.lowParent.min)]));
    if (!fl) {
      const perQ = 4 / Math.min(s.factor, 13), structEnd = P.struct[0][1] * perQ, vl = s.region === 'vl', b45 = myBracket(1);
      Z.push(
        point('b40', 'step', later(myBracket(0)), [eur(P.brackets[0][0]), eur(P.profMax), pct(P.brackets[1][1], 0)]),
        area('wbB', 'trap', MIN_WAGE, P.wbB.hi, [eur(P.wbB.lo), vl, pct(P.fwb.b, 0)]),
        area('wbA', 'trap', P.wbA.lo, P.wbA.hi, [vl, b45 >= P.wbA.lo && b45 <= P.wbA.hi ? x.fmtM(b45, 10) : '', pct(P.brackets[2][1], 0)]),
        vl && point('jobEnd', 'cliff', P.job.hi, [eur(P.job.min + P.job.extra)]),
        area('struct', 'trap', P.wbA.hi, structEnd, [pct(P.struct[0][0], 0)]),
        !joint && area('bbsz', 'trap', npiAt(P.bbsz.single[2][0]), npiAt(P.bbsz.single[3][0]), [eur(P.bbsz.single[2][1]), eur(P.bbsz.single[3][1]), pct(P.bbsz.single[1][2], 1), pct(P.bbsz.single[2][2], 1)]),
        point('top', 'step', myBracket(2), [eur(P.brackets[2][0]), pct(P.brackets[3][1], 0), joint ? '' : x.fmtM(npiAt(P.bbsz.single[4][0]), 10), eur(P.bbsz.single[4][1])]),
      );
    } else {
      Z.push(
        point('socMin', 'step', npiAt(F.socMin), [eur(F.socMin), eur(selfContrib(0) / 12), pct(F.soc[0][1], 1), bv]),
        area('lowIn', 'relief', npiAt(F.lowCredit.from), npiAt(F.lowCredit.full), [eur(F.lowCredit.max)]),
        area('lowCredit', 'trap', npiAt(F.lowCredit.fade), npiAt(F.lowCredit.end), [eur(F.lowCredit.max)]),
        !bv && point('costs', 'step', later(at(r => r.u.prof >= P.profMax - .01)), [eur(P.profMax), pct(P.profPct, 0)]),
        !bv && point('b40Fl', 'step', later(myBracket(0)), [eur(P.brackets[0][0]), pct(P.brackets[1][1], 0)]),
        !bv && point('topFl', 'step', myBracket(2), [eur(P.brackets[2][0]), pct(P.brackets[3][1], 0)]),
        !bv && point('socLow', 'relief', npiAt(F.soc[0][0]), [eur(F.soc[0][0]), pct(F.soc[0][1], 1), pct(F.soc[1][1], 2)]),
        !bv && point('socMax', 'relief', npiAt(F.soc[1][0]), [eur(F.soc[1][0])]),
        bv && point('payCap', 'relief', at(r => r.u.pay >= F.minPay - .01), [eur(F.minPay)]),
        bv && point('corp', 'step', at(r => r.u.profit > F.corpCap), [eur(F.corpCap), pct(F.corpLow, 0), pct(F.corp, 0)]),
      );
    }
    // The leefloon absorbs whatever starts and ends below its end.
    return [...Zb, ...Z.filter(z => !z || z.band[1] >= Math.max(risEnd, kidRisEnd))];
  }

  // Social benefits a month on 1 January 2027, for the compare page and the map: see `social` in add_country.md.
  const SOCIAL = {
    minIncome: { name: 'leefloon / revenu d\'intégration', single: P.ris.max[1], couple: 2 * P.ris.max[0], couple2: P.ris.max[2], housing: 'included', housingSingle: null, from: '2026-09', src: ['https://www.uvcw.be/aide-sociale/etudes/art-3768', 'https://www.vlaanderen.be/huurpremie'] },
    unemployment: { name: 'werkloosheidsuitkering / allocation de chômage', rate: 65, base: 'gross', rateLater: 60, laterFrom: 4, min: 1645.54, max: 2812.94, atMedian: 2423.2, months: 24, needMonths: 12, needWithin: 36, from: '2026-09', src: ['https://www.rva.be/documentatie/bedragen/volledige-werkloosheid-nieuwe-reglementering', 'https://www.onem.be/burgers/volledige-werkloosheid/hervorming-van-de-werkloosheidsreglementering/hoeveel-bedraagt-uw-werkloosheidsuitkering-na-een-tewerkstelling-situatie-vanaf-01.03.2026', 'https://www.onem.be/burgers/volledige-werkloosheid/hervorming-van-de-werkloosheidsreglementering/ik-heb-werkloosheidsuitkeringen-gevraagd-na-28.02.2026.-worden-mijn-uitkeringen-beperkt-in-de-tijd'] },
    child: { name: 'Groeipakket', one: 229.19, two: 411.99, tested: true, until: 18, from: '2026-09', src: ['https://www.vlaanderen.be/vlaams-groeipakket/basisbedrag', 'https://www.vlaanderen.be/vlaams-groeipakket/toeslagen/sociale-toeslag'] },
    leave: { motherWeeks: 15, motherPay: 77, fatherWeeks: 4, fatherPay: 85, sharedWeeks: 35, sharedPay: 29, from: '2026-09', src: ['https://werk.belgie.be/nl/themas/feestdagen-en-verloven/moederschapsverlof', 'https://www.inami.fgov.be/nl/thema-s/zwangerschap-en-geboorte/bedragen-en-loonplafonds/werknemers-werklozen/maximumbedrag-van-uw-uitkering-tijdens-uw-moederschapsrust-werkneemster', 'https://werk.belgie.be/nl/themas/feestdagen-en-verloven/geboorteverlof', 'https://werk.belgie.be/nl/themas/feestdagen-en-verloven/ouderschapsverlof', 'https://www.rva.be/documentatie/bedragen/loopbaanonderbreking-tijdskrediet/thematische-verloven'], fatherReserved: 21 },
    sick: { pay: 100, waitDays: 0, employerWeeks: 4.3, maxWeeks: null, from: '2026-09', src: ['https://werk.belgie.be/nl/themas/arbeidsovereenkomsten/schorsing-van-de-arbeidsovereenkomst/oorzaken-van-schorsing-hoofde-6'] },
    pension: { ageMen: 66, ageWomen: 66, floor: 1644.28, minFull: 1881.92, from: '2026-09', src: ['https://www.sfpd.fgov.be/nl/recht-op-pensioen/igo', 'https://www.sfpd.fgov.be/media/files/3254/20241105_persbericht_verhoging-wettelijke-pensioenleeftijd.pdf', 'https://www.synova.be/nl/node/2388', 'https://www.missoc.org/missoc-database/comparative-tables/'] },
    health: { kind: 'insurance' },
    // No recent official source confirms these.
    unsure: ['child.one', 'child.two', 'pension.minFull'],
  };

  return {
    social: SOCIAL,
    benParts: (r, s) => ({ ben: r.own && r.own.hh && [r.own.hh, r.own.wo, 12, { ris: t('benName.ris'), kidRis: t('benName.kidRis', adults(s)), kid: t('benName.kid') }] }),
    fixedBenefits: s => s.children ? [[t('benName.base'), 12 * (minors(s) * P.kidBase[s.region] + adults(s) * P.kidBase18[s.region])]] : [],
    GAPS: ['next', 'communeRates', 'bbsz', 'workBonus', 'partTime', 'jobbonus', 'employer', 'cent', 'couple', 'flSole', 'flFund', 'flBv', 'flDividend', 'company', 'minister', 'mp', 'cumuleo', 'wages', 'benSimple', 'benBase', 'benRis', 'benAdult', 'benCouple', 'benTiming', 'benSelf', 'benCare', 'benOut', 'benOther', 'notIncl'],
    P, SRC, REF_WAGES, POLITICIANS, ROW_DEFS, COMP_KEYS, COMP_COLORS, BASE_TIP,
    regions: REGIONS, sizes: SIZES, minRoles: ['minister', 'pm'], factors: [12, 13.85, 13.92], factorDigits: 2, vatStandard: 21,
    features: { under3: true, pa: true }, benefits: ['ben', 'care'],
    options: [{ key: 'kids18', max: s => s.children, show: s => s.children > 0 && s.regime !== 'freelance' }, { key: 'care', show: s => minors(s) > 0 }],
    state: { salary: 3800, factor: 13.92, minRole: 'minister', under3: 0, commune: 'Antwerpen', region: 'vl', local: 7, vatRate: 21, size: 'small', pa: true, care: false, kids18: 0 },
    urlFields: {
      months: ['factor', 'num', [12, 13.85, 13.92]], under3: ['under3', 'num'],
      commune: ['commune', 'str'], region: ['region', 'str', REGIONS], benefits: ['pa', 'bool'], care: ['care', 'bool'], adults: ['kids18', 'num'], communal: ['local', 'num'],
      size: ['size', 'str', SIZES], role: ['minRole', 'str', ['minister', 'pm']],
    },
    local: { label: 'communalLabel', tip: null, digits: 1, step: .1, range: list => list.length ? [Math.min(...list.map(c => c.rate)), Math.max(...list.map(c => c.rate))] : [0, 12], notDue: () => false, hideInMinister: false },
    parseCommunes: list => list.map(c => ({ name: c.name, rate: c.rate, region: c.region, sub: '', id: c.name })),
    communeLabel: c => c.name,
    communeTag: c => `${num(c.rate, 1)}% · ${t('region.' + c.region)}`,
    communeHint: c => `${t('region.' + c.region)} · ${num(c.rate, 1)}%`,
    minSalary: () => Math.round(MIN_TOTAL),
    env: s => ({ partner: employeeSide(Math.max(0, s.partnerGross || 0), 13.92) }),
    compute,
    own: (p, plain, env) => p.regime === 'mp' ? computeMP(p.lo, plain, env) : computeMinister(p.lo, plain, env, p.regime === 'pm'),
    segLabels: { ben: 'benLost' }, recvLabels: { ben: 'benReceived', care: 'careLess', fed: 'recv.fed', job: 'recv.job', bbsz: 'comp.bbsz' },
    polNote: p => p.regime === 'mp' ? 'polMpNote' : 'polMinNote',
    polTipNote: () => 'polTipNote',
    polSrc: p => p.kind === 'stat' ? t('src.' + (p.regime === 'mp' ? 'mpStatute' : 'ministers')) : 'Cumuleo: ' + esc(p.name),
    polNoteLink: 'cumuleoRanking',
    refKeys: ['er', 'ee', 'taxable', 'allow', 'couple', 'levels', 'fl', 'ben', 'vat', 'minister', 'notIncl'],
    tips, breakdown, zones,
    freelance: { taxKeys: ['vb', 'div'], kinds: ['sole', 'bv'], src: { sole: ['flSoc', 'flCosts', 'flExample'], bv: ['corp', 'dividend', 'company', 'flSoc'] } },
  };
};
