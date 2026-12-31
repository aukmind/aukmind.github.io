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
    // In-Work Benefit, yearly per child, as [household net, amount]: the official 2025 table × 52, plus the 75 € of 2026, with the 2026 limits of the last band.
    iwb: {
      single: [[6600, 1226], [8208, 1226], [9709, 1626], [10608, 1626], [10609, 1555], [12659, 1156], [15909, 496], [16508, 496], [16509, 376], [18008, 376], [18009, 346], [24180, 346], [24181, 326], [35000, 326]],
      both: [[10000, 826], [11908, 826], [13409, 1626], [18608, 1626], [18609, 1496], [18809, 1386], [19509, 1176], [20509, 876], [21408, 696], [22008, 636], [22009, 446], [23508, 406], [23509, 376], [36846, 356], [36847, 326], [50000, 326]],
      one: [[6600, 856], [11009, 856], [11010, 806], [13509, 806], [13510, 731], [14509, 731], [14510, 580], [15509, 580], [15510, 496], [16509, 496], [16510, 431], [18509, 431], [18510, 406], [19509, 406], [19510, 376], [21509, 376], [21510, 346], [27180, 346], [27181, 326], [35000, 326]],
      partnerMin: 3000,
    },
    // Children's Allowance, yearly per child under 16.
    ca: { rate: .065, from: 8170, limit: 30000, min: 450, extra: 910, extraMin: 640 },
    // Supplementary Allowance: 2025 percentages of the distance to `top`, scaled to the 2026 maximum. `was` is the 2025 maximum.
    sup: {
      single: { limit: 14000, top: 23958, bands: [[INF, .045]], max: 748.8, was: 666.64 },
      couple: { limit: 20000, top: 28618, bands: [[11200, .07], [12000, .065], [13000, .06], [14000, .055], [15000, .0475], [16000, .04], [17000, .0325], [INF, .025]], max: 1419.6, was: 1289.6 },
    },
    // Housing Benefit by number of children (0, 1, 2 or more): income limit and yearly maximum.
    hb: { share: .25, min: 1500, max: [4200, 5400, 6000], limit: { single: [21900, 22100, 26500], couple: [22100, 26900, 34900] } },
    rent: { none: 0, low: 500, mid: 700, high: 900, top: 1100 },
  };
  const RENTS = Object.keys(P.rent);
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
    budget26: 'https://kpmg.com/mt/en/home/insights/2025/11/malta-budget-2026.html',
    ca: 'https://maltacalculator.com/blog/malta-childrens-allowance-guide-2026',
    hb: 'https://housingauthority.gov.mt/wp-content/uploads/2026/08/Beneficcju-fuq-il-Kera-English-2026.pdf',
    hbReport: 'https://housingauthority.gov.mt/wp-content/uploads/2026/07/Annual-Report-2025.pdf',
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

  // Children's Allowance above the 1 090 € per child that every family gets whatever it earns.
  function childAllowance(Y, kids) {
    const c = P.ca, low = Y <= c.limit;
    return kids * (Math.max(c.min, c.rate * (c.limit - Math.max(c.from, Y))) + (low ? c.extra : c.extraMin) - c.min - c.extraMin);
  }
  function supplementary(Y, couple) {
    const c = P.sup[couple ? 'couple' : 'single'];
    return Y > c.limit ? 0 : c.max / c.was * Math.min(c.was, c.bands.find(([hi]) => Y <= hi)[1] * (c.top - Y));
  }
  const hbLimit = (couple, kids) => P.hb.limit[couple ? 'couple' : 'single'][Math.min(kids, 2)];
  function housing(I, couple, kids, rent) {
    const gap = 12 * P.rent[rent] - P.hb.share * I;
    return I > hbLimit(couple, kids) || gap <= 0 ? 0 : Math.min(P.hb.max[Math.min(kids, 2)], Math.max(P.hb.min, gap));
  }

  // Each benefit has its own idea of income, and the In-Work Benefit counts as income for the others.
  function benefits(sides, it, couple, kids, rent) {
    const w = iwbFor(sides, it, couple, kids), sum = f => sides.reduce((tot, u) => tot + f(u), 0);
    const pay = sum(u => u.G), afterSsc = pay - sum(u => u.ee) + w.iwb;
    const caY = afterSsc - it, hbI = pay + w.iwb;
    const ca = kids ? childAllowance(caY, kids) : 0, sup = kids ? 0 : supplementary(afterSsc, couple), hb = housing(hbI, couple, kids, rent);
    return { ...w, caY, supY: afterSsc, hbI, ca, sup, hb, ben: ca + sup + hb };
  }

  // Your share of household taxes and benefits = the household with your pay minus the household without it.
  // Help for a household without any pay isn't counted as something the job takes away.
  function incomeTaxes(u, s, env) {
    const couple = s.household === 'joint', kids = s.children, pu = couple ? env.partner : null;
    const hh = householdTax(pu ? [u, pu] : [u], couple, kids);
    const without = couple ? householdTax([{ G: 0 }, pu], true, kids) : null;
    const it = Math.max(0, hh.it - (without ? without.it : 0));
    if (!s.pa || s.regime === 'minister') return { it, hh, without, iwb: 0, ben: 0, det: null, detWo: null };
    const paid = pu && pu.G > 0;
    const det = benefits(paid ? [u, pu] : [u], hh.it, couple, kids, s.rent);
    const detWo = paid ? benefits([pu], without.it, true, kids, s.rent) : { iwb: 0, ca: 0, sup: 0, hb: 0, ben: 0 };
    return { it, hh, without, iwb: det.iwb - detWo.iwb, ben: det.ben - detWo.ben, det, detWo };
  }

  const vatOf = (net, s) => s.vat ? Math.max(0, net) * s.vatRate / (100 + s.vatRate) : 0;

  function compute(G, s, env) {
    const fl = s.regime === 'freelance', u = fl ? selfSide(G) : employeeSide(G);
    u.m = G / (fl ? 12 : s.factor);
    const tax = incomeTaxes(u, s, env);
    const cost = G + u.er + u.mf;
    const net = G - u.ee - tax.it + tax.iwb + tax.ben;
    return { G, cost, net, u, tax, regime: fl ? 'freelance' : s.regime === 'minister' ? 'minister' : undefined,
      parts: { er: u.er, mf: u.mf, ee: fl ? 0 : u.ee, sf: fl ? u.ee : 0, it: tax.it, iwb: -tax.iwb, ben: -tax.ben, vat: vatOf(net, s) } };
  }

  const COMP_KEYS = ['er', 'mf', 'ee', 'sf', 'it', 'iwb', 'ben', 'vat'];
  const COMP_COLORS = { er: 'var(--k-er)', mf: 'var(--k-vm)', ee: 'var(--k-ee)', sf: 'var(--k-ee)', it: 'var(--k-ir)', iwb: 'var(--k-pa)', ben: 'var(--k-com)', vat: 'var(--k-vat)' };
  const ROW_DEFS = [
    { key: 'full', color: 'var(--c-full)', set: ['er', 'mf', 'ee', 'sf', 'it', 'iwb', 'ben', 'vat'], base: 'cost' },
    { key: 'work', color: 'var(--c-work)', set: ['er', 'mf', 'ee', 'sf', 'it', 'iwb', 'ben'], base: 'cost' },
    { key: 'employee', color: 'var(--c-emp)', set: ['ee', 'sf', 'it', 'iwb', 'ben'], base: 'G' },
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
      ben: () => `<h4>${t('comp.ben')}</h4><p>${t('tip.minIwb')}</p>`,
    };
    const tipBuilders = {
      ministerRules: () => `<h4>${t('ministerOn')}</h4><p>${t('tip.ministerRules')}</p>${sources('pay')}`,
      factor12: () => `<h4>${t('tip.monthsPaid', 12)}</h4><p>${t('tip.f12', eur2(BONUS))}</p>`,
      joint: () => `<h4>${t('tip.jointH')}</h4><p>${t('tip.joint')}</p>${sources('ita')}`,
      paToggle: () => `<h4>${t('includePa')}</h4><p>${t('tip.paToggle')}</p>${sources('iwb', 'ca', 'oecd')}`,
      rent: () => `<h4>${t('rentLevel')}</h4><p>${s.rent === 'none' ? t('tip.rentNone') : t('tip.rent', eur(P.rent[s.rent]))}</p>${sources('hb')}`,
      ben: r => {
        const d = r && r.tax.det, o = d && r.tax.detWo;
        return `<h4>${t('comp.ben')}</h4><p>${t(s.children ? 'tip.benKids' : 'tip.benNoKids')}</p>${d ? `<table>
          <tr><td>${t(s.children ? 'tip.benIncome' : 'tip.benIncomeSsc')}</td><td>${eur(s.children ? d.caY : d.supY)}</td></tr>
          ${['ca', 'sup', 'hb'].filter(k => d[k] > .5).map(k => `<tr><td>${t('ben.' + k)}</td><td>${eur(d[k])}</td></tr>`).join('')}
          ${o.ben > .5 ? `<tr><td>− ${t('tip.iwbWithout')}</td><td>−${eur(o.ben)}</td></tr>` : ''}
          <tr class="t"><td>${t('tip.iwbYear')}</td><td>${eur(-r.parts.ben)}</td></tr></table>` : ''}<p class="m">${t('tip.benM')}</p>${s.children ? sources('ca', 'budget26', 'oecd', 'hb') : sources('oecd', 'budget26', 'hb')}`;
      },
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
        const d = r && r.tax.det;
        return `<h4>${t('comp.iwb')}</h4><p>${t('tip.iwb')}</p>${d && d.type ? `<table>
          <tr><td>${t('tip.iwbNet')}</td><td>${eur(d.net)}</td></tr>
          <tr><td>${t('iwbType.' + d.type)}</td><td>${eur(d.per)} × ${s.children}</td></tr>
          ${r.tax.detWo.iwb ? `<tr><td>− ${t('tip.iwbWithout')}</td><td>−${eur(r.tax.detWo.iwb)}</td></tr>` : ''}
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
    for (const k of ['ca', 'sup', 'hb']) {
      const v = r.tax.det ? r.tax.det[k] - r.tax.detWo[k] : 0;
      if (Math.abs(v) > .5) L.push({ op: v > 0 ? '+' : '−', k: 'ben', label: t('ben.' + k), v: Math.abs(v), tax: -v });
    }
    L.push({ op: '=', k: 'net', label: t(r.regime === 'freelance' ? 'f.yourNetSalary' : 'bd.net'), v: r.net, cls: 'tot' });
    return L;
  }

  // The household rules move every threshold, so read them off the model: one step of the curve at a time.
  function zones(x) {
    const s = x.s, env = x.env(), k = 1 / x.months(), fl = s.regime === 'freelance', out = [];
    const at = G => compute(G, s, env).tax, D = 100, END = 72000;
    const rate = G => Math.round((at(G + .5).it - at(G).it) * 200) / 100;
    const refine = (test, lo, hi, n = 14) => { for (let i = 0; i < n; i++) { const mid = (lo + hi) / 2; if (test(mid)) hi = mid; else lo = mid; } return hi; };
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
        const lost = (a, b) => 1 - (compute(b, s, env).net - compute(a, s, env).net) / (b - a);
        // A benefit that stops shrinking at the same pay can hide the start of the tax.
        if (lost(g, g + 1200) - lost(g - 1800, g - 600) > .015 || lost(g + 180, g + 1380) - lost(g - 1800, g - 600) > .015) add({ k: label, kind: 'step', args: [now.hh.table.startsWith('married'), pct(r, 0), eur(P.lowIncome.limit), eur(T.single[0][0]), jump > 20 ? eur(jump) : null] }, g);
      }
      last = r;
    }

    if (fl) add({ k: 'c2min', kind: 'step', args: [eur(C2_MIN), pct(P.class2.rate, 0)] }, C2_MIN / P.class2.rate);
    const cap = fl ? C2_MAX / P.class2.rate : SSC_CAP_YEAR;
    add({ k: fl ? 'c2cap' : 'cap', kind: 'relief', args: fl ? [eur(C2_MAX), pct(P.class2.rate, 0)] : [eur2(P.ssc.capWeek), eur2(P.ssc.capWeek * P.ssc.rate)] }, cap);

    if (!s.pa || s.regime === 'minister') return out.filter(z => z.band[1] >= 100);
    const kids = s.children, det = G => at(G).det, couple = s.household === 'joint', total = G => det(G).iwb + det(G).ben;
    const END2 = 100000, monthly = v => eur(v / 12), cuts = [];
    let fadeFrom = D;
    // Pay at which a benefit stops for good, if the household still gets it on a tiny pay or later.
    const cut = (kind, over, key, args) => {
      if (over(det(1)) || !over(det(END2))) return;
      const G = refine(v => over(det(v)), 1, END2, 40), loss = det(G - 1)[key] - det(G + 1)[key];
      if (loss < 100) return;
      cuts.push(G);
      // A one-off loss shows over the last raise before the limit.
      out.push({ k: kind, kind: 'cliff', band: [Math.max(0, G * k - 100), G * k - .01], args: [eur(loss), monthly(loss), ...args] });
    };
    if (kids) {
      const last = c => c[c.length - 1][0];
      cut('iwbEnd', d => d.net > last(P.iwb[d.type || 'one']), 'iwb', []);
      cut('caCut', d => d.caY > P.ca.limit, 'ca', [eur(P.ca.limit), eur(P.ca.extra), eur(P.ca.extraMin)]);
      let start = null;
      for (let G = D; G <= END && start == null; G += D) if (det(G).iwb - det(G - D).iwb > 200) start = refine(v => det(v).iwb > det(G - D).iwb + 200, G - D, G);
      if (start != null) {
        let top = start + 1, up = top;
        while (top < END && det(top + D).iwb >= det(top).iwb) { if (det(top + D).iwb > det(top).iwb + 1) up = top + D; top += D; }
        add({ k: 'iwbUp', kind: 'relief', args: [eur(det(up).iwb)] }, Math.max(0, start - 75 / k), up);
        fadeFrom = up;
      }
    } else cut('supEnd', d => d.supY > P.sup[couple ? 'couple' : 'single'].limit, 'sup', [eur(P.sup[couple ? 'couple' : 'single'].limit), couple]);
    if (s.rent !== 'none') cut('hbEnd', d => d.hbI > hbLimit(couple, kids), 'hb', [eur(hbLimit(couple, kids))]);
    let from = null, to = null, lost = 0, hbLost = 0;
    for (let G = fadeFrom; G <= END; G += D) {
      if (cuts.some(c => c > G - 1 && c < G + D + 1) || total(G) - total(G + D) < 2) continue;
      if (from == null) from = G;
      to = G + D;
      lost += total(G) - total(to);
      hbLost += det(G).hb - det(to).hb;
    }
    if (from != null && to > from + 5 * D) add({ k: 'fade', kind: 'trap', args: [kids, monthly(lost), hbLost > 1, couple && s.partnerGross > 0] }, from, to);
    return out.filter(z => z.band[1] >= 100);
  }

  // Social benefits a month on 1 January 2027, for the compare page and the map: see `social` in add_country.md.
  const SOCIAL = {
    minIncome: { name: 'għajnuna soċjali (social assistance)', single: 623.09, couple: 658.41, couple2: 729.04, housing: 'separate', housingSingle: P.hb.max[0] / 12, from: '2026-01', src: ['https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'] },
    unemployment: { name: 'benefiċċju għad-diżimpjieg', rate: 60, base: 'gross', rateLater: 50, laterFrom: 5, min: 1039.35, max: 1818.86, atMedian: 1040, months: 6, needMonths: 12, needWithin: null, from: '2027-01', src: ['https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en', 'https://www.myrent.mt/guides/minimum-wage-malta'] },
    child: { name: 'allowance tat-tfal (children\'s allowance)', one: 136.93, two: 273.87, tested: true, until: 16, from: '2026-01', src: ['https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'] },
    leave: { motherWeeks: 18, motherPay: 91, fatherWeeks: 2, fatherPay: 100, sharedWeeks: 16, sharedPay: 31, from: '2027-01', src: ['https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en', 'https://www.myrent.mt/guides/minimum-wage-malta'], fatherReserved: 10 },
    sick: { pay: 60, waitDays: 0, employerWeeks: 2, maxWeeks: 78, from: '2026-01', src: ['https://legislation.mt/eli/sl/452.101/eng/pdf', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'] },
    pension: { ageMen: 65, ageWomen: 65, floor: 722.76, minFull: 884.43, from: '2026-01', src: ['https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en', 'https://assets.kpmg.com/content/dam/kpmgsites/mt/pdf/2026/10/kpmg-malta-budget-2027-highlights.pdf.coredownload.inline.pdf'] },
    health: { kind: 'tax' },
    // No recent official source confirms these.
    unsure: [],
  };

  return {
    social: SOCIAL,
    benParts: r => ({ ben: r.tax && r.tax.det && [r.tax.det, r.tax.detWo, 1, { ca: 'Children\'s Allowance', sup: 'Supplementary Allowance', hb: t('ben.hb') }] }),
    GAPS: ['y2027', 'selfMain', 'selfPart', 'soleParent', 'childRates', 'iwbBands', 'iwbSteps', 'iwbYear', 'benKids', 'benBase', 'supRates', 'hbRule', 'hbTaper', 'benOut', 'acol', 'bonuses', 'born1962', 'wages', 'govPay', 'notIncl'],
    P, SRC, REF_WAGES, POLITICIANS, ROW_DEFS, COMP_KEYS, COMP_COLORS, BASE_TIP,
    currency: 'EUR',
    benefits: ['iwb', 'ben'], rents: RENTS,
    regions: [], sizes: [], minRoles: MIN_ROLES, factors: [12], factorDigits: 0, vatStandard: 18,
    features: { pa: true },
    state: { salary: 2000, factor: 12, minRole: 'minister', pa: true, commune: '', region: '', local: 0, vatRate: 18, size: '', rent: 'none' },
    urlFields: { iwb: ['pa', 'bool'], rent: ['rent', 'str', RENTS], role: ['minRole', 'str', MIN_ROLES] },
    communes: false,
    local: null,
    parseCommunes: () => [], communeLabel: () => '', communeTag: () => '', communeHint: () => '',
    partsHint: x => x.s.children > 0 ? t(x.s.household === 'joint' ? 'partsHint.couple' : 'partsHint.single') : '',
    minSalary: role => GOV[role],
    env: s => ({ partner: employeeSide(Math.max(0, s.partnerGross || 0)) }),
    compute,
    own: (p, plain, env) => ({ net: compute(p.lo, plain, env).net, allow: 0 }),
    segLabels: { iwb: 'iwbLost', ben: 'benLost' }, recvLabels: { iwb: 'iwbReceived', ben: 'benReceived' },
    polNote: () => 'polNote.office',
    polTipNote: p => 'polTipNote.' + p.key,
    polSrc: p => t('src.pol.' + p.key),
    polNoteLink: 'pay',
    refKeys: ['ssc', 'fl', 'it', 'couple', 'iwb', 'ben', 'vat', 'minister', 'notIncl'],
    tips, breakdown, zones,
    freelance: { kinds: ['self'], src: { self: ['class2', 'ita', 'pwcIt'] } },
  };
};
