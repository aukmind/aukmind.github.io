// Singapore salary rules for income year 2026 (YA2027). Loaded by ../index.html?country=sg.
window.TAX_COUNTRY = ({ t, eur, eur2, num, pct, int, vr, esc, link, sources }) => {
  const INF = Infinity;
  // Region row: citizens and PRs (from the 3rd year) pay CPF, foreigners on a work pass don't.
  const REGIONS = ['cit', 'for'];
  // Size row: age. The CPF rate is the same up to 55, the self-employed MediSave rate isn't.
  const AGES = ['a29', 'a34', 'a44', 'a49', 'a55', 'a60', 'a65', 'a70', 'a99'];
  const MIN_ROLES = ['mp', 'min', 'pm'];

  const P = {
    cpf: {
      a29: { er: .17, ee: .20 }, a34: { er: .17, ee: .20 }, a44: { er: .17, ee: .20 }, a49: { er: .17, ee: .20 }, a55: { er: .17, ee: .20 }, a60: { er: .16, ee: .18 }, a65: { er: .125, ee: .125 },
      a70: { er: .09, ee: .075 }, a99: { er: .075, ee: .05 },
      ow: 8000, annual: 102000, floor: 50, eeFrom: 500, eeFull: 750,
    },
    sdl: { rate: .0025, min: 2, max: 11.25 },
    eir: { a29: 1000, a34: 1000, a44: 1000, a49: 1000, a55: 1000, a60: 6000, a65: 8000, a70: 8000, a99: 8000 },
    spouse: { relief: 2000, maxIncome: 8000 },
    qcr: 4000,
    // Self-employed: flat 20% for expenses up to a yearly turnover, then MediSave on what is left (half rate, phase-in, full rate, cap).
    deemed: { rate: .2, max: 50000 },
    medisave: { rate: { a29: .08, a34: .08, a44: .09, a49: .10, a55: .105, a60: .105, a65: .105, a70: .105, a99: .105 }, from: 6000, half: 12000, full: 18000, cap: 96000 },
    // Workfare: published monthly amounts at 35 to 44, straight lines in between; other ages follow their yearly maximum. Only the cash part lands in your account.
    wis: {
      points: [[500, 94], [1000, 183], [1500, 266.89], [1700, 3500 / 12], [2300, 3500 / 12], [3000, 65]],
      max: { a34: 2450, a44: 3500, a49: 4200, a55: 4200, a60: 4200, a65: 4900, a70: 4900, a99: 4900 },
      flat: [1700, 2300], to: 3000, spouse: 70000, cash: .4, self: { share: 2 / 3, cash: .1 },
    },
    // GST Voucher in cash, yearly.
    gstv: { max: 39000, cash: 850 },
    // Full-day childcare per child and month: household pay up to, pay per head up to, largest extra subsidy, least you pay. Fee with GST at an Anchor Operator.
    care: {
      fee: 664.9, basic: 300, perHead: 5,
      bands: [[3000, 750, 467, 3], [4500, 1125, 440, 25], [6000, 1500, 340, 58], [7500, 1875, 260, 104], [9000, 2250, 190, 162], [10500, 2625, 130, 232], [12000, 3000, 80, 315]],
    },
    reliefCap: 80000,
    brackets: [[20000, 0], [30000, .02], [40000, .035], [80000, .07], [120000, .115], [160000, .15], [200000, .18],
      [240000, .19], [280000, .195], [320000, .2], [500000, .22], [1000000, .23], [INF, .24]],
  };

  const REF_WAGES = [
    { key: 'med', m: 5000, year: 2025, color: '--w-med' },
    { key: 'avg', m: 7198, year: 2025, color: '--w-avg' },
  ];

  const PAY = { pres: 2520000, pm: 3600000, min: 1200000, mp: 259000 };
  const CPF_ROLES = ['pm', 'min'];
  const DOC_PSD = 'https://www.psd.gov.sg/files/white-paper---salaries-for-a-capable-and-committed-government.pdf';
  const POLITICIANS = [
    { kind: 'stat', key: 'pm', icon: '⭐', regime: 'pm', lo: PAY.pm, hi: PAY.pm, url: 'https://en.wikipedia.org/wiki/Prime_Minister_of_Singapore' },
    { kind: 'stat', key: 'pres', icon: '🏰', regime: 'pres', lo: PAY.pres, hi: PAY.pres, url: 'https://en.wikipedia.org/wiki/President_of_Singapore' },
    { kind: 'stat', key: 'min', icon: '💼', regime: 'min', lo: PAY.min, hi: PAY.min, url: 'https://en.wikipedia.org/wiki/Cabinet_of_Singapore' },
    { kind: 'stat', key: 'mp', icon: '🏛️', regime: 'mp', lo: PAY.mp, hi: PAY.mp, url: 'https://en.wikipedia.org/wiki/Parliament_of_Singapore' },
  ];

  const SRC = {
    rates: 'https://www.iras.gov.sg/taxes/individual-income-tax/basics-of-individual-income-tax/tax-residency-and-tax-rates/individual-income-tax-rates',
    pwc: 'https://taxsummaries.pwc.com/singapore/individual/taxes-on-personal-income',
    eir: 'https://www.iras.gov.sg/taxes/individual-income-tax/basics-of-individual-income-tax/tax-reliefs-rebates-and-deductions/tax-reliefs/earned-income-relief',
    spouse: 'https://www.iras.gov.sg/taxes/individual-income-tax/basics-of-individual-income-tax/tax-reliefs-rebates-and-deductions/tax-reliefs/spouse-relief-handicapped-spouse-relief',
    qcr: 'https://www.iras.gov.sg/taxes/individual-income-tax/basics-of-individual-income-tax/tax-reliefs-rebates-and-deductions/tax-reliefs/qualifying-child-relief-(qcr)-handicapped-child-relief-(hcr)',
    reliefs: 'https://taxsummaries.pwc.com/singapore/individual/deductions',
    cpf: 'https://www.cpf.gov.sg/employer/employer-obligations/how-much-cpf-contributions-to-pay',
    other: 'https://taxsummaries.pwc.com/singapore/individual/other-taxes',
    table: 'https://www.cpf.gov.sg/content/dam/web/employer/employer-obligations/documents/CPFcontributionratesfrom1Jan2026.pdf',
    next: 'https://www.cpf.gov.sg/service/article/what-are-the-changes-to-the-cpf-contribution-rates-for-senior-workers-that-will-take-effect-from-1-january-2027',
    wis: 'https://www.cpf.gov.sg/service/article/how-much-workfare-income-supplement-will-i-get',
    wisPay: 'https://themoneybees.co/calculators/workfare',
    wisSplit: 'https://www.mom.gov.sg/newsroom/parliament-questions-and-replies/2026/0302-written-answer-to-pq-on-wis-cash-and-cpf',
    gstv: 'https://www.mof.gov.sg/news-resources/newsroom/1-5-million-adult-singaporeans-to-receive-up-to--850-in--gstv---cash-and-710-000-singaporean-seniors-to-receive-up-to--450-medisave-top-up-in-august-2026/',
    gstvLimit: 'https://www.smartcalculator.sg/articles/gst-voucher-2026-guide',
    care: 'https://file.go.gov.sg/ecda-subsidy-table-cc-ifc.pdf',
    careFee: 'https://www.pcf.org.sg/sparkletots/enrolment/fees',
    wages: 'https://data.gov.sg/datasets/d_9cd9c40f22a4e45cac8f8b9d895fd5ce/view',
    avgWage: 'https://data.gov.sg/datasets/d_5d2a513a20f58239f8c449ea6c9b6ecd/view',
    pay: 'https://www.pmo.gov.sg/Newsroom/PM-Lawrence-Wong-on-Government-Response-to-2026-Review-of-Salaries-for-Political-Appointment-Holders-and-Members-of-Parliament',
    psd: DOC_PSD,
    medisave: 'https://www.cpf.gov.sg/service/sfc/servlet.shepherd/document/download/069IW00000G4S1QYAV',
    medRelief: 'https://www.iras.gov.sg/taxes/individual-income-tax/basics-of-individual-income-tax/tax-reliefs-rebates-and-deductions/tax-reliefs/central-provident-fund-%28cpf%29-relief-for-self-employed-employee-who-is-also-self-employed',
    deemed: 'https://www.iras.gov.sg/taxes/individual-income-tax/self-employed-and-partnerships/business-expenses-and-deductions/fixed-expense-deduction-ratio-for-self-employed-persons-and-platform-workers',
  };

  const pos = v => Math.max(0, v || 0);

  // CPF on even monthly wages, the bonus being paid on top of one of them.
  function cpf(G, factor, region, age) {
    const c = P.cpf, r = c[age] || c.a44;
    const m = G / factor, bonus = G - 12 * m;
    if (region !== 'cit' || m <= c.floor) return { m, ow: 0, aw: 0, er: 0, ee: 0, rate: r, phase: false };
    const ow = Math.min(m, c.ow), aw = Math.min(bonus, Math.max(0, c.annual - 12 * ow));
    const own = (tw, base) => tw <= c.eeFrom ? 0 : tw <= c.eeFull ? 3 * r.ee * (tw - c.eeFrom) : r.ee * base;
    const ee = 11 * own(m, ow) + own(m + bonus, ow + aw);
    return { m, ow: 12 * ow, aw, er: r.er * (12 * ow + aw), ee, rate: r, phase: m <= c.eeFull };
  }

  // On yearly net trade income.
  function medisave(nti, region, age) {
    const c = P.medisave, r = c.rate[age] || c.rate.a44;
    if (region !== 'cit' || nti <= c.from) return 0;
    if (nti <= c.half) return r / 2 * nti;
    if (nti <= c.full) return r / 2 * c.half + 2 * r * (nti - c.half);
    return r * Math.min(nti, c.cap);
  }

  // Skills Development Levy each month; the bonus is paid in one extra month's wages.
  function sdl(G, factor) {
    if (G <= 0) return 0;
    const m = G / factor, s = P.sdl;
    const one = w => Math.min(s.max, Math.max(s.min, s.rate * w));
    return 11 * one(m) + one(G - 11 * m);
  }

  function bracketTax(ci) {
    let lo = 0, tax = 0;
    for (const [hi, r] of P.brackets) {
      if (ci > lo) tax += (Math.min(ci, hi) - lo) * r;
      lo = hi;
    }
    return tax;
  }

  // One person's return. G: pay, or trade income for a freelancer. kidsRelief: the amount of child relief this person claims.
  function personTax(G, ee, age, spouseRelief, kidsRelief) {
    const eir = Math.min(G, P.eir[age] || P.eir.a44);
    const sp = spouseRelief && G > 0 ? P.spouse.relief : 0;
    const qcr = G > 0 ? kidsRelief : 0;
    const raw = eir + ee + sp + qcr;
    const reliefs = Math.min(raw, P.reliefCap);
    const ci = pos(G - reliefs);
    return { G, eir, cpfRel: ee, sp, qcr, raw, reliefs, capped: raw > P.reliefCap, ci, tax: bracketTax(ci) };
  }

  // Household tax. Parents may share the child relief as they like: the best split leaves one of them on a bracket edge.
  function household(me, partner, kids) {
    const K = kids * P.qcr;
    if (!partner) return { me: personTax(me.G, me.ee, me.age, false, K), them: null, total: null };
    const meSp = partner.G <= P.spouse.maxIncome, themSp = me.G <= P.spouse.maxIncome;
    const splits = [0, K];
    if (K) {
      const a = personTax(me.G, me.ee, me.age, meSp, 0).ci, b = personTax(partner.G, partner.ee, partner.age, themSp, 0).ci;
      for (const [edge] of P.brackets) splits.push(a - edge, K - (b - edge));
    }
    let best = null;
    for (const mine of splits.filter(v => v >= 0 && v <= K).sort((a, b) => a - b)) {
      const a = personTax(me.G, me.ee, me.age, meSp, mine);
      const b = personTax(partner.G, partner.ee, partner.age, themSp, K - mine);
      const total = a.tax + b.tax;
      if (!best || total < best.total - 1e-6) best = { me: a, them: b, total };
    }
    return best;
  }

  const withVat = (s, net) => s.vat ? Math.max(0, net) * s.vatRate / (100 + s.vatRate) : 0;

  function taxes(me, s, env) {
    const couple = s.household === 'joint' && env.partner;
    const hh = household(me, couple ? env.partner : null, s.children);
    const wo = couple ? household({ G: 0, ee: 0, age: me.age }, env.partner, s.children) : null;
    return { hh, wo, ir: couple ? hh.total - wo.total : hh.me.tax };
  }

  // Workfare per month at a monthly income, before the split between cash and CPF.
  function workfare(m, age) {
    const pts = P.wis.points, i = pts.findIndex(([hi]) => m <= hi);
    if (!P.wis.max[age] || m < pts[0][0] || i < 0) return 0;
    const [x1, y1] = pts[i], [x0, y0] = pts[i - 1] || pts[i];
    return (x1 > x0 ? y0 + (y1 - y0) * (m - x0) / (x1 - x0) : y1) * P.wis.max[age] / P.wis.max.a44;
  }

  // Extra childcare subsidy per child and month. Homes of five or more use the pay per head when that gives more.
  function careMonth(pay, size) {
    const c = P.care, at = i => { const b = c.bands.find(b => (i ? pay / size : pay) <= b[i]); return b ? Math.min(b[2], c.fee - c.basic - b[3]) : 0; };
    return Math.max(at(0), size >= c.perHead ? at(1) : 0);
  }

  // The voucher and Workfare follow your own pay, the childcare subsidy the household's.
  function benefits(G, income, u, s, env) {
    const none = { ben: 0, care: 0, wis: 0, gstv: 0 };
    if (!s.pa || s.region !== 'cit' || G <= 0) return none;
    const couple = s.household === 'joint', kids = s.children, pG = couple ? env.partner.G : 0, fl = s.regime === 'freelance', w = P.wis;
    const full = couple && pG > w.spouse ? 0 : workfare(income / 12, u.age) * (fl ? w.self.share : 1);
    const wis = 12 * full * (fl ? w.self.cash : w.cash);
    // A partner's pay means the household would live, and get the voucher, without yours.
    const gstv = (income <= P.gstv.max ? P.gstv.cash : 0) - (pG > 0 ? P.gstv.cash : 0);
    let care = 0, careDet = null;
    if (s.care && kids > 0) {
      const size = 1 + (couple ? 1 : 0) + kids, per = careMonth((income + pG) / 12, size), without = pG > 0 ? careMonth(pG / 12, size) : 0;
      careDet = { per, without, size, pay: (income + pG) / 12 };
      care = 12 * kids * (per - without);
    }
    return { ben: wis + gstv, care, wis, wisFull: 12 * full, gstv, careDet };
  }

  // Ministers get CPF instead of a pension. No CPF is counted for the President and MPs.
  function computeOfficial(G, s, env, role = s.minRole) {
    const cp = cpf(G, 14, CPF_ROLES.includes(role) ? 'cit' : 'for', 'a55');
    const { hh, wo, ir } = taxes({ G, ee: cp.ee, age: 'a44' }, s, env);
    const net = G - cp.ee - ir;
    return { G, cost: G + cp.er, net, regime: 'minister', u: { G, m: G / 12, role }, hh, wo, ir, cp, sd: 0,
      parts: { er: cp.er, sdl: 0, ms: 0, ee: cp.ee, ir, ben: 0, care: 0, vat: withVat(s, net) } };
  }

  const tradeIncome = G => G <= P.deemed.max ? G * (1 - P.deemed.rate) : G;

  function computeFreelance(G, s, env) {
    const age = AGES.includes(s.size) ? s.size : 'a44';
    const nti = tradeIncome(G), ms = medisave(nti, s.region, age);
    const { hh, wo, ir } = taxes({ G: nti, ee: ms, age }, s, env);
    const b = benefits(G, nti, { age }, s, env);
    const net = G - ms - ir + b.ben + b.care;
    return { G, cost: G, net, regime: 'freelance', u: { G, m: G / 12, age, nti, deemed: G - nti }, hh, wo, ir, b,
      parts: { er: 0, sdl: 0, ms, ee: 0, ir, ben: -b.ben, care: -b.care, vat: withVat(s, net) } };
  }

  function compute(G, s, env) {
    if (s.regime === 'minister') return computeOfficial(G, s, env);
    if (s.regime === 'freelance') return computeFreelance(G, s, env);
    const age = AGES.includes(s.size) ? s.size : 'a44';
    const cp = cpf(G, s.factor, s.region, age), sd = sdl(G, s.factor);
    const { hh, wo, ir } = taxes({ G, ee: cp.ee, age }, s, env);
    const b = benefits(G, G, { age }, s, env);
    const net = G - cp.ee - ir + b.ben + b.care;
    return { G, cost: G + cp.er + sd, net, u: { G, m: G / s.factor, age }, cp, sd, hh, wo, ir, b,
      parts: { er: cp.er, sdl: sd, ms: 0, ee: cp.ee, ir, ben: -b.ben, care: -b.care, vat: withVat(s, net) } };
  }

  // The partner is taken as a citizen of the same status paid 12 even months, aged 55 or under.
  function env(s) {
    const G = pos(Number(s.partnerGross));
    const ee = cpf(G, 12, s.region, 'a44').ee;
    return { partner: { G, ee, age: 'a44' } };
  }

  const COMP_KEYS = ['er', 'sdl', 'ms', 'ee', 'ir', 'ben', 'care', 'vat'];
  const COMP_COLORS = { er: 'var(--k-er)', sdl: 'var(--k-vm)', ms: 'var(--k-ee)', ee: 'var(--k-ee)', ir: 'var(--k-ir)', ben: 'var(--k-pa)', care: 'var(--k-com)', vat: 'var(--k-vat)' };
  const ROW_DEFS = [
    { key: 'full', color: 'var(--c-full)', set: ['er', 'sdl', 'ms', 'ee', 'ir', 'ben', 'care', 'vat'], base: 'cost' },
    { key: 'work', color: 'var(--c-work)', set: ['er', 'sdl', 'ms', 'ee', 'ir', 'ben', 'care'], base: 'cost' },
    { key: 'employee', color: 'var(--c-emp)', set: ['ee', 'ir', 'ben', 'care'], base: 'G' },
  ];
  const BASE_TIP = { cost: 'cost', G: 'gross' };

  function tips(x) {
    const s = x.s;
    const row = (label, v) => `<tr><td>${label}</td><td>${eur(v)}</td></tr>`;
    const tot = (label, v) => `<tr class="t"><td>${label}</td><td>${eur(v)}</td></tr>`;
    const pc = v => vr(v * 100) + '%';
    const reliefRows = p => `${row(t('bd.eir'), p.eir)}${p.cpfRel ? row(t(s.regime === 'freelance' ? 'bd.msRel' : 'bd.cpfRel'), p.cpfRel) : ''}${p.sp ? row(t('bd.spouse'), p.sp) : ''}${p.qcr ? row(t('bd.qcr'), p.qcr) : ''}${p.capped ? row(t('tip.cap'), P.reliefCap) : ''}`;
    const irTable = r => {
      const me = r.hh.me;
      let h = `<table>${row(t(s.regime === 'freelance' ? 'bd.nti' : 'bd.gross'), me.G)}${reliefRows(me)}${row(t('bd.taxable'), me.ci)}${tot(t('tip.yourReturn'), me.tax)}`;
      if (r.wo) h += row(t('tip.partnerWith'), r.hh.them.tax) + row(t('tip.partnerWithout'), r.wo.total) + tot(t('tip.yourShare'), r.ir);
      return h + '</table>';
    };
    const ministerTips = {
      gross: () => `<h4>${t('bd.minGross')}</h4><p>${t('tip.minGross')}</p>${sources('pay')}`,
      cost: () => `<h4>${t('bd.stateCost')}</h4><p>${t('tip.stateCost')}</p>`,
      ee: r => `<h4>${t('comp.ee')}</h4><p>${t('tip.minEe')}</p>${r && r.cp.ee ? `<table>${tot(`${pc(r.cp.rate.ee)} × ${eur(r.cp.ow + r.cp.aw)}`, r.cp.ee)}</table>` : ''}${sources('psd', 'table')}`,
      er: r => `<h4>${t('comp.er')}</h4><p>${t('tip.minEe')}</p>${r && r.cp.er ? `<table>${tot(`${pc(r.cp.rate.er)} × ${eur(r.cp.ow + r.cp.aw)}`, r.cp.er)}</table>` : ''}${sources('psd', 'table')}`,
    };
    const tipBuilders = {
      ministerRules: () => `<h4>${t('ministerOn')}</h4><p>${t('tip.ministerRules')}</p>${sources('pay', 'psd')}`,
      factor12: () => `<h4>${t('tip.monthsPaid', 12)}</h4><p>${t('tip.f12')}</p>`,
      factor13: () => `<h4>${t('tip.monthsPaid', 13)}</h4><p>${t('tip.f13')}</p>${sources('cpf')}`,
      factor14: () => `<h4>${t('tip.monthsPaid', 14)}</h4><p>${t('tip.f14')}</p>${sources('cpf')}`,
      joint: () => `<h4>${t('tip.jointH')}</h4><p>${t('tip.joint')}</p>${sources('spouse', 'qcr')}`,
      reg: () => `<h4>${t('region')}</h4><p>${t('tip.reg')}</p>${sources('table', 'pwc')}`,
      size: () => `<h4>${t('employerSize')}</h4><p>${t('tip.size')}</p>${sources('cpf', 'eir')}`,
      paToggle: () => `<h4>${t('comp.ben')}</h4><p>${t('tip.paToggle')}</p>${sources('wisPay', 'gstv')}`,
      ben: r => {
        const b = r && r.b;
        return `<h4>${t('comp.ben')}</h4><p>${t('tip.ben')}</p>${b ? `<table>
          ${b.wis ? row(t('tip.wis'), b.wis) : ''}${b.gstv ? row(t(b.gstv > 0 ? 'tip.gstv' : 'tip.gstvLost'), b.gstv) : ''}${tot(t('tip.benYear'), b.ben)}</table>
          ${b.wis ? `<p class="m">${t('tip.wisCpf', eur(b.wisFull - b.wis), s.regime === 'freelance')}</p>` : ''}` : ''}${sources('wisPay', 'wisSplit', 'gstv', 'gstvLimit')}`;
      },
      care: r => {
        const d = r && r.b && r.b.careDet;
        return `<h4>${t('comp.care')}</h4><p>${t('tip.care', eur(P.care.fee), eur(P.care.basic))}</p>${d ? `<table>
          ${row(t('tip.carePay'), d.pay)}${row(t('tip.carePer'), d.per)}${d.without ? row('− ' + t('tip.careWithout'), -d.without) : ''}
          ${tot(t('tip.careYear', s.children), r.b.care)}</table>` : ''}${sources('care', 'careFee')}`;
      },
      gross: r => `<h4>${t('bd.gross')}</h4><p>${r && r.u.m != null ? t('tip.grossCalc', eur2(r.u.m), s.factor, eur(r.G)) : ''} ${t('tip.gross')}</p>`,
      cost: r => {
        if (!r) return `<h4>${t('tip.costH')}</h4><p>${t('tip.costShort')}</p>`;
        return `<h4>${t('bd.cost')}</h4><table>${row(t('bd.gross'), r.G)}${row(t('comp.er'), r.parts.er)}${row(t('comp.sdl'), r.parts.sdl)}${tot(t('tip.costH'), r.cost)}</table><p class="m">${t('tip.costM')}</p>`;
      },
      er: r => {
        const c = r && r.cp;
        return `<h4>${t('comp.er')}</h4><p>${t('tip.er')}</p>${c && c.er ? `<table>
          ${row(`${pc(c.rate.er)} × ${eur(c.ow)}`, c.rate.er * c.ow)}
          ${c.aw ? row(`${pc(c.rate.er)} × ${eur(c.aw)} ${t('tip.awShort')}`, c.rate.er * c.aw) : ''}
          ${tot(t('total'), c.er)}</table>` : `<p>${t(s.region === 'for' ? 'tip.noCpfFor' : 'tip.noCpfLow')}</p>`}${sources('cpf', 'other')}`;
      },
      sdl: r => `<h4>${t('comp.sdl')}</h4><p>${t('tip.sdl')}</p>${r && r.sd ? `<table>${tot(t('total'), r.sd)}</table>` : ''}${sources('other')}`,
      ee: r => {
        const c = r && r.cp;
        return `<h4>${t('comp.ee')}</h4><p>${t('tip.ee')}</p>${c && c.ee ? `<table>
          ${c.phase ? (c.aw ? '' : row(t('tip.phase', pc(3 * c.rate.ee), eur(P.cpf.eeFrom)), c.ee)) : row(`${pc(c.rate.ee)} × ${eur(c.ow + c.aw)}`, c.ee)}
          ${tot(t('youPay'), c.ee)}</table>` : `<p>${t(s.region === 'for' ? 'tip.noCpfFor' : 'tip.noCpfLow')}</p>`}${sources('table')}`;
      },
      eir: () => `<h4>${t('bd.eir')}</h4><p>${t('tip.eir')}</p>${sources('eir')}`,
      cpfRel: () => `<h4>${t('bd.cpfRel')}</h4><p>${t('tip.cpfRel')}</p>${sources('reliefs')}`,
      spouse: () => `<h4>${t('bd.spouse')}</h4><p>${t('tip.spouse')}</p>${sources('spouse')}`,
      qcr: () => `<h4>${t('bd.qcr')}</h4><p>${t('tip.qcr')}</p>${sources('qcr')}`,
      taxable: r => `<h4>${t('bd.taxable')}</h4><p>${t('tip.taxable')}</p>${r ? `<table>${row(t('bd.gross'), r.hh.me.G)}${reliefRows(r.hh.me)}${tot(t('bd.taxable'), r.hh.me.ci)}</table>` : ''}${sources('reliefs')}`,
      ir: r => `<h4>${t('comp.ir')}</h4><p>${t('tip.ir')}</p>${r ? irTable(r) : ''}${sources('rates', 'pwc')}`,
      partner: r => `<h4>${t('bd.partner')}</h4><p>${t('tip.partner')}</p>${r && r.wo ? `<table>${row(t('tip.partnerWith'), r.hh.them.tax)}${row(t('tip.partnerWithout'), r.wo.total)}</table>` : ''}`,
      vat: r => `<h4>${t('tip.vatH')}</h4>
        <p>${t('tip.vat1', vr(s.vatRate) + '%', eur(100), eur(100 + s.vatRate, 2), eur(s.vatRate, 2))}</p>
        <p>${t('tip.vat2', vr(s.vatRate), vr(100 + s.vatRate), pct(x.vatShare(), 2))}</p>
        ${r ? `<p>${t('tip.vat3', eur(r.net), pct(x.vatShare(), 2), eur(r.parts.vat))}</p>` : ''}
        <p class="m">${t('tip.vatM')}</p>${sources('other')}`,
      net: r => `<h4>${t('bd.net')}</h4><p>${t('tip.net', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('yourNetPay')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? t('tip.yoursCalc', eur(r.net - r.parts.vat), pct((r.net - r.parts.vat) / r.cost)) : ''}</p>`,
    };
    const freelanceTips = {
      cost: () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`,
      gross: () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`,
      reg: () => `<h4>${t('region')}</h4><p>${t('f.tip.reg')}</p>${sources('medisave')}`,
      size: () => `<h4>${t('employerSize')}</h4><p>${t('f.tip.size')}</p>${sources('medisave', 'eir')}`,
      deemed: r => `<h4>${t('bd.deemed')}</h4><p>${t('f.tip.deemed')}</p>${r && r.u.deemed ? `<table>${tot(`${pc(P.deemed.rate)} × ${eur(r.G)}`, r.u.deemed)}</table>` : ''}${sources('deemed')}`,
      nti: r => `<h4>${t('bd.nti')}</h4><p>${t('f.tip.nti')}${r ? ` <b>${eur(r.u.nti)}</b>` : ''}</p>${sources('deemed', 'medisave')}`,
      ms: r => {
        const c = P.medisave, rate = c.rate[s.size] || c.rate.a44, u = r && r.u;
        return `<h4>${t('comp.ms')}</h4><p>${t('f.tip.ms')}</p>${r && r.parts.ms ? `<table>
          ${u.nti > c.full ? row(`${pc(rate)} × ${eur(Math.min(u.nti, c.cap))}`, r.parts.ms)
            : u.nti > c.half ? row(`${pc(rate / 2)} × ${eur(c.half)}`, rate / 2 * c.half) + row(`${pc(2 * rate)} × ${eur(u.nti - c.half)}`, 2 * rate * (u.nti - c.half))
            : row(`${pc(rate / 2)} × ${eur(u.nti)}`, r.parts.ms)}
          ${tot(t('youPay'), r.parts.ms)}</table>` : `<p>${t(s.region === 'for' ? 'f.tip.noMsFor' : 'f.tip.noMsLow', eur(c.from))}</p>`}${sources('medisave')}`;
      },
      cpfRel: () => `<h4>${t('bd.msRel')}</h4><p>${t('f.tip.cpfRel')}</p>${sources('medRelief')}`,
      taxable: r => `<h4>${t('bd.taxable')}</h4><p>${t('f.tip.taxable')}</p>${r ? `<table>${row(t('bd.nti'), r.hh.me.G)}${reliefRows(r.hh.me)}${tot(t('bd.taxable'), r.hh.me.ci)}</table>` : ''}${sources('reliefs')}`,
      net: r => `<h4>${t('f.yourNetSalary')}</h4><p>${t('f.tip.net')}${r ? ` <b>${eur(r.net)}</b>` : ''}</p>`,
      yours: r => `<h4>${t('tip.yoursH')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? ` <b>${eur(r.net - r.parts.vat)}</b> (${pct((r.net - r.parts.vat) / r.cost)})` : ''}</p>`,
    };
    return { tipBuilders, ministerTips, freelanceTips };
  }

  function breakdown(r) {
    const p = r.parts, min = r.regime === 'minister', fl = r.regime === 'freelance', me = r.hh.me;
    const L = [];
    if (fl) {
      L.push({ op: '', k: 'gross', label: t('f.basis.gross'), v: r.G }, { op: '−', k: 'ms', label: t('comp.ms'), v: p.ms, tax: p.ms });
      if (r.u.deemed) L.push({ op: '', k: 'deemed', label: t('bd.deemed'), v: r.u.deemed, cls: 'sub' });
      L.push({ op: '', k: 'nti', label: t('bd.nti'), v: r.u.nti, cls: 'sub' });
    } else L.push({ op: '', k: 'gross', label: t(min ? 'bd.minGross' : 'bd.gross'), v: r.G });
    if (p.er > .5) L.push({ op: '+', k: 'er', label: t('comp.er'), v: p.er, tax: p.er, cls: 'sub' });
    if (p.sdl > .5) L.push({ op: '+', k: 'sdl', label: t('comp.sdl'), v: p.sdl, tax: p.sdl, cls: 'sub' });
    if (!fl) L.push(
      { op: '=', k: 'cost', label: t(min ? 'bd.stateCost' : 'bd.cost'), v: r.cost, cls: 'tot' },
      { op: '', k: 'gross', label: t(min ? 'bd.minGross' : 'bd.gross'), v: r.G },
    );
    if (p.ee > .5) L.push({ op: '−', k: 'ee', label: t('comp.ee'), v: p.ee, tax: p.ee });
    L.push({ op: '', k: 'eir', label: t('bd.eir'), v: me.eir, cls: 'sub' });
    if (me.cpfRel > .5) L.push({ op: '', k: 'cpfRel', label: t(fl ? 'bd.msRel' : 'bd.cpfRel'), v: me.cpfRel, cls: 'sub' });
    if (me.sp) L.push({ op: '', k: 'spouse', label: t('bd.spouse'), v: me.sp, cls: 'sub' });
    if (me.qcr) L.push({ op: '', k: 'qcr', label: t('bd.qcr'), v: me.qcr, cls: 'sub' });
    L.push({ op: '', k: 'taxable', label: t('bd.taxable'), v: me.ci, cls: 'sub' });
    if (r.wo) {
      const dp = r.hh.them.tax - r.wo.total;
      L.push({ op: '−', k: 'ir', label: t('tip.yourReturn'), v: me.tax, tax: me.tax });
      if (Math.abs(dp) > .5) L.push({ op: dp < 0 ? '+' : '−', k: 'partner', label: t('bd.partner'), v: Math.abs(dp), tax: dp });
    } else L.push({ op: '−', k: 'ir', label: t('comp.ir'), v: p.ir, tax: p.ir });
    for (const k of ['ben', 'care']) if (Math.abs(p[k]) > .5) L.push({ op: p[k] < 0 ? '+' : '−', k, label: t('comp.' + k), v: Math.abs(p[k]), tax: p[k] });
    L.push({ op: '=', k: 'net', label: t(fl ? 'f.yourNetSalary' : 'bd.net'), v: r.net, cls: 'tot' });
    return L;
  }

  const TAX_STEPS = [[20000, 'taxStart'], [40000, 'tax7'], [80000, 'tax11'], [120000, 'tax15'], [160000, 'tax18']];

  function zones(x) {
    const pc = v => vr(v * 100) + '%';
    const s = x.s, c = P.cpf, md = P.medisave, M = x.months(), env = x.env();
    const fl = s.regime === 'freelance', cit = s.region === 'cit', keep = 1 - P.deemed.rate;
    const turn = nti => nti / (nti <= P.deemed.max * keep ? keep : 1) / M;
    const Z = [];
    const add = (k, kind, m0, m1, ...args) => Z.push({ k, kind, band: [m0, m1], args });
    const edge = P.deemed.max / M;
    if (fl) {
      if (cit) {
        const r = md.rate[s.size] || md.rate.a44;
        add('medStart', 'cliff', turn(md.from), turn(md.from), eur(md.from), pc(r / 2));
        add('medPhase', 'trap', turn(md.half), turn(md.full), eur(md.half), eur(md.full), pc(r / 2), pc(r));
        add('medCap', 'relief', turn(md.cap), turn(md.cap), eur(md.cap), eur(r * md.cap));
      }
      add('deemed', 'cliff', edge, edge, eur(P.deemed.max), pc(P.deemed.rate), cit);
    } else if (cit) {
      const r = (c[s.size] || c.a44).ee, top = Math.min(c.ow, c.annual / M);
      add('cpfStart', 'trap', c.eeFrom, c.eeFull, pc(3 * r), pc(r));
      add('cpfTop', 'relief', top, top, M > 12, eur(c.ow), eur(c.annual));
    }
    if (s.household === 'joint' && env.partner.G > P.spouse.maxIncome && household({ G: 0, ee: 0, age: 'a44' }, env.partner, s.children).them.tax > 0) {
      const m = fl ? turn(P.spouse.maxIncome) : P.spouse.maxIncome / M;
      add('spouse', 'cliff', m, m, eur(P.spouse.maxIncome), eur(P.spouse.relief), fl);
    }
    if (s.pa && cit) {
      const couple = s.household === 'joint', pG = couple ? env.partner.G : 0, kids = s.children, w = P.wis, table = workfare(w.flat[0], s.size);
      const inc = v => fl ? tradeIncome(v * M) : v * M, reach = y => x.firstMonthly(v => inc(v) > y, 0, 100000);
      if (!fl && table && !(pG > w.spouse)) {
        const a = reach(12 * w.flat[1]), b = reach(12 * w.to);
        add('wis', 'trap', a, b, eur(table * w.cash), pc(w.cash), eur(workfare(w.to, s.size) * w.cash));
      }
      const v = reach(P.gstv.max);
      add('gstv', 'cliff', v, v, eur(P.gstv.max), eur(P.gstv.cash));
      if (s.care && kids > 0) {
        const size = 1 + (couple ? 1 : 0) + kids, aid = y => careMonth((y + pG) / 12, size), drops = [];
        const limits = P.care.bands.flatMap(b => size >= P.care.perHead ? [b[0], b[1] * size] : [b[0]]).sort((a, b) => a - b);
        for (const l of limits) {
          const y = 12 * l - pG, lost = kids * (aid(y) - aid(y + 1));
          if (y > 0 && lost > 1) drops.push({ m: reach(y), lost });
        }
        if (drops.length) {
          const worst = drops.reduce((a, d) => d.lost > a.lost ? d : a);
          add('care', 'trap', Math.max(0, drops[0].m - 150), drops[drops.length - 1].m, eur(worst.lost), x.fmtM(worst.m, 10), drops.length, pG > 0);
        }
      }
    }
    for (const [ci, k] of TAX_STEPS) {
      if (k === 'taxStart' && cit) continue;
      const i = P.brackets.findIndex(b => b[0] === ci);
      const m = x.firstMonthly(v => compute(v * M, s, env).hh.me.ci > ci, 0, 100000);
      // A bracket that starts right at one of the freelance thresholds can't be told apart from it on the chart.
      const hidden = fl && (Math.abs(m - edge) < 1 || (cit && Math.abs(m - turn(md.cap)) < 250));
      if (m && !hidden) add(k, 'step', m, m, eur(ci), pc(P.brackets[i][1]), pc(P.brackets[i + 1][1]));
    }
    return Z;
  }

  // Social benefits a month on 1 January 2027, for the compare page and the map: see `social` in add_country.md.
  const SOCIAL = {
    minIncome: { name: 'ComCare Short-to-Medium-Term Assistance', single: null, couple: null, couple2: null, housing: 'separate', housingSingle: null, from: '2025-04', src: ['https://ask.gov.sg/msf/questions/cm7itoel70155yb4uyejmqsbn', 'https://www.msf.gov.sg/media-room/article/lower-income-households-to-receive-enhanced-temporary-financial-assistance', 'https://www.msf.gov.sg/media-room/article/ComCare-Short-to-Medium-Term-Assistance'] },
    unemployment: { name: 'SkillsFuture Jobseeker Support', rate: 30, base: 'flat', rateLater: null, laterFrom: null, min: null, max: 1500, atMedian: 1500, months: 6, needMonths: 6, needWithin: 12, from: '2025-04', src: ['https://wsg.gov.sg/home/individuals/skillsfuture-jobseeker-support', 'https://www.mom.gov.sg/newsroom/press-releases/2024/0827-skillsfuture-jobseeker-support'] },
    child: { name: 'Baby Bonus Cash Gift', one: 67, two: 67, tested: false, until: 6.5, from: '2023-02', src: ['https://www.cpf.gov.sg/member/infohub/educational-resources/baby-bonus-benefits-and-support-for-new-parents', 'https://www.msf.gov.sg/media-room/article/eligible-families-to-receive--500-child-lifesg-credits-from-14-july-2026'] },
    leave: { motherWeeks: 16, motherPay: 100, fatherWeeks: 4, fatherPay: 100, sharedWeeks: 10, sharedPay: 100, from: '2026-04', src: ['https://www.mom.gov.sg/employment-practices/leave/maternity-leave/eligibility-and-entitlement', 'https://www.mom.gov.sg/employment-practices/leave/paternity-leave', 'https://www.mom.gov.sg/employment-practices/leave/shared-parental-leave'], fatherReserved: 4 },
    sick: { pay: 64, waitDays: 0, employerWeeks: 12, maxWeeks: 12, from: '2026-12', src: ['https://www.mom.gov.sg/employment-practices/leave/sick-leave/eligibility-and-entitlement'] },
    pension: { ageMen: 65, ageWomen: 65, floor: 903, minFull: null, from: '2025-04', src: ['https://www.cpf.gov.sg/member/retirement-income/government-support/silver-support-scheme', 'https://ask.gov.sg/msf/questions/cm7itoel70155yb4uyejmqsbn', 'https://www.cpf.gov.sg/member/retirement-income/monthly-payouts', 'https://www.mom.gov.sg/employment-practices/retirement'] },
    health: { kind: 'insurance' },
    // No recent official source confirms these.
    unsure: ['sick.pay'],
  };

  return {
    social: SOCIAL,
    benParts: r => ({ ben: r.b && [r.b, null, 1, { wis: 'Workfare', gstv: 'GST Voucher' }] }),
    GAPS: ['flTiming', 'flExpenses', 'flOther', 'mothers', 'workfare', 'gstv', 'care', 'rebate', 'next', 'polPay', 'polCpf', 'partner', 'wages', 'notIncl'],
    P, SRC, REF_WAGES, POLITICIANS, ROW_DEFS, COMP_KEYS, COMP_COLORS, BASE_TIP,
    currency: 'SGD', nextStep: 150,
    regions: REGIONS, sizes: AGES, minRoles: MIN_ROLES, factors: [12, 13, 14], factorDigits: 0, vatStandard: 9,
    benefits: ['ben', 'care'],
    features: { pa: true },
    options: [{ key: 'care', show: s => s.children > 0 && s.region === 'cit' }],
    communes: false,
    local: null,
    state: { salary: 5000, factor: 12, minRole: 'min', commune: '', region: 'cit', local: 0, vatRate: 9, size: 'a44', pa: true, care: false },
    urlFields: { status: ['region', 'str', REGIONS], age: ['size', 'str', AGES], benefits: ['pa', 'bool'], care: ['care', 'bool'], role: ['minRole', 'str', MIN_ROLES] },
    minSalary: role => PAY[role],
    env,
    compute,
    own: (p, plain, en) => ({ net: computeOfficial(p.lo, plain, en || env(plain), p.regime).net, allow: 0 }),
    segLabels: { ben: 'benLost', care: 'careLost' }, recvLabels: { ben: 'benReceived', care: 'careReceived' },
    polNote: p => CPF_ROLES.includes(p.regime) ? 'polNote.cpf' : 'polNote.official',
    polTipNote: p => 'polTipNote.' + p.key,
    polSrc: p => t('src.pol.' + p.key),
    polNoteLink: 'pay',
    refKeys: ['er', 'ee', 'ir', 'reliefs', 'ben', 'fl', 'vat', 'minister', 'notIncl'],
    tips, breakdown, zones,
    freelance: { kinds: ['sole'], keepSizes: true, src: { sole: ['medisave', 'deemed', 'medRelief'] } },
  };
};
