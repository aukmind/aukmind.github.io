// US salary rules for tax year 2026 (federal law after the One Big Beautiful Bill Act). Loaded by ../index.html?country=us.
// State and local income taxes come from communes.js (rebuilt by update_communes.py us).
window.TAX_COUNTRY = ({ t, eur, eur2, num, pct, int, vr, esc, link, sources }) => {
  const INF = Infinity;
  const MIN_ROLES = ['rep', 'sec', 'vp', 'pres'];

  const P = {
    sd: { s: 16100, m: 32200, h: 24150 },
    br: {
      s: [[12400, .10], [50400, .12], [105700, .22], [201775, .24], [256225, .32], [640600, .35], [INF, .37]],
      m: [[24800, .10], [100800, .12], [211400, .22], [403550, .24], [512450, .32], [768700, .35], [INF, .37]],
      h: [[17700, .10], [67450, .12], [105700, .22], [201750, .24], [256200, .32], [640600, .35], [INF, .37]],
    },
    // Reference table: single filer, on gross pay with the standard deduction.
    brackets: [[16100, 0], [28500, .10], [66500, .12], [121800, .22], [217875, .24], [272325, .32], [656700, .35], [INF, .37]],
    ctc: { amt: 2200, ref: 1700, floor: 2500, rate: .15, po: { s: 200000, h: 200000, m: 400000 }, cut: .05 },
    // Earned income amount, maximum credit, phase-out start and end (other filers, then married filing jointly), by children 0-3.
    eitc: { ei: [8680, 13020, 18290, 18290], max: [664, 4427, 7316, 8231],
      th: [10860, 23890, 23890, 23890], end: [19540, 51593, 58629, 62974],
      thM: [18140, 31160, 31160, 31160], endM: [26820, 58863, 65899, 70244] },
    ss: { rate: .062, base: 184500 }, med: .0145, addl: { rate: .009, s: 200000, h: 200000, m: 250000 },
    futa: { rate: .006, base: 7000, extra: { CA: .015 } },
    // Self-employment tax: both halves of FICA on 92.35% of the profit, half of it deductible.
    se: { share: .9235, ss: .124, med: .029, min: 400 },
    // Qualified business income deduction of a specified service business: gone at the end of the range.
    qbi: { rate: .20, thr: { s: 201750, h: 201750, m: 403500 }, range: { s: 75000, h: 75000, m: 150000 }, min: 400, from: 1000 },
    // States that don't let you deduct half the self-employment tax, and those that keep the business income deduction.
    noHalfSe: ['PA', 'NJ', 'MA'], stQbi: ['CO', 'IA', 'ID', 'MT', 'ND'],
    maFica: 2000, ohBiz: { free: 250000, rate: .03 },
    // FERS-FRAE: 4.4% from the member, agency rate from the first pay period of October 2026.
    fers: { ee: .044, er: .159 },
    // Employee payroll programs by state: [key, rate, wage cap, yearly maximum].
    payroll: {
      CA: [['sdi', .013, null, null]],
      NY: [['dbl', .005, null, 31.2], ['pfl', .00432, null, 411.91]],
      NJ: [['uiw', .00425, 44800, null], ['tdi', .0019, 171100, null], ['fli', .0023, 171100, null]],
      MA: [['pfml', .0046, 184500, null]],
      WA: [['pfml', .00807, 184500, null], ['cares', .0058, null, null]],
      OR: [['pfml', .006, 184500, null], ['transit', .001, null, null]],
      CO: [['pfml', .0044, 184500, null]],
      CT: [['pfml', .005, 184500, null]],
      DE: [['pfml', .004, 184500, null]],
      MN: [['pfml', .0044, 185000, null]],
      ME: [['pfml', .005, 184500, null]],
      RI: [['tdi', .011, 100000, null]],
      PA: [['uiw', .0007, null, null]],
      AK: [['uiw', .005, 54200, null]],
    },
    // Poverty line, one person then per extra one. SNAP and Medicaid use the 2026 line, the 2026 premium credit still the 2025 one.
    fpl: { y26: { US: [15960, 5680], AK: [19950, 7100], HI: [18360, 6530] }, y25: { US: [15650, 5500], AK: [19550, 6880], HI: [17990, 6330] } },
    // SNAP from October 2026, per month: allotments for 1 to 8 people then per extra one, standard deduction for 1 to 6+.
    snap: {
      max: { US: [306, 562, 808, 1023, 1217, 1463, 1616, 1841, 225], AK: [392, 718, 1032, 1306, 1554, 1868, 2064, 2352, 287], HI: [496, 910, 1307, 1655, 1969, 2367, 2615, 2979, 364] },
      sd: { US: [217, 217, 217, 229, 268, 308], AK: [371, 371, 371, 371, 371, 385], HI: [306, 306, 306, 306, 309, 354] },
      cap: { US: 769, AK: 1229, HI: 1036 }, earned: .8, rate: .3, shelter: .5, min: 25,
      // Gross pay limit as a multiple of the poverty line; 1.3 where not listed.
      limit: { AK: 2, CA: 2, CO: 2, CT: 2, DE: 2, DC: 2, FL: 2, HI: 2, KY: 2, LA: 2, ME: 2, MD: 2, MA: 2, MI: 2, MN: 2, MT: 2, NV: 2, NH: 2, NM: 2, NC: 2, ND: 2, OR: 2, PA: 2, VA: 2, WA: 2, WV: 2, WI: 2, AZ: 1.85, NJ: 1.85, RI: 1.85, VT: 1.85, IL: 1.65, NE: 1.65, TX: 1.65, IA: 1.6, NY: 1.5 },
      // Fixed monthly amount each state counts for heating, cooling and other utilities.
      util: { AL: 637, AK: 612, AZ: 323, AR: 354, CA: 686, CO: 616, CT: 1010, DE: 543, DC: 397, FL: 430, GA: 405, HI: 500, ID: 390, IL: 565, IN: 504, IA: 554, KS: 485, KY: 402, LA: 478, ME: 1096, MD: 592, MA: 945, MI: 706, MN: 667, MS: 308, MO: 509, MT: 826, NE: 637, NV: 446, NH: 1018, NJ: 977, NM: 434, NY: 908, NC: 723, ND: 802, OH: 793, OK: 426, OR: 533, PA: 887, RI: 874, SC: 402, SD: 984, TN: 451, TX: 464, UT: 532, VT: 1135, VA: 375, WA: 533, WV: 536, WI: 930, WY: 528 },
    },
    // Monthly rent without utilities, for 1 or 2 people and for 3 or more.
    rent: { low: [700, 900], mid: [1100, 1400], high: [1700, 2200] },
    health: {
      // Benchmark premium per month at age 40, and what a child costs next to that.
      bench: { AL: 645, AK: 1032, AZ: 532, AR: 774, CA: 570, CO: 557, CT: 870, DE: 691, DC: 610, FL: 683, GA: 615, HI: 541, ID: 490, IL: 646, IN: 474, IA: 501, KS: 670, KY: 590, LA: 646, ME: 709, MD: 414, MA: 494, MI: 523, MN: 448, MS: 662, MO: 605, MT: 692, NE: 710, NV: 497, NH: 401, NJ: 545, NM: 623, NY: 817, NC: 638, ND: 570, OH: 513, OK: 604, OR: 543, PA: 572, RI: 506, SC: 564, SD: 655, TN: 711, TX: 661, UT: 640, VT: 1299, VA: 455, WA: 612, WV: 1073, WI: 611, WY: 1090 },
      child: .765 / 1.278, tier: { NY: [1.7, 2.85], VT: [1.93, 2.81] },
      // Share of income you pay yourself: [from, to (x poverty line), first rate, last rate].
      own: [[0, 1.33, .021, .021], [1.33, 1.5, .0314, .0419], [1.5, 2, .0419, .066], [2, 2.5, .066, .0844], [2.5, 3, .0844, .0996], [3, 4, .0996, .0996]],
      // New Mexico tops the credit up to the 2025 scale, with no upper limit.
      ownNM: [[0, 1.5, 0, 0], [1.5, 2, 0, .02], [2, 2.5, .02, .04], [2.5, 3, .04, .06], [3, 4, .06, .085], [4, Infinity, .085, .085]],
      // Free cover up to 1.38 x the poverty line, except here: [parents, other adults].
      adult: { AL: [.18, 0], FL: [.26, 0], GA: [1, 1], KS: [.38, 0], MS: [.21, 0], SC: [.67, 0], TN: [1.05, 0], TX: [.15, 0], WI: [1, 1], WY: [.43, 0], NY: [2, 2], OR: [2, 2], DC: [2, 2] }, adultStd: 1.38,
      kids: { AL: 3.17, AK: 2.08, AZ: 2.3, AR: 2.16, CA: 2.66, CO: 2.65, CT: 3.23, DE: 2.17, DC: 3.24, FL: 2.15, GA: 2.52, HI: 3.13, ID: 1.9, IL: 3.18, IN: 2.55, IA: 3.07, KS: 2.55, KY: 2.18, LA: 2.55, ME: 3.05, MD: 3.22, MA: 3.05, MI: 2.17, MN: 2.88, MS: 2.14, MO: 3.05, MT: 2.66, NE: 2.18, NV: 2.05, NH: 3.23, NJ: 3.55, NM: 3.05, NY: 4.05, NC: 2.16, ND: 2.05, OH: 2.11, OK: 2.1, OR: 3.05, PA: 3.19, RI: 2.66, SC: 2.13, SD: 2.09, TN: 2.55, TX: 2.06, UT: 2.05, VT: 3.17, VA: 2.05, WA: 3.17, WV: 3.05, WI: 3.06, WY: 2.05 },
      // MinnesotaCare: monthly premium per adult between Medicaid and 2 x the poverty line.
      mnCare: [[1.38, 16], [1.4, 25], [1.5, 37], [1.6, 44], [1.7, 52], [1.8, 61], [1.9, 71]], mnCareEnd: 2,
    },
    // State EITC as a share of the federal one, by children (the last value holds for more).
    stEitc: { CO: [.25], CT: [.4], DE: [.045], DC: [1, .85], HI: [.4], IA: [.15], IL: [.2, .28], IN: [.1], KS: [.17], LA: [.05], ME: [.5, .25], MD: [1, .45], MA: [.4], MI: [.3], MT: [.2], NE: [.1], NJ: [.4], NM: [.25], NY: [.3], OK: [.05], OR: [.14], PA: [.1], RI: [.16], VT: [1, .38], VA: [.2], WI: [0, .04, .11, .34] },
    // The same, only up to the state tax due. Delaware and Maryland let you pick the better of the two.
    stEitcTax: { DE: [.2], MD: [1, .5], MO: [.2], OH: [.3], SC: [1.25], UT: [.2] }, scMax: 200, ctKid: 250,
    caEitc: { max: [313, 2088, 3447, 3878], rate: [.065, .289, .34, .3825], tail: [.0092, .0302, .042, .0425], end: 34050 },
    mnCredit: { rate: .04, max: 388, kid: 1800, thr: { s: 32680, h: 32680, m: 38770 }, cut: .12 },
    waCredit: { max: [355, 700, 1050, 1405], range: [2500, 5000], min: 50 },
    nmKid: [[25000, 656], [50000, 437], [75000, 218], [100000, 109], [200000, 82], [350000, 54], [Infinity, 27]],
    nyKid: { amt: 500, thr: { s: 75000, h: 75000, m: 110000 }, cut: .0165 },
    meKid: { amt: 325, thr: { s: 102952, h: 128690, m: 154428 }, cut: 650 / 15500 },
    okKid: { amt: 115, max: 100000 },
  };
  const RENTS = ['low', 'mid', 'high'];
  const MIN_WAGE = 7.25 * 40 * 52 / 12;

  // Monthly gross: federal minimum wage at 40 h/week, BLS median full-time weekly earnings (Q3 2026), OEWS mean wage (May 2025).
  const REF_WAGES = [
    { key: 'min', m: MIN_WAGE, year: 2026, color: '--w-min' },
    { key: 'med', m: 1232 * 52 / 12, year: 2026, color: '--w-med' },
    { key: 'avg', m: 69770 / 12, year: 2025, color: '--w-avg' },
  ];

  // Payable rates: the Vice President and Cabinet stay on the frozen 2024 rates (Level I is $253,100 on paper).
  const GOV = { rep: 174000, sec: 246400, vp: 284600, pres: 400000 };
  const DOC_EX = 'https://piv.opm.gov/policy-data-oversight/pay-leave/salaries-wages/salary-tables/26Tables/exec/pdf/EX.pdf';
  const DOC_CRS = 'https://www.congress.gov/crs-product/97-1011';
  const DOC_PRES = 'https://www.law.cornell.edu/uscode/text/3/102';
  const POLITICIANS = [
    { kind: 'stat', key: 'pres', icon: '⭐', regime: 'pres', lo: GOV.pres, hi: GOV.pres, url: DOC_PRES },
    { kind: 'stat', key: 'vp', icon: '🎖️', regime: 'vp', lo: GOV.vp, hi: GOV.vp, url: DOC_EX },
    { kind: 'stat', key: 'sec', icon: '💼', regime: 'sec', lo: GOV.sec, hi: 253100, url: DOC_EX },
    { kind: 'stat', key: 'rep', icon: '🏛️', regime: 'rep', lo: GOV.rep, hi: GOV.rep, url: DOC_CRS },
    { kind: 'gov', name: 'Kevin Warsh', role: 'fed', lo: 246400, hi: 253100, url: DOC_EX },
    { kind: 'corp', name: 'David Steiner', role: 'usps', lo: 346780, hi: 346780, url: 'https://about.usps.com/what/financials/periodic-reports-8k/05-12-2025.pdf' },
  ];

  const SRC = {
    rp: 'https://www.irs.gov/pub/irs-drop/rp-25-32.pdf',
    irs2026: 'https://www.irs.gov/newsroom/irs-releases-tax-inflation-adjustments-for-tax-year-2026-including-amendments-from-the-one-big-beautiful-bill',
    ctc: 'https://www.irs.gov/credits-deductions/individuals/child-tax-credit',
    eitc: 'https://www.irs.gov/credits-deductions/individuals/earned-income-tax-credit-eitc',
    qbi: 'https://www.irs.gov/newsroom/qualified-business-income-deduction',
    se: 'https://www.irs.gov/businesses/small-businesses-self-employed/self-employment-tax-social-security-and-medicare-taxes',
    fica: 'https://www.ssa.gov/oact/cola/cbb.html',
    addl: 'https://www.irs.gov/taxtopics/tc560',
    futa: 'https://www.irs.gov/individuals/international-taxpayers/federal-unemployment-tax',
    futaCa: 'https://www.paylocity.com/resources/tax-compliance/alerts/2026-futa-credit-reduction-states-announced/',
    states: 'https://taxfoundation.org/data/all/state/state-income-tax-rates-2026/',
    cuts: 'https://taxfoundation.org/blog/arkansas-income-tax-cut-rates/',
    ca: 'https://www.ftb.ca.gov/about-ftb/newsroom/tax-news/2026/10.html',
    sales: 'https://taxfoundation.org/data/all/state/2026-sales-tax-rates-midyear/',
    local: 'https://taxfoundation.org/research/all/state/local-income-taxes-2023/',
    md: 'https://www.marylandcomptroller.gov/content/dam/mdcomp/tax/legal-publications/alerts/tax-alert-changes-to-standard-and-itemized-deductions-and-to-state-and-local-income-tax-rates-from-the-2025-legislative-session.pdf',
    sdi: 'https://edd.ca.gov/en/payroll_taxes/rates_and_withholding/',
    nypfl: 'https://paidfamilyleave.ny.gov/2026',
    paid: 'https://taxnews.ey.com/news/2026-0131-2026-state-disability-paid-family-and-medical-leave-and-long-term-care-insurance-wage-base-and-rates',
    nj: 'https://www.nj.gov/labor/ea/employer-services/rate-info/',
    minWage: 'https://www.dol.gov/agencies/whd/minimum-wage',
    median: 'https://www.bls.gov/news.release/archives/wkyeng_10212026.htm',
    oews: 'https://www.bls.gov/news.release/archives/ocwage_05152026.htm',
    ex: DOC_EX,
    freeze: 'https://federalnewsnetwork.com/federal-newscast/2026/02/pay-freeze-to-remain-for-some-political-officials/',
    crs: DOC_CRS,
    pres: DOC_PRES,
    snapRules: 'https://dhs.maryland.gov/documents/FIA/Manuals/Supplemental%20Nutrition%20Assistance%20Program%20(SNAP)/600%20Standards/600%20Standards%20for%20Income%20and%20Deductions%20SEPT%202026.pdf',
    snapMax: 'https://www.masslegalservices.org/system/files/library/MLRI%20SNAP%20Calculation%20Worksheet-October%202026.pdf',
    bbce: 'https://frac.org/wp-content/uploads/Broad-Based-Categorical-Eligibility.pdf',
    util: 'https://github.com/PolicyEngine/policyengine-us/blob/master/policyengine_us/parameters/gov/usda/snap/income/deductions/utility/standard/main.yaml',
    fpl: 'https://aspe.hhs.gov/topics/poverty-economic-mobility/poverty-guidelines',
    ptc: 'https://www.irs.gov/pub/irs-drop/rp-25-25.pdf',
    premiums: 'https://www.kff.org/affordable-care-act/state-indicator/marketplace-average-benchmark-premiums/',
    medicaid: 'https://www.kff.org/affordable-care-act/state-indicator/medicaid-income-eligibility-limits-for-adults-as-a-percent-of-the-federal-poverty-level/',
    chip: 'https://www.kff.org/affordable-care-act/state-indicator/medicaid-and-chip-income-eligibility-limits-for-children-as-a-percent-of-the-federal-poverty-level/',
    stEitc: 'https://itep.org/state-earned-income-tax-credits-2027/',
    stKids: 'https://itep.org/state-child-tax-credits-2027/',
    caEitc: 'https://www.ftb.ca.gov/file/personal/credits/caleitc/eligibility-and-credit-information.html',
    mnCredit: 'https://www.revenue.state.mn.us/sites/default/files/2026-12/tax-year-2026-tax-professional-desk-reference-chart-final.pdf',
    mnCare: 'https://www.dhs.state.mn.us/main/groups/publications/documents/pub/mndhs-073330.pdf',
    waCredit: 'https://app.leg.wa.gov/RCW/default.aspx?cite=82.08.0206',
    nmKid: 'https://www.tax.newmexico.gov/new-mexico-child-tax-credit/',
    nyKid: 'https://www.tax.ny.gov/forms/html-instructions/2026/it/it213i-2026.htm',
    fers: 'https://www.opm.gov/retirement-center/publications-forms/benefits-administration-letters/2026/26-307.pdf',
  };

  // Filled by parseCommunes: state rules by postal code, local taxes by id, average sales tax by state.
  let STATES = {}, LOCAL = {}, SALES = {};

  const slices = (x, br) => {
    const out = []; let lo = 0;
    for (const [hi, r] of br) { if (x > lo) out.push({ from: lo, to: Math.min(x, hi), r, amt: (Math.min(x, hi) - lo) * r }); lo = hi; }
    return out;
  };
  const sum = sl => sl.reduce((tot, b) => tot + b.amt, 0);
  // State tables list the bottom of each band.
  const fromBottoms = b => b.map(([lo, r], i) => [i + 1 < b.length ? b[i + 1][0] : INF, r]);
  const statusOf = (s, couple) => couple ? 'm' : s.children > 0 ? 'h' : 's';

  function eitc(earned, kids, status) {
    const k = Math.min(3, kids), e = P.eitc, mar = status === 'm';
    const th = (mar ? e.thM : e.th)[k], end = (mar ? e.endM : e.end)[k];
    const phaseIn = Math.min(e.max[k], earned * e.max[k] / e.ei[k]);
    const cut = Math.max(0, earned - th) * e.max[k] / (end - th);
    return { credit: Math.max(0, phaseIn - cut), k, th, end, max: e.max[k], inRate: e.max[k] / e.ei[k], outRate: e.max[k] / (end - th) };
  }

  function selfTax(G) {
    const base = P.se.share * G, on = base >= P.se.min;
    const ss = on ? P.se.ss * Math.min(base, P.ss.base) : 0, med = on ? P.se.med * base : 0;
    return { base, ss, med, tax: ss + med, half: (ss + med) / 2 };
  }

  // Inside the range the income counted and the missing-payroll limit both shrink the deduction, so it falls with the square.
  function qbiDeduction(qbi, ti, status) {
    if (qbi <= 0 || ti <= 0) return 0;
    const q = P.qbi, keep = 1 - Math.min(1, Math.max(0, ti - q.thr[status]) / q.range[status]);
    const v = Math.min(q.rate * qbi * keep * keep, q.rate * ti);
    return Math.min(ti, qbi * keep >= q.from ? Math.max(v, q.min) : v);
  }

  function federal({ agi, qbi, medBase }, status, kids, pa) {
    const sd = P.sd[status], before = Math.max(0, agi - sd), qd = qbiDeduction(qbi, before, status), taxable = before - qd;
    const sl = slices(taxable, P.br[status]), gross = sum(sl);
    const c = P.ctc, ctcMax = Math.max(0, kids * c.amt - c.cut * Math.max(0, agi - c.po[status]));
    const nonref = Math.min(gross, ctcMax);
    const actc = Math.min(ctcMax - nonref, kids * c.ref, c.rate * Math.max(0, agi - c.floor));
    const ei = pa ? eitc(agi, kids, status) : null;
    const addl = P.addl.rate * Math.max(0, medBase - P.addl[status]);
    return { agi, sd, before, qd, taxable, slices: sl, gross, nonref, ctcMax, actc, eitc: ei ? ei.credit : 0, ei, addl, tax: gross - nonref, refund: actc + (ei ? ei.credit : 0) };
  }

  // Linear phase-out from a to b, down to the floor f; a == b is a cliff.
  const phase = (v, p, i, agi) => {
    const a = p.a[i], b = p.b[i], f = p.f[i];
    if (agi <= a) return v;
    if (agi >= b) return Math.min(v, f);
    return f + (v - f) * (b - agi) / (b - a);
  };

  function stateTax(code, status, agi, kids, fedTax, less = 0, pa = false) {
    const st = STATES[code];
    if (!st || st.none) return { code, none: true, tax: 0, taxable: 0, slices: [], sd: 0, ex: 0, cr: 0, fedDed: 0 };
    const mar = status === 'm', i = mar ? 1 : 0;
    let sd = st.sd[i], exP = st.ex[i], exD = st.ex[2] * kids;
    // Maine's dependent credit is refundable: stateCredits counts it, unless benefits are off.
    let cr = st.cr ? st.cr[i] + (code === 'ME' && pa ? 0 : st.cr[2] * kids) : 0;
    if (st.exSteps) {
      const per = st.exSteps.find(([hi]) => hi == null || agi <= hi)[1];
      exP = per * (mar ? 2 : 1); exD = per * kids;
    }
    for (const p of st.po || []) {
      if (p.k === 'sd') sd = phase(sd, p, i, agi);
      if (p.k === 'ex') { exP = phase(exP, p, i, agi); exD = phase(exD, p, i, agi); }
      if (p.k === 'cr') cr = phase(cr, p, i, agi);
    }
    if (st.ut) {
      const u = st.ut;
      cr = Math.max(0, u.base[i] + u.rate * u.dep * kids - u.po * Math.max(0, agi - u.a[i]));
    }
    const fedDed = st.fedDed ? fedTax : 0;
    const taxable = Math.max(0, agi - sd - exP - exD - fedDed - less);
    const br = fromBottoms(mar && st.m ? st.m : st.s);
    let sl = slices(taxable, br), gross = sum(sl), flat = 0;
    // Arkansas: a cheaper table for lower incomes, caught up over a short range.
    if (st.low && taxable < st.low.end) {
      const low = slices(taxable, fromBottoms(st.low.s)), k = Math.max(0, taxable - st.low.to) / (st.low.end - st.low.to);
      const v = sum(low) + (gross - sum(low)) * k;
      flat = v - sum(low); sl = low; gross = v;
    }
    // Ohio: a fixed amount as soon as the untaxed band is passed.
    if (st.base && taxable > st.base[0]) { flat = st.base[1]; gross += flat; }
    return { code, taxable, slices: sl, flat, less, gross, sd, ex: exP + exD, cr: Math.min(gross, cr), fedDed, tax: Math.max(0, gross - cr) };
  }

  function localTax(id, code, ctx) {
    const c = LOCAL[id];
    if (!c || c.region !== code) return { tax: 0, none: true };
    const L = c.spec, mar = ctx.status === 'm';
    const br = L.b ? fromBottoms(mar && L.bm ? L.bm : ctx.status === 'h' && L.bh ? L.bh : L.b) : null;
    let base;
    if (L.base === 'wage') base = ctx.wages;
    else if (L.base === 'agi') base = Math.max(0, ctx.agi - L.ex * ((mar ? 2 : 1) + ctx.kids));
    else if (L.base === 'stax') base = ctx.stax;
    else base = ctx.sti;
    const tax = br ? sum(slices(base, br)) : base * L.r;
    return { id, base, tax, r: L.r, br };
  }

  function payroll(G, code) {
    const lines = (P.payroll[code] || []).map(([key, rate, cap, max]) => {
      let v = rate * (cap ? Math.min(G, cap) : G);
      if (max != null) v = Math.min(v, max);
      return { key, rate, cap, max, v };
    });
    return { lines, total: lines.reduce((tot, l) => tot + l.v, 0) };
  }

  const fica = G => P.ss.rate * Math.min(G, P.ss.base) + P.med * G;

  const byKids = (list, k) => list[Math.min(k, list.length - 1)];
  const area = (table, code) => table[code] || table.US;
  const poverty = (year, code, n) => { const [one, more] = area(P.fpl[year], code); return one + more * (n - 1); };
  const rentFor = (rent, n) => P.rent[rent][n > 2 ? 1 : 0];

  // Yearly SNAP on a year of steady pay, without the rounding to whole dollars.
  function snap(pay, n, code, rent) {
    const p = P.snap, m = pay / 12, list = area(p.max, code), max = list[Math.min(n, 8) - 1] + Math.max(0, n - 8) * list[8];
    const limit = (p.limit[code] || 1.3) * poverty('y26', code, n), sd = area(p.sd, code)[Math.min(n, 6) - 1];
    const adj = Math.max(0, p.earned * m - sd), housing = rentFor(rent, n) + p.util[code];
    const shelter = Math.min(area(p.cap, code), Math.max(0, housing - p.shelter * adj)), net = Math.max(0, adj - shelter);
    const over = pay > limit, min = n < 3 ? p.min : 0;
    return { v: over ? 0 : 12 * Math.max(min, max - p.rate * net), max, min: 12 * min, limit, sd, shelter, net, over };
  }

  const adultLimit = (code, kids) => { const l = P.health.adult[code]; return l ? l[kids ? 0 : 1] : P.health.adultStd; };
  const ownShare = (code, x) => {
    const b = (code === 'NM' ? P.health.ownNM : P.health.own).find(([lo, hi]) => x >= lo && (x < hi || (x === hi && hi === 4)));
    return b ? b[2] + (b[1] === INF ? 0 : (b[3] - b[2]) * (x - b[0]) / (b[1] - b[0])) : null;
  };

  // Yearly help with the benchmark premium: what the same cover would cost, minus what the household pays for it.
  function health(agi, adults, kids, code) {
    const p = P.health, n = adults + kids, x26 = agi / poverty('y26', code, n), x25 = agi / poverty('y25', code, n);
    const cost = (a, k) => 12 * p.bench[code] * (a && k && p.tier[code] ? p.tier[code][a - 1] : a + p.child * Math.min(3, k));
    const full = cost(adults, kids), freeKids = kids > 0 && x26 <= p.kids[code], freeAdults = x26 <= adultLimit(code, kids);
    const mn = code === 'MN' && !freeAdults && x26 <= p.mnCareEnd, a = freeAdults || mn ? 0 : adults, k = freeKids ? 0 : kids;
    const bill = cost(a, k);
    const share = x25 >= 1 ? ownShare(code, x25) : null, credit = share == null ? 0 : Math.max(0, bill - share * agi);
    const pays = bill - credit + (mn ? 12 * adults * p.mnCare.filter(([lo]) => x26 >= lo).pop()[1] : 0);
    return { v: full - pays, full, pays, credit, x25, x26, freeKids, freeAdults: freeAdults || mn };
  }

  // Credits a state pays or takes off its own tax, on top of the ones in its tax table. Children aged 6 to 11.
  function stateCredits(code, status, kids, agi, fedEitc, tax) {
    let refund = fedEitc * byKids(P.stEitc[code] || [0], kids), off = Math.min(tax, fedEitc * byKids(P.stEitcTax[code] || [0], kids));
    if (code === 'SC') off = Math.min(off, P.scMax);
    if (refund > off) off = 0; else refund = 0;
    if (code === 'CT' && kids && fedEitc > 0) refund += P.ctKid;
    if (code === 'CA') {
      const c = P.caEitc, max = byKids(c.max, kids), rate = byKids(c.rate, kids);
      refund = Math.max(0, Math.min(rate * agi, Math.max(2 * max - rate * agi, byKids(c.tail, kids) * (c.end - agi))));
    }
    if (code === 'MN') { const c = P.mnCredit; refund = Math.max(0, Math.min(c.max, c.rate * agi) + c.kid * kids - c.cut * Math.max(0, agi - c.thr[status])); }
    if (code === 'WA' && fedEitc > 0) {
      const c = P.waCredit, max = byKids(c.max, kids), end = eitc(0, kids, status).end, range = c.range[kids ? 1 : 0];
      refund = max - (max - c.min) * Math.max(0, agi - end + range) / range;
    }
    if (code === 'NM') refund += kids * P.nmKid.find(([hi]) => agi <= hi)[1];
    for (const [c, k] of [['NY', P.nyKid], ['ME', P.meKid]]) if (code === c) refund += Math.max(0, k.amt * kids - (kids ? k.cut * Math.max(0, agi - k.thr[status]) : 0));
    if (code === 'OK' && agi <= P.okKid.max) off += Math.min(tax - off, P.okKid.amt * kids);
    return { refund, off };
  }

  // Where a state credit shrinks (from, to) or drops at once (at).
  function creditZones(code, status, kids) {
    const out = [], ei = eitc(0, kids, status);
    if (code === 'CA') {
      const c = P.caEitc, max = byKids(c.max, kids), rate = byKids(c.rate, kids), tail = byKids(c.tail, kids);
      out.push({ from: max / rate, to: (2 * max - tail * c.end) / (rate - tail), max, rate });
    }
    if (code === 'MN') { const c = P.mnCredit, max = c.max + c.kid * kids, from = c.thr[status]; out.push({ from, to: from + max / c.cut, max, rate: c.cut }); }
    if (code === 'WA') { const c = P.waCredit, max = byKids(c.max, kids), range = c.range[kids ? 1 : 0]; out.push({ from: ei.end - range, to: ei.end, max, rate: (max - c.min) / range }); }
    if (code === 'CT' && kids) out.push({ at: ei.end, loss: P.ctKid });
    if (code === 'ME' && kids) { const c = P.meKid, max = c.amt * kids; out.push({ from: c.thr[status], to: c.thr[status] + max / c.cut, max, rate: c.cut }); }
    if (code === 'NM') P.nmKid.slice(0, -1).forEach(([at, v], i) => out.push({ at, loss: kids * (v - P.nmKid[i + 1][1]) }));
    if (code === 'OK' && kids) out.push({ at: P.okKid.max, loss: P.okKid.amt * kids });
    return out;
  }

  // Every household tax for your pay (or profit) and your partner's wages; your share is the household with you minus without you.
  function household(G, pG, s, couple, fl) {
    const se = fl ? selfTax(G) : null, wages = (fl ? 0 : G) + pG;
    const agi = wages + (fl ? G - se.half : 0), status = statusOf(s, couple), kids = s.children, code = s.region;
    const on = !!s.pa && s.regime !== 'minister' && !!STATES[code], adults = couple ? 2 : 1;
    const fed = federal({ agi, qbi: fl ? G - se.half : 0, medBase: wages + (fl ? se.base : 0) }, status, kids, !!s.pa && s.regime !== 'minister');
    const stAgi = agi + (fl && P.noHalfSe.includes(code) ? se.half : 0);
    const biz = fl && code === 'OH';
    const less = code === 'MA' ? Math.min(P.maFica, fl ? se.tax : fica(G)) + Math.min(P.maFica, fica(pG)) : P.stQbi.includes(code) ? fed.qd : 0;
    const st = stateTax(code, status, stAgi, kids, fed.tax, biz ? agi - pG : less, on);
    if (biz) { st.biz = P.ohBiz.rate * Math.max(0, agi - pG - P.ohBiz.free); st.tax += st.biz; }
    const sc = on ? stateCredits(code, status, kids, agi, fed.eitc, st.tax) : { refund: 0, off: 0 };
    st.tax -= sc.off;
    const loc = localTax(s.commune, code, { wages: G + pG, agi, status, kids, sti: st.taxable, stax: st.tax });
    const food = on ? snap(G + pG, adults + kids, code, s.rent) : null;
    const hc = on && (fl ? s.ownPlan : s.noPlan) ? health(agi, adults, kids, code) : null;
    return { pay: G + pG, agi, stAgi, status, fed, st, loc, sc, food, hc };
  }

  function incomeTaxes(G, s, env) {
    const couple = s.household === 'joint', pG = couple ? env.partner : 0, fl = s.regime === 'freelance';
    const hh = household(G, pG, s, couple, fl);
    const wo = household(0, pG, s, couple, fl);
    // What a home without any pay would get isn't counted as something your job takes away.
    const alone = !(pG > 0), kept = f => f(hh) - (alone ? 0 : f(wo));
    return {
      hh, wo, alone,
      snap: -kept(h => h.food ? h.food.v : 0),
      hc: -kept(h => h.hc ? h.hc.v : 0),
      fed: hh.fed.tax - wo.fed.tax,
      cr: -(hh.fed.refund - wo.fed.refund) - kept(h => h.sc.refund),
      addl: hh.fed.addl - wo.fed.addl,
      st: hh.st.tax - wo.st.tax,
      loc: hh.loc.tax - wo.loc.tax,
    };
  }

  function finish(G, s, r) {
    const vatShare = s.vatRate / (100 + s.vatRate);
    r.vatShare = vatShare;
    r.parts.vat = s.vat ? Math.max(0, r.net) * vatShare : 0;
    return r;
  }

  // Elected officials and Cabinet: wages with FICA; Members and Secretaries also pay into FERS (after tax).
  function computeMinister(G, s, env, role = s.minRole) {
    const fers = role === 'rep' || role === 'sec';
    const tax = incomeTaxes(G, { ...s, regime: 'minister' }, env);
    const sp = payroll(G, s.region);
    const ee = fica(G), pen = fers ? P.fers.ee * G : 0;
    const erFica = fica(G), erPen = fers ? P.fers.er * G : 0;
    const net = G - ee - tax.addl - pen - sp.total - tax.fed - tax.cr - tax.snap - tax.hc - tax.st - tax.loc;
    return finish(G, s, { G, cost: G + erFica + erPen, net, tax, sp, ee, pen, erFica, erPen, role, regime: 'minister',
      parts: { er: erFica + erPen, se: 0, ee: ee + tax.addl + pen, sp: sp.total, fed: tax.fed, cr: tax.cr, snap: tax.snap, hc: tax.hc, st: tax.st, loc: tax.loc } });
  }

  // Sole proprietor or single-member LLC; state disability and leave programs only cover employees.
  function computeFreelance(G, s, env) {
    const tax = incomeTaxes(G, s, env), se = selfTax(G);
    const net = G - se.tax - tax.addl - tax.fed - tax.cr - tax.snap - tax.hc - tax.st - tax.loc;
    return finish(G, s, { G, m: G / 12, cost: G, net, tax, se, sp: { lines: [], total: 0 }, ee: 0, pen: 0, erFica: 0, futa: 0, regime: 'freelance',
      parts: { er: 0, se: se.tax + tax.addl, ee: 0, sp: 0, fed: tax.fed, cr: tax.cr, snap: tax.snap, hc: tax.hc, st: tax.st, loc: tax.loc } });
  }

  function compute(G, s, env) {
    if (s.regime === 'minister') return computeMinister(G, s, env);
    if (s.regime === 'freelance') return computeFreelance(G, s, env);
    const tax = incomeTaxes(G, s, env);
    const sp = payroll(G, s.region);
    const ee = fica(G);
    const erFica = fica(G), futaRate = P.futa.rate + (P.futa.extra[s.region] || 0), futa = futaRate * Math.min(G, P.futa.base);
    const net = G - ee - tax.addl - sp.total - tax.fed - tax.cr - tax.snap - tax.hc - tax.st - tax.loc;
    return finish(G, s, { G, m: G / s.factor, cost: G + erFica + futa, net, tax, sp, ee, pen: 0, erFica, futa, futaRate,
      parts: { er: erFica + futa, se: 0, ee: ee + tax.addl, sp: sp.total, fed: tax.fed, cr: tax.cr, snap: tax.snap, hc: tax.hc, st: tax.st, loc: tax.loc } });
  }

  const COMP_KEYS = ['er', 'se', 'ee', 'sp', 'fed', 'cr', 'snap', 'hc', 'st', 'loc', 'vat'];
  const COMP_COLORS = { er: 'var(--k-er)', se: 'var(--k-ee)', ee: 'var(--k-ee)', sp: 'var(--k-vm)', fed: 'var(--k-fed)', cr: 'var(--k-pa)', snap: 'var(--k-csg)', hc: 'color-mix(in srgb, var(--k-csg) 45%, var(--k-ee))', st: 'var(--k-reg)', loc: 'var(--k-com)', vat: 'var(--k-vat)' };
  const ROW_DEFS = [
    { key: 'full', color: 'var(--c-full)', set: COMP_KEYS, base: 'cost' },
    { key: 'work', color: 'var(--c-work)', set: ['er', 'se', 'ee', 'sp', 'fed', 'cr', 'snap', 'hc', 'st', 'loc'], base: 'cost' },
    { key: 'employee', color: 'var(--c-emp)', set: ['ee', 'sp', 'fed', 'cr', 'snap', 'hc', 'st', 'loc'], base: 'G' },
  ];
  const BASE_TIP = { cost: 'cost', G: 'gross' };

  const rate = v => num(v, Math.min(3, (String(v).split('.')[1] || '').length)) + '%';
  const stName = code => code ? t('state.' + code) : t('noState');

  function tips(x) {
    const s = x.s;
    const row = (label, v) => `<tr><td>${label}</td><td>${eur(v)}</td></tr>`;
    const tot = (label, v) => `<tr class="t"><td>${label}</td><td>${eur(v)}</td></tr>`;
    const brRows = sl => sl.filter(b => b.r > 0).map(b => row(`${eur(b.from)} – ${eur(b.to)} × ${pct(b.r, b.r * 1e4 % 100 ? 2 : 0)}`, b.amt)).join('');
    const yours = (h, w, f, label) => s.household === 'joint'
      ? `${tot(t('tip.hhWith'), f(h))}${row('− ' + t('tip.hhWithout'), -f(w))}${tot(label || t('tip.yours'), f(h) - f(w))}` : '';
    const ministerTips = {
      gross: () => `<h4>${t('bd.minGross')}</h4><p>${t('tip.minGross')}</p>${sources('ex', 'crs', 'pres')}`,
      cost: () => `<h4>${t('bd.stateCost')}</h4><p>${t('tip.stateCost')}</p>`,
      er: r => `<h4>${t('bd.minEr')}</h4><p>${t('tip.minEr', pct(P.fers.er, 1))}</p>${r ? `<table>${row(t('tip.erFica'), r.erFica)}${row(t('tip.erPen'), r.erPen)}${tot(t('total'), r.parts.er)}</table>` : ''}${sources('fica', 'fers')}`,
      ee: r => `<h4>${t('bd.minEe')}</h4><p>${t('tip.minEe', pct(P.fers.ee, 1))}</p>${r ? `<table>${row(t('tip.eeFica'), r.ee)}${r.tax.addl ? row(t('bd.addl'), r.tax.addl) : ''}${row(t('tip.eePen'), r.pen)}${tot(t('youPay'), r.parts.ee)}</table>` : ''}${sources('fica', 'fers')}`,
      cr: () => `<h4>${t('comp.cr')}</h4><p>${t('tip.minCr')}</p>${sources('ctc')}`,
    };
    const tipBuilders = {
      ministerRules: () => `<h4>${t('ministerOn')}</h4><p>${t('tip.ministerRules')}</p>${sources('ex', 'freeze', 'crs', 'pres', 'fers')}`,
      factor12: () => `<h4>${t('tip.monthsPaid', 12)}</h4><p>${t('tip.f12')}</p>`,
      joint: () => `<h4>${t('tip.jointH')}</h4><p>${t('tip.joint')}</p>${sources('irs2026')}`,
      paToggle: () => `<h4>${t('includePa')}</h4><p>${t('tip.paToggle')}</p>${sources('eitc', 'snapRules', 'stEitc')}`,
      rent: () => `<h4>${t('rentLevel')}</h4><p>${t('tip.rent', eur(rentFor(s.rent, (s.household === 'joint' ? 2 : 1) + s.children)), eur(P.snap.util[s.region] || 0), eur(area(P.snap.cap, s.region)))}</p>${sources('snapRules', 'util')}`,
      ownPlan: () => `<h4>${t('opt.ownPlan')}</h4><p>${t('tip.ownPlan')}</p>${sources('ptc', 'medicaid')}`,
      noPlan: () => `<h4>${t('opt.noPlan')}</h4><p>${t('tip.noPlan')}</p>${sources('ptc', 'medicaid')}`,
      snap: r => {
        const d = r && r.tax.hh.food, o = d && !r.tax.alone && r.tax.wo.food;
        return `<h4>${t('comp.snap')}</h4><p>${t('tip.snap')}</p>${d ? `<table>
          ${row(t('tip.snapMax'), d.max)}${row(t('tip.snapNet'), d.net)}${row(t('tip.snapLimit'), d.limit / 12)}
          ${tot(t('tip.snapMonth'), d.v / 12)}
          ${o ? row('− ' + t('tip.hhWithout'), -o.v / 12) : ''}
          ${tot(t('tip.benYear'), -r.parts.snap)}</table>` : ''}<p class="m">${t('tip.snapM')}</p>${sources('snapRules', 'snapMax', 'bbce', 'util', 'fpl')}`;
      },
      hc: r => {
        const d = r && r.tax.hh.hc, o = d && !r.tax.alone && r.tax.wo.hc;
        return `<h4>${t('comp.hc')}</h4><p>${t('tip.hc')}</p>${d ? `<table>
          ${row(t('tip.hcFull'), d.full)}${row('− ' + t('tip.hcPays'), -d.pays)}
          ${tot(t('tip.hcHelp'), d.v)}
          ${o ? row('− ' + t('tip.hhWithout'), -o.v) : ''}
          ${o ? tot(t('tip.yours'), -r.parts.hc) : ''}</table>` : ''}<p class="m">${t('tip.hcM')}</p>${sources('ptc', 'premiums', 'medicaid', 'chip', ...(s.region === 'MN' ? ['mnCare'] : []))}`;
      },
      gross: r => `<h4>${t('bd.gross')}</h4><p>${r && r.m ? t('tip.grossCalc', eur2(r.m), s.factor, eur(r.G)) : ''} ${t('tip.gross')}</p>`,
      cost: r => {
        if (!r) return `<h4>${t('tip.costH')}</h4><p>${t('tip.costShort')}</p>`;
        return `<h4>${t('bd.cost')}</h4><table>${row(t('bd.gross'), r.G)}${row(t('comp.er'), r.parts.er)}${tot(t('tip.costH'), r.cost)}</table><p class="m">${t('tip.costM')}</p>`;
      },
      er: r => `<h4>${t('comp.er')}</h4><p>${t('tip.er', eur(P.ss.base))}</p>${r && r.futa != null ? `<table>
          ${row(`6.2% × ${eur(Math.min(r.G, P.ss.base))}`, P.ss.rate * Math.min(r.G, P.ss.base))}
          ${row(`1.45% × ${eur(r.G)}`, P.med * r.G)}
          ${row(`${t('bd.futa')} ${pct(r.futaRate, 1)} × ${eur(Math.min(r.G, P.futa.base))}`, r.futa)}
          ${tot(`${t('total')} ${pct(r.parts.er / r.G, 2)}`, r.parts.er)}</table>` : ''}<p class="m">${t('tip.suta')}</p>${sources('fica', 'futa', 'futaCa')}`,
      futa: () => `<h4>${t('bd.futa')}</h4><p>${t('tip.futa')}</p><p class="m">${t('tip.suta')}</p>${sources('futa', 'futaCa')}`,
      ee: r => `<h4>${t('comp.ee')}</h4><p>${t('tip.ee', eur(P.ss.base))}</p>${r ? `<table>
          ${row(`6.2% × ${eur(Math.min(r.G, P.ss.base))}`, P.ss.rate * Math.min(r.G, P.ss.base))}
          ${row(`1.45% × ${eur(r.G)}`, P.med * r.G)}
          ${r.tax.addl ? row(t('bd.addl'), r.tax.addl) : ''}
          ${tot(t('youPay'), r.parts.ee)}</table>` : ''}${sources('fica', 'addl')}`,
      addl: r => `<h4>${t('bd.addl')}</h4><p>${t('tip.addl')}</p>${r ? `<p>${eur(r.tax.addl)}</p>` : ''}${sources('addl')}`,
      sp: r => {
        const L = r ? r.sp.lines : [];
        return `<h4>${t('comp.sp')}</h4><p>${t('tip.sp')}</p>${L.length ? `<table>${L.map(l => row(`${t('sp.' + l.key)} ${pct(l.rate, 3)}${l.cap ? ' ≤ ' + eur(l.cap) : ''}`, l.v)).join('')}${tot(t('youPay'), r.sp.total)}</table>` : ''}${sources('paid', 'sdi', 'nypfl', 'nj')}`;
      },
      sd: r => `<h4>${t('bd.sd')}</h4><p>${t('tip.sd', eur(P.sd.s), eur(P.sd.m), eur(P.sd.h))}</p>${r ? `<p>${t('tip.status.' + r.tax.hh.status)}: <b>${eur(r.tax.hh.fed.sd)}</b></p>` : ''}${sources('rp')}`,
      taxable: r => `<h4>${t('bd.taxable')}</h4><p>${t('tip.taxable')}</p>${r ? `<p>${eur(r.tax.hh.agi)} − ${eur(r.tax.hh.fed.sd)} = <b>${eur(r.tax.hh.fed.taxable)}</b></p>` : ''}${sources('rp')}`,
      fed: r => {
        if (!r) return `<h4>${t('comp.fed')}</h4><p>${t('tip.fedShort')}</p>${sources('rp')}`;
        const f = r.tax.hh.fed;
        return `<h4>${t('comp.fed')}</h4><p class="m">${t('tip.fedM', t('tip.status.' + r.tax.hh.status))}</p><table>
          ${row(t('bd.taxable'), f.taxable)}${brRows(f.slices)}
          ${f.nonref ? row('− ' + t('tip.ctcNonref'), -f.nonref) : ''}
          ${tot(t('tip.fedTax'), f.tax)}
          ${yours(r.tax.hh, r.tax.wo, h => h.fed.tax)}</table>${sources('rp', 'ctc')}`;
      },
      cr: r => {
        const f = r && r.tax.hh.fed;
        return `<h4>${t('comp.cr')}</h4><p>${t('tip.cr')}</p>${f ? `<table>
          ${row(t('tip.actc'), f.actc)}
          ${row(t('comp.eitc'), f.eitc)}
          ${r.tax.hh.sc.refund > .5 ? row(t('tip.scRefund', stName(s.region)), r.tax.hh.sc.refund) : ''}
          ${tot(t('tip.refund'), f.refund + r.tax.hh.sc.refund)}
          ${yours(r.tax.hh, r.tax.wo, h => h.fed.refund + (h === r.tax.wo && r.tax.alone ? 0 : h.sc.refund))}</table>` : ''}<p class="m">${t('tip.crM')}</p>${sources('ctc', 'eitc', 'stEitc', 'stKids', ...({ CA: ['caEitc'], MN: ['mnCredit'], WA: ['waCredit'], NM: ['nmKid'], NY: ['nyKid'] }[s.region] || []))}`;
      },
      st: r => {
        if (!r) return `<h4>${t('comp.st')}</h4><p>${t('tip.stShort')}</p>${sources('states', 'cuts')}`;
        const st = r.tax.hh.st;
        if (st.none) return `<h4>${t('comp.st')}</h4><p>${t('tip.stNone', stName(s.region))}</p>${sources('states')}`;
        return `<h4>${t('comp.st')} · ${esc(stName(s.region))}</h4><table>
          ${row(t('tip.agi'), r.tax.hh.stAgi)}
          ${st.sd ? row('− ' + t('tip.stSd'), -st.sd) : ''}
          ${st.ex ? row('− ' + t('tip.stEx'), -st.ex) : ''}
          ${st.fedDed ? row('− ' + t('tip.stFed'), -st.fedDed) : ''}
          ${st.less > .5 ? row('− ' + t(s.region === 'MA' ? 'tip.stFica' : s.region === 'OH' ? 'tip.stBiz' : 'bd.qbi'), -st.less) : ''}
          ${tot(t('tip.stTaxable'), st.taxable)}${brRows(st.slices)}${st.flat > .5 ? row(t('tip.stFlat'), st.flat) : ''}
          ${st.cr ? row('− ' + t('tip.stCr'), -st.cr) : ''}
          ${r.tax.hh.sc.off > .5 ? row('− ' + t('tip.scOff'), -r.tax.hh.sc.off) : ''}
          ${st.biz > .5 ? row(t('tip.stBizTax', pct(P.ohBiz.rate, 0), eur(P.ohBiz.free)), st.biz) : ''}
          ${tot(t('tip.stTax'), st.tax)}
          ${yours(r.tax.hh, r.tax.wo, h => h.st.tax)}</table><p class="m">${t('tip.stM')}</p>${s.region === 'CA' ? sources('ca') : sources('states', 'cuts')}`;
      },
      loc: r => {
        const c = x.commune();
        const L = r && r.tax.hh.loc;
        return `<h4>${t('comp.loc')}${c && c.city ? ' · ' + esc(c.name) : ''}</h4><p>${t('tip.loc')}</p>${L && !L.none ? `<table>
          ${row(t('loc.base.' + c.spec.base), L.base)}
          ${tot(L.r != null ? `× ${pct(L.r, 3)}` : t('tip.locBr'), L.tax)}
          ${yours(r.tax.hh, r.tax.wo, h => h.loc.tax)}</table>` : ''}${sources('local', 'md')}`;
      },
      vat: r => `<h4>${t('tip.vatH')}</h4>
        <p>${t('tip.vat1', vr(s.vatRate) + '%', eur(100), eur(100 + s.vatRate, 2), eur(s.vatRate, 2))}</p>
        <p>${t('tip.vat2', vr(s.vatRate), vr(100 + s.vatRate), pct(x.vatShare(), 2))}</p>
        ${r ? `<p>${t('tip.vat3', eur(r.net), pct(x.vatShare(), 2), eur(r.parts.vat))}</p>` : ''}
        <p class="m">${t('tip.vatM')}</p>${sources('sales')}`,
      net: r => `<h4>${t('bd.net')}</h4><p>${t('tip.net', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('yourNetPay')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? t('tip.yoursCalc', eur(r.net - r.parts.vat), pct((r.net - r.parts.vat) / r.cost)) : ''}</p>`,
    };
    const freelanceTips = {
      gross: () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`,
      cost: () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`,
      se: r => `<h4>${t('comp.se')}</h4><p>${t('tip.se', eur(P.ss.base))}</p>${r ? `<table>
          ${row(`92.35% × ${eur(r.G)}`, r.se.base)}
          ${row(`12.4% × ${eur(Math.min(r.se.base, P.ss.base))}`, r.se.ss)}
          ${row(`2.9% × ${eur(r.se.base)}`, r.se.med)}
          ${r.tax.addl ? row(t('bd.addl'), r.tax.addl) : ''}
          ${tot(t('youPay'), r.parts.se)}</table>` : ''}${sources('se', 'addl')}`,
      half: r => `<h4>${t('bd.half')}</h4><p>${t('tip.half')}</p>${r ? `<p>${eur(r.se.tax)} ÷ 2 = <b>${eur(r.se.half)}</b></p>` : ''}${sources('se')}`,
      qbi: r => `<h4>${t('bd.qbi')}</h4><p>${t('tip.qbi', eur(P.qbi.thr.s), eur(P.qbi.thr.s + P.qbi.range.s), eur(P.qbi.thr.m), eur(P.qbi.thr.m + P.qbi.range.m))}</p>${r ? `<p><b>${eur(r.tax.hh.fed.qd)}</b></p>` : ''}${sources('qbi', 'rp')}`,
      taxable: r => `<h4>${t('bd.taxable')}</h4><p>${t('f.tip.taxable')}</p>${r ? `<table>${row(t('tip.agi'), r.tax.hh.agi)}${row('− ' + t('bd.sd'), -Math.min(r.tax.hh.agi, r.tax.hh.fed.sd))}${row('− ' + t('bd.qbi'), -r.tax.hh.fed.qd)}${tot(t('bd.taxable'), r.tax.hh.fed.taxable)}</table>` : ''}${sources('rp', 'qbi')}`,
      net: r => `<h4>${t('f.yourNetSalary')}</h4><p>${t('f.tip.net', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('f.yourNetPay')}</h4><p>${s.vat ? t('f.tip.yoursVat') : t('f.tip.yoursNoVat')}${r ? ` <b>${eur(r.net - r.parts.vat)}</b> (${pct((r.net - r.parts.vat) / r.cost)})` : ''}</p>`,
    };
    return { tipBuilders, ministerTips, freelanceTips };
  }

  function breakdown(r, x) {
    const p = r.parts, min = r.regime === 'minister', f = r.tax.hh.fed, c = x.commune();
    const taxLines = L => {
      L.push({ op: '−', k: 'fed', label: t('comp.fed'), v: p.fed, tax: p.fed });
      if (Math.abs(p.cr) > .5) L.push({ op: p.cr < 0 ? '+' : '−', k: 'cr', label: t(p.cr < 0 ? 'comp.cr' : 'crLostShort'), v: Math.abs(p.cr), tax: p.cr });
      for (const k of ['snap', 'hc']) if (Math.abs(p[k]) > .5) L.push({ op: p[k] < 0 ? '+' : '−', k, label: t(p[k] < 0 ? 'comp.' + k : k + 'Lost'), v: Math.abs(p[k]), tax: p[k] });
      L.push({ op: '−', k: 'st', label: `${t('comp.st')} (${stName(x.s.region)})`, v: p.st, tax: p.st });
      if (Math.abs(p.loc) > .5) L.push({ op: '−', k: 'loc', label: `${t('comp.loc')}${c && c.city ? ' (' + c.name + ')' : ''}`, v: p.loc, tax: p.loc });
      L.push({ op: '=', k: 'net', label: t(r.regime === 'freelance' ? 'f.yourNetSalary' : 'bd.net'), v: r.net, cls: 'tot' });
      return L;
    };
    if (r.regime === 'freelance') return taxLines([
      { op: '', k: 'gross', label: t('f.basis.gross'), v: r.G },
      { op: '−', k: 'se', label: t('comp.se'), v: p.se, tax: p.se },
      { op: '', k: 'half', label: t('bd.half'), v: r.se.half, cls: 'sub' },
      { op: '', k: 'sd', label: t('bd.sd'), v: f.sd, cls: 'sub' },
      { op: '', k: 'qbi', label: t('bd.qbi'), v: f.qd, cls: 'sub' },
      { op: '=', k: 'taxable', label: t('bd.taxable'), v: f.taxable, cls: 'sub' },
    ]);
    const L = [{ op: '', k: 'gross', label: t(min ? 'bd.minGross' : 'bd.gross'), v: r.G }];
    L.push({ op: '+', k: 'er', label: t('tip.erFica'), v: r.erFica, tax: r.erFica, cls: 'sub' });
    if (min) { if (r.erPen) L.push({ op: '+', k: 'er', label: t('tip.erPen'), v: r.erPen, tax: r.erPen, cls: 'sub' }); }
    else L.push({ op: '+', k: 'futa', label: t('bd.futa'), v: r.futa, tax: r.futa, cls: 'sub' });
    L.push(
      { op: '=', k: 'cost', label: t(min ? 'bd.stateCost' : 'bd.cost'), v: r.cost, cls: 'tot' },
      { op: '', k: 'gross', label: t(min ? 'bd.minGross' : 'bd.gross'), v: r.G },
      { op: '−', k: 'ee', label: t('tip.eeFica'), v: r.ee, tax: r.ee },
    );
    if (r.tax.addl > .5) L.push({ op: '−', k: 'addl', label: t('bd.addl'), v: r.tax.addl, tax: r.tax.addl });
    if (r.pen) L.push({ op: '−', k: 'ee', label: t('tip.eePen'), v: r.pen, tax: r.pen });
    if (p.sp > .5) L.push({ op: '−', k: 'sp', label: t('comp.sp'), v: p.sp, tax: p.sp });
    L.push(
      { op: '', k: 'sd', label: t('bd.sd'), v: f.sd, cls: 'sub' },
      { op: '=', k: 'taxable', label: t('bd.taxable'), v: f.taxable, cls: 'sub' },
    );
    return taxLines(L);
  }

  // Every threshold is on household income, so the pay that reaches it is searched on the model.
  function zones(x) {
    const s = x.s, n = x.months(), fl = s.regime === 'freelance', kids = s.children;
    const couple = s.household === 'joint', status = statusOf(s, couple), pG = couple ? x.env().partner : 0;
    const at = test => { const m = x.firstMonthly(k => test(household(k * n, pG, s, couple, fl))); return m != null && m > 100 ? m : null; };
    const point = (k, kind, test, ...args) => { const m = at(test); return m && { k, kind, band: [m, m], args }; };
    const range = (k, from, to, ...args) => { const b = at(to); return b && b > 500 && { k, kind: 'trap', band: [at(from) || 0, b], args }; };
    const br = P.br[status], who = t('tip.status.' + status), c = P.ctc, q = P.qbi, st = STATES[s.region] || {}, i = couple ? 1 : 0;
    const ei = eitc(0, kids, status), stTop = st.none ? 0 : Math.max(...(i && st.m ? st.m : st.s || [[0, 0]]).map(b => b[1]));
    const state = stName(s.region), code = s.region, on = s.pa && !!STATES[code], n0 = (couple ? 2 : 1) + kids;
    const stShare = Math.max(byKids(P.stEitc[code] || [0], kids), byKids(P.stEitcTax[code] || [0], kids));
    const y26 = on && poverty('y26', code, n0), y25 = on && poverty('y25', code, n0), covered = on && (fl ? s.ownPlan : s.noPlan);
    const lost = (f, lim) => f(lim - .5) - f(lim + .5), cliff = (k, lim, loss, get, ...args) => loss >= (k === 'stCut' ? 70 : 200) && point(k, 'cliff', h => get(h) > lim, eur(loss), ...args);
    const benefitZones = [];
    if (on) {
      const p = P.snap, food = v => snap(v, n0, code, s.rent), f0 = food(0), pay = h => h.pay, cap = area(p.cap, code) - .01;
      benefitZones.push(
        range('snap', h => h.food.net > 0, h => h.food.over || h.food.v <= f0.min + 1, eur(f0.max), num(p.earned * p.rate * 100), num(p.earned * p.rate * (1 + p.shelter) * 100), n0),
        at(h => h.food.shelter < cap) < at(h => h.food.over || h.food.v <= f0.min + 1) && point('snapRent', 'step', h => h.food.shelter < cap, num(p.earned * p.rate * 100), num(p.earned * p.rate * (1 + p.shelter) * 100)),
        cliff('snapEnd', f0.limit, food(f0.limit - .5).v, pay, eur(f0.limit), pct(f0.limit / y26, 0), state),
        ...creditZones(code, status, kids).map(c => c.at ? cliff('stCut', c.at, c.loss, h => h.agi, state, eur(c.at)) : c.rate >= .02 && range('stCr', h => h.agi > c.from, h => h.agi > c.to, state, eur(c.max), pct(c.rate, 0))),
      );
    }
    if (covered) {
      const hc = v => health(v, couple ? 2 : 1, kids, code), get = v => hc(v).v, lim = adultLimit(code, kids), out = lim * y26, start = Math.max(out, y25), gap = lim < 1 && out < y25;
      const end = code === 'MN' ? P.health.mnCareEnd * y26 : start, top = 4 * y25, kidsEnd = P.health.kids[code] * y26;
      // Income where the parents' premium is all theirs while the children are still covered for free.
      let alone = 0;
      for (let v = start + 100; kids && !alone && v < Math.min(kidsEnd, top); v += 100) if (v > end && hc(v).credit <= 0) alone = v;
      benefitZones.push(
        out > 0 && cliff('hcFree', out, lost(get, out), h => h.agi, eur(out), state, gap ? eur(y25) : ''),
        gap && point('hcStart', 'relief', h => h.agi > y25, eur(-lost(get, y25)), eur(y25), state),
        range('hc', h => h.agi > start, h => h.agi > end && (h.hc.v <= 0 || (code !== 'NM' && h.agi > top)), pct(ownShare(code, start / y25 + 1e-6), 1), pct(ownShare(code, 4), 1), state, code),
        code === 'MN' && cliff('hcMn', end, lost(get, end), h => h.agi, eur(end)),
        start < 1.33 * y25 && cliff('hcOwn', 1.33 * y25, lost(get, 1.33 * y25), h => h.agi, eur(1.33 * y25), pct(ownShare(code, 1.32), 1), pct(ownShare(code, 1.33), 1)),
        alone && point('hcFull', 'relief', h => h.agi > alone, eur(hc(alone).pays), state),
        hc(3 * y25).credit > 0 && point('hcFlat', 'relief', h => h.agi > 3 * y25, pct(ownShare(code, 3), 1), code === 'NM'),
        code !== 'NM' && cliff('hcEnd', top, lost(get, top), h => h.agi, eur(top), couple || kids),
        kids > 0 && cliff('hcKids', kidsEnd, lost(get, kidsEnd), h => h.agi, eur(kidsEnd), state),
      );
    }
    const list = [
      ...benefitZones,
      s.pa && point('eitcMax', 'step', h => h.agi > P.eitc.ei[Math.min(3, kids)], eur(ei.max), pct(ei.inRate, 0)),
      s.pa && range('eitc', h => h.agi > ei.th, h => h.agi > ei.end, eur(ei.max), pct(ei.outRate, 0), fl, stShare ? state : '', pct(stShare * ei.outRate, 0)),
      kids > 0 && point('actcMax', 'step', h => c.rate * (h.agi - c.floor) > kids * c.ref, eur(kids * c.ref), pct(c.rate, 0)),
      point('taxStart', 'step', h => h.fed.gross > kids * (c.amt - c.ref), eur(P.sd[status]), who, kids, eur(kids * c.amt)),
      ...[1, 3].map(j => point('br' + br[j + 1][1] * 100, 'step', h => h.fed.taxable > br[j][0], pct(br[j][1], 0), pct(br[j + 1][1], 0), eur(br[j][0]), who, fl && (j === 1 ? 'on' : 'going'))),
      { k: 'ssCap', kind: 'relief', band: Array(2).fill(P.ss.base / (fl ? P.se.share : 1) / n), args: [eur(P.ss.base), fl, eur(P.addl[status])] },
      kids > 0 && range('ctc', h => h.agi > c.po[status], h => h.agi > c.po[status] + kids * c.amt / c.cut, eur(c.po[status]), kids, eur(kids * c.amt)),
      fl && range('qbi', h => h.fed.before > q.thr[status] && h.fed.qd < q.rate * h.fed.before - 1, h => h.fed.before > q.thr[status] + q.range[status], eur(q.thr[status]), eur(q.thr[status] + q.range[status])),
      st.base && point('stBase', 'cliff', h => h.st.taxable > st.base[0], state, eur(st.base[0]), eur(st.base[1])),
      st.low && range('stTable', h => h.st.taxable > st.low.to, h => h.st.taxable > st.low.end, state, eur(st.low.to), eur(st.low.end)),
      ...(st.po || []).filter(p => p.a[i] === p.b[i]).map(p => point('stCliff', 'cliff', h => h.stAgi > p.a[i], state, eur(p.a[i]))),
      ...(st.po || []).filter((p, j, all) => p.b[i] > p.a[i] && all.findIndex(o => o.a[i] === p.a[i]) === j).map(p => {
        const same = st.po.filter(o => o.a[i] === p.a[i]).reduce((v, o) => v + ({ sd: st.sd[i], ex: st.ex[i] + st.ex[2] * kids }[o.k] || 0) - o.f[i], 0);
        return same / (p.b[i] - p.a[i]) * stTop >= .02 && range('stPhase', h => h.stAgi > p.a[i], h => h.stAgi > p.b[i], state, eur(p.a[i]), eur(p.b[i]));
      }),
    ];
    // In some states two rules change at the same pay and hide each other: leave out a zone the line doesn't show.
    const step = 100, taxes = r => r.cost - r.net, near = m => compute(Math.max(1, m) * n, s, x.env());
    const next = m => { const a = near(m), b = near(Math.max(1, m) + step); return (taxes(b) - taxes(a)) / (b.cost - a.cost); };
    return list.filter(z => {
      if (!z) return false;
      const [a, b] = z.band, before = next(a - 1.5 * step), after = next(b + .15 * step), inside = [];
      for (let k = 0; k <= 40; k++) inside.push(next(a + (b - a) * k / 40));
      if (z.kind === 'cliff') for (let k = 1; k <= 8; k++) inside.push(next(a - step * k / 8));
      const peak = Math.max(...inside);
      if (z.kind === 'trap' && peak <= before + .012 && peak <= after + .012) return false;
      return Math.max(...[...inside, after].map(v => Math.abs(v - before)), ...inside.map(v => Math.abs(v - after))) >= .016;
    });
  }

  // Social benefits a month on 1 January 2027, for the compare page and the map: see `social` in add_country.md.
  const SOCIAL = {
    minIncome: { name: 'General Relief / CalWORKs', single: 221, couple: 375, couple2: 1441, housing: 'none', housingSingle: null, from: '2026-10', src: ['https://dpss.lacounty.gov/en/cash/gr.html', 'https://dpss.lacounty.gov/en/cash/gr/eligibility.html', 'https://my.dpss.lacounty.gov/public/en/home/epolicy/program/calworks/payments/calworks-maximum-aid-payment.html', 'https://www.usda.gov/sites/default/files/guidance-documents/fna.snap-cola2027.pdf'] },
    unemployment: { name: 'Unemployment Insurance (California)', rate: 50, base: 'gross', rateLater: null, laterFrom: null, min: 173.33, max: 1950, atMedian: 1950, months: 6, needMonths: null, needWithin: 12, from: '2026-10', src: ['https://edd.ca.gov/en/unemployment/ui-calculator/', 'https://edd.ca.gov/siteassets/files/pdf_pub_ctr/de1101bt5.pdf', 'https://edd.ca.gov/siteassets/files/pdf_pub_ctr/de8714ab.pdf', 'https://edd.ca.gov/siteassets/files/unemployment/pdf/unemployment-benefits-chart.pdf'] },
    child: { name: 'Child Tax Credit / EITC', one: 0, two: 121.56, tested: true, until: 17, from: '2026-01', src: ['https://www.irs.gov/credits-deductions/individuals/child-tax-credit', 'https://www.irs.gov/pub/irs-drop/rp-25-32.pdf'] },
    leave: { motherWeeks: 10, motherPay: 81, fatherWeeks: 0, fatherPay: 0, sharedWeeks: 16, sharedPay: 90, fatherReserved: 8, from: '2026-01', src: ['https://www.edd.ca.gov/Disability/FAQ_DI_Pregnancy.htm', 'https://edd.ca.gov/en/disability/paid-family-leave/', 'https://edd.ca.gov/en/disability/Calculating_DI_Benefit_Payment_Amounts/', 'https://edd.ca.gov/en/disability/di_claim_process/'] },
    sick: { pay: 92, waitDays: 0, employerWeeks: 1, maxWeeks: 53, from: '2026-01', src: ['https://www.dir.ca.gov/dlse/paid_sick_leave.htm', 'https://edd.ca.gov/en/disability/di_claim_process/', 'https://edd.ca.gov/en/disability/Am_I_Eligible_for_DI_Benefits/', 'https://edd.ca.gov/en/disability/Calculating_DI_Benefit_Payment_Amounts/'] },
    pension: { ageMen: 67, ageWomen: 67, floor: 1268.94, minFull: 1164.1, from: '2027-01', src: ['https://secure.ssa.gov/poms.NSF/LNX/0501415059', 'https://public-inspection.federalregister.gov/2026-21796.pdf', 'https://www.ssa.gov/benefits/retirement/planner/agereduction.html', 'https://www.ssa.gov/pubs/EN-05-11125.pdf'] },
    health: { kind: 'private' },
    // No recent official source confirms these.
    unsure: [],
  };

  return {
    social: SOCIAL,
    GAPS: ['snap', 'snapUtil', 'rent', 'health', 'hcCredit', 'hcState', 'stCredits', 'stKids', 'benOut', 'fl', 'flState', 'statePayroll', 'hohState', 'stateRules', 'stateLate', 'localTax', 'salesTax', 'minWage', 'wages', 'fers', 'fedChair', 'next', 'notIncl'],
    P, SRC, REF_WAGES, POLITICIANS, ROW_DEFS, COMP_KEYS, COMP_COLORS, BASE_TIP,
    currency: 'USD', nextStep: 100,
    regions: [], sizes: [], minRoles: MIN_ROLES, factors: [12], factorDigits: 0,
    vatStandard: region => SALES[region] ?? 7.5,
    benefits: ['cr', 'snap', 'hc'],
    rents: RENTS,
    options: [{ key: 'ownPlan', show: s => s.regime === 'freelance' }, { key: 'noPlan', show: s => s.regime === 'employee' }],
    features: { pa: true },
    local: null,
    state: { salary: 5000, factor: 12, minRole: 'rep', pa: true, rent: 'mid', ownPlan: true, noPlan: false, commune: 'CA', region: '', local: 0, vatRate: 7.5, size: '' },
    urlFields: {
      eitc: ['pa', 'bool'], rent: ['rent', 'str', RENTS], ownplan: ['ownPlan', 'bool'], noplan: ['noPlan', 'bool'], state: ['commune', 'str'], role: ['minRole', 'str', MIN_ROLES],
    },
    parseCommunes: list => {
      STATES = {}; LOCAL = {}; SALES = {};
      return list.map(([name, code, id, top, sales, spec]) => {
        const city = id !== code;
        if (city) LOCAL[id] = { region: code, spec };
        else { STATES[code] = spec; SALES[code] = sales; }
        return { name, rate: top, region: code, sub: city ? code : '', id, city, spec };
      });
    },
    communeLabel: c => c.city ? `${c.name}, ${c.region}` : c.name,
    communeTag: c => c.city ? '+' + rate(c.rate) : c.rate ? rate(c.rate) : t('noIncomeTax'),
    communeHint: c => c.city ? t('cityHint', t('state.' + c.region)) : c.rate ? t('stateHint', rate(c.rate), rate(SALES[c.region])) : t('stateHintNone', rate(SALES[c.region])),
    minSalary: role => GOV[role],
    env: s => ({ partner: Math.max(0, Number(s.partnerGross) || 0) }),
    compute,
    own: (p, plain, env) => ({ net: computeMinister(p.lo, plain, env, p.regime).net, allow: 0 }),
    segLabels: { cr: 'crLost', snap: 'snapLost', hc: 'hcLost' }, recvLabels: { cr: 'crReceived', snap: 'snapReceived', hc: 'hcReceived' },
    polNote: p => 'polNote.' + p.regime,
    polTipNote: p => 'polTipNote.' + p.role,
    polSrc: p => t('src.pol.' + (p.role || p.key)),
    polNoteLink: 'ex',
    refKeys: ['er', 'ee', 'fl', 'fed', 'cr', 'ben', 'st', 'loc', 'sp', 'vat', 'minister', 'notIncl'],
    tips, breakdown, zones,
    freelance: { kinds: ['sole'], src: { sole: ['se', 'qbi'] } },
  };
};
