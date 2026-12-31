// UK salary rules for tax year 2026/27 (6 April 2026 to 5 April 2027). Loaded by ../index.html?country=gb.
window.TAX_COUNTRY = ({ t, eur, eur2, num, pct, int, vr, esc, link, sources }) => {
  const INF = Infinity;
  const REGIONS = ['ruk', 'scot'];
  const SIZES = ['solo', 'small', 'big'];
  const MIN_ROLES = ['pus', 'mos', 'cabinet', 'pm'];
  // Local Housing Allowance areas: the 10th, 50th and 90th percentile.
  const RENTS = ['none', 'low', 'mid', 'high'];

  const P = {
    pa: 12570, taperFrom: 100000,
    // Bands on taxable income, after the personal allowance.
    bands: {
      ruk: [[37700, .20], [125140, .40], [INF, .45]],
      scot: [[3967, .19], [16956, .20], [31092, .21], [62430, .42], [125140, .45], [INF, .48]],
    },
    // Reference table only: rUK bands on gross income with the full allowance.
    brackets: [[12570, 0], [50270, .20], [125140, .40], [INF, .45]],
    ni: { pt: 12570, uel: 50270, main: .08, upper: .02, st: 5000, er: .15, ea: 10500, levy: .005 },
    // The Marriage Allowance is worth 20% in Scotland too, starter-rate payers included.
    ma: { amount: 1260, rate: .20, maxPay: { ruk: 50270, scot: 43662 }, maxIncome: 50270 },
    c4: { from: 12570, upto: 50270, main: .06, upper: .02 },
    // Dividends use the UK bands everywhere, Scotland included.
    div: { free: 500, bands: [[37700, .1075], [125140, .3575], [INF, .3935]] },
    ct: { small: .19, main: .25, lo: 50000, hi: 250000, frac: 3 / 200 },
    cb: { first: 27.05, other: 17.90, weeks: 52, from: 60000, to: 80000 },
    uc: { single: 424.90, couple: 666.97, child: 303.94, wa: 710, waRent: 427, taper: .55, care: { share: .85, max: [1071.09, 1836.16] } },
    // Weekly rent limits for 1 to 4 bedrooms.
    lha: { low: [97.81, 115.07, 136.93, 172.60], mid: [133.48, 166.85, 195.62, 276.16], high: [218.63, 276.16, 333.70, 447.62] },
    scp: 28.20,
    // Scottish council tax for band C, and the Council Tax Reduction: weekly amounts, then 20% of the income above them.
    ctr: { bill: 1653 * 320 / 360, alone: .75, single: 95.55, couple: 150.15, child: 109.85, keep: { single: 5, couple: 10, parent: 25 }, keepWork: 17.10, taper: .2, care: [175, 300] },
    // Daycare for a child under 3 and one aged 3 or 4: price per hour, hours free for every child, and hours free when the parents work.
    care: { hours: 50 * 52, minPay: 203.36 * 52, limit: 100000, topUp: .2, topUpMax: 2000,
      ruk: { price: [372 / 50, 132.72 / 20], free: [0, 570], work: [1140, 1140] },
      scot: { price: [259.10 / 50, 112.33 / 20], free: [0, 1140], work: [0, 1140] } },
    mp: 98599,
    // MPs' Pension Scheme: member rate under the net pay arrangement; Exchequer rate from the last published valuation.
    pen: { ee: .1109, er: .129 },
  };
  const NLW = 12.71 * 37.5 * 52 / 12;
  // Universal Credit's minimum income floor: 35 hours a week at the National Living Wage.
  const FLOOR = 12.71 * 35 * 52;

  // Monthly gross, full-time: National Living Wage at 37.5 h/week, ONS ASHE median and mean (April 2026).
  const REF_WAGES = [
    { key: 'min', m: NLW, year: 2026, color: '--w-min' },
    { key: 'med', m: 811.20 * 52 / 12, year: 2026, color: '--w-med' },
    { key: 'avg', m: 987.80 * 52 / 12, year: 2026, color: '--w-avg' },
  ];

  // Ministerial salaries actually claimed (frozen since 2008), on top of the MP salary.
  const MIN_PAY = { pm: 75440, cabinet: 67505, mos: 31680, pus: 22375 };
  const GOV = Object.fromEntries(Object.entries(MIN_PAY).map(([k, v]) => [k, P.mp + v]));
  const DOC_MIN = 'https://www.gov.uk/government/publications/ministerial-salary-data/salaries-of-members-of-his-majestys-government-september-2026';
  const DOC_MP = 'https://www.theipsa.org.uk/news/ipsa-confirms-decision-on-mps-pay-for-2026-27';
  const POLITICIANS = [
    { kind: 'stat', key: 'pm', icon: '⭐', regime: 'pm', lo: GOV.pm, hi: GOV.pm, url: DOC_MIN },
    { kind: 'stat', key: 'cabinet', icon: '💼', regime: 'cabinet', lo: GOV.cabinet, hi: GOV.cabinet, url: DOC_MIN },
    { kind: 'stat', key: 'mos', icon: '📎', regime: 'mos', lo: GOV.mos, hi: GOV.mos, url: DOC_MIN },
    { kind: 'stat', key: 'pus', icon: '🖇️', regime: 'pus', lo: GOV.pus, hi: GOV.pus, url: DOC_MIN },
    { kind: 'stat', key: 'mp', icon: '🏛️', regime: 'mp', lo: P.mp, hi: P.mp, url: DOC_MP },
    { kind: 'gov', name: 'Andrew Bailey', role: 'boe', lo: 495000, hi: 598325, url: 'https://www.bankofengland.co.uk/-/media/boe/files/annual-report/2026/boe-2026.pdf' },
    { kind: 'corp', name: 'Mark Wild', role: 'hs2', lo: 600000, hi: 660081, url: 'https://www.gov.uk/government/publications/hs2-ltd-annual-report-and-accounts-2025-to-2026' },
    { kind: 'corp', name: 'Jeremy Westlake', role: 'nr', lo: 478000, hi: 581000, url: 'https://find-and-update.company-information.service.gov.uk/company/04402220/filing-history?category=accounts' },
  ];

  const SRC = {
    rates: 'https://www.gov.uk/income-tax-rates',
    taper: 'https://www.gov.uk/income-tax-rates/income-over-100000',
    scot: 'https://www.gov.uk/scottish-income-tax',
    ma: 'https://www.gov.uk/marriage-allowance',
    employers: 'https://www.gov.uk/guidance/rates-and-thresholds-for-employers-2026-to-2027',
    ea: 'https://www.gov.uk/claim-employment-allowance',
    levy: 'https://www.gov.uk/guidance/pay-apprenticeship-levy',
    cb: 'https://www.gov.uk/child-benefit',
    hicbc: 'https://www.gov.uk/child-benefit-tax-charge',
    uc: 'https://www.gov.uk/universal-credit',
    ucWages: 'https://www.gov.uk/universal-credit/how-your-wages-affect-your-payments',
    lha: 'https://assets.publishing.service.gov.uk/media/697b8034f8f4a746d9572f47/2026-27_LHA_TABLES.xlsx',
    ucRates: 'https://www.gov.uk/government/publications/benefit-and-pension-rates-2026-to-2027/proposed-benefit-and-pension-rates-2026-to-2027',
    ucCare: 'https://www.gov.uk/guidance/universal-credit-childcare-costs',
    free30: 'https://www.gov.uk/check-eligible-free-childcare-if-youre-working',
    tfc: 'https://www.gov.uk/tax-free-childcare',
    coram: 'https://www.coram.org.uk/wp-content/uploads/2026/03/Childcare-Survey-2026.pdf',
    ctr: 'https://www.legislation.gov.uk/ssi/2021/249',
    ctBill: 'https://www.gov.scot/publications/foi-202600512895/',
    cap: 'https://www.gov.uk/benefit-cap/when-youre-not-affected',
    scp: 'https://www.socialsecurity.gov.scot/news/2026/05/over-321000-children-getting-vital-support',
    nlw: 'https://www.gov.uk/national-minimum-wage-rates',
    ashe: 'https://www.ons.gov.uk/employmentandlabourmarket/peopleinwork/earningsandworkinghours/bulletins/annualsurveyofhoursandearnings/2026',
    vat: 'https://www.gov.uk/vat-rates',
    minSal: DOC_MIN,
    mpPay: DOC_MP,
    mpPen: 'https://assets.ctfassets.net/nc7h1cs4q6ic/46HLCHmIFVmgI3t0j2sOLR/665ac9f195d075540e6f2c89ec0b72d9/IPSA_Parliamentary_Contributory_Pension_Fund_MPs-_Pension_Scheme.pdf',
    c4: 'https://www.gov.uk/self-employed-national-insurance-rates',
    div: 'https://www.gov.uk/tax-on-dividends',
    ct: 'https://www.gov.uk/government/publications/rates-and-allowances-corporation-tax/rates-and-allowances-corporation-tax',
    dirPay: 'https://www.contractoruk.com/news/what-is-a-tax-efficient-salary_2026-27-limited-company-director',
    ucSelf: 'https://www.gov.uk/government/publications/universal-credit-for-the-self-employed/universal-credit-and-self-employment-quick-guide',
    elec: 'https://www.gov.uk/government/publications/revenue-and-customs-brief-10-2026-temporary-zero-rate-of-vat-for-domestic-electricity-in-great-britain/temporary-zero-rate-of-vat-for-domestic-electricity-in-great-britain',
    pcpf: 'https://www.gov.uk/government/publications/actuarial-valuation-of-the-parliamentary-contributory-pension-fund-as-at-1-april-2014',
  };

  const slices = (x, br) => {
    const out = []; let lo = 0;
    for (const [hi, r] of br) { if (x > lo) out.push({ from: lo, to: Math.min(x, hi), r, amt: (Math.min(x, hi) - lo) * r }); lo = hi; }
    return out;
  };
  const allowanceFor = income => Math.max(0, P.pa - Math.max(0, income - P.taperFrom) / 2);

  // One person's income tax on pay and dividends. maOut gives away part of the allowance, maIn is the Marriage Allowance tax cut received.
  function personTax({ ani, div = 0 }, region, maOut = 0, maIn = 0) {
    const pay = ani - div, pa = Math.max(0, allowanceFor(ani) - maOut);
    const payTaxable = Math.max(0, pay - pa), divTaxable = Math.max(0, div - Math.max(0, pa - pay));
    const sl = slices(payTaxable, P.bands[region]);
    const gross = sl.reduce((tot, b) => tot + b.amt, 0);
    // Dividends sit on top of pay; the first £500 is taxed at 0% but still fills its band.
    const from = payTaxable + Math.min(divTaxable, P.div.free);
    const divSlices = slices(payTaxable + divTaxable, P.div.bands).filter(b => b.to > from)
      .map(b => ({ ...b, from: Math.max(b.from, from), amt: (b.to - Math.max(b.from, from)) * b.r }));
    const divGross = divSlices.reduce((tot, b) => tot + b.amt, 0);
    const relief = Math.min(gross, maIn), divRelief = Math.min(divGross, maIn - relief);
    return { ani, pay, div, pa, payTaxable, divTaxable, taxable: payTaxable + divTaxable, slices: sl, gross, relief, payTax: gross - relief,
      divSlices, divRelief, divTax: divGross - divRelief, tax: gross - relief + divGross - divRelief };
  }

  // Couple's income tax, with the Marriage Allowance if it lowers the total.
  function householdTax(mine, partner, region) {
    const base = { me: personTax(mine, region), them: partner ? personTax(partner, region) : null, ma: null };
    if (!partner) return { ...base, total: base.me.tax };
    let best = { ...base, total: base.me.tax + base.them.tax };
    const m = P.ma, relief = m.amount * m.rate;
    const can = (from, to) => from.ani <= P.pa && to.ani > P.pa && to.ani <= m.maxIncome && to.ani - (to.div || 0) <= m.maxPay[region];
    if (can(partner, mine)) {
      const me = personTax(mine, region, 0, relief), them = personTax(partner, region, m.amount);
      if (me.tax + them.tax < best.total) best = { me, them, ma: 'in', total: me.tax + them.tax };
    }
    if (can(mine, partner)) {
      const me = personTax(mine, region, m.amount), them = personTax(partner, region, 0, relief);
      if (me.tax + them.tax < best.total) best = { me, them, ma: 'out', total: me.tax + them.tax };
    }
    return best;
  }

  const employeeNi = G => P.ni.main * Math.min(Math.max(0, G - P.ni.pt), P.ni.uel - P.ni.pt) + P.ni.upper * Math.max(0, G - P.ni.uel);
  const employee = G => ({ G, ni: employeeNi(G), pen: 0, ani: G, div: 0, keep: G - employeeNi(G) });

  const soleTrader = G => {
    const main = P.c4.main * Math.min(Math.max(0, G - P.c4.from), P.c4.upto - P.c4.from), upper = P.c4.upper * Math.max(0, G - P.c4.upto);
    return { G, c4: main + upper, c4Main: main, c4Upper: upper, ani: G, div: 0, keep: G - main - upper };
  };

  const companyNi = salary => P.ni.er * Math.max(0, salary - P.ni.st);
  function corpTax(profit) {
    const c = P.ct;
    if (profit <= c.lo) return { rate: c.small, gross: c.small * profit, relief: 0, tax: c.small * profit };
    const relief = profit < c.hi ? c.frac * (c.hi - profit) : 0;
    return { rate: c.main, gross: c.main * profit, relief, tax: c.main * profit - relief };
  }
  // One-person company: a salary up to the personal allowance, the rest paid out as dividends after corporation tax.
  function company(G) {
    const salary = Math.min(G, P.pa, G <= P.ni.st ? G : (G + P.ni.er * P.ni.st) / (1 + P.ni.er));
    const cni = companyNi(salary), profit = Math.max(0, G - salary - cni), ct = corpTax(profit), div = profit - ct.tax;
    return { G, salary, cni, profit, ct, div, ani: salary + div, keep: salary + div };
  }
  // The turnover that gives the director this income (salary + dividends).
  function turnoverFor(income) {
    const salary = Math.min(income, P.pa), d = income - salary, c = P.ct;
    const atLo = c.lo * (1 - c.small), atHi = c.hi * (1 - c.main);
    const profit = d <= atLo ? d / (1 - c.small) : d >= atHi ? d / (1 - c.main) : (d - c.frac * c.hi) / (1 - c.main - c.frac);
    return salary + companyNi(salary) + profit;
  }

  const childBenefit = kids => kids > 0 ? (P.cb.first + P.cb.other * (kids - 1)) * P.cb.weeks : 0;
  // The partner with the higher adjusted net income pays it.
  const hicbc = (anis, kids) => {
    const top = Math.max(0, ...anis);
    return childBenefit(kids) * Math.min(1, Math.max(0, (top - P.cb.from) / (P.cb.to - P.cb.from)));
  };

  const rentFor = (kids, level) => level === 'none' ? 0 : P.lha[level][Math.min(Math.ceil(kids / 2), 3)] * 52 / 12;

  // Yearly help with daycare for the two youngest children, when every parent works.
  function daycare(people, parents, kids, region) {
    if (people.length < parents || people.some(u => u.G <= 0)) return null;
    const c = P.care, g = c[region], n = Math.min(kids, 2);
    // Dividends don't count towards the minimum pay.
    const ok = people.every(u => (u.salary ?? u.G) >= c.minPay && u.ani <= c.limit);
    const each = [0, 1].slice(0, n).map(i => ({ fee: (c.hours - (ok ? g.work : g.free)[i]) * g.price[i], free: ok ? (g.work[i] - g.free[i]) * g.price[i] : 0 }));
    const sum = f => each.reduce((tot, k) => tot + f(k), 0);
    return { ok, n, fees: sum(k => k.fee), free: sum(k => k.free), topUp: ok ? sum(k => Math.min(c.topUpMax, c.topUp * k.fee)) : 0 };
  }

  // Monthly Council Tax Reduction. Of the Universal Credit, only the amounts for children and daycare count as income.
  function councilTax(net, uc, ucKids, care, couple, kids, region) {
    if (region !== 'scot') return 0;
    const c = P.ctr, week = v => v * 12 / 52, pay = week(net);
    const fees = !care ? 0 : uc > 0 ? care.fees / 52 : Math.min(c.care[care.n - 1], care.fees / 52);
    const kept = (couple ? c.keep.couple : kids ? c.keep.parent : c.keep.single) + c.keepWork;
    const income = Math.max(0, Math.max(0, pay - kept) + week(Math.min(ucKids, uc)) - fees);
    return Math.max(0, c.bill * (couple ? 1 : c.alone) / 52 - c.taper * Math.max(0, income - (couple ? c.couple : c.single) - kids * c.child)) * 52 / 12;
  }

  // Monthly help for one household: no savings, adults aged 25+, Universal Credit or Tax-Free Childcare, whichever pays more.
  function benefits(net, people, couple, s, gap = 0) {
    const u = P.uc, kids = s.children, rent = rentFor(kids, s.rent), E = Math.max(0, net + gap);
    const care = s.care && kids ? daycare(people, couple ? 2 : 1, kids, s.region) : null;
    const ucCare = care ? Math.min(u.care.share * care.fees / 12, u.care.max[care.n - 1]) : 0;
    const max = (couple ? u.couple : u.single) + kids * u.child + rent + ucCare, wa = kids > 0 ? (rent ? u.waRent : u.wa) : 0;
    const uc = Math.max(0, max - u.taper * Math.max(0, E - wa));
    const base = { max, wa, E, rent, ucCare, floored: gap > 0, free: care ? care.free / 12 : 0 };
    const out = (uc, topUp, pay) => {
      const scp = s.region === 'scot' && uc > 0 ? kids * P.scp * 52 / 12 : 0;
      const ctr = councilTax(pay, uc, kids * u.child + ucCare, care, couple, kids, s.region);
      return { ...base, uc, scp, ctr, topUp, total: uc + scp + ctr, care: base.free + topUp };
    };
    const without = out(0, care ? care.topUp / 12 : 0, net);
    if (uc <= 0) return without;
    const claim = out(uc, 0, E);
    return claim.total + claim.care >= without.total + without.care ? claim : without;
  }
  const NOTHING = { max: 0, wa: 0, E: 0, rent: 0, ucCare: 0, free: 0, uc: 0, scp: 0, ctr: 0, topUp: 0, total: 0, care: 0 };

  // Self-employed people are counted as earning at least the floor, less what the couple earns above two floors.
  function floorGap(u, pu, region) {
    const gross = Math.min(FLOOR, Math.max(0, 2 * FLOOR - (pu ? pu.G : 0)));
    return Math.max(0, gross - employeeNi(gross) - personTax({ ani: gross }, region).tax - (u.keep - personTax(u, region).tax));
  }

  // Your share of household taxes and benefits = the household with your pay minus the household without it.
  function incomeTaxes(u, s, env) {
    const couple = s.household === 'joint', kids = s.children, pu = couple ? env.partner : null;
    const hh = householdTax(u, pu, s.region);
    const wo = couple ? householdTax({ ani: 0 }, pu, s.region) : null;
    const dt = hh.me.divTax, ir = hh.total - (wo ? wo.total : 0) - dt;
    const cbWith = hicbc([u.ani, pu ? pu.ani : 0], kids), cbWo = hicbc([pu ? pu.ani : 0], kids);
    const cb = cbWith - cbWo;
    let uc = 0, care = 0, ucDet = null, ucWo = null;
    if (s.pa && s.regime !== 'minister') {
      const pNet = pu ? pu.keep : 0, gap = s.regime === 'freelance' ? floorGap(u, pu, s.region) : 0;
      ucDet = benefits((u.keep + pNet - hh.total) / 12, pNet > 0 ? [u, pu] : [u], couple, s, gap / 12);
      // As for France's prime d'activité, an out-of-work award isn't counted as something your job takes away.
      ucWo = pNet > 0 ? benefits((pNet - wo.total) / 12, [pu], couple, s) : NOTHING;
      uc = 12 * (ucDet.total - ucWo.total);
      care = 12 * (ucDet.care - ucWo.care);
    }
    return { ir, dt, hh, wo, cb, cbWith, cbWo, cbYear: childBenefit(kids), uc, care, ucDet, ucWo };
  }

  function employerSide(G, size) {
    const ni = P.ni.er * Math.max(0, G - P.ni.st);
    const ea = size === 'solo' ? Math.min(ni, P.ni.ea) : 0;
    const levy = size === 'big' ? P.ni.levy * G : 0;
    return { ni, ea, levy, er: ni - ea + levy };
  }

  // Ministers and MPs: Class 1 NI on all pay, pension contributions taken before tax, taxed as employment income.
  function computeMinister(G, s, env, role = s.minRole) {
    const pen = P.pen.ee * G;
    const ni = employeeNi(G), u = { G, ni, pen, ani: G - pen, div: 0, keep: G - ni - pen, role };
    const tax = incomeTaxes(u, { ...s, regime: 'minister', pa: false }, env);
    const erNi = P.ni.er * Math.max(0, G - P.ni.st), erPen = P.pen.er * G;
    const er = erNi + erPen;
    const net = G - pen - u.ni - tax.ir - tax.cb;
    const vatShare = s.vatRate / (100 + s.vatRate);
    const vat = s.vat ? Math.max(0, net) * vatShare : 0;
    return { G, cost: G + er, net, u, tax, erNi, erPen, vatShare, regime: 'minister',
      parts: { ...NONE, er, ee: u.ni + pen, ir: tax.ir, cb: tax.cb, uc: 0, vat } };
  }

  function computeFreelance(G, s, env) {
    const ltd = s.fl === 'ltd', u = ltd ? company(G) : soleTrader(G);
    u.m = G / 12;
    const tax = incomeTaxes(u, s, env);
    const net = u.keep - tax.ir - tax.dt - tax.cb + tax.uc + tax.care;
    const vatShare = s.vatRate / (100 + s.vatRate);
    return { G, cost: G, net, u, tax, ltd, vatShare, regime: 'freelance',
      parts: { ...NONE, ...(ltd ? { cni: u.cni, ct: u.ct.tax } : { c4: u.c4 }), ir: tax.ir, dt: tax.dt, cb: tax.cb, uc: -tax.uc, care: -tax.care, vat: s.vat ? Math.max(0, net) * vatShare : 0 } };
  }

  function compute(G, s, env) {
    if (s.regime === 'freelance') return computeFreelance(G, s, env);
    if (s.regime === 'minister') return computeMinister(G, s, env);
    const u = employee(G);
    u.m = G / s.factor;
    const tax = incomeTaxes(u, s, env);
    const emp = employerSide(G, s.size);
    const net = G - u.ni - tax.ir - tax.cb + tax.uc + tax.care;
    const vatShare = s.vatRate / (100 + s.vatRate);
    const vat = s.vat ? Math.max(0, net) * vatShare : 0;
    return { G, cost: G + emp.er, net, u, tax, emp, vatShare,
      parts: { ...NONE, er: emp.er, ee: u.ni, ir: tax.ir, cb: tax.cb, uc: -tax.uc, care: -tax.care, vat } };
  }

  const COMP_KEYS = ['er', 'cni', 'ct', 'ee', 'c4', 'ir', 'dt', 'cb', 'uc', 'care', 'vat'];
  const COMP_COLORS = { er: 'var(--k-er)', cni: 'var(--k-er)', ct: 'var(--k-vm)', ee: 'var(--k-ee)', c4: 'var(--k-ee)', ir: 'var(--k-ir)', dt: 'var(--k-reg)', cb: 'var(--k-csg)', uc: 'var(--k-pa)', care: 'var(--k-com)', vat: 'var(--k-vat)' };
  const NONE = Object.fromEntries(COMP_KEYS.map(k => [k, 0]));
  const ROW_DEFS = [
    { key: 'full', color: 'var(--c-full)', set: COMP_KEYS, base: 'cost' },
    { key: 'work', color: 'var(--c-work)', set: COMP_KEYS.filter(k => k !== 'vat'), base: 'cost' },
    { key: 'employee', color: 'var(--c-emp)', set: ['ee', 'ir', 'cb', 'uc', 'care'], base: 'G' },
  ];
  const BASE_TIP = { cost: 'cost', G: 'gross' };

  function tips(x) {
    const s = x.s;
    const row = (label, v) => `<tr><td>${label}</td><td>${eur(v)}</td></tr>`;
    const tot = (label, v) => `<tr class="t"><td>${label}</td><td>${eur(v)}</td></tr>`;
    const irTable = (p, label) => {
      const br = p.slices.filter(b => b.r > 0).map(b => row(`${eur(b.from)} – ${eur(b.to)} × ${pct(b.r, 0)}`, b.amt)).join('');
      return `${label ? `<tr><td colspan="2"><b>${label}</b></td></tr>` : ''}
        ${row(t(p.div ? 'tip.salary' : 'tip.irIncome'), p.pay)}${row('− ' + t('bd.persAllow'), p.pa)}${row('= ' + t('bd.taxableGb'), p.payTaxable)}${br}
        ${p.relief > 0 ? row('− ' + t('tip.maRelief'), -p.relief) : ''}${tot(t('tip.irPerson'), p.payTax)}`;
    };
    const ministerTips = {
      gross: r => `<h4>${t('bd.minGross')}</h4><p>${t('tip.minGross')}</p>${r ? `<table>
        ${row(t('tip.mpSalary'), P.mp)}${row(t('tip.minSalary'), r.G - P.mp)}${tot(t('total'), r.G)}</table>` : ''}${sources('minSal', 'mpPay')}`,
      cost: () => `<h4>${t('bd.stateCost')}</h4><p>${t('tip.stateCost')}</p>`,
      er: r => `<h4>${t('bd.minEr')}</h4><p>${t('tip.minEr', pct(P.pen.er, 1))}</p>${r ? `<table>${row(t('tip.erNi'), r.erNi)}${row(t('tip.erPen'), r.erPen)}${tot(t('total'), r.parts.er)}</table>` : ''}${sources('employers', 'pcpf')}`,
      ee: r => `<h4>${t('bd.minEe')}</h4><p>${t('tip.minEe', pct(P.pen.ee, 2))}</p>${r ? `<table>${row(t('tip.eePen'), r.u.pen)}${row(t('tip.eeNi'), r.u.ni)}${tot(t('youPay'), r.parts.ee)}</table>` : ''}${sources('employers', 'mpPen')}`,
      uc: () => `<h4>${t('comp.uc')}</h4><p>${t('tip.minUc')}</p>`,
    };
    const tipBuilders = {
      ministerRules: () => `<h4>${t('ministerOn')}</h4><p>${t('tip.ministerRules')}</p>${sources('minSal', 'mpPay', 'mpPen', 'pcpf')}`,
      factor12: () => `<h4>${t('tip.monthsPaid', 12)}</h4><p>${t('tip.f12')}</p>`,
      joint: () => `<h4>${t('tip.jointH')}</h4><p>${t('tip.joint')}</p>${sources('ma', 'hicbc', 'uc')}`,
      paToggle: () => `<h4>${t('comp.uc')}</h4><p>${t('tip.paToggle')}</p>${sources('uc', 'ucWages')}`,
      rent: () => `<h4>${t('rentLevel')}</h4><p>${t('tip.rent', s.rent === 'none' ? null : eur(rentFor(s.children, s.rent)), Math.min(Math.ceil(s.children / 2), 3) + 1)}</p>${sources('lha', 'ucWages')}`,
      care: r => {
        const d = r && r.tax.ucDet, w = d && r.tax.ucWo;
        return `<h4>${t('comp.care')}</h4><p>${t('tip.care', s.region === 'scot', s.household === 'joint' && !(s.partnerGross > 0))}</p>${d && (d.care || d.ucCare) ? `<table>
          ${d.free ? row(t('tip.careFree'), d.free) : ''}${d.topUp ? row('+ Tax-Free Childcare', d.topUp) : ''}
          ${tot(t('tip.careMonth'), d.care)}${w.care ? row('− ' + t('tip.careWithout'), -w.care) : ''}
          ${tot(t('tip.ucYear'), -r.parts.care)}</table>${d.uc && d.ucCare ? `<p class="m">${t('tip.careInUc', eur(d.ucCare))}</p>` : ''}` : ''}${sources('free30', 'tfc', 'ucCare', 'coram')}`;
      },
      reg: () => `<h4>${t('region')}</h4><p>${t('tip.reg')}</p>${sources('scot')}`,
      size: () => `<h4>${t('employerSize')}</h4><p>${t('tip.size', eur(P.ni.ea))}</p>${sources('ea', 'levy')}`,
      gross: r => `<h4>${t('bd.gross')}</h4><p>${r ? t('tip.grossCalc', eur2(r.u.m), s.factor, eur(r.G)) : ''} ${t('tip.gross')}</p>`,
      cost: r => {
        if (!r) return `<h4>${t('tip.costH')}</h4><p>${t('tip.costShort')}</p>`;
        return `<h4>${t('bd.cost')}</h4><table>${row(t('bd.gross'), r.G)}${row(t('comp.er'), r.parts.er)}${tot(t('tip.costH'), r.cost)}</table><p class="m">${t('tip.costM')}</p>`;
      },
      er: r => `<h4>${t('comp.er')}</h4><p>${t('tip.er')}</p>${r && r.emp ? `<table>
          ${row(`15% × (${eur(r.G)} − ${eur(P.ni.st)})`, r.emp.ni)}
          ${r.emp.ea > 0 ? row('− ' + t('bd.ea'), -r.emp.ea) : ''}
          ${r.emp.levy > 0 ? row(`+ ${t('bd.levy')} 0.5%`, r.emp.levy) : ''}
          ${tot(`${t('total')} ${pct(r.parts.er / r.G, 2)}`, r.parts.er)}</table>` : ''}${sources('employers', 'ea', 'levy')}`,
      ea: r => `<h4>${t('bd.ea')}</h4><p>${t('tip.ea', eur(P.ni.ea))}</p>${r && r.emp ? `<p>−${eur(r.emp.ea)}</p>` : ''}${sources('ea')}`,
      levy: () => `<h4>${t('bd.levy')}</h4><p>${t('tip.levy')}</p>${sources('levy')}`,
      ee: r => `<h4>${t('comp.ee')}</h4><p>${t('tip.ee')}</p>${r ? `<table>
          ${row(`8% × ${eur(Math.min(Math.max(0, r.G - P.ni.pt), P.ni.uel - P.ni.pt))}`, P.ni.main * Math.min(Math.max(0, r.G - P.ni.pt), P.ni.uel - P.ni.pt))}
          ${r.G > P.ni.uel ? row(`2% × ${eur(r.G - P.ni.uel)}`, P.ni.upper * (r.G - P.ni.uel)) : ''}
          ${tot(t('youPay'), r.u.ni)}</table>` : ''}${sources('employers')}`,
      persAllow: r => `<h4>${t('bd.persAllow')}</h4><p>${t('tip.persAllow', r ? ` <b>${eur(r.tax.hh.me.pa)}</b>` : '')}</p>${sources('rates', 'taper')}`,
      taxable: r => `<h4>${t('bd.taxableGb')}</h4><p>${t('tip.taxable', r ? ` = <b>${eur(r.tax.hh.me.taxable)}</b>` : '')}</p>`,
      ir: r => {
        if (!r) return `<h4>${t('comp.ir')}</h4><p>${t('tip.irShort')}</p>${sources('rates', 'scot')}`;
        const h = r.tax.hh;
        return `<h4>${t('comp.ir')}</h4><p class="m">${t('tip.irM', t('region.' + s.region))}</p><table>
          ${irTable(h.me, h.them ? t('tip.irYou') : '')}
          ${h.them ? irTable(h.them, t('tip.irPartner')) : ''}
          ${h.them ? `${tot(t('tip.irHousehold'), h.total - r.tax.dt)}${row('− ' + t('tip.irWithout'), -r.tax.wo.total)}${tot(t('tip.irYours'), r.parts.ir)}` : ''}
          </table>${h.ma ? `<p>${t('tip.maUsed', h.ma)}</p>` : ''}${sources('rates', 'scot', 'ma')}`;
      },
      cb: r => {
        const d = r && r.tax;
        return `<h4>${t('comp.cb')}</h4><p>${t('tip.cb')}</p>${d && d.cbYear ? `<table>
          ${row(t('tip.cbYear', s.children), d.cbYear)}
          ${tot(t('tip.cbWith'), d.cbWith)}
          ${d.cbWo ? row('− ' + t('tip.cbWithout'), -d.cbWo) : ''}
          ${tot(t('tip.irYours'), d.cb)}</table>` : ''}${sources('cb', 'hicbc')}`;
      },
      uc: r => {
        const d = r && r.tax.ucDet, w = r && r.tax.ucWo;
        return `<h4>${t('comp.uc')}</h4><p>${t('tip.uc')}</p>${d ? `<table>
          ${row(t('tip.ucMax'), d.max)}${d.rent ? row(t('tip.ucRent'), d.rent) : ''}${d.ucCare ? row(t('tip.ucCare'), d.ucCare) : ''}
          ${row(`− 55% × (${eur(d.E)} − ${eur(d.wa)})`, -P.uc.taper * Math.max(0, d.E - d.wa))}
          ${d.floored ? row(t('tip.ucFloor'), d.E) : ''}
          ${tot(t('tip.ucMonth'), d.uc)}
          ${d.scp ? row('+ ' + t('tip.scp'), d.scp) : ''}
          ${d.ctr ? row('+ ' + t('tip.ctr'), d.ctr) : ''}
          ${w && w.total ? row('− ' + t('tip.ucWithout'), -w.total) : ''}
          ${tot(t('tip.ucYear'), -r.parts.uc)}</table>` : ''}
          <p class="m">${t('tip.ucM')}</p>${d && d.floored ? `<p class="m">${t('tip.ucFloorM', eur(FLOOR / 12))}</p>` : ''}${sources('uc', 'ucWages', ...(s.rent === 'none' ? [] : ['lha']), ...(s.region === 'scot' ? ['scp', 'ctr', 'ctBill'] : []), ...(s.regime === 'freelance' ? ['ucSelf'] : []))}`;
      },
      vat: r => `<h4>${t('tip.vatH')}</h4>
        <p>${t('tip.vat1', vr(s.vatRate) + '%', eur(100), eur(100 + s.vatRate, 2), eur(s.vatRate, 2))}</p>
        <p>${t('tip.vat2', vr(s.vatRate), vr(100 + s.vatRate), pct(x.vatShare(), 2))}</p>
        ${r ? `<p>${t('tip.vat3', eur(r.net), pct(x.vatShare(), 2), eur(r.parts.vat))}</p>` : ''}
        <p class="m">${t('tip.vatM')}</p>${sources('vat', 'elec')}`,
      net: r => `<h4>${t('bd.net')}</h4><p>${t('tip.net', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('yourNetPay')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? t('tip.yoursCalc', eur(r.net - r.parts.vat), pct((r.net - r.parts.vat) / r.cost)) : ''}</p>`,
    };
    const turnover = () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`;
    const bands = br => br.map(b => row(`${eur(b.from)} – ${eur(b.to)} × ${vr(b.r * 100)}%`, b.amt)).join('');
    const freelanceTips = {
      cost: turnover, gross: turnover,
      c4: r => `<h4>${t('comp.c4')}</h4><p>${t('tip.c4')}</p>${r && r.u.c4 != null ? `<table>
          ${row(`6% × ${eur(r.u.c4Main / P.c4.main)}`, r.u.c4Main)}
          ${r.u.c4Upper > 0 ? row(`2% × ${eur(r.u.c4Upper / P.c4.upper)}`, r.u.c4Upper) : ''}
          ${tot(t('youPay'), r.u.c4)}</table>` : ''}${sources('c4')}`,
      cni: r => `<h4>${t('comp.cni')}</h4><p>${t('tip.cni')}</p>${r && r.ltd ? `<table>${tot(`15% × (${eur(r.u.salary)} − ${eur(P.ni.st)})`, r.u.cni)}</table>` : ''}${sources('employers', 'ea')}`,
      ct: r => `<h4>${t('comp.ct')}</h4><p>${t('tip.ct')}</p>${r && r.ltd ? `<table>
          ${row(t('bd.profit'), r.u.profit)}
          ${row(`${pct(r.u.ct.rate, 0)} × ${eur(r.u.profit)}`, r.u.ct.gross)}
          ${r.u.ct.relief > 0 ? row(`− ${t('tip.ctRelief')} 1.5% × (${eur(P.ct.hi)} − ${eur(r.u.profit)})`, -r.u.ct.relief) : ''}
          ${tot(t('comp.ct'), r.u.ct.tax)}</table>` : ''}${sources('ct')}`,
      salary: r => `<h4>${t('bd.salary')}</h4><p>${t('tip.dirSalary')}</p>${r && r.ltd ? `<p><b>${eur(r.u.salary)}</b></p>` : ''}${sources('dirPay')}`,
      dividends: r => `<h4>${t('bd.dividends')}</h4><p>${t('tip.dividends')}</p>${r && r.ltd ? `<table>${row(t('bd.profit'), r.u.profit)}${row('− ' + t('comp.ct'), -r.u.ct.tax)}${tot(t('bd.dividends'), r.u.div)}</table>` : ''}${sources('div')}`,
      dt: r => {
        const d = r && r.ltd && r.tax.hh.me;
        return `<h4>${t('comp.dt')}</h4><p>${t('tip.dt')}</p>${d ? `<table>${bands(d.divSlices)}
          ${d.divRelief > 0 ? row('− ' + t('tip.maRelief'), -d.divRelief) : ''}${tot(t('comp.dt'), d.divTax)}</table>` : ''}${sources('div')}`;
      },
      net: r => `<h4>${t('f.yourNetSalary')}</h4><p>${t(s.fl === 'ltd' ? 'tip.netLtd' : 'tip.netSole', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('f.yourNetPay')}</h4><p>${t(s.vat ? 'tip.flYoursVat' : 'tip.flYours')}${r ? ` <b>${eur(r.net - r.parts.vat)}</b> (${pct((r.net - r.parts.vat) / r.cost)})` : ''}</p>`,
    };
    return { tipBuilders, ministerTips, freelanceTips };
  }

  function breakdown(r, x) {
    const p = r.parts, me = r.tax.hh.me, min = r.regime === 'minister', fl = r.regime === 'freelance';
    const L = [{ op: '', k: 'gross', label: t(fl ? 'f.basis.gross' : min ? 'bd.minGross' : 'bd.gross'), v: r.G }];
    if (fl && r.ltd) L.push(
      { op: '−', k: 'cni', label: t('comp.cni'), v: p.cni, tax: p.cni },
      { op: '−', k: 'ct', label: t('comp.ct'), v: p.ct, tax: p.ct },
      { op: '', k: 'salary', label: t('bd.salary'), v: r.u.salary, cls: 'sub' },
      { op: '', k: 'dividends', label: t('bd.dividends'), v: r.u.div, cls: 'sub' },
    );
    else if (fl) L.push({ op: '−', k: 'c4', label: t('comp.c4'), v: p.c4, tax: p.c4 });
    else {
      if (min) L.push({ op: '+', k: 'er', label: t('bd.minEr'), v: p.er, tax: p.er, cls: 'sub' });
      else {
        L.push({ op: '+', k: 'er', label: t('comp.er'), v: r.emp.ni, tax: r.emp.ni, cls: 'sub' });
        if (r.emp.ea > 0) L.push({ op: '−', k: 'ea', label: t('bd.ea'), v: r.emp.ea, tax: -r.emp.ea, cls: 'sub' });
        if (r.emp.levy > 0) L.push({ op: '+', k: 'levy', label: t('bd.levy'), v: r.emp.levy, tax: r.emp.levy, cls: 'sub' });
      }
      L.push(
        { op: '=', k: 'cost', label: t(min ? 'bd.stateCost' : 'bd.cost'), v: r.cost, cls: 'tot' },
        { op: '', k: 'gross', label: t(min ? 'bd.minGross' : 'bd.gross'), v: r.G },
      );
      if (min) L.push({ op: '−', k: 'ee', label: t('tip.eePen'), v: r.u.pen, tax: r.u.pen });
      L.push({ op: '−', k: 'ee', label: t(min ? 'tip.eeNi' : 'comp.ee'), v: r.u.ni, tax: r.u.ni });
    }
    L.push(
      { op: '', k: 'persAllow', label: t('bd.persAllow'), v: me.pa, cls: 'sub' },
      { op: '=', k: 'taxable', label: t('bd.taxableGb'), v: me.taxable, cls: 'sub' },
    );
    if (!r.ltd || Math.abs(p.ir) > .5) L.push({ op: p.ir < 0 ? '+' : '−', k: 'ir', label: t('comp.ir'), v: Math.abs(p.ir), tax: p.ir });
    if (r.ltd) L.push({ op: '−', k: 'dt', label: t('comp.dt'), v: p.dt, tax: p.dt });
    if (p.cb > .5) L.push({ op: '−', k: 'cb', label: t('comp.cb'), v: p.cb, tax: p.cb });
    if (Math.abs(p.uc) > .5) L.push({ op: p.uc < 0 ? '+' : '−', k: 'uc', label: t('comp.uc'), v: Math.abs(p.uc), tax: p.uc });
    if (Math.abs(p.care) > .5) L.push({ op: p.care < 0 ? '+' : '−', k: 'care', label: t('comp.care'), v: Math.abs(p.care), tax: p.care });
    L.push({ op: '=', k: 'net', label: t(fl ? 'f.yourNetSalary' : 'bd.net'), v: r.net, cls: 'tot' });
    return L;
  }

  function zones(x) {
    const s = x.s, env = x.env(), n = x.months(), kids = s.children, scot = s.region === 'scot';
    const fl = s.regime === 'freelance', ltd = fl && s.fl === 'ltd', kind = ltd ? 'ltd' : fl ? 'sole' : 'emp';
    const pu = s.household === 'joint' ? env.partner : null;
    // Pay (or turnover) per month at which your yearly income reaches a legal amount.
    const at = income => (ltd ? turnoverFor(income) : income) / n;
    const relief = P.ma.amount * P.ma.rate, gives = !!pu && householdTax({ ani: 0 }, pu, s.region).ma === 'out', gets = !!pu && pu.ani <= P.pa - P.ma.amount;
    const maLost = pu && pu.ani < P.pa ? eur(Math.min(relief, (P.pa - pu.ani) * P.ma.rate)) : null;
    const advFrom = P.bands.scot[3][0] + P.pa;
    const taxFrom = P.pa - (gives ? P.ma.amount : 0);
    const taxTo = P.pa + (ltd ? P.div.free + (gets ? relief / P.div.bands[0][1] : 0) : gets ? relief / P.bands[s.region][0][1] : 0);

    const det = m => compute(m * n, s, env).tax.ucDet;
    let uc = null, care = null, ct = null;
    if (s.pa) {
      const start = x.firstMonthly(m => !det(m).floored && det(m).E > det(m).wa, 0);
      // Losing the free daycare hours above £100,000 can bring Universal Credit back, so look below that point first.
      const cliff = at(P.care.limit), end = x.firstMonthly(m => det(m).uc <= 0, 0, det(cliff).uc <= 0 ? cliff : undefined);
      if (start != null && end != null && end > start + 1) uc = { start, end, floored: det(Math.max(1, start - 1)).floored, topUp: det(end + 1).topUp > 0 };
      const bill = P.ctr.bill * (s.household === 'joint' ? 1 : P.ctr.alone) / 12;
      if (scot && det(1).ctr > 0) ct = { start: Math.max(uc && uc.floored ? uc.start : 0, x.firstMonthly(m => det(m).ctr < bill - .01, 0)), end: x.firstMonthly(m => det(m).ctr <= 0, 0), bill };
      const lost = s.care ? compute(cliff * n, s, env).net - compute(cliff * n + 1, s, env).net : 0;
      if (lost > 100) care = { at: cliff, lost, ucBack: det(cliff + 1).uc > 0 && det(cliff).uc <= 0, back: x.firstMonthly(m => compute(m * n, s, env).net >= compute(cliff * n, s, env).net, cliff + 1) };
    }
    const cbFrom = Math.max(P.cb.from, pu ? pu.ani : 0);
    return [
      uc && uc.end > 400 && { k: 'uc', kind: 'trap', band: [uc.start, uc.end], args: [kids, uc.floored ? eur(FLOOR / 12) : null, scot && kids > 0 ? eur(kids * P.scp * 52) : null, rentFor(kids, s.rent) ? eur(rentFor(kids, s.rent)) : null, eur(rentFor(kids, s.rent) ? P.uc.waRent : P.uc.wa), scot, uc.topUp] },
      ct && ct.end > Math.max(400, ct.start + 1) && { k: 'ctr', kind: 'trap', band: [Math.max(1, ct.start), ct.end], args: [eur(12 * ct.bill), !!uc && uc.end > ct.start] },
      care && { k: 'care', kind: 'cliff', band: [care.at, care.at], args: [eur(care.lost), care.back ? x.fmtM(care.back, 50) + x.perUnit() : '', scot, kind, care.ucBack] },
      { k: 'start', kind: 'step', band: [at(taxFrom), at(taxTo)], args: [kind, gives ? 'gives' : gets ? 'gets' : null] },
      !ltd && !scot && { k: 'higher', kind: 'step', band: [at(P.ni.uel), at(P.ni.uel)], args: [kind, maLost] },
      !ltd && scot && { k: 'scotGap', kind: 'trap', band: [at(P.ma.maxPay.scot), at(P.ni.uel)], args: [kind, maLost, !!uc && uc.end > at(P.ma.maxPay.scot)] },
      ltd && { k: 'divHigher', kind: 'step', band: [at(P.ma.maxIncome), at(P.ma.maxIncome)], args: [maLost] },
      ltd && !(uc && Math.abs(uc.end - (P.ct.lo + turnoverFor(P.pa)) / n) < 200) && { k: 'ctMain', kind: 'step', band: [(P.ct.lo + turnoverFor(P.pa)) / n, (P.ct.lo + turnoverFor(P.pa)) / n], args: [eur(P.ct.lo), eur(P.ct.hi)] },
      !fl && s.size === 'solo' && !(uc && uc.end > at(P.ni.st + P.ni.ea / P.ni.er)) && { k: 'ea', kind: 'step', band: [at(P.ni.st + P.ni.ea / P.ni.er), at(P.ni.st + P.ni.ea / P.ni.er)], args: [eur(P.ni.ea)] },
      kids > 0 && cbFrom < P.cb.to && { k: 'cb', kind: 'trap', band: [at(cbFrom), at(P.cb.to)], args: [eur(childBenefit(kids)), kids, kind, cbFrom > P.cb.from, uc && uc.end > at(cbFrom) + 50 ? (scot ? 'scp' : 'uc') : null] },
      !ltd && scot && !(uc && uc.end > at(advFrom)) && { k: 'adv', kind: 'step', band: [at(advFrom), at(advFrom)] },
      { k: 'pa', kind: 'trap', band: [at(P.taperFrom), at(P.taperFrom + 2 * P.pa)], args: [kind, kids, !!care] },
    ];
  }

  // Social benefits a month on 1 January 2027, for the compare page and the map: see `social` in add_country.md.
  const SOCIAL = {
    minIncome: { name: 'Universal Credit', single: P.uc.single, couple: P.uc.couple, couple2: 1274.85, housing: 'separate', housingSingle: P.lha.mid[0] * 52 / 12, from: '2026-04', src: ['https://www.gov.uk/universal-credit/what-youll-get', 'https://www.gov.uk/government/publications/benefit-and-pension-rates-2026-to-2027/proposed-benefit-and-pension-rates-2026-to-2027', 'https://assets.publishing.service.gov.uk/media/697b8034f8f4a746d9572f47/2026-27_LHA_TABLES.xlsx'] },
    unemployment: { name: 'New Style Jobseeker\'s Allowance', rate: 12, base: 'flat', rateLater: null, laterFrom: null, min: 414.05, max: 414.05, atMedian: 414.05, months: 6, needMonths: 6, needWithin: 24, from: '2026-04', src: ['https://www.gov.uk/jobseekers-allowance', 'https://www.gov.uk/guidance/new-style-jobseekers-allowance', 'https://www.legislation.gov.uk/ukpga/1995/18/section/2'] },
    child: { name: 'Child Benefit', one: P.cb.first * 52 / 12, two: 194.78, tested: true, until: 16, from: '2026-04', src: ['https://www.gov.uk/child-benefit/what-youll-get', 'https://www.gov.uk/child-benefit/eligibility', 'https://www.gov.uk/child-benefit-tax-charge'] },
    leave: { motherWeeks: 39, motherPay: 34, fatherWeeks: 2, fatherPay: 24, sharedWeeks: 0, sharedPay: 0, from: '2026-04', src: ['https://www.gov.uk/maternity-pay-leave/pay', 'https://www.gov.uk/maternity-pay-leave/leave', 'https://www.gov.uk/paternity-pay-leave/pay', 'https://www.gov.uk/shared-parental-leave-and-pay/what-youll-get'], fatherReserved: 2 },
    sick: { pay: 15, waitDays: 0, employerWeeks: 28, maxWeeks: 28, from: '2026-04', src: ['https://www.gov.uk/statutory-sick-pay/what-youll-get', 'https://www.gov.uk/employers-sick-pay/entitlement'] },
    pension: { ageMen: 66, ageWomen: 66, floor: 1031.33, minFull: 1045.63, from: '2026-04', src: ['https://www.gov.uk/pension-credit/what-youll-get', 'https://www.gov.uk/new-state-pension/what-youll-get', 'https://www.gov.uk/government/publications/state-pension-age-timetable/state-pension-age-timetable'] },
    health: { kind: 'tax' },
    // No recent official source confirms these.
    unsure: [],
  };

  return {
    social: SOCIAL,
    P, SRC, REF_WAGES,
    benParts: r => ({ uc: r.tax && r.tax.ucDet && [r.tax.ucDet, r.tax.ucWo, 12, { uc: 'Universal Credit', scp: 'Scottish Child Payment', ctr: 'Council Tax Reduction' }] }),
    GAPS: ['sole', 'ltd', 'ltdOut', 'ucOutOfWork', 'ucSimple', 'ucRent', 'ucFloor', 'ctr', 'childcare', 'otherHelp', 'ma', 'employer', 'nlwHours', 'ashe', 'mpPension', 'exchequerPension', 'ministerClaimed', 'networkRail', 'next', 'notIncl'],
    POLITICIANS, ROW_DEFS, COMP_KEYS, COMP_COLORS, BASE_TIP,
    currency: 'GBP',
    regions: REGIONS, sizes: SIZES, minRoles: MIN_ROLES, factors: [12], factorDigits: 0, vatStandard: 20,
    features: { pa: true },
    benefits: ['uc', 'care'],
    rents: RENTS,
    options: [{ key: 'care', show: s => s.children > 0 }],
    communes: false,
    local: null,
    state: { salary: 3000, factor: 12, minRole: 'cabinet', pa: true, commune: '', region: 'ruk', local: 0, vatRate: 20, size: 'big', rent: 'mid', care: false },
    urlFields: {
      uc: ['pa', 'bool'], rent: ['rent', 'str', RENTS], care: ['care', 'bool'], region: ['region', 'str', REGIONS], size: ['size', 'str', SIZES], role: ['minRole', 'str', MIN_ROLES],
    },
    minSalary: role => GOV[role],
    env: s => ({ partner: employee(Math.max(0, Number(s.partnerGross) || 0)) }),
    compute,
    own: (p, plain, env) => ({ net: computeMinister(p.lo, plain, env, p.regime).net, allow: 0 }),
    segLabels: { uc: 'ucLost', care: 'careLost' }, recvLabels: { uc: 'ucReceived', care: 'careReceived' },
    polNote: p => p.regime === 'mp' ? 'polNote.mp' : 'polNote.minister',
    polTipNote: p => 'polTipNote.' + p.role,
    polSrc: p => t('src.pol.' + (p.role || p.key)),
    polNoteLink: 'minSal',
    refKeys: ['er', 'ee', 'ir', 'scot', 'cb', 'uc', 'vat', 'minister', 'fl', 'notIncl'],
    tips, breakdown, zones,
    freelance: { taxKeys: ['ct', 'dt'], kinds: ['sole', 'ltd'], src: { sole: ['c4', 'rates'], ltd: ['ct', 'div', 'dirPay'] } },
  };
};
