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
    // Fuel Allowance comes with it since 2026: 28 weeks a year.
    fuel: 38 * 28,
    // One-Parent Family Payment, youngest child under 7: weekly amounts and the pay that doesn't count.
    ofp: { adult: 254, child: 58, free: 165, taper: .5, means: 7.60, min: 2.50 },
    // National Childcare Scheme since 31 August 2026: hourly amounts for a child of 1 or 2 and one of 3 to 5, who has 15 free preschool hours in 38 weeks.
    ncs: { min: 2.14, max: [4.35, 3.95], from: 34000, to: 68000, less: [0, 0, 5500, 11000], hours: [40 * 52, 40 * 52 - 15 * 38] },
    // South Dublin rent scheme from 1 July 2026 (weekly, income limits yearly) and the monthly HAP rent limits by number of children.
    hap: { share: .125, second: 40, child: 2, min: 35, over: .1, limit: { single: 40000, couple: 42000, child: 1000 }, rent: { single: [660, 1250, 1275, 1300], couple: [900, 1250, 1275, 1300] } },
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
    ofp: 'https://revisedacts.lawreform.ie/eli/2005/act/26/revised/en/html',
    ofpPay: 'https://www.irishstatutebook.ie/eli/2026/si/397/made/en/print',
    ofpRates: 'https://www.inou.ie/assets/files/pdf/2026_-_inou_budget_factsheet.pdf',
    ofpTax: 'https://www.revenue.ie/en/jobs-and-pensions/taxation-of-social-welfare-payments/no-declaration-needed.aspx',
    fuel: 'https://onefamily.ie/budget-2026-factsheet-key-updates',
    ncs: 'https://www.irishstatutebook.ie/eli/2026/si/418/made/en/print',
    ncsRates: 'https://www.irishstatutebook.ie/2019/en/si/0378.html',
    hapRent: 'https://www.sdcc.ie/en/services/housing/paying-your-rent/dr-scheme-2026.docx',
    hapLimit: 'https://www.irishstatutebook.ie/eli/2017/si/56/made/en/print',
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

  // Weekly One-Parent Family Payment. An employee's PRSI comes off the pay first, a self-employed person's doesn't.
  function ofpFor(u, kids) {
    const o = P.ofp, full = o.adult + kids * o.child, pay = (u.G - (u.self ? 0 : u.prsi)) / 52;
    const means = Math.max(0, pay - o.free) * o.taper, left = full - Math.max(0, means - o.means);
    return left >= o.min ? left : 0;
  }

  // Yearly rent paid by the council (HAP): the highest earner pays a share of all their income, a second earner a capped one.
  function hapFor(nets, extra, couple, kids) {
    const h = P.hap, own = nets.map(v => Math.max(0, v) / 52).sort((a, b) => b - a), first = own[0] + extra / 52, second = own[1] || 0;
    const limit = h.limit[couple ? 'couple' : 'single'] + kids * h.limit.child, all = first + second;
    const share = h.share * first + Math.min(h.second, h.share * second) + h.over * Math.max(0, all - limit / 52) - h.child * kids;
    const rent = h.rent[couple ? 'couple' : 'single'][Math.min(kids, 3)] * 12, pays = 52 * Math.max(h.min, share);
    return { hap: Math.max(0, rent - pays), rent, pays: Math.min(rent, pays), over: all * 52 > limit, capped: h.share * second > h.second };
  }

  // Yearly childcare subsidy for the two youngest children, when every parent works.
  function ncsFor(income, kids) {
    const n = P.ncs, counted = income - n.less[Math.min(kids, 3)], part = Math.min(1, Math.max(0, (n.to - counted) / (n.to - n.from)));
    const rates = n.max.slice(0, kids).map(max => n.min + (max - n.min) * part);
    return { ncs: rates.reduce((tot, v, i) => tot + v * n.hours[i], 0), counted, rates };
  }

  // Everything one household gets in a year, from what each earner keeps after PRSI, USC and their part of the income tax.
  function benefits(sides, hh, couple, s, ofp) {
    const kids = s.children, w = wfpFor(sides, hh.it, kids, ofp);
    const fuel = w.wfp > 0 ? P.fuel : 0, family = 52 * (ofp + w.wfp), all = sides.reduce((tot, u) => tot + u.taxable, 0) + 52 * ofp;
    const nets = sides.map((u, i) => u.G - u.prsi - u.usc - (all > 0 ? hh.it * (u.taxable + (i ? 0 : 52 * ofp)) / all : 0));
    const hap = s.hap ? hapFor(nets, family, couple, kids) : { hap: 0 };
    const ncs = s.care && kids && sides.length === (couple ? 2 : 1) && sides.every(u => u.G > 0) ? ncsFor(nets.reduce((a, b) => a + b, 0) + family, kids) : { ncs: 0 };
    return { ...w, ofp, fuel, family: family + fuel, ...hap, ...ncs };
  }
  const NOTHING = { wfp: 0, ofp: 0, fuel: 0, family: 0, hap: 0, ncs: 0 };

  // Weekly WFP for the household, from each earner's pay after PRSI, USC, pension savings and the household's income tax.
  function wfpFor(sides, it, kids, other = 0) {
    if (!kids) return { wfp: 0, net: 0, limit: 0 };
    const p = P.wfp, limit = p.limits[Math.min(kids, p.limits.length) - 1];
    const net = (sides.reduce((tot, u) => tot + u.G - u.prsi - u.usc - u.aeEe - u.pension - u.asc, 0) - it) / 52 + other;
    // Needs 38 hours a fortnight as an employee, partners added up: taken as 19 hours a week at the minimum wage.
    if (sides.reduce((tot, u) => tot + (u.self ? 0 : u.G), 0) < WFP_PAY) return { wfp: 0, net, limit, hoursShort: true };
    const gap = p.rate * (limit - net);
    return { wfp: gap > 0 ? Math.max(p.min, gap) : 0, net, limit };
  }

  // Your share of household taxes and benefits = the household with your pay minus the household without it.
  function incomeTaxes(u, s, env) {
    const couple = s.household === 'joint', kids = s.children, pu = couple ? env.partner : null;
    const counts = s.pa && s.regime !== 'minister', paid = !!pu && pu.G > 0;
    const ofp = counts && !couple && kids > 0 ? ofpFor(u, kids) : 0;
    const hh = householdTax(pu ? [u.taxable, pu.taxable] : [u.taxable + 52 * ofp], couple, kids);
    const without = couple ? householdTax([0, pu.taxable], true, kids) : null;
    const it = Math.max(0, hh.it - (without ? without.it : 0));
    if (!counts) return { it, hh, without, ben: 0, hap: 0, ncs: 0, det: null };
    // As for France and the UK, help for a household without any pay isn't counted as something your job takes away.
    const det = benefits(paid ? [u, pu] : [u], hh, couple, s, ofp), wo = paid ? benefits([pu], without, couple, s, 0) : NOTHING;
    return { it, hh, without, ben: det.family - wo.family, hap: det.hap - wo.hap, ncs: det.ncs - wo.ncs, det: { ...det, wo } };
  }

  const vatOf = (net, s) => s.vat ? Math.max(0, net) * s.vatRate / (100 + s.vatRate) : 0;

  function computeOffice(G, s, env, role) {
    const u = { ...officeSide(G), role };
    const tax = incomeTaxes(u, { ...s, regime: 'minister' }, env);
    const net = G - u.prsi - u.pension - u.asc - u.usc - tax.it;
    return { G, cost: G, net, u, tax, regime: 'minister',
      parts: { er: 0, ae: 0, ee: u.prsi, sf: 0, pen: u.pension + u.asc, usc: u.usc, it: tax.it, wfp: 0, hap: 0, care: 0, vat: vatOf(net, s) } };
  }

  function compute(G, s, env) {
    if (s.regime === 'minister') return computeOffice(G, s, env, s.minRole);
    const self = s.regime === 'freelance', u = self ? selfSide(G) : employeeSide(G, s);
    u.m = G / (self ? 12 : s.factor);
    const tax = incomeTaxes(u, s, env);
    const cost = G + u.er + u.aeEr;
    const net = G - u.prsi - u.usc - tax.it - u.aeEe + tax.ben + tax.hap + tax.ncs;
    return { G, cost, net, u, tax, regime: self ? 'freelance' : undefined,
      parts: { er: u.er, ae: u.aeEe + u.aeEr, ee: self ? 0 : u.prsi, sf: self ? u.prsi : 0, pen: 0, usc: u.usc, it: tax.it, wfp: -tax.ben, hap: -tax.hap, care: -tax.ncs, vat: vatOf(net, s) } };
  }

  // Auto-enrolment goes into your own pension pot, so it's shown but never counted as tax.
  const COMP_KEYS = ['er', 'ee', 'sf', 'pen', 'usc', 'it', 'wfp', 'hap', 'care', 'ae', 'vat'];
  const COMP_COLORS = { er: 'var(--k-er)', ee: 'var(--k-ee)', sf: 'var(--k-ee)', pen: 'var(--k-bbsz)', usc: 'var(--k-csg)', it: 'var(--k-ir)', wfp: 'var(--k-pa)', hap: 'var(--k-reg)', care: 'var(--k-com)', ae: 'var(--k-vm)', vat: 'var(--k-vat)' };
  const ROW_DEFS = [
    { key: 'full', color: 'var(--c-full)', set: ['er', 'ee', 'sf', 'pen', 'usc', 'it', 'wfp', 'hap', 'care', 'vat'], base: 'cost' },
    { key: 'work', color: 'var(--c-work)', set: ['er', 'ee', 'sf', 'pen', 'usc', 'it', 'wfp', 'hap', 'care'], base: 'cost' },
    { key: 'employee', color: 'var(--c-emp)', set: ['ee', 'pen', 'usc', 'it', 'wfp', 'hap', 'care'], base: 'G' },
  ];
  const BASE_TIP = { cost: 'cost', G: 'gross' };

  function tips(x) {
    const s = x.s;
    const hapLimit = () => P.hap.limit[s.household === 'joint' ? 'couple' : 'single'] + s.children * P.hap.limit.child;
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
        <tr><td>${t(r.tax.without && h.I !== r.u.taxable ? 'tip.itHhIncome' : 'tip.itIncome')}${r.tax.det && r.tax.det.ofp ? ` (${t('tip.itOfp', eur(52 * r.tax.det.ofp))})` : ''}</td><td>${eur(h.I)}</td></tr>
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
      paToggle: () => `<h4>${t('comp.wfp')}</h4><p>${t('tip.wfpToggle')}</p>${sources('wfp', 'wfpRules', 'ofp')}`,
      hap: r => {
        const d = r && r.tax.det;
        return `<h4>${t('comp.hap')}</h4><p>${t('tip.hap', eur(hapLimit()), eur(P.hap.rent[s.household === 'joint' ? 'couple' : 'single'][Math.min(s.children, 3)]))}</p>${d && d.rent ? `<table>
          <tr><td>${t('tip.hapRent')}</td><td>${eur(d.rent)}</td></tr>
          <tr><td>− ${t('tip.hapPays')}</td><td>−${eur(d.pays)}</td></tr>
          ${d.wo.hap ? `<tr><td>− ${t('tip.helpWithout')}</td><td>−${eur(d.wo.hap)}</td></tr>` : ''}
          <tr class="t"><td>${t('tip.wfpYear')}</td><td>${eur(-r.parts.hap)}</td></tr></table>` : ''}${sources('hapRent', 'hapLimit')}`;
      },
      care: r => {
        const d = r && r.tax.det;
        return `<h4>${t('comp.care')}</h4><p>${t('tip.care', s.household === 'joint' && !(s.partnerGross > 0))}</p>${d && d.rates ? `<table>
          <tr><td>${t('tip.careIncome')}</td><td>${eur(d.counted)}</td></tr>
          ${d.rates.map((v, i) => `<tr><td>${t('tip.careChild', i)}: ${eur2(v)} × ${int(P.ncs.hours[i])}</td><td>${eur(v * P.ncs.hours[i])}</td></tr>`).join('')}
          <tr class="t"><td>${t('tip.wfpYear')}</td><td>${eur(-r.parts.care)}</td></tr></table>` : ''}${sources('ncs', 'ncsRates')}`;
      },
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
        const d = r && r.tax.det, line = (label, v) => `<tr><td>${label}</td><td>${v}</td></tr>`;
        return `<h4>${t('comp.wfp')}</h4><p>${t('tip.wfp')}</p>${d && d.limit ? `<table>
          ${d.ofp ? line(t('tip.ofpWeek'), eur2(d.ofp)) : ''}
          ${line(t('tip.wfpLimit', s.children), eur2(d.limit))}
          ${line('− ' + t(d.ofp ? 'tip.wfpNetOfp' : 'tip.wfpNet'), '−' + eur2(d.net))}
          ${line(`× 60%${d.wfp === P.wfp.min ? ` (${t('tip.wfpMin', eur(P.wfp.min))})` : ''}`, eur2(d.wfp))}
          ${d.fuel ? line(t('tip.fuel'), eur(d.fuel)) : ''}
          ${d.wo.family ? line('− ' + t('tip.helpWithout'), '−' + eur(d.wo.family)) : ''}
          <tr class="t"><td>${t('tip.wfpYear')}</td><td>${eur(-r.parts.wfp)}</td></tr></table>` : ''}
          ${d && d.hoursShort ? `<p class="m">${t('tip.wfpHours')}</p>` : ''}${sources('wfp', 'wfpRules', ...(s.household === 'single' ? ['ofp', 'ofpPay', 'ofpRates', 'ofpTax'] : []), 'fuel')}`;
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
    const wfp = ['wfp', 'hap', 'care'].filter(k => Math.abs(p[k]) > .5).map(k => ({ op: p[k] < 0 ? '+' : '−', k, label: t('comp.' + k), v: Math.abs(p[k]), tax: p[k] }));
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
    const home = G => at(G).tax.hh, itRate = G => (home(G + 50).it - home(G).it) / 50;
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
    const det = G => at(G).tax.det;
    if (s.pa && kids > 0) {
      const from = fl ? (pay >= WFP_PAY ? 0 : null) : Math.max(0, WFP_PAY - pay), paid = G => det(G).wfp;
      if (from != null && paid(from + 1) > 0) wfp = { from, min: first(G => paid(G) <= P.wfp.min, from + 1, 200000), end: first(G => paid(G) <= 0, from + 1, 200000) };
    }

    // Working while the partner earns too: past €7,200 each euro takes half a euro off the home carer credit.
    const lim = P.credit.hcLimit, fading = pay > lim ? first(G => home(G).hc > 0 && itRate(G) >= .3, lim, lim + 2 * P.credit.homeCarer) : null;
    const faded = fading ? first(G => home(G).hc <= 0, fading, lim + 2 * P.credit.homeCarer + 100) : null;
    if (faded) out.push({ k: 'carer', kind: 'trap', band: [fading / k, faded / k], args: [eur(P.credit.homeCarer), eur(lim)] });

    // itRate looks 50 € ahead, so it crosses the middle value 25 € early.
    // With the One-Parent Family Payment shrinking, less than the full rate shows on a raise: look at the income itself.
    const one = !couple, ofpAt = G => s.pa && one && kids > 0 && det(G).ofp > 0;
    const start = one ? first(G => home(G).it > .01, 0, 60000) : first(G => itRate(G) >= .1, 0, 60000) + 25, thr = p.erThreshold * 52;
    // Too close to the employer's spike to be told apart on the chart: that zone mentions it.
    const merged = !fl && start > thr && start < thr + 1.5 * 100 * k;
    if (start > 1200 && !merged && !(faded && start >= fading - 100 && start <= faded)) out.push({ k: 'taxStart', kind: 'step', band: on(start), args: [eur(start), couple, pay > 0, ofpAt(start)] });

    // Above both the €53,000 band and €35,000 + €53,000 for two earners, the rate is 40% for sure: walk down from there.
    let top = P.band.couple + P.band.coupleInc + 1000;
    while (top > 0 && itRate(top) >= .3) top -= 100;
    top = first(G => itRate(G) >= .3, top, top + 200) + 25;
    if (one) top = first(G => home(G).I > home(G).band, 0, 60000);
    if (top) out.push({ k: 'band40', kind: 'step', band: on(top), args: [eur(home(top).band), pay > 0 ? 'two' : couple ? 'one' : 'single', eur(P.band.coupleInc), ofpAt(top)] });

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
      if (wfp.min > wfp.from + 1) out.push({ k: 'wfp', kind: 'trap', band: [wfp.from / k, wfp.min / k], args: [wfp.from > 0, eur(P.wfp.min), ofpAt(wfp.from + 1)] });
      out.push({ k: 'wfpEnd', kind: 'cliff', band: [Math.min(wfp.min, wfp.end) / k, wfp.end / k - .01], args: [eur(P.wfp.min), eur(P.fuel)] });
    }
    if (s.pa && one && kids > 0) {
      const full = P.ofp.adult + kids * P.ofp.child, from = first(G => det(G).ofp < full - .01, 0, 60000), end = first(G => det(G).ofp <= 0, from, 120000);
      out.push({ k: 'ofp', kind: 'trap', band: [from / k, end / k], args: [eur(full), eur(P.ofp.free), !!wfp] });
    }
    if (s.pa && s.hap) {
      const paysMin = 52 * P.hap.min + .5, limit = first(G => det(G).over, 0, 200000), from = first(G => det(G).pays > paysMin, 0, 60000), end = first(G => det(G).hap <= 0, limit || 0, 400000);
      if (from != null && end) out.push({ k: 'hap', kind: 'trap', band: [from / k, end / k], args: [eur(P.hap.min), pay > 0, !!wfp, eur(P.hap.limit[couple ? 'couple' : 'single'] + kids * P.hap.limit.child)] });
      const cap = pay > 0 ? first(G => det(G).capped, 0, pay) : null;
      if (cap) out.push({ k: 'hapCap', kind: 'relief', band: [cap / k, cap / k], args: [eur(P.hap.second)] });
      if (pay > 0) out.push({ k: 'hapSwap', kind: 'step', band: on(pay), args: [eur(P.hap.second)] });
      // Inside the One-Parent Family Payment the extra share is too small to see.
      if (limit > 100 && !ofpAt(limit)) out.push({ k: 'hapOver', kind: 'step', band: on(limit), args: [eur(P.hap.limit[couple ? 'couple' : 'single'] + kids * P.hap.limit.child)] });
    }
    if (s.pa && s.care && kids > 0 && (one || pay > 0)) {
      const n = P.ncs, from = first(G => G > 0 && det(G).counted > n.from, 1, 200000), end = first(G => G > 0 && det(G).counted >= n.to, 1, 300000);
      if (end > from) out.push({ k: 'care', kind: 'trap', band: [from / k, end / k], args: [kids, eur(n.from), eur(n.to), eur(ncsFor(0, kids).ncs - ncsFor(1e6, kids).ncs)] });
    }
    return out;
  }

  // Social benefits a month on 1 January 2027, for the compare page and the map: see `social` in add_country.md.
  const SOCIAL = {
    minIncome: { name: 'Jobseeker\'s Allowance', single: 1144, couple: 1903.2, couple2: 2457.87, housing: 'separate', housingSingle: P.hap.rent.single[0], from: '2027-01', src: ['https://www.gov.ie/en/department-of-social-protection/services/jobseekers-allowance/', 'https://www.gov.ie/en/department-of-social-protection/services/basic-supplementary-welfare-allowance/', 'https://www.citizensinformationboard.ie/downloads/benefits_and_taxes/benefits_and_taxes_booklet_2026.pdf', 'https://www.citizensinformation.ie/en/housing/renting-a-home/help-with-renting/housing-assistance-payment/', 'https://www.citizensinformation.ie/en/social-welfare/social-welfare-payments/unemployed-people/jobseekers-allowance/', 'https://www.gov.ie/en/department-of-social-protection/publications/budget-2027/'] },
    unemployment: { name: 'Jobseeker\'s Pay-Related Benefit', rate: 60, base: 'gross', rateLater: 55, laterFrom: 4, min: 541.67, max: 1950, atMedian: 1950, months: 9, needMonths: 24, needWithin: null, from: '2026-01', src: ['https://www.gov.ie/en/department-of-social-protection/services/jobseekers-pay-related-benefit/', 'https://www.citizensinformationboard.ie/downloads/benefits_and_taxes/benefits_and_taxes_booklet_2026.pdf'] },
    child: { name: 'Child Benefit', one: 140, two: 280, tested: false, until: 16, from: '2026-01', src: ['https://www.gov.ie/en/department-of-social-protection/services/child-benefit/', 'https://www.citizensinformation.ie/en/social-welfare/social-welfare-payments/social-welfare-payments-to-families-and-children/child-benefit/'] },
    leave: { motherWeeks: 26, motherPay: 41, fatherWeeks: 2, fatherPay: 41, sharedWeeks: 18, sharedPay: 41, from: '2027-01', src: ['https://www.gov.ie/en/department-of-social-protection/services/maternity-benefit/', 'https://www.gov.ie/en/department-of-social-protection/services/parents-benefit/', 'https://www.citizensinformation.ie/en/social-welfare/social-welfare-payments/social-welfare-payments-to-families-and-children/paternity-benefit/', 'https://www.citizensinformationboard.ie/downloads/benefits_and_taxes/benefits_and_taxes_booklet_2026.pdf', 'https://www.gov.ie/en/department-of-social-protection/publications/budget-2027/'], fatherReserved: 11 },
    sick: { pay: 43, waitDays: 0, employerWeeks: 1, maxWeeks: 104, from: '2027-01', src: ['https://www.citizensinformation.ie/en/employment/employment-rights-and-conditions/leave-and-holidays/sick-leave/', 'https://www.gov.ie/en/department-of-social-protection/services/illness-benefit/', 'https://www.citizensinformation.ie/en/social-welfare/social-welfare-payments/disability-and-illness/disability-benefit/', 'https://www.gov.ie/en/department-of-social-protection/publications/budget-2027/'] },
    pension: { ageMen: 66, ageWomen: 66, floor: 1291.33, minFull: 1340.3, from: '2027-01', src: ['https://www.gov.ie/en/department-of-social-protection/services/state-pension-non-contributory/', 'https://www.gov.ie/en/department-of-social-protection/services/state-pension-contributory/', 'https://www.citizensinformationboard.ie/downloads/benefits_and_taxes/benefits_and_taxes_booklet_2026.pdf', 'https://www.gov.ie/en/department-of-social-protection/publications/budget-2027/'] },
    health: { kind: 'tax' },
    // No recent official source confirms these.
    unsure: [],
  };

  return {
    social: SOCIAL,
    benParts: r => { const f = d => d && { ofp: 52 * d.ofp, wfp: 52 * d.wfp, fuel: d.fuel }; return { wfp: r.tax && r.tax.det && [f(r.tax.det), f(r.tax.det.wo), 1, { ofp: 'One-Parent Family Payment', wfp: 'Working Family Payment', fuel: 'Fuel Allowance' }] }; },
    GAPS: ['benOut', 'wfpHours', 'wfpAssess', 'ofp', 'hap', 'care', 'otherHelp', 'self', 'selfWfp', 'ministerPension', 'cabinetReturn', 'tdRate', 'prsiSteady', 'autoEnrol', 'wages', 'publicCos', 'budget2027', 'notIncl'],
    P, SRC, REF_WAGES, POLITICIANS, ROW_DEFS, COMP_KEYS, COMP_COLORS, BASE_TIP,
    currency: 'EUR',
    regions: [], sizes: [], minRoles: MIN_ROLES, factors: [12], factorDigits: 0, vatStandard: 23,
    features: { cadre: true, pa: true },
    benefits: ['wfp', 'hap', 'care'],
    options: [{ key: 'hap' }, { key: 'care', show: s => s.children > 0 }],
    state: { salary: 3500, factor: 12, minRole: 'minister', cadre: false, pa: true, commune: '', region: '', local: 0, vatRate: 23, size: '', hap: false, care: false },
    urlFields: { ae: ['cadre', 'bool'], wfp: ['pa', 'bool'], hap: ['hap', 'bool'], care: ['care', 'bool'], role: ['minRole', 'str', MIN_ROLES] },
    communes: false,
    local: null,
    parseCommunes: () => [], communeLabel: () => '', communeTag: () => '', communeHint: () => '',
    partsHint: x => x.s.children > 0 ? t(x.s.household === 'joint' ? 'partsHint.couple' : 'partsHint.single') : '',
    minSalary: role => GOV[role],
    env: s => ({ partner: employeeSide(Math.max(0, s.partnerGross || 0), { ...s, cadre: false }) }),
    compute,
    own: (p, plain, env) => ({ net: computeOffice(p.lo, plain, env, p.regime).net, allow: 0 }),
    segLabels: { wfp: 'wfpLost', hap: 'hapLost', care: 'careLost' }, recvLabels: { wfp: 'wfpReceived', hap: 'hapReceived', care: 'careReceived' },
    polNote: p => 'polNote.' + (p.regime === 'td' || p.regime === 'senator' ? 'member' : 'office'),
    polTipNote: p => 'polTipNote.' + (p.role || p.key),
    polSrc: p => t('src.pol.' + (p.role || p.key)),
    polNoteLink: 'oirPay',
    refKeys: ['prsi', 'usc', 'it', 'couple', 'wfp', 'help', 'ae', 'vat', 'minister', 'self', 'notIncl'],
    tips, breakdown, zones,
    freelance: { kinds: ['sole'], src: { sole: ['prsiSelf', 'uscSelf', 'earned'] }, hideCadre: true },
  };
};
