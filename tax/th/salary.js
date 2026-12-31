// Thailand salary rules for tax year 2026 (calendar year). Loaded by ../index.html?country=th.
window.TAX_COUNTRY = ({ t, eur, eur2, num, pct, int, vr, esc, link, sources }) => {
  const INF = Infinity;
  const MIN_ROLES = ['mp', 'minister', 'dpm', 'pm'];

  const P = {
    brackets: [[150000, 0], [300000, .05], [500000, .10], [750000, .15], [1000000, .20], [2000000, .25], [5000000, .30], [INF, .35]],
    expense: { rate: .5, max: 100000 },
    // Freelance: flat expenses for service fees, section 40(2), and liberal professions, section 40(6).
    fl: { fee: { rate: .5, max: 100000 }, lib: { rate: .3, max: INF } },
    // Second method: a share of turnover, ignored when it gives no more than `skip`.
    alt: { rate: .005, from: 120000, skip: 5000 },
    pers: 60000, spouse: 60000,
    // Second and later children born from 2018 get double; children are assumed born after 2018.
    child: 30000, childLater: 60000,
    ss: { rate: .05, cap: 17500 },
    // Workmen's Compensation Fund: lowest risk class (offices), yearly wage ceiling.
    wcf: { rate: .002, max: 240000 },
  };

  // Daily minimum wage in Bangkok, also the highest one, × 30 days.
  const REF_WAGES = [
    { key: 'min', m: 400 * 30, year: 2026, color: '--w-min' },
    { key: 'avg', m: 15853, year: 2026, color: '--w-avg' },
  ];

  // Monthly salary + position allowance, royal decrees of 2011 (government) and 2012 (Parliament).
  const PAY = { pm: (75590 + 50000) * 12, dpm: (74420 + 45500) * 12, minister: (73240 + 42500) * 12, mp: (71230 + 42330) * 12 };
  const DOC_GOV = 'https://www.thaipbs.or.th/now/content/294', DOC_MP = 'https://www.thaipbs.or.th/now/content/172';
  const POLITICIANS = [
    { kind: 'stat', key: 'pm', icon: '⭐', regime: 'pm', lo: PAY.pm, hi: PAY.pm, url: DOC_GOV },
    { kind: 'stat', key: 'dpm', icon: '🎖️', regime: 'dpm', lo: PAY.dpm, hi: PAY.dpm, url: DOC_GOV },
    { kind: 'stat', key: 'minister', icon: '💼', regime: 'minister', lo: PAY.minister, hi: PAY.minister, url: DOC_GOV },
    { kind: 'stat', key: 'mp', icon: '🏛️', regime: 'mp', lo: PAY.mp, hi: PAY.mp, url: DOC_MP },
  ];

  const SRC = {
    pit: 'https://taxsummaries.pwc.com/thailand/individual/taxes-on-personal-income',
    ded: 'https://www.pwc.com/th/en/tax/assets/thai-tax/2026-2027/thai-tax-booklet-2026-27.pdf',
    dedRd: 'https://www.rd.go.th/fileadmin/download/tax_deductions_update280168.pdf',
    couple: 'https://www.rd.go.th/fileadmin/tax_pdf/pit/2567/201267PIT90.pdf',
    exp: 'https://rd.go.th/556.html',
    alt: 'https://rd.go.th/555.html',
    ss: 'https://taxsummaries.pwc.com/thailand/individual/other-taxes',
    ssCap: 'https://kpmg.com/th/en/insights/2026/01/th-tax-news-flash-issue-157.html',
    sso: 'https://www.sso.go.th/',
    ewf: 'https://www.forvismazars.com/th/en/insights/doing-business-in-thailand/payroll/forvis-mazars-payroll-flash-news-september-2026',
    vat: 'https://www.pwc.com/th/en/pwc-tax-news-flash/2026/eng/tax-news-flash-05_2026.pdf',
    vatReg: 'https://www.forvismazars.com/th/en/insights/doing-business-in-thailand/tax/value-added-tax-vat-in-thailand',
    minWage: 'https://www.tilleke.com/insights/thailand-increases-minimum-wage-across-all-provinces',
    wages: 'https://hellopebl.com/resources/blog/average-salary-thailand/',
    pol: DOC_GOV,
    polMp: DOC_MP,
  };

  const slices = (x, br) => {
    const out = []; let lo = 0;
    for (const [hi, r] of br) { if (x > lo) out.push({ from: lo, to: Math.min(x, hi), r, amt: (Math.min(x, hi) - lo) * r }); lo = hi; }
    return out;
  };
  const childAllow = n => n > 0 ? P.child + P.childLater * (n - 1) : 0;

  // Social security on the monthly salary only: bonuses aren't contributory wages.
  const ssOf = (G, factor) => G > 0 ? P.ss.rate * Math.min(G / factor, P.ss.cap) * 12 : 0;
  const wcfOf = (G, factor) => P.wcf.rate * Math.min(G / factor * 12, P.wcf.max);
  const employee = (G, factor) => ({ G, ss: ssOf(G, factor), exp: P.expense });

  // One tax return: a person alone, or both spouses together.
  function filing(people, kids) {
    const G = people.reduce((a, p) => a + p.G, 0), ss = people.reduce((a, p) => a + p.ss, 0);
    const expense = people.reduce((a, p) => a + Math.min(p.G * p.exp.rate, p.exp.max), 0);
    const spouse = people.length > 1, kidsA = childAllow(kids), allow = P.pers + (spouse ? P.spouse : 0) + kidsA;
    const taxable = Math.max(0, G - expense - allow - ss), sl = slices(taxable, P.brackets);
    const scale = sl.reduce((a, b) => a + b.amt, 0);
    const fees = people.reduce((a, p) => a + (p.fees || 0), 0), second = fees >= P.alt.from ? P.alt.rate * fees : 0;
    const alt = second > P.alt.skip && second > scale ? second : 0;
    return { G, expense, allow, ss, taxable, slices: sl, alt, tax: alt || scale, spouse, kidsA };
  }

  // Spouses with two incomes may file apart or together: the cheaper one is used.
  function householdTax(me, partner, kids) {
    if (!partner) { const m = filing([me], kids); return { me: m, them: null, total: m.tax, joint: false, partnerG: 0 }; }
    const both = filing([me, partner], kids), one = { me: both, them: null, total: both.tax, joint: true, partnerG: partner.G };
    if (me.G <= 0 || partner.G <= 0) return one;
    const m = filing([me], kids), th = filing([partner], kids), total = m.tax + th.tax;
    return both.tax < total - .005 ? one : { me: m, them: th, total, joint: false, partnerG: partner.G };
  }

  function incomeTax(u, s, env) {
    const pu = s.household === 'joint' ? env.partner : null;
    const hh = householdTax(u, pu, s.children);
    const wo = pu ? householdTax({ G: 0, ss: 0, exp: u.exp }, pu, s.children) : null;
    return { hh, wo, ir: hh.total - (wo ? wo.total : 0) };
  }

  const withVat = (s, net) => s.vat ? Math.max(0, net) * s.vatRate / (100 + s.vatRate) : 0;

  // Political office holders aren't under the Social Security Act; their salary and allowance are taxed as employment income.
  function computeMinister(G, s, env, role = s.minRole) {
    const u = { G, ss: 0, role, exp: P.expense };
    const tax = incomeTax(u, s, env);
    const net = G - tax.ir;
    return { G, cost: G, net, u, tax, regime: 'minister', parts: { er: 0, ee: 0, ir: tax.ir, vat: withVat(s, net) } };
  }

  function computeFreelance(G, s, env) {
    const u = { G, ss: 0, m: G / 12, kind: s.fl, exp: P.fl[s.fl] || P.fl.fee, fees: G };
    const tax = incomeTax(u, s, env), net = G - tax.ir;
    return { G, cost: G, net, u, tax, regime: 'freelance', parts: { er: 0, ee: 0, ir: tax.ir, vat: withVat(s, net) } };
  }

  function compute(G, s, env) {
    if (s.regime === 'freelance') return computeFreelance(G, s, env);
    if (s.regime === 'minister') return computeMinister(G, s, env);
    const u = employee(G, s.factor);
    u.m = G / s.factor;
    const tax = incomeTax(u, s, env);
    u.wcf = wcfOf(G, s.factor);
    const er = u.ss + u.wcf;
    const net = G - u.ss - tax.ir;
    return { G, cost: G + er, net, u, tax, parts: { er, ee: u.ss, ir: tax.ir, vat: withVat(s, net) } };
  }

  const COMP_KEYS = ['er', 'ee', 'ir', 'vat'];
  const COMP_COLORS = { er: 'var(--k-er)', ee: 'var(--k-ee)', ir: 'var(--k-ir)', vat: 'var(--k-vat)' };
  const ROW_DEFS = [
    { key: 'full', color: 'var(--c-full)', set: ['er', 'ee', 'ir', 'vat'], base: 'cost' },
    { key: 'work', color: 'var(--c-work)', set: ['er', 'ee', 'ir'], base: 'cost' },
    { key: 'employee', color: 'var(--c-emp)', set: ['ee', 'ir'], base: 'G' },
  ];
  const BASE_TIP = { cost: 'cost', G: 'gross' };

  function tips(x) {
    const s = x.s;
    const row = (label, v) => `<tr><td>${label}</td><td>${eur(v)}</td></tr>`;
    const tot = (label, v) => `<tr class="t"><td>${label}</td><td>${eur(v)}</td></tr>`;
    const irTable = (p, label, partnerG = 0, partnerRow = false) => {
      const br = p.slices.filter(b => b.r > 0).map(b => row(`${eur(b.from)} – ${eur(b.to)} × ${pct(b.r, 0)}`, b.amt)).join('');
      return `${label ? `<tr><td colspan="2"><b>${label}</b></td></tr>` : ''}
        ${row(t(partnerG ? 'tip.irJoint' : s.regime === 'freelance' && !partnerRow ? 'f.basis.gross' : 'tip.irIncome'), p.G)}${row('− ' + t('bd.expense'), -p.expense)}${row('− ' + t('bd.allow'), -p.allow)}${p.ss ? row('− ' + t('comp.ee'), -p.ss) : ''}
        ${row('= ' + t('bd.taxable'), p.taxable)}${br}${p.alt ? row(t('tip.irAlt', pct(P.alt.rate, 1)), p.alt) : ''}${tot(t('tip.irPerson'), p.tax)}`;
    };
    const ssRow = r => {
      const m = Math.min(r.u.m, P.ss.cap);
      return row(`${pct(P.ss.rate, 0)} × ${eur(m)} × 12`, r.u.ss);
    };
    const ministerTips = {
      gross: () => `<h4>${t('bd.minGross')}</h4><p>${t('tip.minGross')}</p>${sources('pol')}`,
      cost: () => `<h4>${t('bd.stateCost')}</h4><p>${t('tip.stateCost')}</p>`,
      er: () => `<h4>${t('comp.er')}</h4><p>${t('tip.minSs')}</p>`,
      ee: () => `<h4>${t('comp.ee')}</h4><p>${t('tip.minSs')}</p>`,
    };
    const tipBuilders = {
      ministerRules: () => `<h4>${t('ministerOn')}</h4><p>${t('tip.ministerRules')}</p>${sources('pol')}`,
      factor12: () => `<h4>${t('tip.monthsPaid', 12)}</h4><p>${t('tip.f12')}</p>`,
      factor13: () => `<h4>${t('tip.monthsPaid', 13)}</h4><p>${t('tip.fBonus')}</p>`,
      factor14: () => `<h4>${t('tip.monthsPaid', 14)}</h4><p>${t('tip.fBonus')}</p>`,
      joint: () => `<h4>${t('tip.jointH')}</h4><p>${t('tip.joint')}</p>${sources('couple', 'dedRd')}`,
      gross: r => `<h4>${t('bd.gross')}</h4><p>${r && r.u.m != null ? t('tip.grossCalc', eur2(r.u.m), s.factor, eur(r.G)) : ''} ${t('tip.gross')}</p>`,
      cost: r => {
        if (!r) return `<h4>${t('tip.costH')}</h4><p>${t('tip.costShort')}</p>`;
        return `<h4>${t('bd.cost')}</h4><table>${row(t('bd.gross'), r.G)}${row(t('comp.er'), r.parts.er)}${tot(t('tip.costH'), r.cost)}</table><p class="m">${t('tip.costM')}</p>`;
      },
      er: r => `<h4>${t('comp.er')}</h4><p>${t('tip.er')}</p>${r && r.u.ss ? `<table>${ssRow(r)}${row(t('tip.wcf', pct(P.wcf.rate, 1)), r.u.wcf)}${tot(t('total'), r.parts.er)}</table>` : ''}${sources('ss', 'ssCap', 'sso')}`,
      ee: r => `<h4>${t('comp.ee')}</h4><p>${t('tip.ee')}</p>${r && r.u.ss ? `<table>${ssRow(r)}${tot(t('youPay'), r.u.ss)}</table>` : ''}${sources('ss', 'ssCap', 'sso')}`,
      expense: r => `<h4>${t('bd.expense')}</h4><p>${t('tip.expense', r && r.tax ? ` <b>${eur(r.tax.hh.me.expense)}</b>` : '')}</p>${sources('exp')}`,
      allow: r => {
        const me = r && r.tax.hh.me;
        return `<h4>${t('bd.allow')}</h4><p>${t('tip.allow')}</p>${me && me.G > 0 ? `<table>
          ${row(t('tip.allowPers'), P.pers)}
          ${me.spouse ? row(t('tip.allowSpouse'), P.spouse) : ''}
          ${me.kidsA ? row(t('tip.allowKids', s.children), me.kidsA) : ''}
          ${tot(t('total'), me.allow)}</table>` : ''}${sources('dedRd', 'ded')}`;
      },
      partnerInc: () => `<h4>${t('bd.partnerInc')}</h4><p>${t('tip.partnerInc')}</p>${sources('couple')}`,
      taxable: r => `<h4>${t('bd.taxable')}</h4><p>${t('tip.taxable', r ? ` = <b>${eur(r.tax.hh.me.taxable)}</b>` : '')}</p>`,
      ir: r => {
        if (!r) return `<h4>${t('comp.ir')}</h4><p>${t('tip.irShort')}</p>${sources('pit')}`;
        const h = r.tax.hh;
        return `<h4>${t('comp.ir')}</h4><table>
          ${irTable(h.me, h.them ? t('tip.irYou') : '', h.joint ? h.partnerG : 0)}
          ${h.them ? irTable(h.them, t('tip.irPartner'), 0, true) : ''}
          ${h.partnerG > 0 ? `${tot(t('tip.irHousehold'), h.total)}${row('− ' + t('tip.irWithout'), -r.tax.wo.total)}${tot(t('tip.irYours'), r.parts.ir)}` : ''}
          </table>${sources(...(s.regime === 'freelance' ? ['pit', 'exp', 'alt'] : ['pit', 'ded']))}`;
      },
      vat: r => `<h4>${t('tip.vatH')}</h4>
        <p>${t('tip.vat1', vr(s.vatRate) + '%', eur(100), eur(100 + s.vatRate, 2), eur(s.vatRate, 2))}</p>
        <p>${t('tip.vat2', vr(s.vatRate), vr(100 + s.vatRate), pct(x.vatShare(), 2))}</p>
        ${r ? `<p>${t('tip.vat3', eur(r.net), pct(x.vatShare(), 2), eur(r.parts.vat))}</p>` : ''}
        <p class="m">${t('tip.vatM')}</p>${sources('vat')}`,
      net: r => `<h4>${t('bd.net')}</h4><p>${t('tip.net', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('yourNetPay')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? t('tip.yoursCalc', eur(r.net - r.parts.vat), pct((r.net - r.parts.vat) / r.cost)) : ''}</p>`,
    };
    const base = () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>${sources('vatReg')}`;
    const none = () => `<h4>${t('comp.ee')}</h4><p>${t('f.tip.ss')}</p>${sources('sso')}`;
    const freelanceTips = {
      gross: base, cost: base, er: none, ee: none,
      expense: r => `<h4>${t('bd.expense')}</h4><p>${t('f.tip.expense', s.fl)}${r ? ` <b>${eur(r.tax.hh.me.expense)}</b>` : ''}</p>${sources('exp')}`,
      taxable: r => `<h4>${t('bd.taxable')}</h4><p>${t('f.tip.taxable')}${r ? ` <b>${eur(r.tax.hh.me.taxable)}</b>` : ''}</p>${sources('exp')}`,
      net: r => `<h4>${t('f.yourNetSalary')}</h4><p>${t('f.tip.net')}${r ? ` <b>${eur(r.net)}</b>` : ''}</p>`,
      yours: r => `<h4>${t('tip.yoursH')}</h4><p>${s.vat ? t('tip.yoursVat') : t('f.tip.net')}${r ? ` <b>${eur(r.net - r.parts.vat)}</b> (${pct((r.net - r.parts.vat) / r.cost)})` : ''}</p>`,
    };
    return { tipBuilders, ministerTips, freelanceTips };
  }

  function breakdown(r) {
    const p = r.parts, h = r.tax.hh, me = h.me, min = r.regime === 'minister';
    const taxed = [
      h.joint && h.partnerG > 0 && { op: '', k: 'partnerInc', label: t('bd.partnerInc'), v: h.partnerG, cls: 'sub' },
      { op: '', k: 'expense', label: t('bd.expense'), v: me.expense, cls: 'sub' },
      { op: '', k: 'allow', label: t('bd.allow'), v: me.allow, cls: 'sub' },
      { op: '=', k: 'taxable', label: t('bd.taxable'), v: me.taxable, cls: 'sub' },
      { op: '−', k: 'ir', label: t('comp.ir'), v: p.ir, tax: p.ir },
    ].filter(Boolean);
    if (r.regime === 'freelance') return [
      { op: '', k: 'gross', label: t('f.basis.gross'), v: r.G }, ...taxed,
      { op: '=', k: 'net', label: t('f.yourNetSalary'), v: r.net, cls: 'tot' },
    ];
    const L = [{ op: '', k: 'gross', label: t(min ? 'bd.minGross' : 'bd.gross'), v: r.G }];
    if (p.er > .5) L.push({ op: '+', k: 'er', label: t('comp.er'), v: p.er, tax: p.er, cls: 'sub' });
    L.push(
      { op: '=', k: 'cost', label: t(min ? 'bd.stateCost' : 'bd.cost'), v: r.cost, cls: 'tot' },
      { op: '', k: 'gross', label: t(min ? 'bd.minGross' : 'bd.gross'), v: r.G },
    );
    if (p.ee > .5) L.push({ op: '−', k: 'ee', label: t('comp.ee'), v: p.ee, tax: p.ee });
    L.push(...taxed, { op: '=', k: 'net', label: t('bd.net'), v: r.net, cls: 'tot' });
    return L;
  }

  function zones(x) {
    const s = x.s, e = x.env(), fl = s.regime === 'freelance', hh = m => compute(m * x.months(), s, e).tax.hh;
    // Monthly pay at which your own return, or the shared one if you earn most of it, passes a taxed income.
    const passes = T => x.firstMonthly(m => {
      const h = hh(m);
      return !(h.joint && h.partnerG >= m * x.months()) && h.me.taxable > T;
    });
    const br = P.brackets, last = br.length - 1, list = br.slice(1, last).map(([, r], i) => [pct(r, 0), eur(br[i][0])]);
    const start = passes(br[0][0]), climb = passes(br[1][0]), end = passes(br[last - 2][0]), top = passes(br[last - 1][0]);
    const apart = s.household === 'joint' && e.partner.G > 0 && x.firstMonthly(m => !hh(m).joint);
    const second = fl && P.alt.skip / P.alt.rate / 12, h = second && hh(second + 1);
    return [
      apart > 1 && { k: 'apart', kind: 'trap', band: [0, apart], args: [eur(P.spouse), fl] },
      !fl && { k: 'cap', kind: 'relief', band: [P.ss.cap, P.ss.cap], args: [eur(P.ss.cap), eur(P.ss.cap * P.ss.rate), pct(P.ss.rate, 0)] },
      start && !(h && h.me.alt > 0 && start > second) && { k: 'taxStart', kind: 'step', band: [start, start], args: [eur(br[0][0]), list[0][0], fl] },
      h && h.me.alt > 0 && { k: 'second', kind: 'cliff', band: [second, second], args: [pct(P.alt.rate, 1), eur(P.alt.skip)] },
      climb && end && { k: 'climb', kind: 'step', band: [climb, end], args: [list.slice(1)] },
      top && { k: 'top', kind: 'step', band: [top, top], args: [pct(br[last][1], 0), eur(br[last - 1][0])] },
    ];
  }

  // Social benefits a month on 1 January 2027, for the compare page and the map: see `social` in add_country.md.
  const SOCIAL = {
    minIncome: { name: null, single: 0, couple: 0, couple2: 0, housing: 'none', housingSingle: null, from: '2027-01', src: ['https://www.pptvhd36.com/news/Wealth/289483', 'https://en.thairath.co.th/news/society/2937250', 'https://en.thairath.co.th/news/society/2938054'] },
    unemployment: { name: 'ประกันสังคม กรณีว่างงาน (Social Security Fund)', rate: 60, base: 'gross', rateLater: null, laterFrom: null, min: null, max: 10500, atMedian: 9512, months: 6, needMonths: 6, needWithin: 15, from: '2026-01', src: ['https://www.tilleke.com/insights/thailand-increases-unemployment-benefits/', 'https://kpmg.com/th/en/insights/2026/01/th-tax-news-flash-issue-157.html', 'https://www.issa.int/sites/default/files/documents/2025-10/Thailand.pdf'] },
    child: { name: 'เงินสงเคราะห์บุตร + เงินอุดหนุนเด็กแรกเกิด', one: 1600, two: 1600, tested: true, until: 6, from: '2025-01', src: ['https://en.thairath.co.th/news/politic/2944141', 'https://www.thansettakij.com/general-news/664050', 'https://prd.go.th/main/article/f858fbd3-8b8f-4e3c-9a01-a2aa05720552'] },
    leave: { motherWeeks: 17.1, motherPay: 88, fatherWeeks: 2.1, fatherPay: 100, sharedWeeks: 0, sharedPay: 0, from: '2025-12', src: ['https://www.tilleke.com/insights/thailand-expands-family-leave-rights-and-strengthens-worker-protections', 'https://www.issa.int/sites/default/files/documents/2025-10/Thailand.pdf', 'https://en.thairath.co.th/scoop/interview/2905383'], fatherReserved: 2.1 },
    sick: { pay: 100, waitDays: 0, employerWeeks: 6, maxWeeks: 19, from: '2026-01', src: ['https://www.leavebalance.com/blog/sick-leave-thailand/', 'https://www.issa.int/sites/default/files/documents/2025-10/Thailand.pdf', 'https://en.thairath.co.th/scoop/interview/2905383'] },
    pension: { ageMen: 55, ageWomen: 55, floor: 600, minFull: 720, from: '2026-05', src: ['https://www.issa.int/sites/default/files/documents/2025-10/Thailand.pdf', 'https://en.thairath.co.th/news/society/2935583'] },
    health: { kind: 'tax' },
    // No recent official source confirms these.
    unsure: ['unemployment.max', 'child.one', 'child.two', 'leave.motherPay', 'leave.fatherWeeks'],
  };

  return {
    social: SOCIAL,
    GAPS: ['noCheck', 'flKind', 'flNone', 'joint', 'children', 'wcf', 'next', 'wages', 'polPay', 'polSso', 'noBen', 'notIncl'],
    P, SRC, REF_WAGES, POLITICIANS, ROW_DEFS, COMP_KEYS, COMP_COLORS, BASE_TIP,
    currency: 'THB', nextStep: 4000,
    regions: [], sizes: [], minRoles: MIN_ROLES, factors: [12, 13, 14], factorDigits: 0, vatStandard: 7,
    noBenefits: 'noBen',
    features: {},
    communes: false,
    local: null,
    state: { salary: 30000, factor: 12, minRole: 'minister', commune: '', region: '', local: 0, vatRate: 7, size: '' },
    urlFields: { role: ['minRole', 'str', MIN_ROLES] },
    minSalary: role => PAY[role],
    env: s => ({ partner: employee(Math.max(0, Number(s.partnerGross) || 0), 12) }),
    compute,
    own: (p, plain, env) => ({ net: computeMinister(p.lo, plain, env, p.regime).net, allow: 0 }),
    segLabels: {}, recvLabels: {},
    polNote: p => 'polNote.office',
    polTipNote: p => 'polNote.office',
    polSrc: p => t('src.pol.' + p.key),
    polNoteLink: 'pol',
    refKeys: ['ss', 'ir', 'fl', 'vat', 'minister', 'notIncl'],
    tips, breakdown, zones,
    freelance: { kinds: ['fee', 'lib'], src: { fee: ['exp', 'alt'], lib: ['exp', 'alt'] } },
  };
};
