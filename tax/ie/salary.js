// Irish salary rules for income year 2026. Loaded by ../index.html?country=ie.
window.TAX_COUNTRY = ({ t, eur, eur2, num, pct, int, vr, esc, link, sources }) => {
  const MIN_ROLES = ['mos', 'minister', 'taoiseach'];
  const INF = Infinity;

  const P = {
    // Income year 2026: Finance Act 2025.
    brackets: [[44000, .20], [INF, .40]],
    band: { single: 44000, parent: 48000, couple: 53000, coupleInc: 35000 },
    credit: { personal: 2000, married: 4000, employee: 2000, spccc: 1900, homeCarer: 1950, hcLimit: 7200 },
    usc: { exempt: 13000, brackets: [[12012, .005], [28700, .02], [70044, .03], [INF, .08]], selfFrom: 100000, selfRate: .03 },
    // PRSI rises 0.15 points on 1 Oct 2026: 9 months at the first rate, 3 at the second.
    prsi: {
      split: [.75, .25], ee: [.042, .0435], erLow: [.09, .0915], erHigh: [.1125, .114], k: [.042, .0435],
      self: [.042, .0435], selfFloor: 5000, selfMin: 650,
      eeFloor: 352, creditMax: 12, creditEnd: 424, erThreshold: 552, kFloor: 100,
    },
    ae: { ee: .015, er: .015, state: .005, min: 20000, cap: 80000 },
    wfp: { limits: [765, 866, 967, 1058, 1184, 1300, 1436, 1532], rate: .6, min: 20, hours: 19 },
    asc: [[34500, 0], [60000, .10], [INF, .105]],
    membersPension: .06,
    minWageHour: 14.15,
  };
  const WFP_PAY = P.wfp.hours * P.minWageHour * 52;
  const blend = rates => P.prsi.split.reduce((tot, f, i) => tot + f * rates[i], 0);

  // Full-time minimum wage (39 h), CSO median and mean weekly earnings of all employments (EAADS 2025).
  const REF_WAGES = [
    { key: 'min', m: P.minWageHour * 39 * 52 / 12, year: 2026, color: '--w-min' },
    { key: 'med', m: 759.21 * 52 / 12, year: 2025, color: '--w-med' },
    { key: 'avg', m: 974.08 * 52 / 12, year: 2025, color: '--w-avg' },
  ];

  // Rates from 1 June 2026: TD or Senator salary plus the office allowance.
  const TD = 119467, SEN = 83666;
  const GOV = { taoiseach: TD + 136844, tanaiste: TD + 116960, minister: TD + 97669, mos: TD + 48292, td: TD, senator: SEN };
  const DOC_PAY = 'https://www.oireachtas.ie/en/members/salaries-and-allowances/salaries/';
  const POLITICIANS = [
    { kind: 'stat', key: 'taoiseach', icon: '⭐', regime: 'taoiseach', lo: GOV.taoiseach, hi: GOV.taoiseach, url: DOC_PAY },
    { kind: 'stat', key: 'tanaiste', icon: '🎖️', regime: 'tanaiste', lo: GOV.tanaiste, hi: GOV.tanaiste, url: DOC_PAY },
    { kind: 'stat', key: 'minister', icon: '💼', regime: 'minister', lo: GOV.minister, hi: GOV.minister, url: DOC_PAY },
    { kind: 'stat', key: 'mos', icon: '📎', regime: 'mos', lo: GOV.mos, hi: GOV.mos, url: DOC_PAY },
    { kind: 'stat', key: 'td', icon: '🏛️', regime: 'td', lo: GOV.td, hi: GOV.td, url: DOC_PAY },
    { kind: 'stat', key: 'senator', icon: '🎩', regime: 'senator', lo: GOV.senator, hi: GOV.senator, url: DOC_PAY },
    { kind: 'gov', key: 'ceann', icon: '🔔', lo: TD + 149055, hi: TD + 149055, url: DOC_PAY },
    { kind: 'gov', name: 'Gabriel Makhlouf', role: 'cbi', lo: 342239, hi: 342239, url: 'https://www.rte.ie/news/business/2026/0605/1576935-central-bank-of-irelands-2025-results/' },
    { kind: 'corp', name: 'Paddy Hayes', role: 'esb', lo: 318083, hi: 410000, url: 'https://www.irishtimes.com/business/2026/08/04/esb-secures-29-rise-in-pay-to-410000-for-chief-executive-paddy-hayes/' },
    { kind: 'corp', name: 'Tom Donnellan', role: 'bnm', lo: 225000, hi: 225000, url: 'https://www.rte.ie/news/business/2026/0710/1582797-ceo-pay-state/' },
  ];

  const SRC = {
    taxCharts: 'https://www.revenue.ie/en/personal-tax-credits-reliefs-and-exemptions/tax-relief-charts/index.aspx',
    usc: 'https://www.revenue.ie/en/jobs-and-pensions/usc/standard-rates-thresholds.aspx',
    prsi: 'https://www.gov.ie/en/publication/ffa563-prsi-class-a-rates',
    prsiSelf: 'https://www.gov.ie/en/publication/6e5b2e-prsi-class-s-rates',
    uscSelf: 'https://www.revenue.ie/en/jobs-and-pensions/usc/other-rates.aspx',
    earned: 'https://www.revenue.ie/en/tax-professionals/tdm/income-tax-capital-gains-tax-corporation-tax/part-15/15-01-44.pdf',
    homeCarer: 'https://www.revenue.ie/en/personal-tax-credits-reliefs-and-exemptions/health-and-age/home-carer-credit/home-carer-tax-credit-rates.aspx',
    booklet: 'https://www.citizensinformationboard.ie/downloads/benefits_and_taxes/benefits_and_taxes_booklet_2026.pdf',
    taxFacts: 'https://www.zellis.com/wp-content/uploads/2026/01/Tax-Facts-Ireland-v1.0-Jan-2026_220126.pdf',
    budget2026: 'https://www.brightpay.ie/docs/2026/2026-budget-employer-summary/',
    ae: 'https://www.gov.ie/en/department-of-social-protection/campaigns/auto-enrolment/',
    wfp: 'https://www.gov.ie/en/department-of-social-protection/services/working-family-payment-wfp/',
    wfpRules: 'https://www.gov.ie/en/department-of-social-protection/publications/operational-guidelines-working-family-payment-formerly-known-as-fis/',
    minWage: 'https://www.gov.ie/ga/an-roinn-fiontar-turas%C3%B3ireachta-agus-fosta%C3%ADochta/feachtais/low-pay-commission',
    cso: 'https://www.cso.ie/en/releasesandpublications/ep/p-eaads/earningsanalysisusingadministrativedatasources2025/keyfindings/',
    vat: 'https://www.revenue.ie/en/vat/vat-rates/index.aspx',
    oirPay: DOC_PAY,
    oirGuide: 'https://data.oireachtas.ie/ie/oireachtas/members/parliamentaryAllowances/other/2024/2024-12-02_guide-to-salary-and-allowances_en.pdf',
    asc: 'https://www.brightpay.ie/docs/2026/payroll-deductions/additional-superannuation-contribution-asc/',
  };

  const progressive = (x, br) => {
    let tot = 0, lo = 0;
    for (const [hi, r] of br) { if (x > lo) tot += (Math.min(x, hi) - lo) * r; lo = hi; }
    return tot;
  };

  // Weekly PRSI on a steady weekly wage: the credit tapers out by €424, the employer rate jumps above €552.
  function prsiOf(G) {
    const w = G / 52, p = P.prsi;
    const credit = w <= p.eeFloor ? 0 : Math.max(0, p.creditMax - (w - p.eeFloor) / 6);
    const ee = w <= p.eeFloor ? 0 : 52 * p.split.reduce((tot, f, i) => tot + f * Math.max(0, p.ee[i] * w - credit), 0);
    const er = G * blend(w <= p.erThreshold ? p.erLow : p.erHigh);
    return { ee, er, credit: 52 * credit, w };
  }
  const uscOf = G => G <= P.usc.exempt ? 0 : progressive(G, P.usc.brackets);

  function employeeSide(G, s) {
    const { ee: prsi, er } = prsiOf(G);
    const usc = uscOf(G);
    const ae = s.cadre && G >= P.ae.min ? Math.min(G, P.ae.cap) : 0;
    return { G, prsi, er, usc, aeEe: P.ae.ee * ae, aeEr: P.ae.er * ae, aeState: P.ae.state * ae, taxable: G, pension: 0, asc: 0 };
  }

  // Sole trader: Class S PRSI with a yearly minimum, and extra USC on the part of self-employed income above €100,000.
  function selfSide(G) {
    const p = P.prsi, rate = blend(p.self), prsi = G < p.selfFloor ? 0 : Math.max(p.selfMin, rate * G);
    const extra = P.usc.selfRate * Math.max(0, G - P.usc.selfFrom);
    return { G, self: true, rate, prsi, er: 0, usc: uscOf(G) + extra, extra, aeEe: 0, aeEr: 0, aeState: 0, taxable: G, pension: 0, asc: 0 };
  }

  // Office holders: Class K PRSI, members' pension and ASC, both relieved from income tax. No employer side.
  function officeSide(G) {
    const pension = P.membersPension * G, asc = progressive(G, P.asc);
    const prsi = G / 52 > P.prsi.kFloor ? G * blend(P.prsi.k) : 0;
    return { G, prsi, er: 0, usc: uscOf(G), aeEe: 0, aeEr: 0, aeState: 0, pension, asc, taxable: G - pension - asc };
  }

  // Jointly assessed household: the band grows by the lower income (max €35 000); the home carer credit is the alternative.
  function householdTax(incomes, couple, kids) {
    const c = P.credit, b = P.band, I = incomes.reduce((tot, x) => tot + x, 0);
    const empCredit = incomes.reduce((tot, x) => tot + Math.min(c.employee, .2 * x), 0);
    const gross = band => .2 * Math.min(I, band) + .4 * Math.max(0, I - band);
    if (!couple) {
      const band = kids > 0 ? b.parent : b.single;
      const credits = c.personal + empCredit + (kids > 0 ? c.spccc : 0);
      const g = gross(band);
      return { it: Math.max(0, g - credits), I, band, credits, gross: g, inc: 0, hc: 0 };
    }
    const lower = Math.min(...incomes);
    const inc = incomes.every(x => x > 0) ? Math.min(b.coupleInc, lower) : 0;
    const credits = c.married + empCredit;
    const g = gross(b.couple + inc);
    const plain = { it: Math.max(0, g - credits), I, band: b.couple + inc, credits, gross: g, inc, hc: 0 };
    const hc = kids > 0 ? Math.max(0, c.homeCarer - Math.max(0, lower - c.hcLimit) / 2) : 0;
    if (hc <= 0) return plain;
    const g2 = gross(b.couple);
    const alt = { it: Math.max(0, g2 - credits - hc), I, band: b.couple, credits: credits + hc, gross: g2, inc: 0, hc };
    return alt.it < plain.it ? alt : plain;
  }

  // Weekly WFP for the household, from each earner's pay after PRSI, USC, pension savings and the household's income tax.
  function wfpFor(sides, it, kids) {
    if (!kids) return { wfp: 0, net: 0, limit: 0 };
    const p = P.wfp, limit = p.limits[Math.min(kids, p.limits.length) - 1];
    const net = (sides.reduce((tot, u) => tot + u.G - u.prsi - u.usc - u.aeEe - u.pension - u.asc, 0) - it) / 52;
    // Needs 38 hours a fortnight as an employee, partners added up: taken as 19 hours a week at the minimum wage.
    if (sides.reduce((tot, u) => tot + (u.self ? 0 : u.G), 0) < WFP_PAY) return { wfp: 0, net, limit, hoursShort: true };
    const gap = p.rate * (limit - net);
    return { wfp: gap > 0 ? Math.max(p.min, gap) : 0, net, limit };
  }

  // Your share of household taxes and benefits = the household with your pay minus the household without it.
  function incomeTaxes(u, s, env) {
    const couple = s.household === 'joint', kids = s.children, pu = couple ? env.partner : null;
    const hh = householdTax(pu ? [u.taxable, pu.taxable] : [u.taxable], couple, kids);
    const without = couple ? householdTax([0, pu.taxable], true, kids) : null;
    const it = Math.max(0, hh.it - (without ? without.it : 0));
    let wfp = 0, wfpDet = null;
    if (s.pa && s.regime !== 'minister' && kids > 0) {
      const w = wfpFor(pu ? [u, pu] : [u], hh.it, kids);
      const wo = pu ? wfpFor([pu], without.it, kids) : { wfp: 0 };
      wfp = 52 * (w.wfp - wo.wfp);
      wfpDet = { ...w, without: wo.wfp };
    }
    return { it, hh, without, wfp, wfpDet };
  }

  const vatOf = (net, s) => s.vat ? Math.max(0, net) * s.vatRate / (100 + s.vatRate) : 0;

  function computeOffice(G, s, env, role) {
    const u = { ...officeSide(G), role };
    const tax = incomeTaxes(u, { ...s, regime: 'minister' }, env);
    const net = G - u.prsi - u.pension - u.asc - u.usc - tax.it;
    return { G, cost: G, net, u, tax, regime: 'minister',
      parts: { er: 0, ae: 0, ee: u.prsi, sf: 0, pen: u.pension + u.asc, usc: u.usc, it: tax.it, wfp: 0, vat: vatOf(net, s) } };
  }

  function compute(G, s, env) {
    if (s.regime === 'minister') return computeOffice(G, s, env, s.minRole);
    const self = s.regime === 'freelance', u = self ? selfSide(G) : employeeSide(G, s);
    u.m = G / (self ? 12 : s.factor);
    const tax = incomeTaxes(u, s, env);
    const cost = G + u.er + u.aeEr;
    const net = G - u.prsi - u.usc - tax.it - u.aeEe + tax.wfp;
    return { G, cost, net, u, tax, regime: self ? 'freelance' : undefined,
      parts: { er: u.er, ae: u.aeEe + u.aeEr, ee: self ? 0 : u.prsi, sf: self ? u.prsi : 0, pen: 0, usc: u.usc, it: tax.it, wfp: -tax.wfp, vat: vatOf(net, s) } };
  }

  // Auto-enrolment goes into your own pension pot, so it's shown but never counted as tax.
  const COMP_KEYS = ['er', 'ee', 'sf', 'pen', 'usc', 'it', 'wfp', 'ae', 'vat'];
  const COMP_COLORS = { er: 'var(--k-er)', ee: 'var(--k-ee)', sf: 'var(--k-ee)', pen: 'var(--k-bbsz)', usc: 'var(--k-csg)', it: 'var(--k-ir)', wfp: 'var(--k-pa)', ae: 'var(--k-vm)', vat: 'var(--k-vat)' };
  const ROW_DEFS = [
    { key: 'full', color: 'var(--c-full)', set: ['er', 'ee', 'sf', 'pen', 'usc', 'it', 'wfp', 'vat'], base: 'cost' },
    { key: 'work', color: 'var(--c-work)', set: ['er', 'ee', 'sf', 'pen', 'usc', 'it', 'wfp'], base: 'cost' },
    { key: 'employee', color: 'var(--c-emp)', set: ['ee', 'pen', 'usc', 'it', 'wfp'], base: 'G' },
  ];
  const BASE_TIP = { cost: 'cost', G: 'gross' };

  function tips(x) {
    const s = x.s;
    const uscRows = G => {
      if (G <= P.usc.exempt) return `<tr><td>${t('tip.uscExempt', eur(P.usc.exempt))}</td><td>0</td></tr>`;
      let lo = 0;
      return P.usc.brackets.map(([hi, r]) => {
        const a = Math.max(0, Math.min(G, hi) - lo), row = a > 0 ? `<tr><td>${eur(lo)} – ${hi === INF ? '…' : eur(hi)} × ${pct(r, r < .01 ? 1 : 0)}</td><td>${eur(a * r)}</td></tr>` : '';
        lo = hi; return row;
      }).join('');
    };
    const itTable = r => {
      const h = r.tax.hh;
      return `<table>
        <tr><td>${t(h.I === r.u.taxable ? 'tip.itIncome' : 'tip.itHhIncome')}</td><td>${eur(h.I)}</td></tr>
        <tr><td>${pct(.2, 0)} × ${eur(Math.min(h.I, h.band))}${h.inc ? ` (${t('tip.itBandInc', eur(h.inc))})` : ''}</td><td>${eur(.2 * Math.min(h.I, h.band))}</td></tr>
        ${h.I > h.band ? `<tr><td>${pct(.4, 0)} × ${eur(h.I - h.band)}</td><td>${eur(.4 * (h.I - h.band))}</td></tr>` : ''}
        <tr><td>− ${t('tip.itCredits')}${h.hc ? ` (${t('tip.itHc', eur(h.hc))})` : ''}</td><td>−${eur(Math.min(h.gross, h.credits))}</td></tr>
        <tr class="t"><td>${t('tip.itHousehold')}</td><td>${eur(h.it)}</td></tr>
        ${r.tax.without ? `<tr><td>− ${t('tip.itWithout')}</td><td>−${eur(r.tax.without.it)}</td></tr><tr class="t"><td>${t('tip.itYours')}</td><td>${eur(r.parts.it)}</td></tr>` : ''}
        </table>`;
    };
    const ministerTips = {
      gross: r => `<h4>${t('bd.minGross')}</h4><p>${t('tip.minGross')}</p>${r ? `<table>
        <tr><td>${t('tip.minTd')}</td><td>${eur(TD)}</td></tr>
        <tr><td>${t('tip.minAllow')}</td><td>${eur(r.G - TD)}</td></tr>
        <tr class="t"><td>${t('total')}</td><td>${eur(r.G)}</td></tr></table>` : ''}${sources('oirPay')}`,
      cost: () => `<h4>${t('bd.stateCost')}</h4><p>${t('tip.stateCost')}</p>`,
      er: () => `<h4>${t('comp.er')}</h4><p>${t('tip.minEr')}</p>`,
      ee: r => `<h4>${t('bd.prsiK')}</h4><p>${t('tip.minPrsi')}</p>${r ? `<p><b>${eur(r.u.prsi)}</b>${t('aYear')}</p>` : ''}${sources('oirGuide', 'booklet')}`,
      wfp: () => `<h4>${t('comp.wfp')}</h4><p>${t('tip.minWfp')}</p>`,
    };
    const tipBuilders = {
      ministerRules: () => `<h4>${t('ministerOn')}</h4><p>${t('tip.ministerRules')}</p>${sources('oirPay', 'oirGuide', 'asc')}`,
      factor12: () => `<h4>${t('tip.monthsPaid', 12)}</h4><p>${t('tip.f12')}</p>`,
      cadre: () => `<h4>${t('comp.ae')}</h4><p>${t('tip.aeToggle')}</p>${sources('ae')}`,
      joint: () => `<h4>${t('tip.jointH')}</h4><p>${t('tip.joint')}</p>${sources('taxCharts', 'homeCarer')}`,
      paToggle: () => `<h4>${t('comp.wfp')}</h4><p>${t('tip.wfpToggle')}</p>${sources('wfp', 'wfpRules')}`,
      gross: r => `<h4>${t('bd.gross')}</h4><p>${r ? t('tip.grossCalc', eur2(r.u.m), s.factor, eur(r.G)) : ''} ${t('tip.gross')}</p>`,
      cost: r => {
        if (!r) return `<h4>${t('tip.costH')}</h4><p>${t('tip.costShort')}</p>`;
        return `<h4>${t('bd.cost')}</h4><table>
          <tr><td>${t('bd.gross')}</td><td>${eur(r.G)}</td></tr>
          <tr><td>${t('comp.er')}</td><td>${eur(r.u.er)}</td></tr>
          ${r.u.aeEr > 0 ? `<tr><td>${t('bd.aeEr')}</td><td>${eur(r.u.aeEr)}</td></tr>` : ''}
          <tr class="t"><td>${t('tip.costH')}</td><td>${eur(r.cost)}</td></tr></table>
          <p class="m">${t('tip.costM')}</p>`;
      },
      er: r => `<h4>${t('comp.er')}</h4><p>${t('tip.er', eur(P.prsi.erThreshold))}</p>
        ${r ? `<p>${pct(r.u.er / r.G, 2)} × ${eur(r.G)} = <b>${eur(r.u.er)}</b></p>` : ''}<p class="m">${t('tip.erM')}</p>${sources('prsi', 'taxFacts')}`,
      ee: r => `<h4>${t('comp.ee')}</h4><p>${t('tip.ee', eur(P.prsi.eeFloor), eur(P.prsi.creditEnd))}</p>
        ${r ? `<table><tr><td>${t('tip.eeWeek')}</td><td>${eur2(r.G / 52)}</td></tr>
          ${r.G / 52 > P.prsi.eeFloor && r.G / 52 < P.prsi.creditEnd ? `<tr><td>− ${t('tip.eeCredit')}</td><td>−${eur2(prsiOf(r.G).credit / 52)}</td></tr>` : ''}
          <tr class="t"><td>${t('youPay')}</td><td>${eur(r.u.prsi)}</td></tr></table>` : ''}${sources('prsi', 'taxFacts')}`,
      usc: r => `<h4>${t('comp.usc')}</h4><p>${t('tip.usc', eur(P.usc.exempt))}</p>${r ? `<table>${uscRows(r.G)}<tr class="t"><td>${t('total')}</td><td>${eur(r.u.usc)}</td></tr></table>` : ''}${sources('usc')}`,
      it: r => r ? `<h4>${t('comp.it')}</h4><p class="m">${t('tip.itM')}</p>${itTable(r)}${sources('taxCharts')}`
        : `<h4>${t('comp.it')}</h4><p>${t('tip.itShort')}</p>${sources('taxCharts')}`,
      ae: r => `<h4>${t('comp.ae')}</h4><p>${t('tip.ae', eur(P.ae.min), eur(P.ae.cap))}</p>${r && r.u.aeEe ? `<table>
        <tr><td>${t('bd.aeEe')}</td><td>${eur(r.u.aeEe)}</td></tr>
        <tr><td>${t('bd.aeEr')}</td><td>${eur(r.u.aeEr)}</td></tr>
        <tr><td>${t('tip.aeState')}</td><td>${eur(r.u.aeState)}</td></tr>
        <tr class="t"><td>${t('tip.aePot')}</td><td>${eur(r.u.aeEe + r.u.aeEr + r.u.aeState)}</td></tr></table>` : ''}${sources('ae')}`,
      wfp: r => {
        const d = r && r.tax.wfpDet;
        return `<h4>${t('comp.wfp')}</h4><p>${t('tip.wfp')}</p>${d && d.limit ? `<table>
          <tr><td>${t('tip.wfpLimit', s.children)}</td><td>${eur2(d.limit)}</td></tr>
          <tr><td>− ${t('tip.wfpNet')}</td><td>−${eur2(d.net)}</td></tr>
          <tr><td>× 60%${d.wfp === P.wfp.min ? ` (${t('tip.wfpMin', eur(P.wfp.min))})` : ''}</td><td>${eur2(d.wfp)}</td></tr>
          ${d.without ? `<tr><td>− ${t('tip.wfpWithout')}</td><td>−${eur2(d.without)}</td></tr>` : ''}
          <tr class="t"><td>${t('tip.wfpYear')}</td><td>${eur(-r.parts.wfp)}</td></tr></table>` : ''}
          ${d && d.hoursShort ? `<p class="m">${t('tip.wfpHours')}</p>` : ''}${sources('wfp', 'wfpRules')}`;
      },
      vat: r => `<h4>${t('tip.vatH')}</h4>
        <p>${t('tip.vat1', vr(s.vatRate) + '%', eur(100), eur(100 + s.vatRate, 2), eur(s.vatRate, 2))}</p>
        <p>${t('tip.vat2', vr(s.vatRate), vr(100 + s.vatRate), pct(x.vatShare(), 2))}</p>
        ${r ? `<p>${t('tip.vat3', eur(r.net), pct(x.vatShare(), 2), eur(r.parts.vat))}</p>` : ''}
        <p class="m">${t('tip.vatM')}</p>${sources('vat')}`,
      pen: r => `<h4>${t('comp.pen')}</h4><p>${t('tip.pension')} ${t('tip.asc')}</p>${r && r.u.pension ? `<table>
        <tr><td>${t('bd.pension')}</td><td>${eur(r.u.pension)}</td></tr>
        <tr><td>${t('bd.asc')}</td><td>${eur(r.u.asc)}</td></tr>
        <tr class="t"><td>${t('total')}</td><td>${eur(r.parts.pen)}</td></tr></table>` : ''}${sources('oirGuide', 'asc')}`,
      asc: () => `<h4>${t('bd.asc')}</h4><p>${t('tip.asc')}</p>${sources('asc')}`,
      net: r => `<h4>${t('bd.net')}</h4><p>${t('tip.net', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('yourNetPay')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? t('tip.yoursCalc', eur(r.net - r.parts.vat), pct((r.net - r.parts.vat) / r.cost)) : ''}</p>`,
    };
    const row = (label, v) => `<tr><td>${label}</td><td>${eur(v)}</td></tr>`;
    const tot = (label, v) => `<tr class="t"><td>${label}</td><td>${eur(v)}</td></tr>`;
    const turnover = () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`;
    const freelanceTips = {
      cost: turnover, gross: turnover,
      sf: r => `<h4>${t('comp.sf')}</h4><p>${t('tip.sf', eur(P.prsi.selfFloor), eur(P.prsi.selfMin))}</p>${r ? `<table>
        ${row(`${pct(r.u.rate, 4)} × ${eur(r.G)}`, r.u.rate * r.G)}${tot(t('youPay'), r.parts.sf)}</table>` : ''}${sources('prsiSelf', 'booklet')}`,
      usc: r => `<h4>${t('comp.usc')}</h4><p>${t('tip.usc', eur(P.usc.exempt))} ${t('tip.uscSelf', eur(P.usc.selfFrom), pct(P.usc.selfRate, 0))}</p>${r ? `<table>${uscRows(r.G)}
        ${r.u.extra > 0 ? row(`${t('tip.uscExtra')}: ${pct(P.usc.selfRate, 0)} × ${eur(r.G - P.usc.selfFrom)}`, r.u.extra) : ''}${tot(t('total'), r.u.usc)}</table>` : ''}${sources('usc', 'uscSelf')}`,
      it: r => `<h4>${t('comp.it')}</h4><p class="m">${t('tip.itSelf', eur(P.credit.employee))}</p>${r ? itTable(r) : ''}${sources('taxCharts', 'earned')}`,
      wfp: r => `${tipBuilders.wfp(r)}<p class="m">${t('tip.wfpSelf')}</p>`,
      paToggle: () => `<h4>${t('comp.wfp')}</h4><p>${t('tip.wfpToggle')} ${t('tip.wfpSelf')}</p>${sources('wfp', 'wfpRules')}`,
      net: r => `<h4>${t('f.yourNetSalary')}</h4><p>${t('tip.netSelf', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('f.yourNetPay')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? ` <b>${eur(r.net - r.parts.vat)}</b> (${pct((r.net - r.parts.vat) / r.cost)})` : ''}</p>`,
    };
    return { tipBuilders, ministerTips, freelanceTips };
  }

  function breakdown(r) {
    const p = r.parts, u = r.u, office = r.regime === 'minister';
    const wfp = Math.abs(p.wfp) > .5 ? [{ op: p.wfp < 0 ? '+' : '−', k: 'wfp', label: t('comp.wfp'), v: Math.abs(p.wfp), tax: p.wfp }] : [];
    if (r.regime === 'freelance') return [
      { op: '', k: 'gross', label: t('f.basis.gross'), v: r.G },
      { op: '−', k: 'sf', label: t('comp.sf'), v: p.sf, tax: p.sf },
      { op: '−', k: 'usc', label: t('comp.usc'), v: p.usc, tax: p.usc },
      { op: '−', k: 'it', label: t('comp.it'), v: p.it, tax: p.it },
      ...wfp,
      { op: '=', k: 'net', label: t('f.yourNetSalary'), v: r.net, cls: 'tot' },
    ];
    const L = [{ op: '', k: 'gross', label: t(office ? 'bd.minGross' : 'bd.gross'), v: r.G }];
    if (!office) {
      L.push({ op: '+', k: 'er', label: t('comp.er'), v: u.er, tax: u.er, cls: 'sub' });
      if (u.aeEr > 0) L.push({ op: '+', k: 'ae', label: t('bd.aeEr'), v: u.aeEr, cls: 'sub' });
    }
    L.push(
      { op: '=', k: 'cost', label: t(office ? 'bd.stateCost' : 'bd.cost'), v: r.cost, cls: 'tot' },
      { op: '', k: 'gross', label: t(office ? 'bd.minGross' : 'bd.gross'), v: r.G },
    );
    if (office) L.push(
      { op: '−', k: 'ee', label: t('bd.prsiK'), v: u.prsi, tax: u.prsi },
      { op: '−', k: 'pen', label: t('bd.pension'), v: u.pension, tax: u.pension },
      { op: '−', k: 'asc', label: t('bd.asc'), v: u.asc, tax: u.asc },
    );
    else L.push({ op: '−', k: 'ee', label: t('comp.ee'), v: u.prsi, tax: u.prsi });
    L.push(
      { op: '−', k: 'usc', label: t('comp.usc'), v: u.usc, tax: u.usc },
      { op: '−', k: 'it', label: t('comp.it'), v: p.it, tax: p.it },
    );
    if (u.aeEe > 0) L.push({ op: '−', k: 'ae', label: t('bd.aeEe'), v: u.aeEe });
    L.push(...wfp);
    L.push({ op: '=', k: 'net', label: t('bd.net'), v: r.net, cls: 'tot' });
    return L;
  }

  function zones(x) {
    const s = x.s, env = x.env(), k = x.months(), fl = s.regime === 'freelance', couple = s.household === 'joint', p = P.prsi;
    const kids = s.children, pu = couple ? env.partner : null, pay = pu ? pu.G : 0;
    const at = G => compute(G, s, env), on = v => [v / k - .01, v / k - .01];
    const home = G => householdTax(pu ? [G, pay] : [G], couple, kids), itRate = G => (home(G + 50).it - home(G).it) / 50;
    // Smallest G from lo on that passes the test, by steps and then bisection.
    const first = (test, lo, hi) => {
      for (let b = lo; b <= hi; b += 100) if (test(b)) {
        let a = Math.max(lo, b - 100);
        for (let i = 0; i < 20; i++) { const mid = (a + b) / 2; if (test(mid)) b = mid; else a = mid; }
        return b;
      }
      return null;
    };
    const out = [];

    // Where the Working Family Payment starts, falls to its minimum, and stops.
    let wfp = null;
    if (s.pa && kids > 0) {
      const from = fl ? (pay >= WFP_PAY ? 0 : null) : Math.max(0, WFP_PAY - pay), paid = G => at(G).tax.wfpDet.wfp;
      if (from != null && paid(from + 1) > 0) wfp = { from, min: first(G => paid(G) <= P.wfp.min, from + 1, 200000), end: first(G => paid(G) <= 0, from + 1, 200000) };
    }

    // Working while the partner earns too: past €7,200 each euro takes half a euro off the home carer credit.
    const lim = P.credit.hcLimit, fading = pay > lim ? first(G => home(G).hc > 0 && itRate(G) >= .3, lim, lim + 2 * P.credit.homeCarer) : null;
    const faded = fading ? first(G => home(G).hc <= 0, fading, lim + 2 * P.credit.homeCarer + 100) : null;
    if (faded) out.push({ k: 'carer', kind: 'trap', band: [fading / k, faded / k], args: [eur(P.credit.homeCarer), eur(lim)] });

    // itRate looks 50 € ahead, so it crosses the middle value 25 € early.
    const start = first(G => itRate(G) >= .1, 0, 60000) + 25, thr = p.erThreshold * 52;
    // Too close to the employer's spike to be told apart on the chart: that zone mentions it.
    const merged = !fl && start > thr && start < thr + 1.5 * 100 * k;
    if (start > 1200 && !merged && !(faded && start >= fading - 100 && start <= faded)) out.push({ k: 'taxStart', kind: 'step', band: on(start), args: [eur(start), couple, pay > 0] });

    // Above both the €53,000 band and €35,000 + €53,000 for two earners, the rate is 40% for sure: walk down from there.
    let top = P.band.couple + P.band.coupleInc + 1000;
    while (top > 0 && itRate(top) >= .3) top -= 100;
    top = first(G => itRate(G) >= .3, top, top + 200) + 25;
    if (top) out.push({ k: 'band40', kind: 'step', band: on(top), args: [eur(home(top).band), pay > 0 ? 'two' : couple ? 'one' : 'single', eur(P.band.coupleInc)] });

    // The first Working Family Payment hides this one when both fall on the same raise.
    if (!(wfp && Math.abs(wfp.from - P.usc.exempt) < 100 * k)) out.push({ k: 'usc', kind: 'cliff', band: on(P.usc.exempt), args: [eur(P.usc.exempt), eur(uscOf(P.usc.exempt + .01))] });
    out.push({ k: 'usc8', kind: 'step', band: on(P.usc.brackets[2][0]), args: [eur(P.usc.brackets[2][0])] });

    if (fl) {
      const full = p.selfMin / blend(p.self);
      out.push({ k: 'prsiMin', kind: 'cliff', band: on(p.selfFloor), args: [eur(p.selfFloor), eur(p.selfMin)] });
      out.push({ k: 'prsiFull', kind: 'step', band: on(full), args: [eur(full), eur(p.selfMin)] });
      out.push({ k: 'uscSelf', kind: 'step', band: on(P.usc.selfFrom), args: [eur(P.usc.selfFrom)] });
    } else {
      const jump = thr * (blend(p.erHigh) - blend(p.erLow));
      out.push({ k: 'prsi', kind: 'trap', band: [p.eeFloor * 52 / k - .01, p.creditEnd * 52 / k], args: [eur(p.eeFloor), eur(p.creditEnd), eur(p.creditMax)] });
      out.push({ k: 'erJump', kind: 'cliff', band: on(thr), args: [eur(p.erThreshold), eur(jump), merged ? x.fmtM(start / k, 10) + x.perUnit() : null] });
    }

    if (wfp) {
      if (wfp.min > wfp.from + 1) out.push({ k: 'wfp', kind: 'trap', band: [wfp.from / k, wfp.min / k], args: [wfp.from > 0, eur(P.wfp.min)] });
      out.push({ k: 'wfpEnd', kind: 'cliff', band: [Math.min(wfp.min, wfp.end) / k, wfp.end / k - .01], args: [eur(P.wfp.min)] });
    }
    return out;
  }

  return {
    GAPS: ['wfpHours', 'wfpAssess', 'self', 'selfWfp', 'ministerPension', 'cabinetReturn', 'tdRate', 'prsiSteady', 'autoEnrol', 'wages', 'publicCos', 'budget2027', 'notIncl'],
    P, SRC, REF_WAGES, POLITICIANS, ROW_DEFS, COMP_KEYS, COMP_COLORS, BASE_TIP,
    currency: 'EUR',
    regions: [], sizes: [], minRoles: MIN_ROLES, factors: [12], factorDigits: 0, vatStandard: 23,
    features: { cadre: true, pa: true },
    state: { salary: 3500, factor: 12, minRole: 'minister', cadre: false, pa: true, commune: '', region: '', local: 0, vatRate: 23, size: '' },
    urlFields: { ae: ['cadre', 'bool'], wfp: ['pa', 'bool'], role: ['minRole', 'str', MIN_ROLES] },
    communes: false,
    local: null,
    parseCommunes: () => [], communeLabel: () => '', communeTag: () => '', communeHint: () => '',
    partsHint: x => x.s.children > 0 ? t(x.s.household === 'joint' ? 'partsHint.couple' : 'partsHint.single') : '',
    minSalary: role => GOV[role],
    env: s => ({ partner: employeeSide(Math.max(0, s.partnerGross || 0), { ...s, cadre: false }) }),
    compute,
    own: (p, plain, env) => ({ net: computeOffice(p.lo, plain, env, p.regime).net, allow: 0 }),
    segLabels: { wfp: 'wfpLost' }, recvLabels: { wfp: 'wfpReceived' },
    polNote: p => 'polNote.' + (p.regime === 'td' || p.regime === 'senator' ? 'member' : 'office'),
    polTipNote: p => 'polTipNote.' + (p.role || p.key),
    polSrc: p => t('src.pol.' + (p.role || p.key)),
    polNoteLink: 'oirPay',
    refKeys: ['prsi', 'usc', 'it', 'couple', 'wfp', 'ae', 'vat', 'minister', 'self', 'notIncl'],
    tips, breakdown, zones,
    freelance: { kinds: ['sole'], src: { sole: ['prsiSelf', 'uscSelf', 'earned'] }, hideCadre: true },
  };
};
