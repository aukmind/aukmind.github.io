// India salary rules for tax year 2026-27 (1 April 2026 to 31 March 2027). Loaded by ../index.html?country=in.
window.TAX_COUNTRY = ({ t, eur, eur2, num, pct, int, vr, esc, link, sources }) => {
  const INF = Infinity;
  // The region row picks the income tax regime; the size row picks how the employer pays the provident fund.
  const REGIONS = ['new', 'old'];
  const SIZES = ['cap', 'full', 'none'];
  const MIN_ROLES = ['mos', 'cabinet', 'pm'];

  const P = {
    slabs: {
      new: [[400000, 0], [800000, .05], [1200000, .10], [1600000, .15], [2000000, .20], [2400000, .25], [INF, .30]],
      old: [[250000, 0], [500000, .05], [1000000, .20], [INF, .30]],
    },
    std: { new: 75000, old: 50000 },
    rebate: { new: { max: 60000, upTo: 1200000, relief: true }, old: { max: 12500, upTo: 500000, relief: false } },
    surcharge: {
      new: [[5000000, .10], [10000000, .15], [20000000, .25], [50000000, .25]],
      old: [[5000000, .10], [10000000, .15], [20000000, .25], [50000000, .37]],
    },
    cess: .04,
    c80: 150000,
    // Reference table only: new regime on taxable income.
    brackets: [[400000, 0], [800000, .05], [1200000, .10], [1600000, .15], [2000000, .20], [2400000, .25], [INF, .30]],
    pf: { ee: .12, er: .12, eps: .0833, edli: .005, admin: .005, ceiling: 25000, basic: .5 },
    esi: { ee: .0075, er: .0325, upTo: 21000 },
    // Presumptive scheme for professionals: share of receipts taxed, and the receipts limit when cash stays under 5%.
    pres: { share: .5, max: 7500000 },
    pt: { lo: 7500, hi: 10000, mid: 175 * 12, top: 2500 },
    // Ladki Bahin (Maharashtra): a month for one woman aged 21 to 65, while the family's yearly income stays up to `upTo`.
    lb: { pay: 1500, upTo: 250000 },
    mp: 124000,
    sumptuary: { pm: 3000, cabinet: 2000, mos: 1000 },
    da: .63,
  };

  const REF_WAGES = [
    { key: 'min', m: 18456, year: 2025, color: '--w-min' },
    { key: 'avg', m: 22699, year: 2025, color: '--w-avg' },
  ];

  const PAY = Object.fromEntries(MIN_ROLES.map(k => [k, (P.mp + P.sumptuary[k]) * 12]));
  PAY.mp = P.mp * 12;
  const DOC_MP = 'https://www.mpa.gov.in/static/uploads/2026/09/bc676c73d2eb46d2802297624d13c541.pdf';
  const DOC_FAQ = 'https://www.labour.gov.in/static/uploads/2026/11/da640b1558a315e81e22ce5ac12f463f.pdf';
  const POLITICIANS = [
    { kind: 'stat', key: 'pm', icon: '⭐', regime: 'pm', lo: PAY.pm, hi: PAY.pm, url: DOC_MP },
    { kind: 'stat', key: 'cabinet', icon: '💼', regime: 'cabinet', lo: PAY.cabinet, hi: PAY.cabinet, url: DOC_MP },
    { kind: 'stat', key: 'mos', icon: '📎', regime: 'mos', lo: PAY.mos, hi: PAY.mos, url: DOC_MP },
    { kind: 'stat', key: 'mp', icon: '🏛️', regime: 'mp', lo: PAY.mp, hi: PAY.mp, url: DOC_MP },
    { kind: 'gov', name: 'Surya Kant', role: 'cji', lo: 280000 * 12, hi: 280000 * 12 * (1 + P.da), url: 'https://en.wikipedia.org/wiki/Chief_Justice_of_India' },
    { kind: 'gov', name: 'T. V. Somanathan', role: 'cabsec', lo: 250000 * 12, hi: 250000 * 12 * (1 + P.da), url: 'https://en.wikipedia.org/wiki/Cabinet_Secretary_(India)' },
  ];

  const SRC = {
    act: 'https://egazette.gov.in/WriteReadData/2025/265620.pdf',
    rates: 'https://www.incometax.gov.in/iec/foportal/help/individual/return-applicable-1',
    fa: 'https://crosscheckai.in/finance-acts/2026/income-tax-rates-tax-year-2026-27',
    codes: DOC_FAQ,
    ceiling: 'https://pib.gov.in/PressReleasePage.aspx?PRID=2310973&lang=1&reg=3',
    pf: 'https://www.corplawupdates.in/updates/epfo-wage-ceiling-rs-25000-cabinet-approval-2026',
    esi: 'https://esic.gov.in/attachments/circularfile/New_wage_definition_u_s_2_88_of_The_Code_on_Social_Security_2020_1765902209.pdf',
    pt: 'https://calcguru.in/professional-tax-maharashtra/',
    minWage: 'https://www.simpliance.in/uploads/notifdocs/2626/the-delhi-minimum-wages-notification-apr-2025.pdf',
    wages: 'https://mospi.gov.in/uploads/publications_reports/publications_reports1780040415321_0624fb13-fb47-40bc-b470-7c7e9635c3ef_PLFS_2025_F_REV_29052026.pdf',
    mp: DOC_MP,
    minister: 'https://www.paygradecareers.com/pay-scales/mp-salary-india/',
    pres: 'https://taxguru.in/income-tax/section-44ada-section-58-presumptive-taxation-professionals-income-tax-act-2025.html',
    flCheck: 'https://www.indianbusinesstools.com/tools/presumptive-tax-calculator',
    lb: 'https://righttoinformation.wiki/yojana/ladki-bahin-yojana',
    lbCheck: 'https://www.lokmattimes.com/maharashtra/majhi-ladki-bahin-yojana-data-to-go-to-income-tax-department-rs1500-aid-only-for-eligible-women-a525',
    vat: 'https://www.cleartax.com/in/gst-rates',
  };

  const slices = (x, br) => {
    const out = []; let lo = 0;
    for (const [hi, r] of br) { if (x > lo) out.push({ from: lo, to: Math.min(x, hi), r, amt: (Math.min(x, hi) - lo) * r }); lo = hi; }
    return out;
  };
  const slabTax = (ti, reg) => slices(ti, P.slabs[reg]).reduce((a, b) => a + b.amt, 0);

  // Tax after the 87A rebate, before surcharge. The new regime caps the tax just above 12 lakh at the income above it.
  function afterRebate(ti, reg) {
    const base = slabTax(ti, reg), rb = P.rebate[reg];
    if (ti <= rb.upTo) return { base, rebate: Math.min(base, rb.max), tax: Math.max(0, base - rb.max) };
    if (rb.relief && base > ti - rb.upTo) return { base, rebate: base - (ti - rb.upTo), tax: ti - rb.upTo };
    return { base, rebate: 0, tax: base };
  }

  // Surcharge with marginal relief: tax + surcharge can't rise by more than the income above each threshold.
  function surcharge(ti, tax, reg) {
    const steps = P.surcharge[reg];
    let i = -1;
    steps.forEach(([at], k) => { if (ti > at) i = k; });
    if (i < 0) return { rate: 0, sc: 0, relief: 0 };
    const [T, rate] = steps[i];
    const rateT = i > 0 ? steps[i - 1][1] : 0;
    const full = tax * rate;
    const capped = afterRebate(T, reg).tax * (1 + rateT) + (ti - T) - tax;
    const sc = Math.max(0, Math.min(full, capped));
    return { rate, sc, relief: full - sc };
  }

  function incomeTax(ti, reg) {
    const ab = afterRebate(ti, reg);
    const s = surcharge(ti, ab.tax, reg);
    const cess = P.cess * (ab.tax + s.sc);
    return { ti, reg, slices: slices(ti, P.slabs[reg]), ...ab, ...s, cess, total: ab.tax + s.sc + cess };
  }

  // Maharashtra rates: ₹200 a month above ₹10,000 (₹300 in February), ₹175 from ₹7,501.
  const profTax = (G, on) => {
    if (!on) return 0;
    const m = G / 12;
    return m > P.pt.hi ? P.pt.top : m > P.pt.lo ? P.pt.mid : 0;
  };

  // Labour Codes: provident fund and ESI both count on wages, at least half of pay, so basic is taken as 50% of gross.
  function employeeSide(G, s) {
    const basic = P.pf.basic * G / 12;
    const w = s.size === 'none' ? 0 : s.size === 'full' ? basic : Math.min(basic, P.pf.ceiling);
    const wc = Math.min(w, P.pf.ceiling);
    const eePf = P.pf.ee * w * 12;
    const eps = P.pf.eps * wc * 12, epf = P.pf.er * w * 12 - eps;
    const edli = P.pf.edli * wc * 12, admin = P.pf.admin * w * 12;
    const esiOn = G > 0 && basic <= P.esi.upTo, esiW = esiOn ? basic * 12 : 0;
    const esiEe = P.esi.ee * esiW, esiEr = P.esi.er * esiW;
    const pt = profTax(G, s.cadre);
    return { G, m: G / s.factor, w, eePf, eps, epf, edli, admin, esiW, esiEe, esiEr, pt,
      er: eps + epf + edli + admin + esiEr, ee: eePf + esiEe };
  }

  const taxableOf = (u, reg) => {
    const std = Math.min(u.G, P.std[reg]);
    const ptDed = reg === 'old' ? u.pt : 0;
    const c80 = reg === 'old' ? Math.min(P.c80, u.eePf) : 0;
    return { std, ptDed, c80, ti: Math.max(0, u.G - std - ptDed - c80) };
  };

  const vatOf = (s, net) => s.vat ? Math.max(0, net) * s.vatRate / (100 + s.vatRate) : 0;

  const partnerPay = s => s.household === 'joint' ? Math.max(0, Number(s.partnerGross) || 0) : 0;
  // The home's aid with your pay minus without it. A home without any other pay isn't compared with living on aid.
  function ladkiBahin(G, s) {
    if (!s.pa || !s.ladki || s.regime === 'minister') return { paid: 0, without: 0, year: 0 };
    const other = partnerPay(s), due = income => income <= P.lb.upTo ? 12 * P.lb.pay : 0;
    const paid = due(G + other), without = other > 0 ? due(other) : 0;
    return { family: G + other, paid, without, year: paid - without };
  }

  // Other sources: no standard deduction. Old regime, because the new one taxes the constituency and daily allowances.
  function computeMinister(G, s, env, role = s.minRole) {
    const it = incomeTax(G, 'old');
    const net = G - it.total;
    return { G, cost: G, net, u: { G, role }, tx: { std: 0, ptDed: 0, c80: 0, ti: G }, it, regime: 'minister',
      parts: { er: 0, ee: 0, ir: it.total, pt: 0, lb: 0, vat: vatOf(s, net) } };
  }

  function computeFreelance(G, s) {
    const pt = s.cadre ? Math.min(P.pt.top, G) : 0;
    const profit = s.fl === 'pres' ? P.pres.share * G : G - pt;
    const it = incomeTax(profit, s.region === 'old' ? 'old' : 'new');
    const lb = ladkiBahin(G, s), net = G - pt - it.total + lb.year;
    return { G, cost: G, net, u: { G, kind: s.fl, profit }, tx: { std: 0, ptDed: 0, c80: 0, ti: profit }, it, lb, regime: 'freelance',
      parts: { er: 0, ee: 0, ir: it.total, pt, lb: -lb.year, vat: vatOf(s, net) } };
  }

  function compute(G, s, env) {
    if (s.regime === 'freelance') return computeFreelance(G, s);
    if (s.regime === 'minister') return computeMinister(G, s, env);
    const reg = s.region === 'old' ? 'old' : 'new';
    const u = employeeSide(G, s);
    const tx = taxableOf(u, reg);
    const it = incomeTax(tx.ti, reg);
    const lb = ladkiBahin(G, s), net = G - u.ee - u.pt - it.total + lb.year;
    return { G, cost: G + u.er, net, u, tx, it, lb,
      parts: { er: u.er, ee: u.ee, ir: it.total, pt: u.pt, lb: -lb.year, vat: vatOf(s, net) } };
  }

  const COMP_KEYS = ['er', 'ee', 'ir', 'pt', 'lb', 'vat'];
  const COMP_COLORS = { er: 'var(--k-er)', ee: 'var(--k-ee)', ir: 'var(--k-ir)', pt: 'var(--k-com)', lb: 'var(--k-pa)', vat: 'var(--k-vat)' };
  const ROW_DEFS = [
    { key: 'full', color: 'var(--c-full)', set: ['er', 'ee', 'ir', 'pt', 'lb', 'vat'], base: 'cost' },
    { key: 'work', color: 'var(--c-work)', set: ['er', 'ee', 'ir', 'pt', 'lb'], base: 'cost' },
    { key: 'employee', color: 'var(--c-emp)', set: ['ee', 'ir', 'pt', 'lb'], base: 'G' },
  ];
  const BASE_TIP = { cost: 'cost', G: 'gross' };

  function tips(x) {
    const s = x.s;
    const row = (label, v) => `<tr><td>${label}</td><td>${eur(v)}</td></tr>`;
    const tot = (label, v) => `<tr class="t"><td>${label}</td><td>${eur(v)}</td></tr>`;
    const irTable = it => {
      const br = it.slices.filter(b => b.r > 0).map(b => row(`${eur(b.from)} – ${eur(b.to)} × ${pct(b.r, 0)}`, b.amt)).join('');
      return `${row(t('bd.taxable'), it.ti)}${br}
        ${it.rebate > 0 ? row('− ' + t('bd.rebate'), -it.rebate) : ''}
        ${it.sc > 0 ? row(`+ ${t('bd.surcharge')} ${pct(it.rate, 0)}`, it.sc) : ''}
        ${it.relief > .5 ? row(t('tip.scRelief'), -it.relief) : ''}
        ${it.cess > 0 ? row(`+ ${t('bd.cess')} 4%`, it.cess) : ''}
        ${tot(t('comp.ir'), it.total)}`;
    };
    const ministerTips = {
      gross: () => `<h4>${t('bd.minGross')}</h4><p>${t('tip.minGross')}</p>${sources('mp', 'minister')}`,
      cost: () => `<h4>${t('bd.stateCost')}</h4><p>${t('tip.stateCost')}</p>`,
      er: () => `<h4>${t('comp.er')}</h4><p>${t('tip.minEr')}</p>`,
      ee: () => `<h4>${t('comp.ee')}</h4><p>${t('tip.minEe')}</p>`,
      pt: () => `<h4>${t('comp.pt')}</h4><p>${t('tip.minPt')}</p>`,
      std: () => `<h4>${t('bd.std')}</h4><p>${t('tip.minStd')}</p>`,
    };
    const tipBuilders = {
      ministerRules: () => `<h4>${t('ministerOn')}</h4><p>${t('tip.ministerRules')}</p>${sources('mp', 'minister', 'act')}`,
      factor12: () => `<h4>${t('tip.monthsPaid', 12)}</h4><p>${t('tip.f12')}</p>`,
      joint: () => `<h4>${t('tip.jointH')}</h4><p>${t('tip.joint')}</p>${sources('act')}`,
      cadre: () => `<h4>${t('comp.pt')}</h4><p>${t('tip.pt')}</p>${sources('pt')}`,
      reg: () => `<h4>${t('region')}</h4><p>${t('tip.reg')}</p>${sources('act', 'rates')}`,
      size: () => `<h4>${t('employerSize')}</h4><p>${t('tip.size')}</p>${sources('ceiling', 'codes', 'pf')}`,
      gross: r => `<h4>${t('bd.gross')}</h4><p>${r && r.u.m != null ? t('tip.grossCalc', eur2(r.u.m), s.factor, eur(r.G)) : ''} ${t('tip.gross')}</p>`,
      cost: r => {
        if (!r) return `<h4>${t('tip.costH')}</h4><p>${t('tip.costShort')}</p>`;
        return `<h4>${t('bd.cost')}</h4><table>${row(t('bd.gross'), r.G)}${row(t('comp.er'), r.parts.er)}${tot(t('tip.costH'), r.cost)}</table><p class="m">${t('tip.costM')}</p>`;
      },
      er: r => {
        const u = r && r.u;
        return `<h4>${t('comp.er')}</h4><p>${t('tip.er')}</p>${u && u.eps != null ? `<table>
          ${u.w ? row(t('tip.pfWage'), u.w * 12) : ''}
          ${u.eps ? row(`${t('bd.eps')} 8.33%`, u.eps) : ''}
          ${u.epf ? row(`${t('bd.epf')} 3.67%`, u.epf) : ''}
          ${u.edli ? row(`${t('bd.edli')} 0.5%`, u.edli) : ''}
          ${u.admin ? row(`${t('bd.admin')} 0.5%`, u.admin) : ''}
          ${u.esiW ? row(t('tip.esiWage'), u.esiW) : ''}
          ${u.esiEr ? row(`${t('bd.esi')} 3.25%`, u.esiEr) : ''}
          ${tot(t('total'), r.parts.er)}</table>` : ''}${sources('ceiling', 'pf', 'esi')}`;
      },
      ee: r => {
        const u = r && r.u;
        return `<h4>${t('comp.ee')}</h4><p>${t('tip.ee')}</p>${u && u.eePf != null ? `<table>
          ${u.w ? row(t('tip.pfWage'), u.w * 12) : ''}
          ${u.eePf ? row(`${t('bd.epf')} 12%`, u.eePf) : ''}
          ${u.esiW ? row(t('tip.esiWage'), u.esiW) : ''}
          ${u.esiEe ? row(`${t('bd.esi')} 0.75%`, u.esiEe) : ''}
          ${tot(t('youPay'), r.parts.ee)}</table>` : ''}${sources('ceiling', 'codes', 'esi')}`;
      },
      pt: r => `<h4>${t('comp.pt')}</h4><p>${t('tip.pt')}</p>${r && r.parts.pt ? `<table>${tot(t('youPay'), r.parts.pt)}</table>` : ''}${sources('pt')}`,
      std: r => `<h4>${t('bd.std')}</h4><p>${t('tip.std')}</p>${r ? `<p>${eur(r.tx.std)}</p>` : ''}${sources('act')}`,
      c80: r => `<h4>${t('bd.c80')}</h4><p>${t('tip.c80')}</p>${r ? `<p>${eur(r.tx.c80)}</p>` : ''}${sources('act')}`,
      ptDed: () => `<h4>${t('bd.ptDed')}</h4><p>${t('tip.ptDed')}</p>${sources('act')}`,
      taxable: r => `<h4>${t('bd.taxable')}</h4><p>${t('tip.taxable', r ? ` = <b>${eur(r.tx.ti)}</b>` : '')}</p>`,
      ir: r => {
        if (!r) return `<h4>${t('comp.ir')}</h4><p>${t('tip.irShort')}</p>${sources('act', 'rates', 'fa')}`;
        return `<h4>${t('comp.ir')}</h4><p class="m">${t('tip.irM', t('region.' + r.it.reg))}</p><table>${irTable(r.it)}</table>${sources('act', 'rates', 'fa')}`;
      },
      paToggle: () => `<h4>${t('comp.lb')}</h4><p>${t('tip.paToggle')}</p>${sources('lb', 'lbCheck')}`,
      ladki: () => `<h4>${t('comp.lb')}</h4><p>${t('tip.lb', eur(P.lb.pay), eur(P.lb.upTo))}</p>${sources('lb', 'lbCheck')}`,
      lb: r => `<h4>${t('comp.lb')}</h4><p>${t('tip.lb', eur(P.lb.pay), eur(P.lb.upTo))}</p>${r && r.lb && r.lb.family != null ? `<table>
        ${row(t('tip.lbFamily'), r.lb.family)}${row(t('tip.lbPaid'), r.lb.paid)}${r.lb.without ? row('− ' + t('tip.lbWithout'), -r.lb.without) : ''}${tot(t('tip.lbYear'), r.lb.year)}</table>` : ''}${sources('lb', 'lbCheck')}`,
      vat: r => `<h4>${t('tip.vatH')}</h4>
        <p>${t('tip.vat1', vr(s.vatRate) + '%', eur(100), eur(100 + s.vatRate, 2), eur(s.vatRate, 2))}</p>
        <p>${t('tip.vat2', vr(s.vatRate), vr(100 + s.vatRate), pct(x.vatShare(), 2))}</p>
        ${r ? `<p>${t('tip.vat3', eur(r.net), pct(x.vatShare(), 2), eur(r.parts.vat))}</p>` : ''}
        <p class="m">${t('tip.vatM')}</p>${sources('vat')}`,
      net: r => `<h4>${t('bd.net')}</h4><p>${t('tip.net', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('yourNetPay')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? t('tip.yoursCalc', eur(r.net - r.parts.vat), pct((r.net - r.parts.vat) / r.cost)) : ''}</p>`,
    };
    const src = s.fl === 'pres' ? ['act', 'pres'] : ['act'];
    const freelanceTips = {
      cost: () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`,
      gross: () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`,
      reg: () => `<h4>${t('region')}</h4><p>${t('f.tip.reg')}</p>${sources('act', 'rates')}`,
      cadre: () => `<h4>${t('comp.pt')}</h4><p>${t('f.tip.pt', s.fl)}</p>${sources('pt')}`,
      pt: r => `<h4>${t('comp.pt')}</h4><p>${t('f.tip.pt', s.fl)}</p>${r ? `<table>${tot(t('youPay'), r.parts.pt)}</table>` : ''}${sources('pt')}`,
      taxable: r => `<h4>${t('f.bd.taxable')}</h4><p>${t('f.tip.taxable', s.fl, pct(P.pres.share, 0))}${r ? ` <b>${eur(r.tx.ti)}</b>` : ''}</p>${sources(...src)}`,
      net: r => `<h4>${t('f.yourNetSalary')}</h4><p>${t('f.tip.net')}${r ? ` <b>${eur(r.net)}</b>` : ''}</p>`,
      yours: r => `<h4>${t('tip.yoursH')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? ` <b>${eur(r.net - r.parts.vat)}</b> (${pct((r.net - r.parts.vat) / r.cost)})` : ''}</p>`,
    };
    return { tipBuilders, ministerTips, freelanceTips };
  }

  function breakdown(r) {
    const lb = r.parts.lb, aid = Math.abs(lb) > .5 && { op: lb < 0 ? '+' : '−', k: 'lb', label: t('comp.lb'), v: Math.abs(lb), tax: lb };
    if (r.regime === 'freelance') {
      return [
        { op: '', k: 'gross', label: t('f.basis.gross'), v: r.G },
        r.parts.pt > .5 && { op: '−', k: 'pt', label: t('comp.pt'), v: r.parts.pt, tax: r.parts.pt },
        { op: '', k: 'taxable', label: t('f.bd.taxable'), v: r.tx.ti, cls: 'sub' },
        { op: '−', k: 'ir', label: t('comp.ir'), v: r.parts.ir, tax: r.parts.ir },
        aid,
        { op: '=', k: 'net', label: t('f.yourNetSalary'), v: r.net, cls: 'tot' },
      ].filter(Boolean);
    }
    const p = r.parts, min = r.regime === 'minister', u = r.u;
    const L = [{ op: '', k: 'gross', label: t(min ? 'bd.minGross' : 'bd.gross'), v: r.G }];
    if (!min) {
      if (u.eps + u.epf > .5) L.push({ op: '+', k: 'er', label: t('bd.erPf'), v: u.eps + u.epf + u.edli + u.admin, tax: u.eps + u.epf + u.edli + u.admin, cls: 'sub' });
      if (u.esiEr > .5) L.push({ op: '+', k: 'er', label: t('bd.esiEr'), v: u.esiEr, tax: u.esiEr, cls: 'sub' });
    }
    L.push(
      { op: '=', k: 'cost', label: t(min ? 'bd.stateCost' : 'bd.cost'), v: r.cost, cls: 'tot' },
      { op: '', k: 'gross', label: t(min ? 'bd.minGross' : 'bd.gross'), v: r.G },
    );
    if (!min) {
      if (u.eePf > .5) L.push({ op: '−', k: 'ee', label: t('bd.eePf'), v: u.eePf, tax: u.eePf });
      if (u.esiEe > .5) L.push({ op: '−', k: 'ee', label: t('bd.esiEe'), v: u.esiEe, tax: u.esiEe });
      if (p.pt > .5) L.push({ op: '−', k: 'pt', label: t('comp.pt'), v: p.pt, tax: p.pt });
    }
    L.push({ op: '', k: 'std', label: t('bd.std'), v: r.tx.std, cls: 'sub' });
    if (r.tx.ptDed > .5) L.push({ op: '', k: 'ptDed', label: t('bd.ptDed'), v: r.tx.ptDed, cls: 'sub' });
    if (r.tx.c80 > .5) L.push({ op: '', k: 'c80', label: t('bd.c80'), v: r.tx.c80, cls: 'sub' });
    L.push(
      { op: '=', k: 'taxable', label: t('bd.taxable'), v: r.tx.ti, cls: 'sub' },
      { op: '−', k: 'ir', label: t('comp.ir'), v: p.ir, tax: p.ir },
      aid,
      { op: '=', k: 'net', label: t('bd.net'), v: r.net, cls: 'tot' },
    );
    return L.filter(Boolean);
  }

  function zones(x) {
    const s = x.s, env = x.env(), mo = x.months(), k = 12 / mo;
    const reg = s.region === 'old' ? 'old' : 'new', fl = s.regime === 'freelance' ? s.fl : '';
    const at = m => compute(m * mo, s, env);
    const above = ti => x.firstMonthly(m => at(m).tx.ti > ti);
    const out = [], L = P.rebate[reg].upTo, start = above(L), other = partnerPay(s), lbEnd = (P.lb.upTo - other) / mo;
    if (s.pa && s.ladki && lbEnd > 0) out.push({ k: 'lb', kind: 'cliff', band: [lbEnd, lbEnd], args: [eur(P.lb.pay), eur(P.lb.upTo), other > 0] });
    if (reg === 'old') out.push({ k: 'rebateOld', kind: 'cliff', band: [start, start], args: [eur(L), eur(incomeTax(L + 1, 'old').total)] });
    else out.push({ k: 'rebate', kind: 'trap', band: [start, x.firstMonthly(m => m > start && at(m).it.rebate <= 0, start)], args: [eur(L), eur(start * mo), fl] });
    // In the old system both dips drown in the tax jump next to them.
    if (!fl && reg === 'new' && s.size === 'cap') {
      const m = P.pf.ceiling / P.pf.basic * k;
      out.push({ k: 'pf', kind: 'relief', band: [m, m], args: [eur(P.pf.ceiling), eur(P.pf.ceiling * P.pf.ee)] });
    }
    if (!fl && reg === 'new') {
      const m = P.esi.upTo / P.pf.basic * k;
      out.push({ k: 'esi', kind: 'relief', band: [m, m], args: [eur(P.esi.upTo), eur(P.esi.upTo * (P.esi.ee + P.esi.er))] });
    }
    const slabs = P.slabs[reg], last = slabs[slabs.length - 2], top = above(last[0]);
    out.push({ k: 'top', kind: 'step', band: [top, top], args: [eur(last[0]), pct(last[1], 0), pct(slabs[slabs.length - 1][1], 0), fl] });
    const steps = P.surcharge[reg].filter(([, r], i, all) => !i || r > all[i - 1][1]);
    steps.forEach(([T, rate], i) => {
      const from = above(T), next = steps[i + 1];
      const to = x.firstMonthly(m => m > from && at(m).it.relief <= .5, from, next ? above(next[0]) - 1 : undefined);
      out.push({ k: 'sur' + Math.round(rate * 100), kind: 'trap', band: [from, to || from], args: [eur(T), pct(rate, 0), i ? pct(steps[i - 1][1], 0) : ''] });
    });
    return out.filter(z => fl !== 'pres' || z.band[0] * mo < P.pres.max);
  }

  // Social benefits a month on 1 January 2027, for the compare page and the map: see `social` in add_country.md.
  const SOCIAL = {
    minIncome: { name: null, single: 0, couple: 0, couple2: 0, housing: 'none', housingSingle: null, from: '2026-08', src: ['https://wcd.delhi.gov.in/sites/default/files/WCD/marquee-files/delhi_lakshmi_yojana_eligibility_and_documents.pdf', 'https://newsonair.gov.in/delhi-government-approves-lakshmi-yojana-to-provide-%E2%82%B92500-monthly-assistance-to-eligible-women/', 'https://www.issa.int/sites/default/files/documents/2025-10/India.pdf', 'https://www.angelone.in/news/government-schemes/delhi-lakshmi-yojana-government-shifts-2-500-monthly-assistance-to-fds-till-january-2027'] },
    unemployment: { name: 'Rajiv Gandhi Shramik Kalyan Yojana (ESI)', rate: 50, base: 'gross', rateLater: 25, laterFrom: 13, min: null, max: 10500, atMedian: 5675, months: 24, needMonths: 24, needWithin: 24, from: '2026-12', src: ['https://www.issa.int/sites/default/files/documents/2025-10/India.pdf', 'https://www.corplawupdates.in/updates/esic-rajiv-gandhi-shramik-kalyan-yojana-claim-24-months', 'https://www.hrkatha.com/news/compensation-benefits/rgsky-provides-unemployment-insurance-for-24-months/', 'https://www.angelone.in/news/government-schemes/esic-extends-atal-beemit-vyakti-kalyan-yojana-till-june-2027-who-can-claim-unemployment-benefits', 'https://www.sgcms.com/regulatory-updates/esic-wage-ceiling-and-exempted-employee-re-notified-under-the-social-security-code/'] },
    child: { name: null, one: 0, two: 0, tested: false, until: null, from: '2024-01', src: ['https://www.issa.int/sites/default/files/documents/2025-10/India.pdf'] },
    leave: { motherWeeks: 26, motherPay: 50, fatherWeeks: 0, fatherPay: 0, sharedWeeks: 0, sharedPay: 0, from: '2024-01', src: ['https://www.issa.int/sites/default/files/documents/2025-10/India.pdf'], fatherReserved: 0 },
    sick: { pay: 33, waitDays: 2, employerWeeks: 0, maxWeeks: 13, from: '2024-01', src: ['https://www.issa.int/sites/default/files/documents/2025-10/India.pdf', 'https://labour.delhi.gov.in/labour/delhi-shops-act-1954'] },
    pension: { ageMen: 58, ageWomen: 58, floor: 2000, minFull: 1000, from: '2026-12', src: ['https://www.issa.int/sites/default/files/documents/2025-10/India.pdf', 'https://www.staffnews.in/wp-content/uploads/2026/12/eps-95-minimum-higher-pension-lok-sabha-105-21-12-2026.pdf', 'https://www.policybazaar.com/life-insurance/pension-plans/delhi-pension-scheme', 'https://www.patrika.com/en/national-news/rekha-gupta-unveils-plan-to-help-6-lakh-delhi-residents-19628578'] },
    health: { kind: 'tax' },
    // No recent official source confirms these.
    unsure: ['unemployment.atMedian', 'unemployment.needMonths', 'leave.motherPay', 'sick.pay', 'pension.floor'],
  };

  return {
    social: SOCIAL,
    GAPS: ['check', 'act2025', 'pfYear', 'pt', 'basic', 'esi', 'mp', 'da', 'wages', 'oldRegime', 'flExp', 'flSocial', 'lb', 'lbOther', 'ration'],
    P, SRC, REF_WAGES, POLITICIANS, ROW_DEFS, COMP_KEYS, COMP_COLORS, BASE_TIP,
    currency: 'INR', nextStep: 10000,
    regions: REGIONS, sizes: SIZES, minRoles: MIN_ROLES, factors: [12], factorDigits: 0, vatStandard: 18,
    benefits: ['lb'], options: [{ key: 'ladki' }],
    features: { cadre: true, pa: true },
    communes: false,
    local: null,
    state: { salary: 80000, factor: 12, minRole: 'cabinet', cadre: true, commune: '', region: 'new', local: 0, vatRate: 18, size: 'cap', pa: true, ladki: false },
    urlFields: {
      ptax: ['cadre', 'bool'], taxregime: ['region', 'str', REGIONS], pf: ['size', 'str', SIZES], role: ['minRole', 'str', MIN_ROLES], benefits: ['pa', 'bool'], ladki: ['ladki', 'bool'],
    },
    minSalary: role => PAY[role],
    env: () => ({}),
    compute,
    own: (p, plain, env) => ({ net: computeMinister(p.lo, plain, env, p.regime).net, allow: 0 }),
    segLabels: { lb: 'lbLost' }, recvLabels: { lb: 'lbReceived' },
    polNote: p => p.regime === 'mp' ? 'polNote.mp' : 'polNote.minister',
    polTipNote: p => p.role ? 'polTipNote.' + p.role : 'polNote.minister',
    polSrc: p => t('src.pol.' + (p.role || p.key)),
    polNoteLink: 'mp',
    refKeys: ['er', 'ee', 'ir', 'old', 'pt', 'lb', 'fl', 'vat', 'minister', 'notIncl'],
    tips, breakdown, zones,
    freelance: { kinds: ['pres', 'books'], max: { pres: P.pres.max }, src: { pres: ['act', 'pres', 'flCheck'], books: ['act'] } },
  };
};
