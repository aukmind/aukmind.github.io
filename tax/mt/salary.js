// Maltese salary rules for basis year 2026. Loaded by ../index.html?country=mt.
window.TAX_COUNTRY = ({ t, eur, eur2, num, pct, int, vr, esc, link, sources }) => {
  const MIN_ROLES = ['minister', 'pm'];
  const INF = Infinity;

  // Rate tables as [upper bound, rate]; the "subtract" figures in the official tables follow from them.
  const T = {
    single: [[12000, 0], [16000, .15], [60000, .25], [INF, .35]],
    married: [[15000, 0], [23000, .15], [60000, .25], [INF, .35]],
    married1: [[17500, 0], [26500, .15], [60000, .25], [INF, .35]],
    married2: [[22500, 0], [32000, .15], [60000, .25], [INF, .35]],
    parent: [[13000, 0], [17500, .15], [60000, .25], [INF, .35]],
    parent1: [[14500, 0], [21000, .15], [60000, .25], [INF, .35]],
    parent2: [[18500, 0], [25500, .15], [60000, .25], [INF, .35]],
  };
  const P = {
    brackets: T.single,
    lowIncome: { limit: 12445, deduct: 12000 },
    ssc: { rate: .10, mf: .003, capWeek: 559.30, minWeek: 229.44 },
    bonus: { june: 135.10, dec: 135.10, march: 121.16, sept: 121.16 },
    minWeek: 229.44,
    // Class 2, born 1962 or later: 15% of net profit between a weekly minimum and maximum.
    class2: { rate: .15, minWeek: 36.18, maxWeek: 83.89 },
    // In-Work Benefit 2026, yearly per child, as [household net, amount]. Official: floors, maximums, 327 tier, end. The slopes in between follow the OECD's 2024 curve.
    iwb: {
      single: [[6600, 1230], [7900, 1230], [9800, 1627], [10600, 1627], [17000, 400], [24181, 327], [35000, 327]],
      both: [[10000, 1627], [19000, 1627], [22750, 440], [25000, 350], [36847, 327], [50000, 327]],
      one: [[6600, 856], [11000, 856], [13700, 815], [17000, 430], [22000, 360], [27181, 327], [35000, 327]],
      partnerMin: 3000,
    },
  };
  const BONUS = P.bonus.june + P.bonus.dec + P.bonus.march + P.bonus.sept;
  const SSC_CAP_YEAR = P.ssc.capWeek * 52 + BONUS;
  const C2_MIN = P.class2.minWeek * 52, C2_MAX = P.class2.maxWeek * 52;

  // NSO: median annual basic salary 2024 (provisional) and mean monthly basic salary Q2 2026 (provisional); both exclude bonuses.
  const REF_WAGES = [
    { key: 'min', m: (P.minWeek * 52 + BONUS) / 12, year: 2026, color: '--w-min' },
    { key: 'med', m: 20800 / 12, year: 2024, color: '--w-med' },
    { key: 'avg', m: 2282, year: 2026, color: '--w-avg' },
  ];

  // Pegged to the top civil service scale (€51 893 in 2026): 125% for the Prime Minister, 110% for ministers, 50% for MPs.
  const SCALE1 = 51893;
  const GOV = { pm: Math.round(SCALE1 * 1.25), minister: Math.round(SCALE1 * 1.10), mp: Math.round(SCALE1 * .5) };
  const DOC_PAY = 'https://newsbook.com.mt/en/alex-borg-demands-pm-withdraw-e1700-ministerial-pay-rise/';
  const DOC_MP = 'https://www.independent.com.mt/articles/2022-06-05/local-news/Malta-s-record-Parliament-costing-taxpayer-at-least-1-4m-a-year-6736243478';
  const POLITICIANS = [
    { kind: 'stat', key: 'pm', icon: '⭐', lo: GOV.pm, hi: GOV.pm, url: DOC_PAY },
    { kind: 'stat', key: 'minister', icon: '💼', lo: GOV.minister, hi: GOV.minister, url: DOC_PAY },
    { kind: 'stat', key: 'mp', icon: '🏛️', lo: GOV.mp, hi: GOV.mp, url: DOC_MP },
  ];

  const SRC = {
    ita: 'https://legislation.mt/eli/cap/123/eng/pdf',
    pwcIt: 'https://taxsummaries.pwc.com/malta/individual/taxes-on-personal-income',
    pwcOther: 'https://taxsummaries.pwc.com/malta/individual/other-taxes',
    mtca: 'https://mtca.gov.mt/personal-tax/tax-rates/tax-ratesindividuals/2026',
    ssa: 'https://legislation.mt/eli/cap/318/eng/pdf',
    ssc: 'https://www.pwc.com/mt/en/publications/tax-legal/payroll-updates-2026.html',
    class2: 'https://socialsecurity.gov.mt/?p=543035',
    iwb: 'https://socialsecurity.gov.mt/information-and-applications-for-benefits-and-services/work-incentives-and-unemployment-benefits/in-work-benefit/',
    oecd: 'https://oecd.org/content/dam/oecd/en/topics/policy-sub-issues/incomes-support-redistribution-and-work-incentives/TaxBEN-Malta-latest.pdf',
    budget27: 'https://kpmg.com/mt/en/insights/2026/10/malta-budget-2027.html',
    minWage: 'https://dier.gov.mt/en/services/employment-conditions/wages/',
    median: 'https://www.parlament.mt/media/136697/pq32824.pdf',
    pay: DOC_PAY,
    mpPay: DOC_MP,
  };

  const progressive = (x, br) => {
    let tot = 0, lo = 0;
    for (const [hi, r] of br) { if (x > lo) tot += (Math.min(x, hi) - lo) * r; lo = hi; }
    return tot;
  };
  const kidKey = kids => kids >= 2 ? '2' : kids === 1 ? '1' : '';

  // Statutory bonuses and weekly allowances are inside the gross but carry no social security.
  function employeeSide(G) {
    const basic = Math.max(0, G - BONUS), w = basic / 52, base = Math.min(w, P.ssc.capWeek);
    return { G, basic, w, ee: 52 * P.ssc.rate * base, er: 52 * P.ssc.rate * base, mf: 52 * P.ssc.mf * base };
  }

  // Self-occupied: Class 2 isn't deductible, so the whole profit is taxed.
  function selfSide(G) {
    const own = P.class2.rate * G, ee = Math.min(G, C2_MAX, Math.max(C2_MIN, own));
    return { G, self: true, own, ee, er: 0, mf: 0 };
  }

  // One person's tax: single rates, or the parent rates when they cost less. The low-pay exemption is for employees only.
  function personTax(u, kids) {
    const low = !u.self && u.G <= P.lowIncome.limit;
    const single = { G: u.G, it: low ? 0 : progressive(u.G, T.single), table: 'single', low };
    if (!kids) return single;
    const table = 'parent' + kidKey(kids), it = progressive(u.G, T[table]);
    return it < single.it || !low ? { G: u.G, it, table, low: false } : single;
  }

  // Married couples: one joint computation, or each spouse as a single person or parent, whichever is cheaper.
  function householdTax(sides, couple, kids) {
    const I = sides.reduce((a, u) => a + u.G, 0), each = sides.map(u => personTax(u, kids));
    if (!couple) return { ...each[0], I };
    const table = 'married' + kidKey(kids), joint = progressive(I, T[table]);
    const sep = each.reduce((a, p) => a + p.it, 0);
    return sep < joint - .005 ? { it: sep, I, table: 'separate', each } : { it: joint, I, table };
  }

  function iwbPer(net, curve) {
    if (net < curve[0][0] || net > curve[curve.length - 1][0]) return 0;
    const i = Math.max(1, curve.findIndex(([x]) => net <= x)), [x0, y0] = curve[i - 1], [x1, y1] = curve[i];
    return y0 + (y1 - y0) * (net - x0) / (x1 - x0);
  }

  // In-Work Benefit for the household, from its work income net of social security and income tax.
  function iwbFor(sides, it, couple, kids) {
    if (!kids || !sides.some(u => u.G > 0)) return { iwb: 0, net: 0, type: null };
    const net = sides.reduce((tot, u) => tot + u.G - u.ee, 0) - it;
    const type = !couple ? 'single' : sides.length === 2 && sides.every(u => u.G - u.ee >= P.iwb.partnerMin) ? 'both' : 'one';
    const per = iwbPer(net, P.iwb[type]);
    return { iwb: per * kids, net, type, per };
  }

  // Your share of household taxes and benefits = the household with your pay minus the household without it.
  function incomeTaxes(u, s, env) {
    const couple = s.household === 'joint', kids = s.children, pu = couple ? env.partner : null;
    const hh = householdTax(pu ? [u, pu] : [u], couple, kids);
    const without = couple ? householdTax([{ G: 0 }, pu], true, kids) : null;
    const it = Math.max(0, hh.it - (without ? without.it : 0));
    let iwb = 0, iwbDet = null;
    if (s.pa && s.regime !== 'minister' && kids > 0) {
      const w = iwbFor(pu ? [u, pu] : [u], hh.it, couple, kids);
      const wo = pu ? iwbFor([pu], without.it, true, kids) : { iwb: 0 };
      iwb = w.iwb - wo.iwb;
      iwbDet = { ...w, without: wo.iwb };
    }
    return { it, hh, without, iwb, iwbDet };
  }

  const vatOf = (net, s) => s.vat ? Math.max(0, net) * s.vatRate / (100 + s.vatRate) : 0;

  function compute(G, s, env) {
    const fl = s.regime === 'freelance', u = fl ? selfSide(G) : employeeSide(G);
    u.m = G / (fl ? 12 : s.factor);
    const tax = incomeTaxes(u, s, env);
    const cost = G + u.er + u.mf;
    const net = G - u.ee - tax.it + tax.iwb;
    return { G, cost, net, u, tax, regime: fl ? 'freelance' : s.regime === 'minister' ? 'minister' : undefined,
      parts: { er: u.er, mf: u.mf, ee: fl ? 0 : u.ee, sf: fl ? u.ee : 0, it: tax.it, iwb: -tax.iwb, vat: vatOf(net, s) } };
  }

  const COMP_KEYS = ['er', 'mf', 'ee', 'sf', 'it', 'iwb', 'vat'];
  const COMP_COLORS = { er: 'var(--k-er)', mf: 'var(--k-vm)', ee: 'var(--k-ee)', sf: 'var(--k-ee)', it: 'var(--k-ir)', iwb: 'var(--k-pa)', vat: 'var(--k-vat)' };
  const ROW_DEFS = [
    { key: 'full', color: 'var(--c-full)', set: ['er', 'mf', 'ee', 'sf', 'it', 'iwb', 'vat'], base: 'cost' },
    { key: 'work', color: 'var(--c-work)', set: ['er', 'mf', 'ee', 'sf', 'it', 'iwb'], base: 'cost' },
    { key: 'employee', color: 'var(--c-emp)', set: ['ee', 'sf', 'it', 'iwb'], base: 'G' },
  ];
  const BASE_TIP = { cost: 'cost', G: 'gross' };

  function tips(x) {
    const s = x.s;
    const tableRows = (I, br) => {
      let lo = 0;
      return br.map(([hi, r]) => {
        const a = Math.max(0, Math.min(I, hi) - lo);
        const row = a > 0 ? `<tr><td>${eur(lo)} – ${hi === INF ? '…' : eur(hi)} × ${pct(r, 0)}</td><td>${eur(a * r)}</td></tr>` : '';
        lo = hi; return row;
      }).join('');
    };
    const itTable = r => {
      const h = r.tax.hh, couple = !!r.tax.without;
      let body;
      if (h.table === 'separate') body = h.each.map((p, i) => `<tr><td>${t(i ? 'tip.itPartner' : 'tip.itYou')}: ${eur(p.G)}, ${t('table.' + p.table)}</td><td>${eur(p.it)}</td></tr>`).join('');
      else if (h.low) body = `<tr><td>${t('tip.itLow', eur(P.lowIncome.limit))}</td><td>0</td></tr>`;
      else body = tableRows(h.I, T[h.table]);
      return `<table>
        <tr><td>${t(couple ? 'tip.itHhIncome' : 'tip.itIncome')}</td><td>${eur(h.I)}</td></tr>
        <tr><td colspan="2">${t('table.' + h.table)}</td></tr>
        ${body}
        <tr class="t"><td>${t('tip.itHousehold')}</td><td>${eur(h.it)}</td></tr>
        ${couple ? `<tr><td>− ${t('tip.itWithout')}</td><td>−${eur(r.tax.without.it)}</td></tr><tr class="t"><td>${t('tip.itYours')}</td><td>${eur(r.parts.it)}</td></tr>` : ''}
        </table>`;
    };
    const ministerTips = {
      gross: r => `<h4>${t('bd.minGross')}</h4><p>${t('tip.minGross')}</p>${r ? `<p><b>${eur(r.G)}</b>${t('aYear')}</p>` : ''}${sources('pay')}`,
      cost: () => `<h4>${t('bd.stateCost')}</h4><p>${t('tip.stateCost')}</p>`,
      iwb: () => `<h4>${t('comp.iwb')}</h4><p>${t('tip.minIwb')}</p>`,
    };
    const tipBuilders = {
      ministerRules: () => `<h4>${t('ministerOn')}</h4><p>${t('tip.ministerRules')}</p>${sources('pay')}`,
      factor12: () => `<h4>${t('tip.monthsPaid', 12)}</h4><p>${t('tip.f12', eur2(BONUS))}</p>`,
      joint: () => `<h4>${t('tip.jointH')}</h4><p>${t('tip.joint')}</p>${sources('ita')}`,
      paToggle: () => `<h4>${t('comp.iwb')}</h4><p>${t('tip.iwbToggle')}</p>${sources('iwb')}`,
      gross: r => `<h4>${t('bd.gross')}</h4><p>${r ? t('tip.grossCalc', eur2(r.u.m), s.factor, eur(r.G)) : ''} ${t('tip.gross')} ${t('tip.grossBonus', eur2(BONUS))}</p>`,
      cost: r => {
        if (!r) return `<h4>${t('tip.costH')}</h4><p>${t('tip.costShort')}</p>`;
        return `<h4>${t(r.regime ? 'bd.stateCost' : 'bd.cost')}</h4><table>
          <tr><td>${t('bd.gross')}</td><td>${eur(r.G)}</td></tr>
          <tr><td>${t('comp.er')}</td><td>${eur(r.u.er)}</td></tr>
          <tr><td>${t('comp.mf')}</td><td>${eur(r.u.mf)}</td></tr>
          <tr class="t"><td>${t('tip.costH')}</td><td>${eur(r.cost)}</td></tr></table>
          <p class="m">${t('tip.costM')}</p>`;
      },
      er: r => `<h4>${t('comp.er')}</h4><p>${t('tip.er', eur2(P.ssc.capWeek), eur2(P.ssc.capWeek * P.ssc.rate))}</p>
        ${r ? `<p>${pct(P.ssc.rate, 0)} × ${eur2(Math.min(r.u.w, P.ssc.capWeek))} × 52 = <b>${eur(r.u.er)}</b></p>` : ''}${sources('ssc', 'ssa')}`,
      mf: r => `<h4>${t('comp.mf')}</h4><p>${t('tip.mf')}</p>${r ? `<p><b>${eur(r.u.mf)}</b>${t('aYear')}</p>` : ''}${sources('ssa')}`,
      ee: r => `<h4>${t('comp.ee')}</h4><p>${t('tip.ee', eur2(P.ssc.capWeek), eur2(P.ssc.capWeek * P.ssc.rate), eur(SSC_CAP_YEAR))}</p>
        ${r ? `<table><tr><td>${t('tip.eeWeek')}</td><td>${eur2(r.u.w)}</td></tr>
          <tr><td>× ${pct(P.ssc.rate, 0)}${r.u.w > P.ssc.capWeek ? ` (${t('tip.eeCapped')})` : ''} × 52</td><td>${eur(r.u.ee)}</td></tr>
          <tr class="t"><td>${t('youPay')}</td><td>${eur(r.u.ee)}</td></tr></table>` : ''}${sources('ssc', 'ssa')}`,
      it: r => r ? `<h4>${t('comp.it')}</h4><p class="m">${t('tip.itM')}</p>${itTable(r)}${sources('ita', 'pwcIt')}`
        : `<h4>${t('comp.it')}</h4><p>${t('tip.itShort')}</p>${sources('ita', 'pwcIt')}`,
      iwb: r => {
        const d = r && r.tax.iwbDet;
        return `<h4>${t('comp.iwb')}</h4><p>${t('tip.iwb')}</p>${d && d.type ? `<table>
          <tr><td>${t('tip.iwbNet')}</td><td>${eur(d.net)}</td></tr>
          <tr><td>${t('iwbType.' + d.type)}</td><td>${eur(d.per)} × ${s.children}</td></tr>
          ${d.without ? `<tr><td>− ${t('tip.iwbWithout')}</td><td>−${eur(d.without)}</td></tr>` : ''}
          <tr class="t"><td>${t('tip.iwbYear')}</td><td>${eur(-r.parts.iwb)}</td></tr></table>` : ''}${sources('iwb', 'oecd')}`;
      },
      vat: r => `<h4>${t('tip.vatH')}</h4>
        <p>${t('tip.vat1', vr(s.vatRate) + '%', eur(100), eur(100 + s.vatRate, 2), eur(s.vatRate, 2))}</p>
        <p>${t('tip.vat2', vr(s.vatRate), vr(100 + s.vatRate), pct(x.vatShare(), 2))}</p>
        ${r ? `<p>${t('tip.vat3', eur(r.net), pct(x.vatShare(), 2), eur(r.parts.vat))}</p>` : ''}
        <p class="m">${t('tip.vatM')}</p>${sources('pwcOther')}`,
      net: r => `<h4>${t('bd.net')}</h4><p>${t('tip.net', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('yourNetPay')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? t('tip.yoursCalc', eur(r.net - r.parts.vat), pct((r.net - r.parts.vat) / r.cost)) : ''}</p>`,
    };
    const freelanceTips = {
      cost: () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`,
      gross: () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`,
      sf: r => `<h4>${t('comp.sf')}</h4><p>${t('tip.sf', eur2(P.class2.minWeek), eur(C2_MIN), eur2(P.class2.maxWeek), eur(C2_MAX))}</p>
        ${r ? `<table><tr><td>${pct(P.class2.rate, 0)} × ${eur(r.G)}</td><td>${eur(r.u.own)}</td></tr>
          <tr class="t"><td>${t('youPay')}${r.u.own < C2_MIN ? ` (${t('tip.sfMin')})` : r.u.own > C2_MAX ? ` (${t('tip.eeCapped')})` : ''}</td><td>${eur(r.parts.sf)}</td></tr></table>` : ''}${sources('class2', 'ssa', 'pwcOther')}`,
      yours: r => `<h4>${t('tip.yoursH')}</h4><p>${s.vat ? t('tip.yoursVat') : t('f.tip.yoursNoVat')}${r ? ` <b>${eur(r.net - r.parts.vat)}</b> (${pct((r.net - r.parts.vat) / r.cost)})` : ''}</p>`,
    };
    return { tipBuilders, ministerTips, freelanceTips };
  }

  function breakdown(r) {
    const p = r.parts, u = r.u, office = r.regime === 'minister';
    const L = r.regime === 'freelance' ? [
      { op: '', k: 'gross', label: t('f.basis.gross'), v: r.G },
      { op: '−', k: 'sf', label: t('comp.sf'), v: p.sf, tax: p.sf },
      { op: '−', k: 'it', label: t('comp.it'), v: p.it, tax: p.it },
    ] : [
      { op: '', k: 'gross', label: t(office ? 'bd.minGross' : 'bd.gross'), v: r.G },
      { op: '+', k: 'er', label: t('comp.er'), v: u.er, tax: u.er, cls: 'sub' },
      { op: '+', k: 'mf', label: t('comp.mf'), v: u.mf, tax: u.mf, cls: 'sub' },
      { op: '=', k: 'cost', label: t(office ? 'bd.stateCost' : 'bd.cost'), v: r.cost, cls: 'tot' },
      { op: '', k: 'gross', label: t(office ? 'bd.minGross' : 'bd.gross'), v: r.G },
      { op: '−', k: 'ee', label: t('comp.ee'), v: u.ee, tax: u.ee },
      { op: '−', k: 'it', label: t('comp.it'), v: p.it, tax: p.it },
    ];
    if (Math.abs(p.iwb) > .5) L.push({ op: p.iwb < 0 ? '+' : '−', k: 'iwb', label: t('comp.iwb'), v: Math.abs(p.iwb), tax: p.iwb });
    L.push({ op: '=', k: 'net', label: t(r.regime === 'freelance' ? 'f.yourNetSalary' : 'bd.net'), v: r.net, cls: 'tot' });
    return L;
  }

  // The household rules move every threshold, so read them off the model: one step of the curve at a time.
  function zones(x) {
    const s = x.s, env = x.env(), k = 1 / x.months(), fl = s.regime === 'freelance', out = [];
    const at = G => compute(G, s, env).tax, D = 100, END = 72000;
    const rate = G => Math.round((at(G + .5).it - at(G).it) * 200) / 100;
    const refine = (test, lo, hi) => { for (let i = 0; i < 14; i++) { const mid = (lo + hi) / 2; if (test(mid)) hi = mid; else lo = mid; } return hi; };
    const add = (z, ...G) => out.push({ ...z, band: [G[0] * k, G[G.length - 1] * k] });

    let last = 0;
    for (let G = D; G <= END; G += D) {
      const now = at(G), r = rate(G), r0 = last;
      if (r === r0 || r > .4) continue;
      const g = refine(v => rate(v) === r, G - D, G);
      const label = r > .3 ? 'r35' : r > .2 ? 'r25' : 'r15';
      // Two incomes: everything up to the switch to separate tax is one stretch.
      if (r < r0) { const from = out.length ? out[0].band[0] / k : 0; out.length = 0; add({ k: 'together', kind: 'trap' }, from, g); }
      else {
        const jump = at(g + 1).it - at(g - 1).it;
        add({ k: label, kind: 'step', args: [now.hh.table.startsWith('married'), pct(r, 0), eur(P.lowIncome.limit), eur(T.single[0][0]), jump > 20 ? eur(jump) : null] }, g);
      }
      last = r;
    }

    if (fl) add({ k: 'c2min', kind: 'step', args: [eur(C2_MIN), pct(P.class2.rate, 0)] }, C2_MIN / P.class2.rate);
    const cap = fl ? C2_MAX / P.class2.rate : SSC_CAP_YEAR;
    add({ k: fl ? 'c2cap' : 'cap', kind: 'relief', args: fl ? [eur(C2_MAX), pct(P.class2.rate, 0)] : [eur2(P.ssc.capWeek), eur2(P.ssc.capWeek * P.ssc.rate)] }, cap);

    if (s.pa && s.children > 0 && s.regime !== 'minister') {
      const per = G => { const d = at(G).iwbDet; return d.per || 0; };
      const slope = G => (per(G + 50) - per(G)) / 50;
      let start = null, rise = null, fade = null, fadeEnd = null, stop = null;
      for (let G = D; G <= END; G += D) {
        const d = per(G) - per(G - D);
        if (d > 200 && start == null) start = rise = refine(v => per(v) > per(G - D) + 200, G - D, G);
        else if (d < -200 && per(G) === 0) stop = refine(v => per(v) === 0, G - D, G);
        else if (start != null && fade == null && slope(G) > .05) rise = G;
        else if (slope(G) < -.05 && slope(G) > -1 && d <= 0) { if (fade == null) fade = G; fadeEnd = G; }
      }
      if (start != null) add({ k: 'iwbUp', kind: 'relief', args: [eur(per(Math.max(rise, start + 1)) * s.children)] }, start - 75 / k, rise);
      if (fade != null && fadeEnd > fade) add({ k: 'iwbFade', kind: 'trap', args: [eur(per(fade)), eur(per(fadeEnd + D))] }, fade, fadeEnd);
      if (stop != null) add({ k: 'iwbEnd', kind: 'cliff', args: [eur(per(stop - 5) * s.children)] }, stop);
    }
    return out.filter(z => z.band[1] >= 100);
  }

  return {
    GAPS: ['y2027', 'selfMain', 'selfPart', 'soleParent', 'childRates', 'iwbBands', 'iwbSteps', 'iwbYear', 'bonuses', 'born1962', 'wages', 'govPay', 'notIncl'],
    P, SRC, REF_WAGES, POLITICIANS, ROW_DEFS, COMP_KEYS, COMP_COLORS, BASE_TIP,
    currency: 'EUR',
    regions: [], sizes: [], minRoles: MIN_ROLES, factors: [12], factorDigits: 0, vatStandard: 18,
    features: { pa: true },
    state: { salary: 2000, factor: 12, minRole: 'minister', pa: true, commune: '', region: '', local: 0, vatRate: 18, size: '' },
    urlFields: { iwb: ['pa', 'bool'], role: ['minRole', 'str', MIN_ROLES] },
    communes: false,
    local: null,
    parseCommunes: () => [], communeLabel: () => '', communeTag: () => '', communeHint: () => '',
    partsHint: x => x.s.children > 0 ? t(x.s.household === 'joint' ? 'partsHint.couple' : 'partsHint.single') : '',
    minSalary: role => GOV[role],
    env: s => ({ partner: employeeSide(Math.max(0, s.partnerGross || 0)) }),
    compute,
    own: (p, plain, env) => ({ net: compute(p.lo, plain, env).net, allow: 0 }),
    segLabels: { iwb: 'iwbLost' }, recvLabels: { iwb: 'iwbReceived' },
    polNote: () => 'polNote.office',
    polTipNote: p => 'polTipNote.' + p.key,
    polSrc: p => t('src.pol.' + p.key),
    polNoteLink: 'pay',
    refKeys: ['ssc', 'fl', 'it', 'couple', 'iwb', 'vat', 'minister', 'notIncl'],
    tips, breakdown, zones,
    freelance: { kinds: ['self'], src: { self: ['class2', 'ita', 'pwcIt'] } },
  };
};
