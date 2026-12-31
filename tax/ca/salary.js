// Canada salary rules for tax year 2026. Loaded by ../index.html?country=ca.
// Provincial and territorial rules come from communes.js (rebuilt by update_communes.py ca).
window.TAX_COUNTRY = ({ t, eur, eur2, num, pct, int, vr, esc, link, sources }) => {
  const INF = Infinity;
  const MIN_ROLES = ['mp', 'sec', 'min', 'pm'];
  const RENTS = ['low', 'mid', 'high'];

  const P = {
    fed: { b: [[0, .14], [58523, .205], [117045, .26], [181440, .29], [258482, .33]],
      bpa: { max: 16452, min: 14829, from: 181440, to: 258482 }, cea: 1501, abate: .165 },
    cpp: { ympe: 74600, yampe: 85000, ex: 3500, rate: .0595, base: .0495, rate2: .04 },
    qpp: { rate: .063, base: .053 },
    ei: { max: 68900, rate: .0163, qc: .013, er: 1.4 },
    // seDed: share of the self-employed premium that is deducted instead of credited.
    qpip: { max: 103000, ee: .0043, er: .00602, se: .00764, seDed: .43736 },
    // Quebec health contribution on income that isn't a wage: 1% from the first threshold, up to 150, then 1% again from the second.
    hsf: { rate: .01, from: 18500, cap1: 150, from2: 64355, max: 1000 },
    ccb: { u6: 8157, o6: 6883, t1: 38237, t2: 82847, r1: [.07, .135, .19, .23], base2: [3123, 6022, 8476, 10260], r2: [.032, .057, .08, .095] },
    // Canada Workers Benefit: s single, f couple or family; Quebec splits further into p single parent, k couple with children.
    cwb: {
      sec: 16714,
      std: { min: { s: 3000, f: 3000 }, rate: { s: .27, f: .27 }, max: { s: 1665, f: 2869 }, from: { s: 27392, f: 31251 }, out: { s: .15, f: .15 } },
      AB: { min: { s: 2760, f: 2760 }, rate: { s: .21, f: .21 }, max: { s: 1785, f: 2671 }, from: { s: 26682, f: 33427 }, out: { s: .15, f: .15 } },
      NU: { min: { s: 6000, f: 6000 }, rate: { s: .14, f: .14 }, max: { s: 1653, f: 2484 }, from: { s: 27369, f: 37666 }, out: { s: .04, f: .08 } },
      QC: { min: { s: 2400, p: 2400, f: 3600, k: 3600 }, rate: { s: .373, p: .2, f: .373, k: .239 }, max: { s: 3882, p: 2082, f: 6053, k: 3878 },
        from: { s: 14400, p: 14590, f: 22150, k: 22390 }, out: { s: .2, p: .2, f: .2, k: .2 } },
    },
    // Provincial amount for a spouse or first child of a single parent: [most, income of theirs that doesn't count]. Elsewhere it equals the basic amount.
    spouse: { BC: [11317, 1132], MB: [9134, 0], NB: [10709, 1072], NL: [9142, 915], NS: [11932, 888], ON: [11029, 1103], PE: [12740, 1274], SK: [20381, 2038] },
    // Low-income tax reductions, on the family's net income.
    low: {
      NB: { self: 817, sp: 817, kid: 0, from: 22358, fromF: 22358, rate: .03 },
      NL: { self: 842, sp: 563, kid: 0, from: 24191, fromF: 40906, rate: .16 },
      NS: { self: 300, sp: 300, kid: 165, from: 15000, fromF: 15000, rate: .05 },
      PE: { self: 350, sp: 350, kid: 300, from: 23000, fromF: 23000, rate: .05 },
    },
    ftb: { self: 2065, sp: 2065, kid: 2752, rate: .09 },
    lift: { rate: .0505, max: 875, from: 32500, fromF: 65000, out: .10 },
    // Monthly rent; mid is the average for a two-bedroom flat (CMHC, October 2025).
    rent: { low: 1100, mid: 1550, high: 2000 },
    // Benefits for July 2026 to June 2027 unless noted, yearly. s single, f family. from: income where they start to shrink; out: share lost of each extra dollar.
    cgeb: { adult: 445, kid: 234, from: 11564, inn: .02, cut: 46432, out: .05 },
    kid: {
      ON: { each: 1760, from: 26865, out: .08 },
      AB: { base: [1529, 2293, 3057, 3821], from: 28116, out: [.0805, .1207, .1609, .2011], work: [782, 1494, 1920, 2061], min: 2760, inn: .15, from2: 47115, out2: [.034, .0649, .0834, .0895] },
      BC: { max: [1750, 1100, 900], floor: [775, 750, 725], lone: 500, from: 30176, from2: 96562, out: .04 },
      QC: { max: 3068, floor: 1221, lone: 1077, loneFloor: 430, from: { s: 44032, f: 60398 }, out: .04 },
      NS: { each: 1525, half: 26000, end: 34000 },
      PE: { each: 410, less: 290, half: 45000, end: 80000 },
      NL: { max: [1888, 2002, 2150, 2310], from: 20397, end: 38193, food: 1800 },
      NB: { each: 250, from: 20000, out: [.025, .05], work: 250, min: 3750, inn: .04, from2: 20921, out2: .05, school: 100 },
      YT: { each: 966, from: 35000, out: [.025, .05] },
      NT: { u6: [67.91, 122.25, 166.41, 203.75, 30.58], o6: [54.33, 97.83, 133.08, 163, 24.41], from: 30000, end: 80000 },
    },
    credit: {
      ON: { each: 378, out: .04, from: { s: 29047, f: 36309 }, share: .2, energy: 290, tax: .1, taxMax: 944, add: 73, out2: .02 },
      SK: { adult: 460, kid: 181, from: 39345, end: 81668, full: 1282 },
      NS: { home: 255, kid: 60, from: 30000, out: .05 },
      NB: { adult: 300, kid: 100, from: 35000, out: .02 },
      NL: { base: 254, more: 266, inn: .0532, min: 15000, spouse: 69, kid: 231, from: 40000, out: .09 },
      PE: { s: 310, f: 365, floor: 175, from: 95000, out: .01 },
      BC: { home: 400, from: 66189, out: .02 },
    },
    // Quebec's work premium: s single, f couple, p single parent, k couple with children. Then its solidarity credit.
    prime: { min: { s: 2400, p: 2400, f: 3600, k: 3600 }, rate: { s: .116, p: .3, f: .116, k: .25 }, max: { s: 1207.33, p: 3122.4, f: 1882.45, k: 4057 }, from: { s: 12808, p: 12808, f: 19828, k: 19828 }, out: .1 },
    solid: { adult: 363, alone: 172, home: { s: 746, f: 906 }, kid: 158, from: 43195, out: .06 },
    // On request. Manitoba: yearly income limits by household size. Quebec: monthly amount by share of income spent on rent, October 2026 to September 2027.
    assist: { share: .3, single: 29120, two: 38720, family: 50240, big: 60768 },
    shelter: { tiers: [[.8, 170], [.5, 150], [.3, 100]], few: 40600, many: 46800 },
    // Monthly social assistance for people who work. keep: monthly take-home pay that doesn't count.
    social: {
      ON: { basic: { s: 343, p: 360, f: 494 }, shelter: [390, 642, 697, 756, 815, 844], keep: 200, out: .5 },
      BC: { basic: { s: 560, p: 710, f: [955, 1055] }, shelter: [500, 695, 790, 840, 890, 940, 990], more: 50, keep: 600, keepKids: 900, out: 1 },
      QC: { s: 870, f: 1322, keep: { s: 200, f: 300 }, out: .75 },
    },
    // Reference table: federal brackets on taxable income, after the basic personal amount.
    brackets: [[16452, 0], [58523, .14], [117045, .205], [181440, .26], [258482, .29], [INF, .33]],
  };
  const MIN_WAGE = 18.15 * 40 * 52 / 12;

  // Monthly gross: federal minimum wage at 40 h/week (1 April 2026); LFS average hourly wage (November 2026) at 37.5 h/week.
  const REF_WAGES = [
    { key: 'min', m: MIN_WAGE, year: 2026, color: '--w-min' },
    { key: 'avg', m: 37.88 * 37.5 * 52 / 12, year: 2026, color: '--w-avg' },
  ];

  // Sessional allowance plus additional salary, from 1 April 2026.
  const GOV = { mp: 217700, sec: 217700 + 77500, min: 217700 + 103600, pm: 217700 + 217700 };
  const DOC_PAY = 'https://www.ourcommons.ca/boie/en/by-laws-and-policies/mas/allowance-and-additional-salaries';
  const POLITICIANS = [
    { kind: 'stat', key: 'pm', icon: '⭐', regime: 'pm', lo: GOV.pm, hi: GOV.pm, url: DOC_PAY },
    { kind: 'stat', key: 'min', icon: '💼', regime: 'min', lo: GOV.min, hi: GOV.min, url: DOC_PAY },
    { kind: 'stat', key: 'sec', icon: '📋', regime: 'sec', lo: GOV.sec, hi: GOV.sec, url: DOC_PAY },
    { kind: 'stat', key: 'mp', icon: '🏛️', regime: 'mp', lo: GOV.mp, hi: GOV.mp, url: DOC_PAY },
  ];

  const T4127 = 'https://www.canada.ca/content/dam/cra-arc/formspubs/pub/t4127-jan/t4127-01-26e.pdf';
  const SRC = {
    t4127: T4127,
    t4127jul: 'https://www.canada.ca/en/revenue-agency/services/forms-publications/payroll/payroll-deductions-t4127-payroll-deductions-formulas/t4127-jul-123rd-edition-effective-july-1-2026/t4127-jul-payroll-deductions-formulas.html',
    index: 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/frequently-asked-questions-individuals/adjustment-personal-income-tax-benefit-amounts.html',
    ccb: 'https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-child-benefit-overview/canada-child-benefit-we-calculate-your-ccb.html',
    cwb: 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-45300-canada-workers-benefit-cwb/how-much-you-can-get.html',
    pwc: 'https://taxsummaries.pwc.com/canada/individual/taxes-on-personal-income',
    pwcOther: 'https://taxsummaries.pwc.com/canada/corporate/other-taxes',
    credits: 'https://assets.kpmg.com/content/dam/kpmgsites/ca/pdf/services/tax/personal-tables/ca-federal-and-provincial-territorial-non-refundable-tax-credit-rates-and-amounts-2026.pdf.coredownload.inline.pdf',
    qcParam: 'https://cdn-contenu.quebec.ca/cdn-contenu/adm/min/finances/publications-adm/parametres/AUTEN_IncomeTax2026.pdf',
    cwbProv: 'https://www.taxtips.ca/filing/canada-workers-benefit/cwb-2025.htm',
    line22200: 'https://www.canada.ca/line-22200',
    cgeb: 'https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-groceries-essentials-benefit/how-much/payments-chart.html',
    provBen: 'https://www.canada.ca/en/revenue-agency/services/child-family-benefits/provincial-territorial-programs.html',
    qcBen: 'https://cffp.recherche.usherbrooke.ca/outils-ressources/guide-mesures-fiscales/credit-impot-remboursable-prime-travail/',
    qcShelter: 'https://www.revenuquebec.ca/fr/citoyens/votre-situation/faible-revenu/programme-allocation-logement/admissibilite-programme-allocation-logement/',
    mbAssist: 'https://gov.mb.ca/fs/eia/non_rentassist_facts.html',
    bcRent: 'https://www2.gov.bc.ca/gov/content/taxes/income-taxes/personal/credits/renters-tax-credit',
    socialON: 'https://www.ontario.ca/document/ontario-works-policy-directives/53-earnings-exemptions',
    socialBC: 'https://www2.gov.bc.ca/gov/content/governments/policies-for-government/bcea-policy-and-procedure-manual/bc-employment-and-assistance-rate-tables/income-assistance-rate-table',
    socialQC: 'https://www.quebec.ca/en/family-and-support-for-individuals/social-assistance-programs-financial-assistance/benefit-amounts-and-payment-dates/regular-benefit-amounts/social-assistance-program-benefit-amounts',
    rents: 'https://www.cmhc-schl.gc.ca/professionals/housing-markets-data-and-research/market-reports/rental-market-reports-major-centres',
    pay: DOC_PAY,
    minWage: 'https://minwage-salairemin.service.canada.ca/en/general.html',
    lfs: 'https://www150.statcan.gc.ca/n1/daily-quotidien/261204/dq261204a-eng.htm',
  };

  // Filled by parseCommunes: rules by province code.
  let PROV = {};
  // The rules arrive after the first render: reading this makes the page compute again.
  const loaded = Vue.ref(0);

  const slices = (x, br) => {
    const out = [];
    br.forEach(([lo, r], i) => {
      const hi = i + 1 < br.length ? br[i + 1][0] : INF;
      if (x > lo) out.push({ from: lo, to: Math.min(x, hi), r, amt: (Math.min(x, hi) - lo) * r });
    });
    return out;
  };
  const sum = sl => sl.reduce((a, b) => a + b.amt, 0);
  const clamp01 = v => Math.min(1, Math.max(0, v));

  const fedBpa = ni => { const b = P.fed.bpa; return b.max - (b.max - b.min) * clamp01((ni - b.from) / (b.to - b.from)); };

  function ohp(a) {
    if (a <= 20000) return 0;
    if (a <= 36000) return Math.min(300, .06 * (a - 20000));
    if (a <= 48000) return Math.min(450, 300 + .06 * (a - 36000));
    if (a <= 72000) return Math.min(600, 450 + .25 * (a - 48000));
    if (a <= 200000) return Math.min(750, 600 + .25 * (a - 72000));
    return Math.min(900, 750 + .25 * (a - 200000));
  }

  // CPP/QPP, EI, QPIP and Quebec's health contribution. kind: undefined employee, 'gov' MP or minister (no EI), 'se' self-employed (both pension shares).
  // cBase gives a tax credit, cAdd is deducted from income.
  function contrib(G, qc, kind) {
    const c = P.cpp, rate = qc ? P.qpp.rate : c.rate, base = qc ? P.qpp.base : c.base, se = kind === 'se';
    const c1 = rate * Math.max(0, Math.min(G, c.ympe) - c.ex);
    const c2 = c.rate2 * Math.max(0, Math.min(G, c.yampe) - c.ympe);
    const cBase = c1 * base / rate, extra = c1 - cBase + c2;
    if (se) {
      const h = P.hsf, qpip = qc ? Math.min(G, P.qpip.max) * P.qpip.se : 0, qDed = qpip * P.qpip.seDed;
      const hsf = qc ? Math.min(h.max, Math.min(h.cap1, h.rate * Math.max(0, G - h.from)) + h.rate * Math.max(0, G - h.from2)) : 0;
      return { c1: 2 * c1, c2: 2 * c2, cBase, cAdd: cBase + 2 * extra + qDed, ei: 0, qpip, credIns: qpip - qDed, hsf, total: 2 * (c1 + c2) + qpip + hsf };
    }
    const ei = kind === 'gov' ? 0 : Math.min(G, P.ei.max) * (qc ? P.ei.qc : P.ei.rate);
    const qpip = qc ? Math.min(G, P.qpip.max) * P.qpip.ee : 0;
    return { c1, c2, cBase, cAdd: extra, ei, qpip, credIns: ei + qpip, hsf: 0, total: c1 + c2 + ei + qpip };
  }

  const qcTi = (G, ni) => { const d = PROV.QC.empDed; return Math.max(0, ni - Math.min(d.max, d.rate * G)); };

  // One person's income taxes. o: { spouseG, spouseNet, dep, kids, famNet, kind }.
  function person(G, code, o) {
    const pr = PROV[code] || { b: [[0, 0]], bpa: 0 }, qc = code === 'QC', job = o.kind === 'se' ? 0 : G;
    const k = contrib(G, qc, o.kind);
    const ptax = (pr.ptax || 0) / 100 * job;
    const ni = Math.max(0, G - k.cAdd);

    // Federal
    const bpaF = fedBpa(ni);
    const spF = o.spouseNet != null ? Math.max(0, bpaF - o.spouseNet) : 0;
    const depF = o.dep ? bpaF : 0;
    const credF = { bpa: bpaF, spouse: spF, dep: depF, cpp: k.cBase, ei: k.credIns, cea: Math.min(job, P.fed.cea) };
    const credFsum = Object.values(credF).reduce((a, b) => a + b, 0);
    const slF = slices(ni, P.fed.b), basicF = sum(slF);
    const t3 = Math.max(0, basicF - P.fed.b[0][1] * credFsum);
    const abate = qc ? P.fed.abate * t3 : 0;
    const fed = t3 - abate;

    // Provincial
    let pv;
    if (qc) {
      const ti = qcTi(G, ni), ed = ni - ti;
      const sp = o.spouseNet != null ? Math.max(0, pr.bpa - qcTi(o.spouseG, o.spouseNet)) : 0;
      const sl = slices(ti, pr.b), gross = sum(sl);
      const cred = pr.b[0][1] * (pr.bpa + sp);
      pv = { ti, ed, slices: sl, gross, bpa: pr.bpa, spouse: sp, dep: 0, cred, surtax: 0, red: 0, lift: 0, low: 0, ohp: 0, tax: Math.max(0, gross - cred) };
    } else {
      const low = pr.b[0][1];
      let bpa = pr.bpaFed ? fedBpa(ni) : pr.bpa;
      if (pr.bpaPhase) bpa *= 1 - clamp01((ni - pr.bpaPhase[0]) / (pr.bpaPhase[1] - pr.bpaPhase[0]));
      const [spMax, spFree] = P.spouse[code] || [bpa, 0];
      const sp = o.spouseNet != null ? Math.min(spMax, Math.max(0, spMax + spFree - o.spouseNet)) : 0, dep = o.dep ? spMax : 0;
      const F = P.ftb, ftb = code === 'MB' ? Math.max(0, F.self + (sp || dep ? F.sp : 0) + F.kid * ((o.kids || 0) - (dep ? 1 : 0)) - F.rate * ni) : 0;
      const base = bpa + sp + dep + ftb + k.cBase + k.credIns + (pr.cea ? Math.min(job, pr.cea) : 0);
      let cred = low * base;
      if (pr.supp) cred += Math.max(0, (cred - pr.supp.floor) * pr.supp.rate);
      const sl = slices(ni, pr.b), gross = sum(sl);
      const t4 = Math.max(0, gross - cred);
      let surtax = 0, red = 0, lift = 0, oh = 0;
      if (pr.surtax) surtax = pr.surtax.reduce((a, [th, r]) => a + r * Math.max(0, t4 - th), 0);
      if (pr.otr) red = Math.max(0, Math.min(t4 + surtax, 2 * (pr.otr.base + pr.otr.kid * (o.kids || 0)) - (t4 + surtax)));
      if (pr.red) red = Math.min(t4, Math.max(0, pr.red.max - pr.red.rate * Math.max(0, ni - pr.red.from)));
      if (code === 'ON') {
        const L = P.lift, cut = Math.max(L.out * Math.max(0, ni - L.from), o.famNet != null ? L.out * Math.max(0, o.famNet - L.fromF) : 0);
        lift = Math.min(t4 + surtax - red, Math.max(0, Math.min(L.max, L.rate * job) - cut));
        oh = pr.ohp ? ohp(ni) : 0;
      }
      pv = { ti: ni, slices: sl, gross, bpa, spouse: sp, dep, cred, t4, surtax, red, lift, low: 0, ohp: oh, tax: t4 + surtax - red - lift + oh };
    }
    return { G, k, ptax, ni, fed: { slices: slF, basic: basicF, cred: credF, credSum: credFsum, t3, abate, tax: fed }, pv };
  }

  function ccb(afni, kids, u6) {
    if (!kids) return 0;
    const c = P.ccb, n = Math.min(4, kids) - 1;
    const max = Math.min(u6, kids) * c.u6 + (kids - Math.min(u6, kids)) * c.o6;
    const cut = afni <= c.t1 ? 0 : afni <= c.t2 ? c.r1[n] * (afni - c.t1) : c.base2[n] + c.r2[n] * (afni - c.t2);
    return Math.max(0, max - cut);
  }

  function cwbRules(code, couple, kids) {
    const c = P.cwb[code] || P.cwb.std, k = code !== 'QC' ? (couple || kids ? 'f' : 's') : couple ? (kids ? 'k' : 'f') : kids ? 'p' : 's';
    return { min: c.min[k], rate: c.rate[k], max: c.max[k], from: c.from[k], out: c.out[k] };
  }
  const cwbAdj = nets => nets.reduce((a, b) => a + b, 0) - (nets.length > 1 ? Math.min(P.cwb.sec, ...nets) : 0);
  function cwb(wages, nets, c) {
    const adj = cwbAdj(nets), inn = Math.min(c.max, c.rate * Math.max(0, wages.reduce((a, b) => a + b, 0) - c.min));
    return { v: Math.max(0, inn - c.out * Math.max(0, adj - c.from)), max: c.max, from: c.from, adj };
  }

  // Low-income reduction of the Atlantic provinces: one amount per family, off the higher earner's tax first.
  function lowRed(ps, hiIdx, code, couple, kids, famNet) {
    const L = P.low[code];
    if (!L) return;
    const fam = couple || kids > 0;
    let left = Math.max(0, L.self + (fam ? L.sp : 0) + L.kid * (couple ? kids : Math.max(0, kids - 1)) - L.rate * Math.max(0, famNet - (fam ? L.fromF : L.from)));
    for (const p of [ps[hiIdx], ...ps.filter((_, i) => i !== hiIdx)]) {
      p.pv.low = Math.min(left, p.pv.tax);
      p.pv.tax -= p.pv.low;
      left -= p.pv.low;
    }
  }

  const shrink = (max, a, from, out) => Math.max(0, max - out * Math.max(0, a - from));
  const nth = (list, n) => { let v = 0; for (let i = 0; i < n; i++) v += list[Math.min(i, list.length - 1)]; return v; };
  const nthTotal = (list, n) => n ? list[Math.min(n, 4) - 1] + Math.max(0, n - 4) * list[4] : 0;
  const cgebMax = (couple, kids) => P.cgeb.adult * (couple || kids ? 2 : 1) + P.cgeb.kid * (couple ? kids : Math.max(1, kids));
  const shelterCap = (couple, kids) => kids >= (couple ? 2 : 3) ? P.shelter.many : P.shelter.few;
  const assistCap = (couple, kids) => { const c = P.assist, n = (couple ? 2 : 1) + kids; return n > 4 ? c.big : kids ? c.family : couple ? c.two : c.single; };
  const nlKid = kids => nth(P.kid.NL.max, kids);
  const trillium = (couple, kids, rent) => {
    const c = P.credit.ON, cost = c.share * 12 * P.rent[rent];
    return { sales: c.each * ((couple ? 2 : 1) + kids), home: Math.min(cost, c.energy) + Math.min(cost, Math.min(c.taxMax, c.tax * cost) + c.add), from: c.from[couple || kids ? 'f' : 's'] };
  };

  function childBenefit(code, a, earned, couple, kids, u6) {
    const c = P.kid[code], i = Math.min(kids, 4) - 1, i2 = Math.min(kids, 2) - 1;
    if (!c || !kids) return 0;
    if (code === 'ON') return shrink(c.each * kids, a, c.from, c.out);
    if (code === 'AB') return shrink(c.base[i], a, c.from, c.out[i]) + shrink(Math.min(c.work[i], c.inn * Math.max(0, earned - c.min)), a, c.from2, c.out2[i]);
    if (code === 'BC') return shrink(Math.max(nth(c.floor, kids), shrink(nth(c.max, kids) + (couple ? 0 : c.lone), Math.min(a, c.from2), c.from, c.out)), a, c.from2, c.out);
    if (code === 'QC') return Math.max(c.floor * kids + (couple ? 0 : c.loneFloor), shrink(c.max * kids + (couple ? 0 : c.lone), a, c.from[couple ? 'f' : 's'], c.out));
    if (code === 'NS') return a <= c.half ? c.each * kids : a <= c.end ? c.each * (1 + kids) / 2 : 0;
    if (code === 'PE') return a < c.half ? c.each * kids : a <= c.end ? c.less * kids : 0;
    if (code === 'NL') { const v = nlKid(kids) * clamp01((c.end - a) / (c.end - c.from)); return v + (v >= 1 ? c.food * u6 : 0); }
    if (code === 'NB') return shrink(c.each * kids, a, c.from, c.out[i2]) + shrink(Math.min(c.work, c.inn * Math.max(0, earned - c.min)), a, c.from2, c.out2) + (a <= c.from ? c.school * (kids - u6) : 0);
    if (code === 'YT') return shrink(c.each * kids, a, c.from, c.out[i2]);
    return 12 * (nthTotal(c.u6, u6) + nthTotal(c.o6, kids - u6)) * clamp01((c.end - a) / (c.end - c.from));
  }

  function provCredit(code, a, couple, kids, rent) {
    const c = P.credit[code], fam = couple || kids > 0, adults = fam ? 2 : 1, rest = couple ? kids : Math.max(0, kids - 1);
    if (!c) return 0;
    if (code === 'ON') { const o = trillium(couple, kids, rent); return shrink(o.sales, a, o.from, c.out) + shrink(o.home, a, o.from, c.out2); }
    if (code === 'SK') return shrink(c.adult * adults + c.kid * Math.min(2, rest), a, c.from, c.full / (c.end - c.from));
    if (code === 'NL') return shrink(c.base + Math.min(c.more, c.inn * Math.max(0, a - c.min)) + (couple ? c.spouse : 0) + c.kid * kids, a, c.from, c.out);
    if (code === 'PE') return Math.max(c.floor, shrink(c[fam ? 'f' : 's'], a, c.from, c.out));
    return shrink(code === 'NB' ? c.adult * adults + c.kid * rest : c.home + (c.kid || 0) * kids, a, c.from, c.out);
  }

  // pays: each earner's monthly pay after contributions and income tax.
  function social(code, pays, couple, kids) {
    const c = P.social[code], who = couple ? 'f' : kids ? 'p' : 's', n = (couple ? 2 : 1) + kids, all = pays.reduce((a, b) => a + b, 0);
    if (!c) return 0;
    if (code === 'QC') {
      const k = couple ? 'f' : 's', over = Math.max(0, all - c.keep[k]), left = c[k] - over;
      return left >= 1 ? left + (1 - c.out) * over : 0;
    }
    const basic = c.basic[who], max = (Array.isArray(basic) ? basic[kids ? 1 : 0] : basic) + c.shelter[Math.min(n, c.shelter.length) - 1] + (c.more || 0) * Math.max(0, n - c.shelter.length);
    const over = code === 'ON' ? pays.reduce((a, b) => a + Math.max(0, b - c.keep), 0) : Math.max(0, all - (kids ? c.keepKids : c.keep));
    return Math.max(0, max - c.out * over);
  }

  // Yearly benefits of a household, apart from the Canada Child Benefit and the Workers Benefit.
  function benefits(ps, afni, s, couple) {
    const code = s.region, kids = s.children, qc = code === 'QC', g = P.cgeb, earned = ps.reduce((a, p) => a + p.G, 0);
    // Quebec's own programs use the net income of its own return.
    const a = qc ? ps.reduce((x, p) => x + p.pv.ti, 0) : afni, rent = 12 * P.rent[s.rent];
    const out = {
      cgeb: shrink(couple || kids ? cgebMax(couple, kids) : g.adult + Math.min(g.kid, g.inn * Math.max(0, afni - g.from)), afni, g.cut, g.out),
      child: childBenefit(code, a, earned, couple, kids, Math.min(s.under3 || 0, kids)),
      credit: provCredit(code, afni, couple, kids, s.rent),
      prime: 0, solid: 0, assist: 0, shelter: 0, social: 0,
    };
    if (qc) {
      const w = P.prime, k = primeKind(couple, kids), z = P.solid;
      out.prime = shrink(Math.min(w.max[k], w.rate[k] * Math.max(0, earned - w.min[k])), a, w.from[k], w.out);
      out.solid = shrink(z.adult * (couple ? 2 : 1) + (couple || kids ? 0 : z.alone) + z.home[couple ? 'f' : 's'] + z.kid * kids, a, z.from, z.out);
      const tier = s.rentAsk && kids && P.shelter.tiers.find(([share]) => rent >= share * a);
      if (tier) out.shelter = shrink(12 * tier[1], a, shelterCap(couple, kids), 1);
    }
    if (code === 'MB' && s.rentAsk) out.assist = P.assist.share * Math.max(0, assistCap(couple, kids) - afni);
    if (s.social) out.social = 12 * social(code, ps.map(p => Math.max(0, p.G - p.k.total - p.ptax - p.fed.tax - p.pv.tax) / 12), couple, kids);
    out.total = Object.values(out).reduce((x, y) => x + y, 0);
    return out;
  }
  const primeKind = (couple, kids) => couple ? (kids ? 'k' : 'f') : kids ? 'p' : 's';

  // kind applies to the first wage only: the partner is always an employee.
  function household(wages, s, couple, kind) {
    const code = s.region, kids = s.children, qc = code === 'QC';
    const hiIdx = wages.length > 1 && wages[1] > wages[0] ? 1 : 0;
    const pre = wages.map((G, i) => Math.max(0, G - contrib(G, qc, i ? undefined : kind).cAdd));
    const famNet = couple ? pre[0] + pre[1] : null;
    const ps = wages.map((G, i) => person(G, code, {
      spouseG: couple ? wages[1 - i] : 0,
      spouseNet: couple && i === hiIdx ? pre[1 - i] : null,
      dep: !couple && kids > 0,
      kids: i === hiIdx ? kids : 0,
      famNet, kind: i ? undefined : kind,
    }));
    const nets = ps.map(p => p.ni);
    const afni = nets.reduce((a, b) => a + b, 0);
    lowRed(ps, hiIdx, code, couple, kids, afni);
    const b = ccb(afni, kids, Math.min(s.under3 || 0, kids));
    const w = s.pa && s.regime !== 'minister' ? cwb(wages, nets, cwbRules(code, couple, kids)) : { v: 0, max: 0, from: 0, adj: afni };
    const ben = s.pa && s.regime !== 'minister' ? benefits(ps, afni, s, couple) : null;
    return { ps, afni, ccb: b, cwb: w, ben, fed: ps.reduce((a, p) => a + p.fed.tax, 0), prov: ps.reduce((a, p) => a + p.pv.tax, 0) };
  }

  function incomeTaxes(G, s, env, kind) {
    const couple = s.household === 'joint', pG = couple ? env.partner : 0;
    const hh = household(couple ? [G, pG] : [G], s, couple, kind);
    const wo = household(couple ? [0, pG] : [0], s, couple, kind);
    return {
      hh, wo, me: hh.ps[0],
      fed: hh.fed - wo.fed,
      prov: hh.prov - wo.prov,
      cwb: -(hh.cwb.v - wo.cwb.v),
      ccb: wo.ccb - hh.ccb,
      // Without another pay in the home, help you would get for not working isn't something the job takes away.
      ben: hh.ben ? (pG ? wo.ben.total : 0) - hh.ben.total : 0,
    };
  }

  function finish(s, r) {
    const vatShare = s.vatRate / (100 + s.vatRate);
    r.vatShare = vatShare;
    r.parts.vat = s.vat ? Math.max(0, r.net) * vatShare : 0;
    return r;
  }

  function employer(G, s) {
    const pr = PROV[s.region] || {}, qc = s.region === 'QC', k = contrib(G, qc);
    const ei = Math.min(G, P.ei.max) * (qc ? P.ei.qc : P.ei.rate) * P.ei.er;
    const qpip = qc ? Math.min(G, P.qpip.max) * P.qpip.er : 0;
    const large = s.size !== 'small';
    const ehtRate = (large ? pr.eht : pr.ehtS) || 0;
    const eht = ehtRate / 100 * G;
    const cnt = pr.cnt ? pr.cnt / 100 * Math.min(G, P.qpip.max) : 0;
    const wsdrf = pr.wsdrf && large ? pr.wsdrf / 100 * G : 0;
    const cpp = k.c1 + k.c2;
    return { cpp, ei, qpip, eht, ehtRate, cnt, wsdrf, payroll: eht + cnt + wsdrf, total: cpp + ei + qpip + eht + cnt + wsdrf };
  }

  // Members of Parliament and ministers: employment income with CPP/QPP; no EI; the federal Crown pays no provincial payroll tax.
  function computeMinister(G, s, env, role = s.minRole) {
    const tax = incomeTaxes(G, { ...s, regime: 'minister' }, env, 'gov');
    const k = tax.me.k, ptax = tax.me.ptax;
    const er = k.c1 + k.c2;
    const net = G - k.total - ptax - tax.fed - tax.prov - tax.ccb;
    return finish(s, { G, cost: G + er, net, tax, k, ptax, emp: { cpp: er, ei: 0, qpip: 0, eht: 0, cnt: 0, wsdrf: 0, payroll: 0, total: er }, role, regime: 'minister',
      parts: { er, sf: 0, ee: k.total, sp: ptax, fed: tax.fed, prov: tax.prov, cwb: 0, ccb: tax.ccb, ben: 0 } });
  }

  function computeFreelance(G, s, env) {
    const tax = incomeTaxes(G, s, env, 'se'), k = tax.me.k;
    const net = G - k.total - tax.fed - tax.prov - tax.cwb - tax.ccb - tax.ben;
    return finish(s, { G, m: G / 12, cost: G, net, tax, k, ptax: 0, regime: 'freelance',
      parts: { er: 0, sf: k.total, ee: 0, sp: 0, fed: tax.fed, prov: tax.prov, cwb: tax.cwb, ccb: tax.ccb, ben: tax.ben } });
  }

  function compute(G, s, env) {
    loaded.value;
    if (s.regime === 'freelance') return computeFreelance(G, s, env);
    if (s.regime === 'minister') return computeMinister(G, s, env);
    const tax = incomeTaxes(G, s, env);
    const k = tax.me.k, ptax = tax.me.ptax, emp = employer(G, s);
    const net = G - k.total - ptax - tax.fed - tax.prov - tax.cwb - tax.ccb - tax.ben;
    return finish(s, { G, m: G / s.factor, cost: G + emp.total, net, tax, k, ptax, emp,
      parts: { er: emp.total, sf: 0, ee: k.total, sp: ptax, fed: tax.fed, prov: tax.prov, cwb: tax.cwb, ccb: tax.ccb, ben: tax.ben } });
  }

  const COMP_KEYS = ['er', 'sf', 'ee', 'sp', 'fed', 'prov', 'cwb', 'ccb', 'ben', 'vat'];
  const COMP_COLORS = { er: 'var(--k-er)', sf: 'var(--k-ee)', ee: 'var(--k-ee)', sp: 'var(--k-vm)', fed: 'var(--k-fed)', prov: 'var(--k-reg)', cwb: 'var(--k-pa)', ccb: 'var(--k-csg)', ben: 'var(--k-com)', vat: 'var(--k-vat)' };
  const ROW_DEFS = [
    { key: 'full', color: 'var(--c-full)', set: COMP_KEYS, base: 'cost' },
    { key: 'work', color: 'var(--c-work)', set: ['er', 'sf', 'ee', 'sp', 'fed', 'prov', 'cwb', 'ccb', 'ben'], base: 'cost' },
    { key: 'employee', color: 'var(--c-emp)', set: ['ee', 'sp', 'fed', 'prov', 'cwb', 'ccb', 'ben'], base: 'G' },
  ];
  const BASE_TIP = { cost: 'cost', G: 'gross' };

  const rate = v => num(v, Math.min(3, (String(v).split('.')[1] || '').length)) + '%';
  // The benefits a household gets, each under its own name.
  const benRows = (b, code) => ['cgeb', 'child', 'credit', 'prime', 'solid', 'shelter', 'assist', 'social'].filter(k => b[k] > .5)
    .map(k => [t(k === 'child' || k === 'credit' || k === 'social' ? `ben.${k}.${code}` : 'ben.' + k), b[k]]);
  const benSrc = s => ['cgeb', 'provBen', ...(s.region === 'QC' ? ['qcParam', 'qcBen'] : []), ...(s.region === 'BC' ? ['bcRent'] : []),
    ...(s.rentAsk && s.region === 'MB' ? ['mbAssist'] : []), ...(s.rentAsk && s.region === 'QC' && s.children ? ['qcShelter'] : []), ...(s.social && P.social[s.region] ? ['social' + s.region] : [])];
  const prName = code => code ? t('prov.' + code) : t('noProv');

  function tips(x) {
    const s = x.s;
    const row = (label, v) => `<tr><td>${label}</td><td>${eur(v)}</td></tr>`;
    const tot = (label, v) => `<tr class="t"><td>${label}</td><td>${eur(v)}</td></tr>`;
    const brRows = sl => sl.filter(b => b.r > 0).map(b => row(`${eur(b.from)} – ${eur(b.to)} × ${pct(b.r, b.r * 1e4 % 100 ? 2 : 0)}`, b.amt)).join('');
    const yours = (h, w, f, label) => s.household === 'joint'
      ? `${tot(t('tip.hhWith'), f(h))}${row('− ' + t('tip.hhWithout'), -f(w))}${tot(label || t('tip.yours'), f(h) - f(w))}` : '';
    const qc = () => s.region === 'QC';
    const own = s.regime === 'freelance' ? 'f.' : '';
    const contribRows = k => `${row(t(own + (qc() ? 'bd.qpp' : 'bd.cpp')), k.c1)}${k.c2 ? row(t(own + (qc() ? 'bd.qpp2' : 'bd.cpp2')), k.c2) : ''}${k.ei ? row(t('bd.ei'), k.ei) : ''}${k.qpip ? row(t('bd.qpip'), k.qpip) : ''}`;
    const ministerTips = {
      gross: () => `<h4>${t('bd.minGross')}</h4><p>${t('tip.minGross')}</p>${sources('pay')}`,
      cost: () => `<h4>${t('bd.stateCost')}</h4><p>${t('tip.stateCost')}</p>`,
      er: r => `<h4>${t('bd.minEr')}</h4><p>${t('tip.minEr')}</p>${r ? `<table>${row(t(qc() ? 'bd.qpp' : 'bd.cpp'), r.parts.er)}${tot(t('total'), r.parts.er)}</table>` : ''}${sources('t4127')}`,
      ee: r => `<h4>${t('bd.minEe')}</h4><p>${t('tip.minEe')}</p>${r ? `<table>${contribRows(r.k)}${tot(t('youPay'), r.parts.ee)}</table>` : ''}${sources('t4127')}`,
      cwb: () => `<h4>${t('comp.cwb')}</h4><p>${t('tip.minCwb')}</p>`,
    };
    const tipBuilders = {
      ministerRules: () => `<h4>${t('ministerOn')}</h4><p>${t('tip.ministerRules')}</p>${sources('pay')}`,
      factor12: () => `<h4>${t('tip.monthsPaid', 12)}</h4><p>${t('tip.f12')}</p>`,
      joint: () => `<h4>${t('tip.jointH')}</h4><p>${t('tip.joint')}</p>${sources('index', 'ccb')}`,
      paToggle: () => `<h4>${t('includePa')}</h4><p>${t('tip.paToggle')}</p>${sources('cwb', 'cgeb', 'provBen')}`,
      rent: () => `<h4>${t('rentLevel')}</h4><p>${t('tip.rent', eur(P.rent[s.rent]))}</p>${sources('rents')}`,
      rentAsk: () => `<h4>${t('opt.rentAsk')}</h4><p>${t(qc() ? 'tip.rentAskQc' : 'tip.rentAskMb')}</p>${sources(qc() ? 'qcShelter' : 'mbAssist')}`,
      social: () => `<h4>${t('opt.social')}</h4><p>${t('tip.social')}</p>${P.social[s.region] ? sources('social' + s.region) : ''}`,
      ben: r => {
        const h = r && r.tax.hh.ben, wo = h && s.household === 'joint' && x.env().partner > 0 && r.tax.wo.ben;
        return `<h4>${t('comp.ben')}</h4><p>${t('tip.ben')}</p>${h ? `<table>${benRows(h, s.region).map(([l, v]) => row(l, v)).join('')}
          ${tot(t('tip.hhWith'), h.total)}${wo ? `${row('− ' + t('tip.hhWithout'), -wo.total)}${tot(t('tip.yours'), h.total - wo.total)}` : ''}</table>` : ''}<p class="m">${t('tip.benM')}</p>${sources(...benSrc(s))}`;
      },
      size: () => `<h4>${t('employerSize')}</h4><p>${t('tip.size')}</p>${sources('pwcOther')}`,
      gross: r => `<h4>${t('bd.gross')}</h4><p>${r && r.m ? t('tip.grossCalc', eur2(r.m), s.factor, eur(r.G)) : ''} ${t('tip.gross')}</p>`,
      cost: r => {
        if (!r) return `<h4>${t('tip.costH')}</h4><p>${t('tip.costShort')}</p>`;
        return `<h4>${t('bd.cost')}</h4><table>${row(t('bd.gross'), r.G)}${row(t('comp.er'), r.parts.er)}${tot(t('tip.costH'), r.cost)}</table><p class="m">${t('tip.costM')}</p>`;
      },
      er: r => {
        const e = r && r.emp;
        return `<h4>${t('comp.er')}</h4><p>${t('tip.er')}</p>${e ? `<table>
          ${row(t(qc() ? 'bd.qpp' : 'bd.cpp') + ' + ' + t(qc() ? 'bd.qpp2' : 'bd.cpp2'), e.cpp)}
          ${row(`${t('bd.ei')} × 1.4`, e.ei)}
          ${e.qpip ? row(t('bd.qpip'), e.qpip) : ''}
          ${e.eht ? row(`${t(qc() ? 'bd.fss' : 'bd.eht')} ${rate(e.ehtRate)}`, e.eht) : ''}
          ${e.cnt ? row(t('bd.cnt'), e.cnt) : ''}
          ${e.wsdrf ? row(t('bd.wsdrf'), e.wsdrf) : ''}
          ${tot(`${t('total')} ${pct(e.total / r.G, 2)}`, e.total)}</table>` : ''}<p class="m">${t('tip.erM')}</p>${sources('t4127', 'pwcOther')}`;
      },
      eht: () => `<h4>${t(qc() ? 'bd.fss' : 'bd.eht')}</h4><p>${t('tip.eht')}</p>${sources('pwcOther')}`,
      ee: r => `<h4>${t('comp.ee')}</h4><p>${t(qc() ? 'tip.eeQc' : 'tip.ee')}</p>${r ? `<table>${contribRows(r.k)}${tot(t('youPay'), r.parts.ee)}</table>` : ''}${sources('t4127')}`,
      cpp: r => tipBuilders.ee(r),
      ei: r => tipBuilders.ee(r),
      sp: r => `<h4>${t('comp.sp')}</h4><p>${t('tip.sp')}</p>${r && r.ptax ? `<p>2% × ${eur(r.G)} = <b>${eur(r.ptax)}</b></p>` : ''}${sources('pwcOther')}`,
      taxable: r => `<h4>${t('bd.taxable')}</h4><p>${t('tip.taxable')}</p>${r ? `<p>${eur(r.G)} − ${eur(r.k.cAdd)} = <b>${eur(r.tax.me.ni)}</b></p>` : ''}${sources(s.regime === 'freelance' ? 'line22200' : 't4127')}`,
      fed: r => {
        if (!r) return `<h4>${t('comp.fed')}</h4><p>${t('tip.fedShort')}</p>${sources('t4127')}`;
        const f = r.tax.me.fed, c = f.cred;
        return `<h4>${t('comp.fed')}</h4><table>
          ${row(t('bd.taxable'), r.tax.me.ni)}${brRows(f.slices)}
          ${row('− 14% × ' + t('tip.bpa') + ' ' + eur(c.bpa), -.14 * c.bpa)}
          ${c.spouse ? row('− 14% × ' + t('tip.spouseAmt'), -.14 * c.spouse) : ''}
          ${c.dep ? row('− 14% × ' + t('tip.depAmt'), -.14 * c.dep) : ''}
          ${row('− 14% × ' + t('tip.contribCred'), -.14 * (c.cpp + c.ei))}
          ${c.cea ? row('− 14% × ' + t('tip.cea'), -.14 * c.cea) : ''}
          ${f.abate ? row('− ' + t('tip.abate'), -f.abate) : ''}
          ${tot(t('comp.fed'), f.tax)}
          ${yours(r.tax.hh, r.tax.wo, h => h.fed)}</table><p class="m">${t('tip.fedM')}</p>${sources('t4127', 'index')}`;
      },
      prov: r => {
        if (!r) return `<h4>${t('comp.prov')}</h4><p>${t('tip.provShort')}</p>${sources('t4127', 't4127jul')}`;
        const v = r.tax.me.pv, low = (PROV[s.region] || { b: [[0, 0]] }).b[0][1];
        return `<h4>${t('comp.prov')} · ${esc(prName(s.region))}</h4><table>
          ${v.ed ? row('− ' + t('tip.qcEd'), -v.ed) : ''}
          ${row(t(qc() ? 'tip.qcTaxable' : 'bd.taxable'), v.ti)}${brRows(v.slices)}
          ${row(`− ${pct(low, 2)} × ${t(qc() ? 'tip.bpa' : 'tip.provCred')}`, -v.cred)}
          ${v.surtax ? row('+ ' + t('bd.surtax'), v.surtax) : ''}
          ${v.red ? row('− ' + t(s.region === 'ON' ? 'bd.otr' : 'bd.bcRed'), -v.red) : ''}
          ${v.low ? row('− ' + t('bd.low'), -v.low) : ''}
          ${v.lift ? row('− ' + t('bd.lift'), -v.lift) : ''}
          ${v.ohp ? row('+ ' + t('bd.ohp'), v.ohp) : ''}
          ${tot(t('comp.prov'), v.tax)}
          ${yours(r.tax.hh, r.tax.wo, h => h.prov)}</table><p class="m">${t(qc() ? 'tip.provQcM' : 'tip.provM')}</p>${sources('t4127', 't4127jul', qc() ? 'qcParam' : 'credits')}`;
      },
      surtax: () => `<h4>${t('bd.surtax')}</h4><p>${t('tip.surtax')}</p>${sources('t4127')}`,
      ohp: () => `<h4>${t('bd.ohp')}</h4><p>${t('tip.ohp')}</p>${sources('t4127')}`,
      cwb: r => {
        const h = r && r.tax.hh, w = cwbRules(s.region, s.household === 'joint', s.children), pc = v => vr(v * 100) + '%';
        return `<h4>${t('comp.cwb')}</h4><p>${t('tip.cwb', eur(w.min), pc(w.rate), eur(w.max), eur(w.from), pc(w.out), s.household === 'joint' && eur(P.cwb.sec))}</p>${h ? `<table>${row(t('tip.cwbHh'), h.cwb.v)}${yours(r.tax.hh, r.tax.wo, z => z.cwb.v)}</table>` : ''}<p class="m">${t('tip.cwbM')}</p>${sources('index', ...(P.cwb[s.region] ? ['cwbProv'] : []))}`;
      },
      ccb: r => {
        const h = r && r.tax;
        return `<h4>${t('comp.ccb')}</h4><p>${t('tip.ccb')}</p>${h && s.children ? `<table>
          ${row(t('tip.ccbWo'), h.wo.ccb)}${row(t('tip.ccbWith'), h.hh.ccb)}${tot(t('ccbLostShort'), h.ccb)}</table>` : ''}<p class="m">${t('tip.ccbM')}</p>${sources('ccb')}`;
      },
      vat: r => `<h4>${t('tip.vatH')}</h4>
        <p>${t('tip.vat1', vr(s.vatRate) + '%', eur(100), eur(100 + s.vatRate, 2), eur(s.vatRate, 2))}</p>
        <p>${t('tip.vat2', vr(s.vatRate), vr(100 + s.vatRate), pct(x.vatShare(), 2))}</p>
        ${r ? `<p>${t('tip.vat3', eur(r.net), pct(x.vatShare(), 2), eur(r.parts.vat))}</p>` : ''}
        <p class="m">${t('tip.vatM')}</p>${sources('pwcOther')}`,
      net: r => `<h4>${t('bd.net')}</h4><p>${t('tip.net', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('yourNetPay')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? t('tip.yoursCalc', eur(r.net - r.parts.vat), pct((r.net - r.parts.vat) / r.cost)) : ''}</p>`,
    };
    const cost = () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`;
    const freelanceTips = {
      cost, gross: cost,
      sf: r => `<h4>${t('comp.sf')}</h4><p>${t(qc() ? 'tip.sfQc' : 'tip.sf')}</p>${r ? `<table>${contribRows(r.k)}${r.k.hsf ? row(t('bd.hsf'), r.k.hsf) : ''}${tot(t('youPay'), r.parts.sf)}</table>` : ''}${sources('t4127', ...(qc() ? ['qcParam'] : []))}`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('f.yourNetPay')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? ` <b>${eur(r.net - r.parts.vat)}</b> (${pct((r.net - r.parts.vat) / r.cost)})` : ''}</p>`,
    };
    return { tipBuilders, ministerTips, freelanceTips };
  }

  function breakdown(r, x) {
    const p = r.parts, min = r.regime === 'minister', e = r.emp, k = r.k, qc = x.s.region === 'QC', fl = r.regime === 'freelance';
    const L = [{ op: '', k: 'gross', label: t(fl ? 'f.basis.gross' : min ? 'bd.minGross' : 'bd.gross'), v: r.G }];
    if (!fl) L.push({ op: '+', k: 'er', label: t(qc ? 'bd.erQpp' : 'bd.erCpp'), v: e.cpp, tax: e.cpp, cls: 'sub' });
    if (!fl && e.ei) L.push({ op: '+', k: 'er', label: t('bd.erEi'), v: e.ei, tax: e.ei, cls: 'sub' });
    if (!fl && e.qpip) L.push({ op: '+', k: 'er', label: t('bd.erQpip'), v: e.qpip, tax: e.qpip, cls: 'sub' });
    if (!fl && e.payroll > .5) L.push({ op: '+', k: 'eht', label: t(qc ? 'bd.fssAll' : 'bd.eht'), v: e.payroll, tax: e.payroll, cls: 'sub' });
    if (!fl) L.push(
      { op: '=', k: 'cost', label: t(min ? 'bd.stateCost' : 'bd.cost'), v: r.cost, cls: 'tot' },
      { op: '', k: 'gross', label: t(min ? 'bd.minGross' : 'bd.gross'), v: r.G },
    );
    L.push(
      { op: '−', k: fl ? 'sf' : 'cpp', label: t(qc ? 'bd.qppAll' : 'bd.cppAll'), v: k.c1 + k.c2, tax: k.c1 + k.c2 },
    );
    if (k.ei) L.push({ op: '−', k: 'ei', label: t('bd.ei'), v: k.ei, tax: k.ei });
    if (k.qpip) L.push({ op: '−', k: fl ? 'sf' : 'ee', label: t('bd.qpip'), v: k.qpip, tax: k.qpip });
    if (k.hsf > .5) L.push({ op: '−', k: 'sf', label: t('bd.hsf'), v: k.hsf, tax: k.hsf });
    if (p.sp > .5) L.push({ op: '−', k: 'sp', label: t('comp.sp'), v: p.sp, tax: p.sp });
    L.push(
      { op: '', k: 'taxable', label: t('bd.taxable'), v: r.tax.me.ni, cls: 'sub' },
      { op: '−', k: 'fed', label: t('comp.fed'), v: p.fed, tax: p.fed },
      { op: '−', k: 'prov', label: `${t('comp.prov')} (${prName(x.s.region)})`, v: p.prov, tax: p.prov },
    );
    if (r.tax.me.pv.ohp > .5) L.push({ op: '', k: 'ohp', label: t('bd.ohpIncl'), v: r.tax.me.pv.ohp, cls: 'sub' });
    if (Math.abs(p.cwb) > .5) L.push({ op: p.cwb < 0 ? '+' : '−', k: 'cwb', label: t(p.cwb < 0 ? 'comp.cwb' : 'cwbLostShort'), v: Math.abs(p.cwb), tax: p.cwb });
    if (Math.abs(p.ccb) > .5) L.push({ op: p.ccb < 0 ? '+' : '−', k: 'ccb', label: t(p.ccb < 0 ? 'ccbGained' : 'ccbLostShort'), v: Math.abs(p.ccb), tax: p.ccb });
    if (Math.abs(p.ben) > .5) L.push({ op: p.ben < 0 ? '+' : '−', k: 'ben', label: t(p.ben < 0 ? 'comp.ben' : 'benLostShort'), v: Math.abs(p.ben), tax: p.ben });
    L.push({ op: '=', k: 'net', label: t(fl ? 'f.yourNetSalary' : 'bd.net'), v: r.net, cls: 'tot' });
    return L;
  }

  // Thresholds are on net income (after deductions), the bands on monthly gross: firstMonthly converts.
  function zones(x) {
    loaded.value;
    const s = x.s, code = s.region, pr = PROV[code];
    if (!pr) return [];
    const se = s.regime === 'freelance', kind = se ? 'se' : undefined, couple = s.household === 'joint', kids = s.children, qc = code === 'QC';
    const pG = couple ? x.env().partner : 0, pN = Math.max(0, pG - contrib(pG, qc).cAdd);
    const hh = m => household(couple ? [m * x.months(), pG] : [m * x.months()], s, couple, kind);
    const at = test => x.firstMonthly(test) ?? 0, ni = v => at(m => hh(m).ps[0].ni >= v), gross = v => v / x.months();
    const range = (k, m0, m1, args, kd = 'trap') => m1 > m0 && { k, kind: kd, band: [m0, m1], args };
    const point = (k, m, kd, args) => m > 0 && { k, kind: kd, band: [m, m], args };

    // Workers benefit
    const w = cwbRules(code, couple, kids), cwbEnd = w.from + w.max / w.out, gone = pN - (couple ? Math.min(P.cwb.sec, pN) : 0) >= cwbEnd;
    const adj = m => cwbAdj(hh(m).ps.map(p => p.ni));
    // Provincial breaks for low incomes: they first cancel the tax, then shrink.
    const own = m => { const v = hh(m).ps[0].pv; return v.tax - v.ohp; }, breaks = m => hh(m).ps.reduce((a, p) => a + p.pv.red + p.pv.lift + p.pv.low, 0);
    const has = pr.otr || pr.red || P.low[code], rest = breaks(1e5) + .5;
    const fades = has ? at(m => own(m) > .5 && (breaks(m + 1) < breaks(m) - 1e-6 || breaks(m) <= rest)) : 0, faded = at(m => m > fades && breaks(m) <= rest);
    // The lower earner of two has a break of their own, long before the household's fades.
    const mine = m => { const v = hh(m).ps[0].pv; return v.red + v.lift; }, ownEnd = pG && pr.otr ? x.firstMonthly(m => own(m) > .5 && mine(m) <= .5, 0, gross(pG) - 100) : 0;
    // Child benefit
    const c = P.ccb, n = Math.min(4, kids) - 1, young = Math.min(s.under3 || 0, kids);
    const full = young * c.u6 + (kids - young) * c.o6, last = kids ? c.t2 + (full - c.base2[n]) / c.r2[n] : 0;
    // Second federal and provincial brackets, one zone when they are close.
    const f = P.fed.b, f2 = f[1][0], p2 = pr.b[1][0], near = Math.abs(f2 - p2) < 12000;
    const f3 = f[2][0], p3 = pr.b.map(b => b[0]).find(v => v > f3 - 20000 && v < f3);
    const fedOn = at(m => hh(m).ps[0].fed.tax > 1), provOn = has ? fedOn : at(m => own(m) > 1), cwbFull = w.min + w.max / w.rate;
    const oh = v => pr.ohp && range(v === 48000 ? 'ohp' : v === 72000 ? 'ohp2' : 'ohp3', ni(v), ni(v + 600), [eur(ohp(v)), eur(ohp(v + 600))]);
    const place = prName(code);
    const pc = v => vr(Math.round(v * 1e4) / 100) + '%', ben = benZones();
    const soc = ben.find(z => z.k === 'social');
    // Partner's spousal amount: gone once my own net income reaches it, federal or provincial, whichever is higher.
    const spGone = Math.max(fedBpa(pN), qc ? pr.bpa : P.spouse[code] ? P.spouse[code][0] + P.spouse[code][1] : pr.bpaFed ? 0 : pr.bpa);

    function benZones() {
      if (!s.pa) return [];
      const inc = m => qc ? hh(m).ps.reduce((a, p) => a + p.pv.ti, 0) : hh(m).afni, fed = v => at(m => hh(m).afni >= v), own = v => at(m => inc(m) >= v);
      const cliff = (k, v, args) => { const m = at(y => inc(y) > v); return m > 1 && { k, kind: 'cliff', band: [m, m], args }; };
      const out = [], who = primeKind(couple, kids), g = P.cgeb, i = Math.min(kids, 4) - 1, i2 = Math.min(kids, 2) - 1, d = kids && P.kid[code], cr = P.credit[code];
      out.push(range('cgeb', fed(g.cut), fed(g.cut + cgebMax(couple, kids) / g.out), [pc(g.out), eur(g.cut), eur(cgebMax(couple, kids))]));
      const child = (from, to, cut, later) => out.push(range('child', own(from), own(to), [t('ben.child.' + code), pc(cut), eur(from), later || '']));
      const lost = (v, amt) => out.push(cliff('childCliff', v, [t('ben.child.' + code), eur(amt), eur(v)]));
      if (d) {
        if (code === 'ON') child(d.from, d.from + d.each * kids / d.out, d.out);
        if (code === 'AB') child(d.from, d.from2 + d.work[i] / d.out2[i], d.out[i], [eur(d.from2), pc(d.out2[i])]);
        if (code === 'BC') { const f = nth(d.floor, kids); child(d.from, d.from + (nth(d.max, kids) + (couple ? 0 : d.lone) - f) / d.out, d.out); child(d.from2, d.from2 + f / d.out, d.out); }
        if (code === 'QC') { const f = d.from[couple ? 'f' : 's']; child(f, f + ((d.max - d.floor) * kids + (couple ? 0 : d.lone - d.loneFloor)) / d.out, d.out); }
        if (code === 'NB') { child(d.from, d.from + d.each * kids / d.out[i2], d.out[i2]); if (kids > young) lost(d.from, d.school * (kids - young)); }
        if (code === 'YT') child(d.from, d.from + d.each * kids / d.out[i2], d.out[i2]);
        if (code === 'NT') child(d.from, d.end, 12 * (nthTotal(d.u6, young) + nthTotal(d.o6, kids - young)) / (d.end - d.from));
        if (code === 'NL') { child(d.from, d.end, nlKid(kids) / (d.end - d.from)); if (young) lost(d.end - (d.end - d.from) / nlKid(kids), d.food * young); }
        if (code === 'NS') { if (kids > 1) lost(d.half, d.each * (kids - 1) / 2); lost(d.end, d.each * (1 + kids) / 2); }
        if (code === 'PE') { lost(d.half, (d.each - d.less) * kids); lost(d.end, d.less * kids); }
      }
      const credit = (from, to, cut) => out.push(range('credit', own(from), own(to), [t('ben.credit.' + code), pc(cut), eur(from), code === 'ON']));
      if (code === 'ON') { const o = trillium(couple, kids, s.rent); credit(o.from, o.from + Math.min(o.sales / cr.out, o.home / cr.out2), cr.out + cr.out2); }
      if (code === 'NS') credit(cr.from, cr.from + (cr.home + cr.kid * kids) / cr.out, cr.out);
      if (code === 'NL') credit(cr.from, cr.from + (cr.base + cr.more + (couple ? cr.spouse : 0) + cr.kid * kids) / cr.out, cr.out);
      if (qc) {
        const w = P.prime, z = P.solid, full = benefits([{ G: 0, pv: { ti: 0 } }], 0, { ...s, social: false }, couple).solid;
        out.push(range('prime', own(w.from[who]), own(w.from[who] + w.max[who] / w.out), [pc(w.out), eur(w.max[who]), eur(w.from[who])]));
        out.push(range('solid', own(z.from), own(z.from + full / z.out), [pc(z.out), eur(z.from), eur(full)]));
        if (s.rentAsk && kids) {
          const cap = shelterCap(couple, kids), rent = 12 * P.rent[s.rent], tiers = P.shelter.tiers;
          tiers.forEach(([share, amt], j) => rent / share < cap && out.push(cliff('shelterStep', rent / share, [pc(share), eur(amt), eur(tiers[j + 1] ? tiers[j + 1][1] : 0)])));
          const last = tiers.find(([share]) => rent >= share * cap);
          if (last) out.push(range('shelter', own(cap), own(cap + 12 * last[1]), [eur(12 * last[1]), eur(cap)]));
        }
      }
      if (code === 'MB' && s.rentAsk) { const cap = assistCap(couple, kids); out.push(range('assist', 0, own(cap), [pc(P.assist.share), eur(cap)])); }
      const help = m => hh(m).ben.social, c0 = P.social[code];
      if (s.social && c0 && help(.01) > 0) {
        const end = at(m => help(m) <= 0), start = at(m => help(m) < help(.01) - .01), drop = help(end - .01) / 12;
        out.push(range('social', start, end, [t('ben.social.' + code), pc(c0.out), eur(help(.01) / 12), eur(qc ? c0.keep[couple ? 'f' : 's'] : kids && c0.keepKids || c0.keep), drop > 20 && eur(drop), code === 'ON' && couple]));
      }
      return out.filter(z => z && (z.kind === 'cliff' || z.band[1] - z.band[0] > (z.k === 'shelter' ? 20 : 200)));
    }
    // A fade that begins at a cliff starts a bit later, so its numbers don't include the cliff.
    const cliffs = ben.filter(z => z.kind === 'cliff').map(z => z.band[0]);
    const afterCliff = z => { const c = z && cliffs.find(v => z.band[0] >= v - 1 && z.band[0] - v < 300); return c ? { ...z, band: [c + 250, Math.max(c + 250, z.band[1])] } : z; };
    const inSocial = m => soc && m >= soc.band[0] && m <= soc.band[1];
    return [
      ...ben.map(z => z.kind === 'trap' ? afterCliff(z) : z),
      pN > spGone && range('spouse', 0, ni(spGone), [eur(fedBpa(pN)), place]),
      // For a freelancer whose partner earns, the spousal amount runs out where their own tax starts: no visible step.
      !(se && pN >= P.fed.bpa.min) && !inSocial(Math.max(fedOn, provOn)) && { k: 'taxStart', kind: 'step', band: [Math.min(fedOn, provOn), Math.max(fedOn, provOn)], args: [eur(P.fed.bpa.max), couple && pN < P.fed.bpa.max || !couple && kids > 0, !has && place] },
      // The Workers Benefit stops growing once the family's wages reach this.
      pG < cwbFull && s.pa && point('cwbFull', gross(cwbFull - pG), 'step', [eur(w.max), vr(w.rate * 100) + '%']),
      s.pa && !gone && range('cwb', at(m => adj(m) >= w.from), at(m => adj(m) >= cwbEnd), [eur(w.max), vr(w.out * 100) + '%', couple || kids > 0]),
      has && breaks(fades) > rest + 20 && afterCliff(range('provLow', fades, faded, [place, code === 'ON' && !se])),
      has && ownEnd && fades > ownEnd && range('provLow', x.firstMonthly(m => own(m) > .5 && mine(m + 1) < mine(m) - 1e-6, 0, ownEnd) || 0, ownEnd, [place, code === 'ON' && !se]),
      kids > 0 && pN < c.t1 && range('ccb', ni(c.t1 - pN), ni(c.t2 - pN), [vr(c.r1[n] * 100) + '%', vr(c.r2[n] * 100) + '%', eur(c.t1), eur(c.t2)]),
      kids > 0 && pN >= c.t1 && pN < c.t2 && point('ccbSlow', ni(c.t2 - pN), 'relief', [vr(c.r1[n] * 100) + '%', vr(c.r2[n] * 100) + '%', eur(c.t2)]),
      kids > 0 && pN < last && Math.abs(last - pN - (p3 || f3)) > 2500 && point('ccbEnd', ni(last - pN), 'relief', [eur(last), vr(c.r2[n] * 100) + '%']),
      !near && own(ni(p2)) > .5 && point('prov2', ni(p2), 'step', [place, vr(pr.b[0][1] * 100) + '%', vr(pr.b[1][1] * 100) + '%', eur(p2)]),
      { k: 'second', kind: 'step', band: near ? [ni(Math.min(f2, p2)), ni(Math.max(f2, p2))] : [ni(f2), ni(f2)], args: [eur(f2), near && eur(p2), place] },
      oh(48000), oh(72000), oh(200000),
      range('caps', gross(se ? P.cpp.ympe : P.ei.max), gross(P.cpp.yampe), [eur(P.cpp.ympe), eur(P.cpp.yampe), eur(P.ei.max), qc, se], 'relief'),
      { k: 'third', kind: 'step', band: [ni(p3 || f3), ni(f3)], args: [eur(f3), p3 && eur(p3), place, !!pr.surtax] },
      { k: 'top', kind: 'step', band: [ni(f[3][0]), ni(f[4][0])], args: [eur(f[3][0]), eur(f[4][0])] },
    ];
  }

  // Social benefits a month on 1 January 2027, for the compare page and the map: see `social` in add_country.md.
  const SOCIAL = {
    minIncome: { name: 'Ontario Works', single: 733, couple: 1136, couple2: 1250, housing: 'included', housingSingle: null, from: '2018-10', src: ['https://www.ontario.ca/document/ontario-works-policy-directives/62-basic-needs', 'https://www.ontario.ca/document/ontario-works-policy-directives/63-shelter', 'https://www.toronto.ca/wp-content/uploads/2026/10/9914-OW-Rates-2018-Updated-June-2025.pdf'] },
    unemployment: { name: 'Employment Insurance (EI)', rate: 55, base: 'gross', rateLater: null, laterFrom: null, min: null, max: 3245.67, atMedian: 3245.67, months: 9.2, needMonths: 4, needWithin: 12, from: '2027-01', src: ['https://www.canada.ca/en/services/benefits/ei/ei-regular-benefit/benefit-amount.html', 'https://srv129.services.gc.ca/eiregions/eng/toronto.aspx', 'https://gazette.gc.ca/rp-pr/p2/2026/2026-10-07/html/sor-dors203-eng.html', 'https://www.canada.ca/en/employment-social-development/programs/ei/ei-list/ei-employers/premium-reduction-program/2027-maximum-insurable-earnings.html'] },
    child: { name: 'Canada Child Benefit / Allocation canadienne pour enfants', one: 476.02, two: 860.42, tested: true, until: 18, from: '2026-07', src: ['https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-child-benefit-overview/canada-child-benefit-we-calculate-your-ccb.html'] },
    leave: { motherWeeks: 15, motherPay: 52.7, fatherWeeks: 0, fatherPay: 0, sharedWeeks: 40, sharedPay: 52.7, fatherReserved: 5, from: '2027-01', src: ['https://www.canada.ca/en/services/benefits/ei/ei-maternity-parental/benefit-amount.html', 'https://gazette.gc.ca/rp-pr/p2/2026/2026-10-07/html/sor-dors203-eng.html', 'https://www.canada.ca/en/employment-social-development/programs/ei/ei-list/ei-employers/premium-reduction-program/2027-maximum-insurable-earnings.html'] },
    sick: { pay: 52.7, waitDays: 0, employerWeeks: 0, maxWeeks: 26, from: '2027-01', src: ['https://www.canada.ca/en/services/benefits/ei/ei-sickness/benefit-amount.html', 'https://www.ontario.ca/document/your-guide-employment-standards-act-0/sick-leave', 'https://gazette.gc.ca/rp-pr/p2/2026/2026-10-07/html/sor-dors203-eng.html', 'https://www.canada.ca/en/employment-social-development/programs/ei/ei-list/ei-employers/premium-reduction-program/2027-maximum-insurable-earnings.html'] },
    pension: { ageMen: 65, ageWomen: 65, floor: 2001.01, minFull: null, from: '2027-01', src: ['https://www.canada.ca/en/employment-social-development/programs/pensions/pension/statistics/2027-quarterly-january-march.html', 'https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/payments.html', 'https://www.ontario.ca/page/guaranteed-annual-income-system-payments-seniors'] },
    health: { kind: 'tax' },
    // No recent official source confirms these.
    unsure: [],
  };

  return {
    social: SOCIAL,
    benParts: (r, s) => { const h = r.tax && r.tax.hh && r.tax.hh.ben, name = k => t(k === 'child' || k === 'credit' || k === 'social' ? `ben.${k}.${s.region}` : 'ben.' + k); return { ben: h && [h, s.household === 'joint' && s.partnerGross > 0 ? r.tax.wo.ben : null, 1, Object.fromEntries(['cgeb', 'child', 'credit', 'prime', 'solid', 'shelter', 'assist', 'social'].filter(k => h[k] > .5 || (r.tax.wo.ben || h)[k] > .5).map(k => [k, name(k)]))] }; },
    GAPS: ['noCheck', 'freelance', 'payrollTax', 'nunavut', 'cwbProv', 'lowRed', 'ccbYear', 'benSimple', 'benAmounts', 'benRent', 'benAsk', 'benOut', 'next', 'minWage', 'avgWage', 'mpPension', 'notIncl'],
    P, SRC, REF_WAGES, POLITICIANS, ROW_DEFS, COMP_KEYS, COMP_COLORS, BASE_TIP,
    currency: 'CAD', nextStep: 150,
    regions: [], sizes: ['small', 'large'], rents: RENTS,
    options: [
      { key: 'rentAsk', show: s => s.region === 'MB' || s.region === 'QC' && s.children > 0 },
      { key: 'social', show: s => !!P.social[s.region] },
    ],
    benefits: ['cwb', 'ccb', 'ben'], minRoles: MIN_ROLES, factors: [12], factorDigits: 0,
    vatStandard: region => (PROV[region] && PROV[region].sales) ?? 13,
    features: { pa: true, under3: true },
    local: null,
    state: { salary: 5500, factor: 12, minRole: 'mp', pa: true, rent: 'mid', rentAsk: false, social: false, under3: 0, commune: 'ON', region: '', local: 13.16, vatRate: 13, size: 'large' },
    urlFields: {
      cwb: ['pa', 'bool'], rent: ['rent', 'str', RENTS], renthelp: ['rentAsk', 'bool'], social: ['social', 'bool'], prov: ['commune', 'str'], u6: ['under3', 'num'], size: ['size', 'str', ['small', 'large']], role: ['minRole', 'str', MIN_ROLES],
    },
    parseCommunes: list => {
      PROV = {};
      const out = list.map(([name, code, top, sales, spec]) => {
        PROV[code] = { ...spec, sales };
        return { name, rate: top, region: code, sub: code, id: code };
      });
      loaded.value++;
      return out;
    },
    communeLabel: c => t('prov.' + c.id),
    communeTag: c => rate(c.rate),
    communeHint: c => t('provHint.' + (c.id === 'QC' ? 'qc' : c.id === 'ON' ? 'on' : 'std'), rate(c.rate), rate(PROV[c.id] ? PROV[c.id].sales : 0)),
    minSalary: role => GOV[role],
    env: s => ({ partner: Math.max(0, Number(s.partnerGross) || 0) }),
    compute,
    own: (p, plain, env) => ({ net: computeMinister(p.lo, plain, env, p.regime).net, allow: 0 }),
    segLabels: { cwb: 'cwbLost', ccb: 'ccbLost', ben: 'benLost' }, recvLabels: { cwb: 'cwbReceived', ccb: 'ccbReceived', ben: 'benReceived' },
    polNote: p => 'polNote.' + p.regime,
    polTipNote: p => 'polNote.' + p.regime,
    polSrc: p => t('src.pol.' + p.key),
    polNoteLink: 'pay',
    refKeys: ['er', 'ee', 'se', 'fed', 'prov', 'qc', 'cr', 'ben', 'vat', 'minister', 'notIncl'],
    tips, breakdown, zones,
    freelance: { kinds: ['sole'], src: { sole: ['line22200', 't4127'] } },
  };
};
