// Hong Kong salary rules for the year of assessment 2026/27 (1 April 2026 to 31 March 2027). Loaded by ../index.html?country=hk.
window.TAX_COUNTRY = ({ t, eur, eur2, num, pct, int, vr, esc, link, sources }) => {
  const INF = Infinity, NEXT = 1000;
  const MIN_ROLES = ['legco', 'dsec', 'cs', 'ce'];

  const P = {
    bands: [[50000, .02], [100000, .06], [150000, .10], [200000, .14], [INF, .17]],
    std: [[5000000, .15], [INF, .16]],
    allow: { basic: 145000, married: 290000, single: 145000, child: 140000 },
    mpf: { rate: .05, min: 7100, max: 30000, ded: 18000 },
    // Working Family Allowance, monthly. Limits by household size (1 to 6+) at full, 3/4 and half rate.
    wfa: {
      limits: [[12500, 15000, 17500], [16800, 20100, 23500], [21000, 25200, 29400], [26500, 31700, 37000], [26500, 31700, 37000], [27600, 33100, 38600]],
      tier: { medium: 1380, higher: 1610 }, child: 1610, scale: [1, .75, .5],
    },
    // CSSA, monthly, from 1 February 2026. Standard rates by family size (up to 2, 3, 4 or more).
    cssa: {
      single: 3055, adult: [2725, 2455, 2195], carer: [3310, 3005, 2655], child: [3045, 2730, 2435], lone: 435,
      rent: [2555, 4510, 5410, 6095, 6795, 7915], keep: 1200, half: 5600,
    },
    // Public housing: income limits by household size, the multiples where the rent goes up, and the average rent since October 2026.
    prh: {
      limits: [13230, 20680, 25870, 32020, 40150, 46620, 51400, 57470, 63380, 69150], steps: [[2, 2.5], [3, 3.5], [4, 4.5]], out: 5, rent: 2519 * 1.0204,
    },
    brackets: [[50000, .02], [100000, .06], [150000, .10], [200000, .14], [INF, .17]],
    // Profits tax of an unincorporated business, two-tiered. No allowances.
    profits: [[2000000, .075], [INF, .15]],
  };
  const MIN_WAGE = 43.1 * 44 * 52 / 12;

  const REF_WAGES = [
    { key: 'min', m: MIN_WAGE, year: 2026, color: '--w-min' },
    { key: 'med', m: 22200, year: 2025, color: '--w-med' },
  ];

  const DOC_PAO = 'https://www.thestandard.com.hk/breaking-news/article/223687/Top-officials-annual-salaries-add-up-to-over-HK180-million';
  const DOC_RISE = 'https://www.scmp.com/news/hong-kong/hong-kong-economy/article/3359307/hong-kong-ministers-get-13-pay-rise-after-civil-servants-secure-2-salary-bump';
  const DOC_LEGCO = 'https://www.legco.gov.hk/general/english/sec/corg_ser/admin_mirr.pdf';
  // Politically appointed officials: December 2024 pay, up 1.3% on 1 July 2026.
  const PAO = v => Math.round(v * 1.013) * 12;
  const PAY = { ce: PAO(469495), cs: PAO(417330), fs: PAO(403215), sj: PAO(389580), dsec: PAO(382990), pres: 221060 * 12, legco: 110530 * 12 };
  const POLITICIANS = [
    { kind: 'stat', key: 'ce', icon: '⭐', regime: 'ce', lo: PAY.ce, hi: PAY.ce, url: DOC_RISE },
    { kind: 'stat', key: 'cs', icon: '💼', regime: 'cs', lo: PAY.cs, hi: PAY.cs, url: DOC_RISE },
    { kind: 'stat', key: 'fs', icon: '💰', regime: 'fs', lo: PAY.fs, hi: PAY.fs, url: DOC_RISE },
    { kind: 'stat', key: 'sj', icon: '⚖️', regime: 'sj', lo: PAY.sj, hi: PAY.sj, url: DOC_RISE },
    { kind: 'stat', key: 'dsec', icon: '📎', regime: 'dsec', lo: PAY.dsec, hi: PAY.dsec, url: DOC_RISE },
    { kind: 'stat', key: 'pres', icon: '🔔', regime: 'pres', lo: PAY.pres, hi: PAY.pres, url: DOC_LEGCO },
    { kind: 'stat', key: 'legco', icon: '🏛️', regime: 'legco', lo: PAY.legco, hi: PAY.legco, url: DOC_LEGCO },
  ];
  const isLegco = role => role === 'legco' || role === 'pres';

  const SRC = {
    rates: 'https://www.ird.gov.hk/eng/pdf/pam61e.pdf',
    allow: 'https://www.ird.gov.hk/eng/tax/budget.htm',
    deduct: 'https://www.gov.hk/en/residents/taxes/salaries/allowances/deductions/mpf.htm',
    joint: 'https://www.gov.hk/en/residents/taxes/salaries/salariestax/jointassessment.htm',
    mpf: 'https://www.mpfa.org.hk/en/mpf-system/mandatory-contributions/employees',
    wfa: 'https://www.wfsfaa.gov.hk/en/wfao/wfas/eligibility.php',
    wfaLimits: 'https://www.info.gov.hk/gia/general/202604/01/P2026040100284.htm',
    cssaRates: 'https://gia.info.gov.hk/general/202603/18/P2026031800220_536231_1_1773815604484.pdf',
    cssaRent: 'https://gia.info.gov.hk/general/202603/18/P2026031800220_536232_1_1773815604494.pdf',
    cssaKeep: 'https://www.swd.gov.hk/storage/asset/section/247/en/DE_under_CSSA_Scheme_022021.pdf',
    prh: 'https://www.housingauthority.gov.hk/en/common/pdf/public-housing/tenancy-matters/income-and-asset-declaration/HD1120E%20(Rev.%204-2026).pdf',
    prhRent: 'https://www.info.gov.hk/gia/general/202607/23/P2026072300227.htm',
    wfaNotes: 'https://www.wfsfaa.gov.hk/wfao/pdf/WFA100B.pdf',
    minWage: 'https://www.labour.gov.hk/eng/news/mwo.htm',
    wages: 'https://www.censtatd.gov.hk/en/web_table.html?id=220-23011',
    noVat: 'https://taxsummaries.pwc.com/hong-kong-sar/individual/other-taxes',
    pao: DOC_PAO,
    legco: DOC_LEGCO,
    paoRise: DOC_RISE,
    paoMpf: 'https://legco.gov.hk/yr2022/english/panels/ca/papers/ca20220516cb4-367-1-e.pdf',
    calc: 'https://www.ird.gov.hk/eng/ese/st_comp_2026_27/stc.htm',
    child2: 'https://www.ird.gov.hk/eng/tax/policyaddress2026.htm',
    twoTier: 'https://www.ird.gov.hk/eng/faq/2tr.htm',
    pa: 'https://www.ird.gov.hk/eng/pdf/dipn18.pdf',
    sepMpf: 'https://www.mpfa.org.hk/en/mpf-system/mandatory-contributions/self-employed-persons',
    mpfNext: 'https://www.legco.gov.hk/yr2026/english/panels/fa/papers/fa20260302cb1-176-4-e.pdf',
  };

  const slices = (x, br) => {
    const out = []; let lo = 0;
    for (const [hi, r] of br) { if (x > lo) out.push({ from: lo, to: Math.min(x, hi), r, amt: (Math.min(x, hi) - lo) * r }); lo = hi; }
    return out;
  };
  const sum = sl => sl.reduce((a, b) => a + b.amt, 0);

  // Salaries tax: progressive rates on income after allowances, capped at the standard rate on income before allowances.
  function assess(N, allow) {
    const nci = Math.max(0, N - allow);
    const prog = slices(nci, P.bands), std = slices(Math.max(0, N), P.std);
    const pT = sum(prog), sT = sum(std);
    return { N, allow, nci, prog, std, pT, sT, useStd: sT < pT, tax: Math.min(pT, sT) };
  }

  // Couple: separate assessment (the married allowance goes to an earner whose spouse has no income) or joint, whichever is lower.
  function householdTax(me, them, kids) {
    const A = P.allow;
    if (them == null) {
      const allow = A.basic + kids * A.child + (kids > 0 ? A.single : 0);
      const a = assess(me, allow);
      return { mode: 'single', me: a, them: null, total: a.tax, useStd: a.useStd };
    }
    let best = null;
    for (const k of new Set([kids, 0])) {
      const am = assess(me, (them > 0 || me <= 0 ? A.basic : A.married) + k * A.child);
      const at = assess(them, (me > 0 || them <= 0 ? A.basic : A.married) + (kids - k) * A.child);
      const total = (me > 0 ? am.tax : 0) + (them > 0 ? at.tax : 0);
      if (!best || total < best.total - .005) best = { mode: 'sep', me: am, them: at, total, useStd: am.useStd };
    }
    if (me > 0 && them > 0) {
      const j = assess(me + them, A.married + kids * A.child);
      if (j.tax < best.total - .005) best = { mode: 'joint', me: j, them: null, joint: true, total: j.tax, useStd: j.useStd, parts: [me, them] };
    }
    return best;
  }

  // Freelancer: profits tax on the profit (no allowances), or personal assessment, alone or with the spouse.
  // A spouse on a salary keeps the married allowance only while the freelancer stays under profits tax.
  function freelanceTax(me, them, kids) {
    const A = P.allow, profit = slices(Math.max(0, me), P.profits), pt = sum(profit);
    const spouse = them > 0 ? assess(them, A.married + kids * A.child) : null;
    let best = { mode: 'profits', profit, me: { N: me, allow: 0, nci: Math.max(0, me), tax: pt }, them: spouse, total: pt + (spouse ? spouse.tax : 0), useStd: false };
    const alt = [];
    if (them > 0) {
      for (const k of new Set([kids, 0])) {
        const a = assess(me, A.basic + k * A.child), b = assess(them, A.basic + (kids - k) * A.child);
        alt.push({ mode: 'pa', me: a, them: b, total: a.tax + b.tax, useStd: a.useStd });
      }
      const j = assess(me + them, A.married + kids * A.child);
      alt.push({ mode: 'paJoint', me: j, them: null, total: j.tax, useStd: j.useStd });
    } else {
      const a = assess(me, (them == null ? A.basic + (kids > 0 ? A.single : 0) : A.married) + kids * A.child);
      alt.push({ mode: 'pa', me: a, them: null, total: a.tax, useStd: a.useStd });
    }
    for (const o of alt) if (o.total < best.total - .005 || (best.mode === 'profits' && o.total <= best.total)) best = o;
    return { ...best, pt };
  }

  // MPF works on each month's relevant income; double pay lands in one month, where the cap bites.
  function mpf(G, factor, covered = true) {
    if (!covered || G <= 0) return { ee: 0, er: 0, ded: 0, months: [] };
    const m = G / factor, months = Array(12).fill(m);
    months[11] += Math.max(0, factor - 12) * m;
    let ee = 0, er = 0;
    for (const mi of months) {
      const base = Math.min(mi, P.mpf.max) * P.mpf.rate;
      er += base;
      if (mi >= P.mpf.min) ee += base;
    }
    return { ee, er, ded: Math.min(ee, P.mpf.ded), m };
  }

  const employee = (G, factor) => {
    const c = mpf(G, factor);
    return { G, m: G / factor, mpf: c, N: G - c.ded, wfaInc: G > 0 ? G / factor - (G / factor >= P.mpf.min ? Math.min(G / factor, P.mpf.max) * P.mpf.rate : 0) : 0 };
  };

  // WFA for a month: household income test, then the hours tier. One full-time earner is taken as 168 to 191 hours,
  // two earners or a working single parent as the top tier.
  function wfaMonth(incomes, couple, kids) {
    const workers = incomes.filter(v => v > 0).length;
    if (!workers) return { total: 0, rate: null, size: 0 };
    const size = 1 + (couple ? 1 : 0) + kids;
    const lim = P.wfa.limits[Math.min(size, 6) - 1];
    const inc = incomes.reduce((a, b) => a + b, 0);
    const i = lim.findIndex(l => inc <= l);
    if (i < 0) return { total: 0, rate: null, size, inc, lim };
    const tier = workers > 1 || (!couple && kids > 0) ? 'higher' : 'medium';
    const sc = P.wfa.scale[i];
    const base = P.wfa.tier[tier] * sc, child = kids * P.wfa.child * sc;
    return { total: base + child, base, child, tier, rate: i, size, inc, lim };
  }

  // CSSA tops a household up to its needs. Part of each earner's pay doesn't count.
  function cssaMonth(incomes, couple, kids, publicHome) {
    const c = P.cssa, workers = incomes.filter(v => v > 0).length, size = 1 + (couple ? 1 : 0) + kids, i = Math.min(Math.max(size, 2), 4) - 2;
    const carer = couple && kids > 0 && workers < 2;
    const adults = !couple ? (kids ? c.carer[i] + c.lone : c.single) : carer ? c.adult[i] + c.carer[i] : 2 * c.adult[i];
    const maxRent = c.rent[Math.min(size, 6) - 1], rent = publicHome ? Math.min(P.prh.rent, maxRent) : maxRent;
    const need = adults + kids * c.child[i] + rent;
    const inc = incomes.reduce((a, b) => a + b, 0);
    const kept = incomes.reduce((a, v) => a + Math.min(v, c.keep) + Math.min(Math.max(0, v - c.keep), c.half) / 2, 0);
    return { total: Math.max(0, need - inc + kept), need, inc, kept };
  }

  // The two can't be combined: a household takes the one that pays more.
  function benefitMonth(incomes, couple, kids, s) {
    const wfa = wfaMonth(incomes, couple, kids);
    if (!s.cssa || !incomes.some(v => v > 0)) return { ...wfa, wfa };
    const cssa = cssaMonth(incomes, couple, kids, s.prh);
    return cssa.total > wfa.total ? { total: cssa.total, cssa, wfa } : { ...wfa, wfa };
  }

  const prhLimit = size => P.prh.limits[Math.min(size, 10) - 1];
  // What a public housing tenant pays on top of the normal rent, per month.
  function extraRent(inc, size) {
    const step = P.prh.steps.filter(([k]) => inc > k * prhLimit(size)).pop();
    return step ? (step[1] - 1) * P.prh.rent : 0;
  }

  // Your share of household tax and benefits = the household with your pay minus the household without it.
  function incomeTaxes(u, s, env, minister = false) {
    const couple = s.household === 'joint', kids = s.children, pu = couple ? env.partner : null;
    const hh = (u.fl ? freelanceTax : householdTax)(u.N, pu ? pu.N : null, kids);
    const wo = couple ? householdTax(0, pu.N, kids) : null;
    const ir = hh.total - (wo ? wo.total : 0);
    let ben = 0, benDet = null, benWo = null, prh = 0;
    if (s.pa && !minister) {
      const pInc = pu ? pu.wfaInc : 0, size = 1 + (couple ? 1 : 0) + kids;
      benDet = benefitMonth(couple ? [u.wfaInc, pInc] : [u.wfaInc], couple, kids, s);
      benWo = pInc ? benefitMonth([0, pInc], couple, kids, s) : { total: 0 };
      ben = 12 * (benDet.total - benWo.total);
      if (s.prh) {
        const other = pu ? (pu.G - pu.mpf.ee) / 12 : 0;
        prh = 12 * (extraRent((u.G - u.mpf.ee) / 12 + other, size) - extraRent(other, size));
      }
    }
    return { ir, hh, wo, ben, benDet, benWo, prh };
  }

  const withVat = (s, net) => s.vat ? Math.max(0, net) * s.vatRate / (100 + s.vatRate) : 0;

  // Officials are taxed like employees; LegCo members aren't employees and have no MPF.
  function computeMinister(G, s, env, role = s.minRole) {
    const c = mpf(G, 12, !isLegco(role));
    const u = { G, m: G / 12, mpf: c, N: G - c.ded, wfaInc: 0, role };
    const tax = incomeTaxes(u, s, env, true);
    const net = G - c.ee - tax.ir;
    return { G, cost: G + c.er, net, u, tax, regime: 'minister',
      parts: { er: c.er, ee: c.ee, ir: tax.ir, pt: 0, ben: 0, prh: 0, vat: withVat(s, net) } };
  }

  function computeFreelance(G, s, env) {
    const u = { ...employee(G, 12), fl: true };
    const tax = incomeTaxes(u, s, env);
    const net = G - u.mpf.ee - tax.ir + tax.ben - tax.prh;
    return { G, cost: G, net, u, tax, regime: 'freelance',
      parts: { er: 0, ee: u.mpf.ee, ir: 0, pt: tax.ir, ben: -tax.ben, prh: tax.prh, vat: withVat(s, net) } };
  }

  function compute(G, s, env) {
    if (s.regime === 'freelance') return computeFreelance(G, s, env);
    if (s.regime === 'minister') return computeMinister(G, s, env);
    const u = employee(G, s.factor);
    const tax = incomeTaxes(u, s, env);
    const net = G - u.mpf.ee - tax.ir + tax.ben - tax.prh;
    return { G, cost: G + u.mpf.er, net, u, tax,
      parts: { er: u.mpf.er, ee: u.mpf.ee, ir: tax.ir, pt: 0, ben: -tax.ben, prh: tax.prh, vat: withVat(s, net) } };
  }

  const COMP_KEYS = ['er', 'ee', 'ir', 'pt', 'ben', 'prh', 'vat'];
  const COMP_COLORS = { er: 'var(--k-er)', ee: 'var(--k-ee)', ir: 'var(--k-ir)', pt: 'var(--k-ir)', ben: 'var(--k-pa)', prh: 'var(--k-reg)', vat: 'var(--k-vat)' };
  const ROW_DEFS = [
    { key: 'full', color: 'var(--c-full)', set: ['er', 'ee', 'ir', 'pt', 'ben', 'prh', 'vat'], base: 'cost' },
    { key: 'work', color: 'var(--c-work)', set: ['er', 'ee', 'ir', 'pt', 'ben', 'prh'], base: 'cost' },
    { key: 'employee', color: 'var(--c-emp)', set: ['ee', 'ir', 'ben', 'prh'], base: 'G' },
  ];
  const BASE_TIP = { cost: 'cost', G: 'gross' };

  function tips(x) {
    const s = x.s;
    const row = (label, v) => `<tr><td>${label}</td><td>${eur(v)}</td></tr>`;
    const tot = (label, v) => `<tr class="t"><td>${label}</td><td>${eur(v)}</td></tr>`;
    const aTable = (a, label) => {
      const br = a.prog.filter(b => b.amt > 0).map(b => row(`${eur(b.from)} – ${eur(b.to)} × ${pct(b.r, 0)}`, b.amt)).join('');
      const sr = a.std.filter(b => b.amt > 0).map(b => row(`${eur(b.from)} – ${eur(b.to)} × ${pct(b.r, 0)}`, b.amt)).join('');
      return `${label ? `<tr><td colspan="2"><b>${label}</b></td></tr>` : ''}
        ${row(t('bd.netIncome'), a.N)}${row('− ' + t('bd.allow'), a.allow)}${row('= ' + t('bd.nci'), a.nci)}${br}
        ${row(t('tip.progTotal'), a.pT)}${sr}${row(t('tip.stdTotal'), a.sT)}
        ${tot(t(a.useStd ? 'tip.taxStd' : 'tip.taxProg'), a.tax)}`;
    };
    const mpfTable = (c, who) => c && c.er ? `<table>
      ${row(t('tip.mpfMonthly'), Math.min(c.m || 0, P.mpf.max))}
      ${tot(who === 'er' ? t('total') : t('youPay'), who === 'er' ? c.er : c.ee)}</table>` : '';
    const ministerTips = {
      gross: r => `<h4>${t('bd.minGross')}</h4><p>${t(isLegco(s.minRole) ? 'tip.minGrossLegco' : 'tip.minGross')}</p>${sources(...(isLegco(s.minRole) ? ['legco'] : ['paoRise', 'pao']))}`,
      cost: () => `<h4>${t('bd.stateCost')}</h4><p>${t('tip.stateCost')}</p>`,
      er: r => `<h4>${t('bd.minEr')}</h4><p>${t(isLegco(s.minRole) ? 'tip.minErLegco' : 'tip.minEr')}</p>${r && r.parts.er ? `<table>${tot(t('total'), r.parts.er)}</table>` : ''}${sources('mpf', isLegco(s.minRole) ? 'legco' : 'paoMpf')}`,
      ee: r => `<h4>${t('bd.minEe')}</h4><p>${t(isLegco(s.minRole) ? 'tip.minEeLegco' : 'tip.minEe')}</p>${r && r.parts.ee ? `<table>${tot(t('youPay'), r.parts.ee)}</table>` : ''}${sources('mpf')}`,
      ben: () => `<h4>${t('comp.ben')}</h4><p>${t('tip.minWfa')}</p>`,
    };
    const tipBuilders = {
      ministerRules: () => `<h4>${t('ministerOn')}</h4><p>${t('tip.ministerRules')}</p>${sources('pao', 'paoRise', 'legco')}`,
      factor12: () => `<h4>${t('tip.monthsPaid', 12)}</h4><p>${t('tip.f12')}</p>`,
      factor13: () => `<h4>${t('tip.monthsPaid', 13)}</h4><p>${t('tip.f13')}</p>`,
      joint: () => `<h4>${t('tip.jointH')}</h4><p>${t('tip.joint')}</p>${sources('joint', 'allow')}`,
      paToggle: () => `<h4>${t('comp.ben')}</h4><p>${t('tip.paToggle')}</p>${sources('wfa', 'wfaLimits', 'wfaNotes')}`,
      cssa: () => `<h4>${t('opt.cssa')}</h4><p>${t('tip.cssa', eur(cssaMonth([1], s.household === 'joint', s.children, s.prh).need), eur(P.cssa.keep), eur(P.cssa.keep + P.cssa.half))}</p>${sources('cssaRates', 'cssaRent', 'cssaKeep')}`,
      prh: r => `<h4>${t('opt.prh')}</h4><p>${t('tip.prh', eur(P.prh.rent))}</p>${r && r.parts.prh ? `<table>
          ${row(t('tip.prhMonth'), r.parts.prh / 12)}${tot(t('tip.wfaYear'), r.parts.prh)}</table>` : ''}${sources('prh', 'prhRent')}`,
      gross: r => `<h4>${t('bd.gross')}</h4><p>${r && r.u.m != null ? t('tip.grossCalc', eur2(r.u.m), s.factor, eur(r.G)) : ''} ${t('tip.gross')}</p>`,
      cost: r => {
        if (!r) return `<h4>${t('tip.costH')}</h4><p>${t('tip.costShort')}</p>`;
        return `<h4>${t('bd.cost')}</h4><table>${row(t('bd.gross'), r.G)}${row(t('comp.er'), r.parts.er)}${tot(t('tip.costH'), r.cost)}</table><p class="m">${t('tip.costM')}</p>`;
      },
      er: r => `<h4>${t('comp.er')}</h4><p>${t('tip.er')}</p>${r ? mpfTable(r.u.mpf, 'er') : ''}${sources('mpf')}`,
      ee: r => `<h4>${t('comp.ee')}</h4><p>${t('tip.ee')}</p>${r ? mpfTable(r.u.mpf, 'ee') : ''}${sources('mpf')}`,
      mpfDed: r => `<h4>${t('bd.mpfDed')}</h4><p>${t('tip.mpfDed', eur(P.mpf.ded))}</p>${r ? `<p><b>${eur(r.u.mpf.ded)}</b></p>` : ''}${sources('deduct')}`,
      netIncome: r => `<h4>${t('bd.netIncome')}</h4><p>${t('tip.netIncome')}</p>${r ? `<p><b>${eur(r.u.N)}</b></p>` : ''}`,
      allow: r => `<h4>${t('bd.allow')}</h4><p>${t('tip.allow', eur(P.allow.basic), eur(P.allow.married), eur(P.allow.child), eur(P.allow.single))}</p>${r ? `<p><b>${eur(r.tax.hh.me.allow)}</b></p>` : ''}${sources('allow', 'child2')}`,
      nci: r => `<h4>${t('bd.nci')}</h4><p>${t('tip.nci')}</p>${r ? `<p><b>${eur(r.tax.hh.me.nci)}</b></p>` : ''}`,
      ir: r => {
        if (!r) return `<h4>${t('comp.ir')}</h4><p>${t('tip.irShort')}</p>${sources('rates', 'allow')}`;
        const h = r.tax.hh;
        return `<h4>${t('comp.ir')}</h4><p class="m">${t('tip.irM', h.mode)}</p><table>
          ${aTable(h.me, h.mode === 'joint' ? t('tip.irJoint') : h.mode === 'sep' ? t('tip.irYou') : '')}
          ${h.mode === 'sep' && h.them && h.them.N > 0 ? aTable(h.them, t('tip.irPartner')) : ''}
          ${h.mode !== 'single' ? `${tot(t('tip.irHousehold'), h.total)}${row('− ' + t('tip.irWithout'), -r.tax.wo.total)}${tot(t('tip.irYours'), r.parts.ir)}` : ''}
          </table>${sources('rates', 'allow', 'joint', 'calc')}`;
      },
      ben: r => {
        const d = r && r.tax.benDet, w = r && r.tax.benWo, c = d && d.cssa;
        return `<h4>${t('comp.ben')}</h4><p>${t(c ? 'tip.cssaRun' : 'tip.wfa')}</p>${d ? `<table>
          ${c ? `${row(t('tip.cssaNeed'), c.need)}${row('− ' + t('tip.cssaInc'), -c.inc)}${row('+ ' + t('tip.cssaKept'), c.kept)}` : `
          ${d.inc != null ? row(t('tip.wfaInc', d.size), d.inc) : ''}
          ${d.base ? row(t('tip.wfaBase', d.tier, d.rate), d.base) : ''}
          ${d.child ? row(t('tip.wfaChild', s.children), d.child) : ''}`}
          ${tot(t(c ? 'tip.cssaMonth' : 'tip.wfaMonth'), d.total)}
          ${w && w.total ? row('− ' + t('tip.wfaWithout'), -w.total) : ''}
          ${tot(t('tip.wfaYear'), -r.parts.ben)}</table>` : ''}
          <p class="m">${t(c ? 'tip.cssaM' : 'tip.wfaM')}</p>${c ? sources('cssaRates', 'cssaRent', 'cssaKeep') : sources('wfa', 'wfaLimits', 'wfaNotes')}`;
      },
      vat: r => `<h4>${t('tip.vatH')}</h4>
        <p>${t('tip.vat1', vr(s.vatRate) + '%', eur(100), eur(100 + s.vatRate, 2), eur(s.vatRate, 2))}</p>
        <p>${t('tip.vat2', vr(s.vatRate), vr(100 + s.vatRate), pct(x.vatShare(), 2))}</p>
        ${r ? `<p>${t('tip.vat3', eur(r.net), pct(x.vatShare(), 2), eur(r.parts.vat))}</p>` : ''}
        <p class="m">${t('tip.vatM')}</p>${sources('noVat')}`,
      net: r => `<h4>${t('bd.net')}</h4><p>${t('tip.net', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('yourNetPay')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? t('tip.yoursCalc', eur(r.net - r.parts.vat), pct((r.net - r.parts.vat) / r.cost)) : ''}</p>`,
    };
    const freelanceTips = {
      cost: () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`,
      gross: () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`,
      joint: () => `<h4>${t('tip.jointH')}</h4><p>${t('f.tip.joint')}</p>${sources('pa', 'joint')}`,
      ee: r => `<h4>${t('comp.ee')}</h4><p>${t('f.tip.ee', eur(P.mpf.min * 12), eur(P.mpf.max * 12), eur(P.mpf.ded))}</p>${r ? mpfTable(r.u.mpf, 'ee') : ''}${sources('sepMpf')}`,
      netIncome: r => `<h4>${t('f.bd.netIncome')}</h4><p>${t('f.tip.netIncome')}</p>${r ? `<p><b>${eur(r.tax.hh.me.N)}</b></p>` : ''}${sources('twoTier')}`,
      pt: r => {
        if (!r) return `<h4>${t('comp.pt')}</h4><p>${t('f.tip.pt')}</p>${sources('twoTier', 'pa')}`;
        const h = r.tax.hh, prof = h.mode === 'profits';
        const lines = h.profit && h.profit.map(b => row(`${eur(b.from)} – ${eur(b.to)} × ${vr(b.r * 100)}%`, b.amt)).join('');
        return `<h4>${t(prof ? 'bd.irProfits' : 'bd.irPa')}</h4><p>${t('f.tip.pt')}</p><p class="m">${t('f.tip.ptM', h.mode)}</p><table>
          ${prof ? `${lines}${tot(t('bd.irProfits'), h.pt)}` : `${aTable(h.me, t(h.mode === 'paJoint' ? 'tip.irJoint' : 'tip.irYou'))}${row(t('f.tip.ptOther'), h.pt)}`}
          ${h.them ? aTable(h.them, t('tip.irPartner')) : ''}
          ${r.tax.wo ? `${tot(t('tip.irHousehold'), h.total)}${row('− ' + t('tip.irWithout'), -r.tax.wo.total)}${tot(t('tip.irYours'), r.parts.pt)}` : ''}
          </table>${sources('twoTier', 'pa', 'rates')}`;
      },
      net: r => `<h4>${t('f.yourNetSalary')}</h4><p>${t('f.tip.net')}${r ? ` <b>${eur(r.net)}</b>` : ''}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('f.yourNetPay')}</h4><p>${s.vat ? t('tip.yoursVat') : t('f.tip.net')}${r ? ` <b>${eur(r.net - r.parts.vat)}</b> (${pct((r.net - r.parts.vat) / r.cost)})` : ''}</p>`,
    };
    return { tipBuilders, ministerTips, freelanceTips };
  }

  function breakdown(r) {
    const p = r.parts, min = r.regime === 'minister', a = r.tax.hh.me;
    const extra = [
      Math.abs(p.ben) > .5 && { op: p.ben < 0 ? '+' : '−', k: 'ben', label: t(r.tax.benDet && r.tax.benDet.cssa ? 'ben.cssa' : 'ben.wfa'), v: Math.abs(p.ben), tax: p.ben },
      p.prh > .5 && { op: '−', k: 'prh', label: t('comp.prh'), v: p.prh, tax: p.prh },
    ].filter(Boolean);
    if (r.regime === 'freelance') {
      const mode = r.tax.hh.mode;
      return [
        { op: '', k: 'gross', label: t('f.basis.gross'), v: r.G },
        p.ee > .5 && { op: '−', k: 'ee', label: t('comp.ee'), v: p.ee, tax: p.ee },
        { op: '', k: 'netIncome', label: t(mode === 'paJoint' ? 'f.bd.netIncomeJoint' : 'f.bd.netIncome'), v: a.N, cls: 'sub' },
        mode !== 'profits' && { op: '', k: 'allow', label: t('bd.allow'), v: a.allow, cls: 'sub' },
        mode !== 'profits' && { op: '=', k: 'nci', label: t('bd.nci'), v: a.nci, cls: 'sub' },
        { op: '−', k: 'pt', label: t(mode === 'profits' ? 'bd.irProfits' : 'bd.irPa'), v: p.pt, tax: p.pt },
        ...extra,
        { op: '=', k: 'net', label: t('f.yourNetSalary'), v: r.net, cls: 'tot' },
      ].filter(Boolean);
    }
    const L = [{ op: '', k: 'gross', label: t(min ? 'bd.minGross' : 'bd.gross'), v: r.G }];
    if (p.er > .5) L.push({ op: '+', k: 'er', label: t(min ? 'bd.minEr' : 'comp.er'), v: p.er, tax: p.er, cls: 'sub' });
    L.push(
      { op: '=', k: 'cost', label: t(min ? 'bd.stateCost' : 'bd.cost'), v: r.cost, cls: 'tot' },
      { op: '', k: 'gross', label: t(min ? 'bd.minGross' : 'bd.gross'), v: r.G },
    );
    if (p.ee > .5) L.push({ op: '−', k: 'ee', label: t(min ? 'bd.minEe' : 'comp.ee'), v: p.ee, tax: p.ee });
    L.push(
      { op: '', k: 'mpfDed', label: t('bd.mpfDed'), v: r.u.mpf.ded, cls: 'sub' },
      { op: '', k: 'netIncome', label: t(r.tax.hh.mode === 'joint' ? 'bd.netIncomeJoint' : 'bd.netIncome'), v: a.N, cls: 'sub' },
      { op: '', k: 'allow', label: t('bd.allow'), v: a.allow, cls: 'sub' },
      { op: '=', k: 'nci', label: t('bd.nci'), v: a.nci, cls: 'sub' },
      { op: '−', k: 'ir', label: t(a.useStd ? 'bd.irStd' : 'comp.ir'), v: p.ir, tax: p.ir },
    );
    L.push(...extra);
    L.push({ op: '=', k: 'net', label: t('bd.net'), v: r.net, cls: 'tot' });
    return L;
  }

  // Tax thresholds are searched on the model, so they follow the household and the status.
  function zones(x) {
    const s = x.s, env = x.env(), fl = s.regime === 'freelance', top = 2000000;
    const at = m => compute(m * x.months(), s, env), hh = m => at(m).tax.hh;
    const first = (test, lo = 0) => x.firstMonthly(test, lo, top);
    const isJoint = h => h.mode === 'joint' || h.mode === 'paJoint';
    const Z = [];
    // A climb starts after the last cliff on its way, or its rates would be those of the cliff.
    const clear = (a, b) => {
      const m = Z.filter(z => z.kind === 'cliff').map(z => z.band[0]).filter(c => c > a - 1.5 * NEXT && c < b).reduce((x, c) => Math.max(x, c + 1.6 * NEXT), a);
      return m < b ? m : a;
    };
    const at0 = m => x.fmtM(m, 10) + x.perUnit();

    const months = x.months(), grossOf = net => net < P.mpf.min ? net : Math.max(net / (1 - P.mpf.rate) > P.mpf.max ? net + P.mpf.max * P.mpf.rate : net / (1 - P.mpf.rate), P.mpf.min);
    let cssaEnd = 0;
    if (s.pa) {
      const couple = s.household === 'joint', pInc = couple ? env.partner.wfaInc : 0, kids = s.children;
      const onCssa = m => !!at(m).tax.benDet.cssa;
      if (onCssa(P.cssa.keep)) {
        cssaEnd = first(m => !onCssa(m));
        const wfa = at(cssaEnd + 1).tax.benDet.total;
        Z.push({ k: 'cssa', kind: 'trap', band: [P.cssa.keep, cssaEnd], args: [eur(cssaMonth(couple ? [1, pInc] : [1], couple, kids, s.prh).need), eur(P.cssa.keep), eur(P.cssa.keep + P.cssa.half), wfa > 0, pInc > 0, cssaEnd > P.cssa.keep + P.cssa.half + NEXT] });
      }
      if (s.prh) {
        const size = 1 + (couple ? 1 : 0) + kids, other = couple ? (env.partner.G - env.partner.mpf.ee) / 12 : 0;
        P.prh.steps.forEach(([k, times], i) => {
          const left = (k * prhLimit(size) - other) * 12 / months;
          if (left < NEXT) return;
          const m = first(v => { const r = at(v); return (r.G - r.parts.ee) / 12 + other > k * prhLimit(size); });
          Z.push({ k: 'prh' + i, kind: 'cliff', band: [m, m], args: [eur((times - (i ? P.prh.steps[i - 1][1] : 1)) * P.prh.rent), eur(k * prhLimit(size)), size, times, eur(P.prh.out * prhLimit(size))] });
        });
      }
      const size = 1 + (couple ? 1 : 0) + kids, lim = P.wfa.limits[Math.min(size, 6) - 1];
      const tier = P.wfa.tier[pInc > 0 || (!couple && kids > 0) ? 'higher' : 'medium'];
      lim.forEach((l, i) => {
        const left = l - pInc;
        if (left < NEXT) return;
        const m = grossOf(left);
        if (m <= cssaEnd) return;
        const lost = (P.wfa.scale[i] - (P.wfa.scale[i + 1] || 0)) * (tier + kids * P.wfa.child);
        Z.push({ k: 'wfa' + i, kind: 'cliff', band: [m, m], args: [eur(lost), eur(l), size] });
      });
    }
    // CSSA only looks at pay after the MPF, so it makes up for its start.
    if (P.mpf.min > cssaEnd) Z.push({ k: 'mpfStart', kind: 'cliff', band: [P.mpf.min, P.mpf.min], args: [eur(P.mpf.min * P.mpf.rate), fl] });

    const start = first(m => at(m).tax.ir > .5);
    const profits = fl ? first(m => hh(m).mode === 'profits') : null;
    const alone = isJoint(hh(start)) ? first(m => !isJoint(hh(m)), start) : null;
    // Taxed together only pays while one income is small. When it lasts past the 17% step, there is no way back to explain.
    const together = alone && hh(alone - 1).me.nci < P.bands[3][0];
    if (together) Z.push({ k: 'together', kind: 'trap', band: [clear(start, alone), alone], args: [eur(hh(alone - 1).me.allow), fl, at0(start)] });
    const from = together ? alone : start;
    const full = first(m => hh(m).mode === 'profits' || hh(m).me.nci >= P.bands[3][0], from);
    const to = Math.min(full, profits || Infinity);
    if (to > from) Z.push({ k: 'taxStart', kind: 'step', band: [clear(from, to), to], args: [eur(hh(to - 1).me.allow), pct(P.bands[0][1], 0), pct(P.bands[4][1], 0), isJoint(hh(to - 1)), fl, at0(from)] });
    // The ceiling can hide behind a tax step at the same pay, or sit just before the end of the allowance.
    const near = Z.find(z => z.kind === 'cliff' && z.band[0] > P.mpf.max && z.band[0] < P.mpf.max + 1.2 * NEXT);
    const taken = m => { const a = at(m), b = at(m + NEXT); return 1 - (b.net - a.net) / (b.cost - a.cost); };
    if (near || taken(P.mpf.max - 1.5 * NEXT) - taken(P.mpf.max + .15 * NEXT) > .015) {
      Z.push({ k: 'mpfCap', kind: 'relief', band: [P.mpf.max, near ? near.band[0] + .1 * NEXT : P.mpf.max], args: [eur(P.mpf.max), eur(P.mpf.max * P.mpf.rate), fl] });
    }

    if (fl) {
      const two = (P.profits[0][0] + P.mpf.ded) / 12;
      if (profits) Z.push({ k: 'profits', kind: 'relief', band: [profits, profits], args: [vr(P.profits[0][1] * 100) + '%', pct(P.bands[4][1], 0)] });
      Z.push({ k: 'twoTier', kind: 'step', band: [two, two], args: [eur(P.profits[0][0]), vr(P.profits[0][1] * 100) + '%', pct(P.profits[1][1], 0)] });
    } else {
      const std = first(m => hh(m).useStd);
      if (std && hh(std).me.N < P.std[0][0]) Z.push({ k: 'std', kind: 'relief', band: [std, std], args: [pct(P.std[0][1], 0), pct(P.std[1][1], 0), eur(P.std[0][0]), pct(P.bands[4][1], 0)] });
    }
    return Z;
  }

  // Social benefits a month on 1 January 2027, for the compare page and the map: see `social` in add_country.md.
  const SOCIAL = {
    minIncome: { name: 'CSSA (綜援)', single: P.cssa.single, couple: 5450, couple2: 9720, housing: 'separate', housingSingle: P.cssa.rent[0], from: '2026-02', src: ['https://gia.info.gov.hk/general/202603/18/P2026031800220_536231_1_1773815604484.pdf', 'https://gia.info.gov.hk/general/202603/18/P2026031800220_536232_1_1773815604494.pdf'] },
    unemployment: { name: null, rate: 0, base: 'flat', rateLater: null, laterFrom: null, min: null, max: null, atMedian: 0, months: 0, needMonths: 0, needWithin: 0, from: '2026-12', src: ['https://www.labour.gov.hk/eng/public/wcp/ConciseGuide/EO_guide_full.pdf'] },
    child: { name: 'Working Family Allowance (在職家庭津貼)', one: 2243, two: 4600, tested: true, until: 15, from: '2026-04', src: ['https://www.wfsfaa.gov.hk/en/wfao/wfas/eligibility.php', 'https://www.wfsfaa.gov.hk/wfao/pdf/WFA100B.pdf'] },
    leave: { motherWeeks: 14, motherPay: 80, fatherWeeks: 0.7, fatherPay: 80, sharedWeeks: 0, sharedPay: 0, from: '2020-12', src: ['https://www.labour.gov.hk/eng/public/wcp/ConciseGuide/06.pdf', 'https://www.labour.gov.hk/eng/public/wcp/ConciseGuide/07.pdf'], fatherReserved: 0.7 },
    sick: { pay: 80, waitDays: 0, employerWeeks: 17, maxWeeks: 17, from: '2026-12', src: ['https://www.labour.gov.hk/eng/public/wcp/ConciseGuide/05.pdf'] },
    pension: { ageMen: 65, ageWomen: 65, floor: 4345, minFull: null, from: '2026-02', src: ['https://gia.info.gov.hk/general/202603/18/P2026031800220_536231_1_1773815604484.pdf', 'https://swd.gov.hk/en/pubsvc/socsecu/ssallowance/ssa_amt/ssa_amt_all', 'https://www.mpfa.org.hk/en/mpf-system/withdrawal-of-mpf/withdrawal-of-mpf-upon-retirement'] },
    health: { kind: 'tax' },
    // No recent official source confirms these.
    unsure: [],
  };

  return {
    social: SOCIAL,
    benParts: r => ({ ben: r.tax && r.tax.benDet && [r.tax.benDet, r.tax.benWo, 12, { total: r.tax.benDet.cssa ? t('ben.cssa') : t('ben.wfa') }] }),
    GAPS: ['check', 'sole', 'soleOut', 'oneOff', 'child2', 'mpfNext', 'kids', 'wfaHours', 'wfaLimits', 'wfaYear', 'cssa', 'cssaRules', 'prh', 'doublePay', 'wages', 'paoPay', 'legco', 'notIncl'],
    P, SRC, REF_WAGES, POLITICIANS, ROW_DEFS, COMP_KEYS, COMP_COLORS, BASE_TIP,
    currency: 'HKD', nextStep: NEXT,
    regions: [], sizes: [], minRoles: MIN_ROLES, factors: [12, 13], factorDigits: 0, vatStandard: 0,
    benefits: ['ben', 'prh'],
    features: { pa: true },
    options: [{ key: 'cssa' }, { key: 'prh' }],
    communes: false,
    local: null,
    state: { salary: 25000, factor: 12, minRole: 'cs', pa: true, cssa: false, prh: false, commune: '', region: '', local: 0, vatRate: 0, size: '' },
    urlFields: {
      wfa: ['pa', 'bool'], cssa: ['cssa', 'bool'], prh: ['prh', 'bool'], role: ['minRole', 'str', MIN_ROLES],
    },
    minSalary: role => PAY[role],
    env: s => ({ partner: employee(Math.max(0, Number(s.partnerGross) || 0), s.factor) }),
    compute,
    own: (p, plain, env) => ({ net: computeMinister(p.lo, plain, env, p.regime).net, allow: 0 }),
    segLabels: { ben: 'benLost' }, recvLabels: { ben: 'benReceived' },
    polNote: p => isLegco(p.regime) ? 'polNote.legco' : 'polNote.pao',
    polTipNote: p => isLegco(p.regime) ? 'polNote.legco' : 'polNote.pao',
    polSrc: p => t('src.pol.' + p.key),
    polNoteLink: 'pao',
    refKeys: ['ir', 'allow', 'mpf', 'ben', 'fl', 'vat', 'minister', 'notIncl'],
    tips, breakdown, zones,
    freelance: { kinds: ['sole'], taxKeys: ['pt'], src: { sole: ['twoTier', 'pa', 'sepMpf'] } },
  };
};
