// Canada salary rules for tax year 2026. Loaded by ../index.html?country=ca.
// Provincial and territorial rules come from communes.js (rebuilt by update_communes.py ca).
window.TAX_COUNTRY = ({ t, eur, eur2, num, pct, int, vr, esc, link, sources }) => {
  const INF = Infinity;
  const MIN_ROLES = ['mp', 'sec', 'min', 'pm'];

  const P = {
    fed: { b: [[0, .14], [58523, .205], [117045, .26], [181440, .29], [258482, .33]],
      bpa: { max: 16452, min: 14829, from: 181440, to: 258482 }, cea: 1501, abate: .165 },
    cpp: { ympe: 74600, yampe: 85000, ex: 3500, rate: .0595, base: .0495, rate2: .04 },
    qpp: { rate: .063, base: .053 },
    ei: { max: 68900, rate: .0163, qc: .013, er: 1.4 },
    // seDed: share of the self-employed premium that is deducted instead of credited.
    qpip: { max: 103000, ee: .0043, er: .00602, se: .00764, seDed: .43736 },
    // Quebec health contribution on income that isn't a wage: 1% from the first threshold, up to 150, then 1% again from the second.
    hsf: { rate: .01, from: 18500, cap1: 150, from2: 64355, max: 1000 },
    ccb: { u6: 8157, o6: 6883, t1: 38237, t2: 82847, r1: [.07, .135, .19, .23], base2: [3123, 6022, 8476, 10260], r2: [.032, .057, .08, .095] },
    // Canada Workers Benefit: s single, f couple or family; Quebec splits further into p single parent, k couple with children.
    cwb: {
      sec: 16714,
      std: { min: { s: 3000, f: 3000 }, rate: { s: .27, f: .27 }, max: { s: 1665, f: 2869 }, from: { s: 27392, f: 31251 }, out: { s: .15, f: .15 } },
      AB: { min: { s: 2760, f: 2760 }, rate: { s: .21, f: .21 }, max: { s: 1785, f: 2671 }, from: { s: 26682, f: 33427 }, out: { s: .15, f: .15 } },
      NU: { min: { s: 6000, f: 6000 }, rate: { s: .14, f: .14 }, max: { s: 1653, f: 2484 }, from: { s: 27369, f: 37666 }, out: { s: .04, f: .08 } },
      QC: { min: { s: 2400, p: 2400, f: 3600, k: 3600 }, rate: { s: .373, p: .2, f: .373, k: .239 }, max: { s: 3882, p: 2082, f: 6053, k: 3878 },
        from: { s: 14400, p: 14590, f: 22150, k: 22390 }, out: { s: .2, p: .2, f: .2, k: .2 } },
    },
    // Provincial amount for a spouse or first child of a single parent: [most, income of theirs that doesn't count]. Elsewhere it equals the basic amount.
    spouse: { BC: [11317, 1132], MB: [9134, 0], NB: [10709, 1072], NL: [9142, 915], NS: [11932, 888], ON: [11029, 1103], PE: [12740, 1274], SK: [20381, 2038] },
    // Low-income tax reductions, on the family's net income.
    low: {
      NB: { self: 817, sp: 817, kid: 0, from: 22358, fromF: 22358, rate: .03 },
      NL: { self: 842, sp: 563, kid: 0, from: 24191, fromF: 40906, rate: .16 },
      NS: { self: 300, sp: 300, kid: 165, from: 15000, fromF: 15000, rate: .05 },
      PE: { self: 350, sp: 350, kid: 300, from: 23000, fromF: 23000, rate: .05 },
    },
    ftb: { self: 2065, sp: 2065, kid: 2752, rate: .09 },
    lift: { rate: .0505, max: 875, from: 32500, fromF: 65000, out: .10 },
    // Reference table: federal brackets on taxable income, after the basic personal amount.
    brackets: [[16452, 0], [58523, .14], [117045, .205], [181440, .26], [258482, .29], [INF, .33]],
  };
  const MIN_WAGE = 18.15 * 40 * 52 / 12;

  // Monthly gross: federal minimum wage at 40 h/week (1 April 2026); LFS average hourly wage (November 2026) at 37.5 h/week.
  const REF_WAGES = [
    { key: 'min', m: MIN_WAGE, year: 2026, color: '--w-min' },
    { key: 'avg', m: 37.88 * 37.5 * 52 / 12, year: 2026, color: '--w-avg' },
  ];

  // Sessional allowance plus additional salary, from 1 April 2026.
  const GOV = { mp: 217700, sec: 217700 + 77500, min: 217700 + 103600, pm: 217700 + 217700 };
  const DOC_PAY = 'https://www.ourcommons.ca/boie/en/by-laws-and-policies/mas/allowance-and-additional-salaries';
  const POLITICIANS = [
    { kind: 'stat', key: 'pm', icon: '⭐', regime: 'pm', lo: GOV.pm, hi: GOV.pm, url: DOC_PAY },
    { kind: 'stat', key: 'min', icon: '💼', regime: 'min', lo: GOV.min, hi: GOV.min, url: DOC_PAY },
    { kind: 'stat', key: 'sec', icon: '📋', regime: 'sec', lo: GOV.sec, hi: GOV.sec, url: DOC_PAY },
    { kind: 'stat', key: 'mp', icon: '🏛️', regime: 'mp', lo: GOV.mp, hi: GOV.mp, url: DOC_PAY },
  ];

  const T4127 = 'https://www.canada.ca/content/dam/cra-arc/formspubs/pub/t4127-jan/t4127-01-26e.pdf';
  const SRC = {
    t4127: T4127,
    t4127jul: 'https://www.canada.ca/en/revenue-agency/services/forms-publications/payroll/payroll-deductions-t4127-payroll-deductions-formulas/t4127-jul-123rd-edition-effective-july-1-2026/t4127-jul-payroll-deductions-formulas.html',
    index: 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/frequently-asked-questions-individuals/adjustment-personal-income-tax-benefit-amounts.html',
    ccb: 'https://www.canada.ca/en/revenue-agency/services/child-family-benefits/canada-child-benefit-overview/canada-child-benefit-we-calculate-your-ccb.html',
    cwb: 'https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/about-your-tax-return/tax-return/completing-a-tax-return/deductions-credits-expenses/line-45300-canada-workers-benefit-cwb/how-much-you-can-get.html',
    pwc: 'https://taxsummaries.pwc.com/canada/individual/taxes-on-personal-income',
    pwcOther: 'https://taxsummaries.pwc.com/canada/corporate/other-taxes',
    credits: 'https://assets.kpmg.com/content/dam/kpmgsites/ca/pdf/services/tax/personal-tables/ca-federal-and-provincial-territorial-non-refundable-tax-credit-rates-and-amounts-2026.pdf.coredownload.inline.pdf',
    qcParam: 'https://cdn-contenu.quebec.ca/cdn-contenu/adm/min/finances/publications-adm/parametres/AUTEN_IncomeTax2026.pdf',
    cwbProv: 'https://www.taxtips.ca/filing/canada-workers-benefit/cwb-2025.htm',
    line22200: 'https://www.canada.ca/line-22200',
    pay: DOC_PAY,
    minWage: 'https://minwage-salairemin.service.canada.ca/en/general.html',
    lfs: 'https://www150.statcan.gc.ca/n1/daily-quotidien/261204/dq261204a-eng.htm',
  };

  // Filled by parseCommunes: rules by province code.
  let PROV = {};
  // The rules arrive after the first render: reading this makes the page compute again.
  const loaded = Vue.ref(0);

  const slices = (x, br) => {
    const out = [];
    br.forEach(([lo, r], i) => {
      const hi = i + 1 < br.length ? br[i + 1][0] : INF;
      if (x > lo) out.push({ from: lo, to: Math.min(x, hi), r, amt: (Math.min(x, hi) - lo) * r });
    });
    return out;
  };
  const sum = sl => sl.reduce((a, b) => a + b.amt, 0);
  const clamp01 = v => Math.min(1, Math.max(0, v));

  const fedBpa = ni => { const b = P.fed.bpa; return b.max - (b.max - b.min) * clamp01((ni - b.from) / (b.to - b.from)); };

  function ohp(a) {
    if (a <= 20000) return 0;
    if (a <= 36000) return Math.min(300, .06 * (a - 20000));
    if (a <= 48000) return Math.min(450, 300 + .06 * (a - 36000));
    if (a <= 72000) return Math.min(600, 450 + .25 * (a - 48000));
    if (a <= 200000) return Math.min(750, 600 + .25 * (a - 72000));
    return Math.min(900, 750 + .25 * (a - 200000));
  }

  // CPP/QPP, EI, QPIP and Quebec's health contribution. kind: undefined employee, 'gov' MP or minister (no EI), 'se' self-employed (both pension shares).
  // cBase gives a tax credit, cAdd is deducted from income.
  function contrib(G, qc, kind) {
    const c = P.cpp, rate = qc ? P.qpp.rate : c.rate, base = qc ? P.qpp.base : c.base, se = kind === 'se';
    const c1 = rate * Math.max(0, Math.min(G, c.ympe) - c.ex);
    const c2 = c.rate2 * Math.max(0, Math.min(G, c.yampe) - c.ympe);
    const cBase = c1 * base / rate, extra = c1 - cBase + c2;
    if (se) {
      const h = P.hsf, qpip = qc ? Math.min(G, P.qpip.max) * P.qpip.se : 0, qDed = qpip * P.qpip.seDed;
      const hsf = qc ? Math.min(h.max, Math.min(h.cap1, h.rate * Math.max(0, G - h.from)) + h.rate * Math.max(0, G - h.from2)) : 0;
      return { c1: 2 * c1, c2: 2 * c2, cBase, cAdd: cBase + 2 * extra + qDed, ei: 0, qpip, credIns: qpip - qDed, hsf, total: 2 * (c1 + c2) + qpip + hsf };
    }
    const ei = kind === 'gov' ? 0 : Math.min(G, P.ei.max) * (qc ? P.ei.qc : P.ei.rate);
    const qpip = qc ? Math.min(G, P.qpip.max) * P.qpip.ee : 0;
    return { c1, c2, cBase, cAdd: extra, ei, qpip, credIns: ei + qpip, hsf: 0, total: c1 + c2 + ei + qpip };
  }

  const qcTi = (G, ni) => { const d = PROV.QC.empDed; return Math.max(0, ni - Math.min(d.max, d.rate * G)); };

  // One person's income taxes. o: { spouseG, spouseNet, dep, kids, famNet, kind }.
  function person(G, code, o) {
    const pr = PROV[code] || { b: [[0, 0]], bpa: 0 }, qc = code === 'QC', job = o.kind === 'se' ? 0 : G;
    const k = contrib(G, qc, o.kind);
    const ptax = (pr.ptax || 0) / 100 * job;
    const ni = Math.max(0, G - k.cAdd);

    // Federal
    const bpaF = fedBpa(ni);
    const spF = o.spouseNet != null ? Math.max(0, bpaF - o.spouseNet) : 0;
    const depF = o.dep ? bpaF : 0;
    const credF = { bpa: bpaF, spouse: spF, dep: depF, cpp: k.cBase, ei: k.credIns, cea: Math.min(job, P.fed.cea) };
    const credFsum = Object.values(credF).reduce((a, b) => a + b, 0);
    const slF = slices(ni, P.fed.b), basicF = sum(slF);
    const t3 = Math.max(0, basicF - P.fed.b[0][1] * credFsum);
    const abate = qc ? P.fed.abate * t3 : 0;
    const fed = t3 - abate;

    // Provincial
    let pv;
    if (qc) {
      const ti = qcTi(G, ni), ed = ni - ti;
      const sp = o.spouseNet != null ? Math.max(0, pr.bpa - qcTi(o.spouseG, o.spouseNet)) : 0;
      const sl = slices(ti, pr.b), gross = sum(sl);
      const cred = pr.b[0][1] * (pr.bpa + sp);
      pv = { ti, ed, slices: sl, gross, bpa: pr.bpa, spouse: sp, dep: 0, cred, surtax: 0, red: 0, lift: 0, low: 0, ohp: 0, tax: Math.max(0, gross - cred) };
    } else {
      const low = pr.b[0][1];
      let bpa = pr.bpaFed ? fedBpa(ni) : pr.bpa;
      if (pr.bpaPhase) bpa *= 1 - clamp01((ni - pr.bpaPhase[0]) / (pr.bpaPhase[1] - pr.bpaPhase[0]));
      const [spMax, spFree] = P.spouse[code] || [bpa, 0];
      const sp = o.spouseNet != null ? Math.min(spMax, Math.max(0, spMax + spFree - o.spouseNet)) : 0, dep = o.dep ? spMax : 0;
      const F = P.ftb, ftb = code === 'MB' ? Math.max(0, F.self + (sp || dep ? F.sp : 0) + F.kid * ((o.kids || 0) - (dep ? 1 : 0)) - F.rate * ni) : 0;
      const base = bpa + sp + dep + ftb + k.cBase + k.credIns + (pr.cea ? Math.min(job, pr.cea) : 0);
      let cred = low * base;
      if (pr.supp) cred += Math.max(0, (cred - pr.supp.floor) * pr.supp.rate);
      const sl = slices(ni, pr.b), gross = sum(sl);
      const t4 = Math.max(0, gross - cred);
      let surtax = 0, red = 0, lift = 0, oh = 0;
      if (pr.surtax) surtax = pr.surtax.reduce((a, [th, r]) => a + r * Math.max(0, t4 - th), 0);
      if (pr.otr) red = Math.max(0, Math.min(t4 + surtax, 2 * (pr.otr.base + pr.otr.kid * (o.kids || 0)) - (t4 + surtax)));
      if (pr.red) red = Math.min(t4, Math.max(0, pr.red.max - pr.red.rate * Math.max(0, ni - pr.red.from)));
      if (code === 'ON') {
        const L = P.lift, cut = Math.max(L.out * Math.max(0, ni - L.from), o.famNet != null ? L.out * Math.max(0, o.famNet - L.fromF) : 0);
        lift = Math.min(t4 + surtax - red, Math.max(0, Math.min(L.max, L.rate * job) - cut));
        oh = pr.ohp ? ohp(ni) : 0;
      }
      pv = { ti: ni, slices: sl, gross, bpa, spouse: sp, dep, cred, t4, surtax, red, lift, low: 0, ohp: oh, tax: t4 + surtax - red - lift + oh };
    }
    return { G, k, ptax, ni, fed: { slices: slF, basic: basicF, cred: credF, credSum: credFsum, t3, abate, tax: fed }, pv };
  }

  function ccb(afni, kids, u6) {
    if (!kids) return 0;
    const c = P.ccb, n = Math.min(4, kids) - 1;
    const max = Math.min(u6, kids) * c.u6 + (kids - Math.min(u6, kids)) * c.o6;
    const cut = afni <= c.t1 ? 0 : afni <= c.t2 ? c.r1[n] * (afni - c.t1) : c.base2[n] + c.r2[n] * (afni - c.t2);
    return Math.max(0, max - cut);
  }

  function cwbRules(code, couple, kids) {
    const c = P.cwb[code] || P.cwb.std, k = code !== 'QC' ? (couple || kids ? 'f' : 's') : couple ? (kids ? 'k' : 'f') : kids ? 'p' : 's';
    return { min: c.min[k], rate: c.rate[k], max: c.max[k], from: c.from[k], out: c.out[k] };
  }
  const cwbAdj = nets => nets.reduce((a, b) => a + b, 0) - (nets.length > 1 ? Math.min(P.cwb.sec, ...nets) : 0);
  function cwb(wages, nets, c) {
    const adj = cwbAdj(nets), inn = Math.min(c.max, c.rate * Math.max(0, wages.reduce((a, b) => a + b, 0) - c.min));
    return { v: Math.max(0, inn - c.out * Math.max(0, adj - c.from)), max: c.max, from: c.from, adj };
  }

  // Low-income reduction of the Atlantic provinces: one amount per family, off the higher earner's tax first.
  function lowRed(ps, hiIdx, code, couple, kids, famNet) {
    const L = P.low[code];
    if (!L) return;
    const fam = couple || kids > 0;
    let left = Math.max(0, L.self + (fam ? L.sp : 0) + L.kid * (couple ? kids : Math.max(0, kids - 1)) - L.rate * Math.max(0, famNet - (fam ? L.fromF : L.from)));
    for (const p of [ps[hiIdx], ...ps.filter((_, i) => i !== hiIdx)]) {
      p.pv.low = Math.min(left, p.pv.tax);
      p.pv.tax -= p.pv.low;
      left -= p.pv.low;
    }
  }

  // kind applies to the first wage only: the partner is always an employee.
  function household(wages, s, couple, kind) {
    const code = s.region, kids = s.children, qc = code === 'QC';
    const hiIdx = wages.length > 1 && wages[1] > wages[0] ? 1 : 0;
    const pre = wages.map((G, i) => Math.max(0, G - contrib(G, qc, i ? undefined : kind).cAdd));
    const famNet = couple ? pre[0] + pre[1] : null;
    const ps = wages.map((G, i) => person(G, code, {
      spouseG: couple ? wages[1 - i] : 0,
      spouseNet: couple && i === hiIdx ? pre[1 - i] : null,
      dep: !couple && kids > 0,
      kids: i === hiIdx ? kids : 0,
      famNet, kind: i ? undefined : kind,
    }));
    const nets = ps.map(p => p.ni);
    const afni = nets.reduce((a, b) => a + b, 0);
    lowRed(ps, hiIdx, code, couple, kids, afni);
    const b = ccb(afni, kids, Math.min(s.under3 || 0, kids));
    const w = s.pa && s.regime !== 'minister' ? cwb(wages, nets, cwbRules(code, couple, kids)) : { v: 0, max: 0, from: 0, adj: afni };
    return { ps, afni, ccb: b, cwb: w, fed: ps.reduce((a, p) => a + p.fed.tax, 0), prov: ps.reduce((a, p) => a + p.pv.tax, 0) };
  }

  function incomeTaxes(G, s, env, kind) {
    const couple = s.household === 'joint', pG = couple ? env.partner : 0;
    const hh = household(couple ? [G, pG] : [G], s, couple, kind);
    const wo = household(couple ? [0, pG] : [0], s, couple, kind);
    return {
      hh, wo, me: hh.ps[0],
      fed: hh.fed - wo.fed,
      prov: hh.prov - wo.prov,
      cwb: -(hh.cwb.v - wo.cwb.v),
      ccb: wo.ccb - hh.ccb,
    };
  }

  function finish(s, r) {
    const vatShare = s.vatRate / (100 + s.vatRate);
    r.vatShare = vatShare;
    r.parts.vat = s.vat ? Math.max(0, r.net) * vatShare : 0;
    return r;
  }

  function employer(G, s) {
    const pr = PROV[s.region] || {}, qc = s.region === 'QC', k = contrib(G, qc);
    const ei = Math.min(G, P.ei.max) * (qc ? P.ei.qc : P.ei.rate) * P.ei.er;
    const qpip = qc ? Math.min(G, P.qpip.max) * P.qpip.er : 0;
    const large = s.size !== 'small';
    const ehtRate = (large ? pr.eht : pr.ehtS) || 0;
    const eht = ehtRate / 100 * G;
    const cnt = pr.cnt ? pr.cnt / 100 * Math.min(G, P.qpip.max) : 0;
    const wsdrf = pr.wsdrf && large ? pr.wsdrf / 100 * G : 0;
    const cpp = k.c1 + k.c2;
    return { cpp, ei, qpip, eht, ehtRate, cnt, wsdrf, payroll: eht + cnt + wsdrf, total: cpp + ei + qpip + eht + cnt + wsdrf };
  }

  // Members of Parliament and ministers: employment income with CPP/QPP; no EI; the federal Crown pays no provincial payroll tax.
  function computeMinister(G, s, env, role = s.minRole) {
    const tax = incomeTaxes(G, { ...s, regime: 'minister' }, env, 'gov');
    const k = tax.me.k, ptax = tax.me.ptax;
    const er = k.c1 + k.c2;
    const net = G - k.total - ptax - tax.fed - tax.prov - tax.ccb;
    return finish(s, { G, cost: G + er, net, tax, k, ptax, emp: { cpp: er, ei: 0, qpip: 0, eht: 0, cnt: 0, wsdrf: 0, payroll: 0, total: er }, role, regime: 'minister',
      parts: { er, sf: 0, ee: k.total, sp: ptax, fed: tax.fed, prov: tax.prov, cwb: 0, ccb: tax.ccb } });
  }

  function computeFreelance(G, s, env) {
    const tax = incomeTaxes(G, s, env, 'se'), k = tax.me.k;
    const net = G - k.total - tax.fed - tax.prov - tax.cwb - tax.ccb;
    return finish(s, { G, m: G / 12, cost: G, net, tax, k, ptax: 0, regime: 'freelance',
      parts: { er: 0, sf: k.total, ee: 0, sp: 0, fed: tax.fed, prov: tax.prov, cwb: tax.cwb, ccb: tax.ccb } });
  }

  function compute(G, s, env) {
    loaded.value;
    if (s.regime === 'freelance') return computeFreelance(G, s, env);
    if (s.regime === 'minister') return computeMinister(G, s, env);
    const tax = incomeTaxes(G, s, env);
    const k = tax.me.k, ptax = tax.me.ptax, emp = employer(G, s);
    const net = G - k.total - ptax - tax.fed - tax.prov - tax.cwb - tax.ccb;
    return finish(s, { G, m: G / s.factor, cost: G + emp.total, net, tax, k, ptax, emp,
      parts: { er: emp.total, sf: 0, ee: k.total, sp: ptax, fed: tax.fed, prov: tax.prov, cwb: tax.cwb, ccb: tax.ccb } });
  }

  const COMP_KEYS = ['er', 'sf', 'ee', 'sp', 'fed', 'prov', 'cwb', 'ccb', 'vat'];
  const COMP_COLORS = { er: 'var(--k-er)', sf: 'var(--k-ee)', ee: 'var(--k-ee)', sp: 'var(--k-vm)', fed: 'var(--k-fed)', prov: 'var(--k-reg)', cwb: 'var(--k-pa)', ccb: 'var(--k-csg)', vat: 'var(--k-vat)' };
  const ROW_DEFS = [
    { key: 'full', color: 'var(--c-full)', set: COMP_KEYS, base: 'cost' },
    { key: 'work', color: 'var(--c-work)', set: ['er', 'sf', 'ee', 'sp', 'fed', 'prov', 'cwb', 'ccb'], base: 'cost' },
    { key: 'employee', color: 'var(--c-emp)', set: ['ee', 'sp', 'fed', 'prov', 'cwb', 'ccb'], base: 'G' },
  ];
  const BASE_TIP = { cost: 'cost', G: 'gross' };

  const rate = v => num(v, Math.min(3, (String(v).split('.')[1] || '').length)) + '%';
  const prName = code => code ? t('prov.' + code) : t('noProv');

  function tips(x) {
    const s = x.s;
    const row = (label, v) => `<tr><td>${label}</td><td>${eur(v)}</td></tr>`;
    const tot = (label, v) => `<tr class="t"><td>${label}</td><td>${eur(v)}</td></tr>`;
    const brRows = sl => sl.filter(b => b.r > 0).map(b => row(`${eur(b.from)} – ${eur(b.to)} × ${pct(b.r, b.r * 1e4 % 100 ? 2 : 0)}`, b.amt)).join('');
    const yours = (h, w, f, label) => s.household === 'joint'
      ? `${tot(t('tip.hhWith'), f(h))}${row('− ' + t('tip.hhWithout'), -f(w))}${tot(label || t('tip.yours'), f(h) - f(w))}` : '';
    const qc = () => s.region === 'QC';
    const own = s.regime === 'freelance' ? 'f.' : '';
    const contribRows = k => `${row(t(own + (qc() ? 'bd.qpp' : 'bd.cpp')), k.c1)}${k.c2 ? row(t(own + (qc() ? 'bd.qpp2' : 'bd.cpp2')), k.c2) : ''}${k.ei ? row(t('bd.ei'), k.ei) : ''}${k.qpip ? row(t('bd.qpip'), k.qpip) : ''}`;
    const ministerTips = {
      gross: () => `<h4>${t('bd.minGross')}</h4><p>${t('tip.minGross')}</p>${sources('pay')}`,
      cost: () => `<h4>${t('bd.stateCost')}</h4><p>${t('tip.stateCost')}</p>`,
      er: r => `<h4>${t('bd.minEr')}</h4><p>${t('tip.minEr')}</p>${r ? `<table>${row(t(qc() ? 'bd.qpp' : 'bd.cpp'), r.parts.er)}${tot(t('total'), r.parts.er)}</table>` : ''}${sources('t4127')}`,
      ee: r => `<h4>${t('bd.minEe')}</h4><p>${t('tip.minEe')}</p>${r ? `<table>${contribRows(r.k)}${tot(t('youPay'), r.parts.ee)}</table>` : ''}${sources('t4127')}`,
      cwb: () => `<h4>${t('comp.cwb')}</h4><p>${t('tip.minCwb')}</p>`,
    };
    const tipBuilders = {
      ministerRules: () => `<h4>${t('ministerOn')}</h4><p>${t('tip.ministerRules')}</p>${sources('pay')}`,
      factor12: () => `<h4>${t('tip.monthsPaid', 12)}</h4><p>${t('tip.f12')}</p>`,
      joint: () => `<h4>${t('tip.jointH')}</h4><p>${t('tip.joint')}</p>${sources('index', 'ccb')}`,
      paToggle: () => `<h4>${t('comp.cwb')}</h4><p>${t('tip.paToggle')}</p>${sources('cwb', 'index')}`,
      size: () => `<h4>${t('employerSize')}</h4><p>${t('tip.size')}</p>${sources('pwcOther')}`,
      gross: r => `<h4>${t('bd.gross')}</h4><p>${r && r.m ? t('tip.grossCalc', eur2(r.m), s.factor, eur(r.G)) : ''} ${t('tip.gross')}</p>`,
      cost: r => {
        if (!r) return `<h4>${t('tip.costH')}</h4><p>${t('tip.costShort')}</p>`;
        return `<h4>${t('bd.cost')}</h4><table>${row(t('bd.gross'), r.G)}${row(t('comp.er'), r.parts.er)}${tot(t('tip.costH'), r.cost)}</table><p class="m">${t('tip.costM')}</p>`;
      },
      er: r => {
        const e = r && r.emp;
        return `<h4>${t('comp.er')}</h4><p>${t('tip.er')}</p>${e ? `<table>
          ${row(t(qc() ? 'bd.qpp' : 'bd.cpp') + ' + ' + t(qc() ? 'bd.qpp2' : 'bd.cpp2'), e.cpp)}
          ${row(`${t('bd.ei')} × 1.4`, e.ei)}
          ${e.qpip ? row(t('bd.qpip'), e.qpip) : ''}
          ${e.eht ? row(`${t(qc() ? 'bd.fss' : 'bd.eht')} ${rate(e.ehtRate)}`, e.eht) : ''}
          ${e.cnt ? row(t('bd.cnt'), e.cnt) : ''}
          ${e.wsdrf ? row(t('bd.wsdrf'), e.wsdrf) : ''}
          ${tot(`${t('total')} ${pct(e.total / r.G, 2)}`, e.total)}</table>` : ''}<p class="m">${t('tip.erM')}</p>${sources('t4127', 'pwcOther')}`;
      },
      eht: () => `<h4>${t(qc() ? 'bd.fss' : 'bd.eht')}</h4><p>${t('tip.eht')}</p>${sources('pwcOther')}`,
      ee: r => `<h4>${t('comp.ee')}</h4><p>${t(qc() ? 'tip.eeQc' : 'tip.ee')}</p>${r ? `<table>${contribRows(r.k)}${tot(t('youPay'), r.parts.ee)}</table>` : ''}${sources('t4127')}`,
      cpp: r => tipBuilders.ee(r),
      ei: r => tipBuilders.ee(r),
      sp: r => `<h4>${t('comp.sp')}</h4><p>${t('tip.sp')}</p>${r && r.ptax ? `<p>2% × ${eur(r.G)} = <b>${eur(r.ptax)}</b></p>` : ''}${sources('pwcOther')}`,
      taxable: r => `<h4>${t('bd.taxable')}</h4><p>${t('tip.taxable')}</p>${r ? `<p>${eur(r.G)} − ${eur(r.k.cAdd)} = <b>${eur(r.tax.me.ni)}</b></p>` : ''}${sources(s.regime === 'freelance' ? 'line22200' : 't4127')}`,
      fed: r => {
        if (!r) return `<h4>${t('comp.fed')}</h4><p>${t('tip.fedShort')}</p>${sources('t4127')}`;
        const f = r.tax.me.fed, c = f.cred;
        return `<h4>${t('comp.fed')}</h4><table>
          ${row(t('bd.taxable'), r.tax.me.ni)}${brRows(f.slices)}
          ${row('− 14% × ' + t('tip.bpa') + ' ' + eur(c.bpa), -.14 * c.bpa)}
          ${c.spouse ? row('− 14% × ' + t('tip.spouseAmt'), -.14 * c.spouse) : ''}
          ${c.dep ? row('− 14% × ' + t('tip.depAmt'), -.14 * c.dep) : ''}
          ${row('− 14% × ' + t('tip.contribCred'), -.14 * (c.cpp + c.ei))}
          ${c.cea ? row('− 14% × ' + t('tip.cea'), -.14 * c.cea) : ''}
          ${f.abate ? row('− ' + t('tip.abate'), -f.abate) : ''}
          ${tot(t('comp.fed'), f.tax)}
          ${yours(r.tax.hh, r.tax.wo, h => h.fed)}</table><p class="m">${t('tip.fedM')}</p>${sources('t4127', 'index')}`;
      },
      prov: r => {
        if (!r) return `<h4>${t('comp.prov')}</h4><p>${t('tip.provShort')}</p>${sources('t4127', 't4127jul')}`;
        const v = r.tax.me.pv, low = (PROV[s.region] || { b: [[0, 0]] }).b[0][1];
        return `<h4>${t('comp.prov')} · ${esc(prName(s.region))}</h4><table>
          ${v.ed ? row('− ' + t('tip.qcEd'), -v.ed) : ''}
          ${row(t(qc() ? 'tip.qcTaxable' : 'bd.taxable'), v.ti)}${brRows(v.slices)}
          ${row(`− ${pct(low, 2)} × ${t(qc() ? 'tip.bpa' : 'tip.provCred')}`, -v.cred)}
          ${v.surtax ? row('+ ' + t('bd.surtax'), v.surtax) : ''}
          ${v.red ? row('− ' + t(s.region === 'ON' ? 'bd.otr' : 'bd.bcRed'), -v.red) : ''}
          ${v.low ? row('− ' + t('bd.low'), -v.low) : ''}
          ${v.lift ? row('− ' + t('bd.lift'), -v.lift) : ''}
          ${v.ohp ? row('+ ' + t('bd.ohp'), v.ohp) : ''}
          ${tot(t('comp.prov'), v.tax)}
          ${yours(r.tax.hh, r.tax.wo, h => h.prov)}</table><p class="m">${t(qc() ? 'tip.provQcM' : 'tip.provM')}</p>${sources('t4127', 't4127jul', qc() ? 'qcParam' : 'credits')}`;
      },
      surtax: () => `<h4>${t('bd.surtax')}</h4><p>${t('tip.surtax')}</p>${sources('t4127')}`,
      ohp: () => `<h4>${t('bd.ohp')}</h4><p>${t('tip.ohp')}</p>${sources('t4127')}`,
      cwb: r => {
        const h = r && r.tax.hh, w = cwbRules(s.region, s.household === 'joint', s.children), pc = v => vr(v * 100) + '%';
        return `<h4>${t('comp.cwb')}</h4><p>${t('tip.cwb', eur(w.min), pc(w.rate), eur(w.max), eur(w.from), pc(w.out), s.household === 'joint' && eur(P.cwb.sec))}</p>${h ? `<table>${row(t('tip.cwbHh'), h.cwb.v)}${yours(r.tax.hh, r.tax.wo, z => z.cwb.v)}</table>` : ''}<p class="m">${t('tip.cwbM')}</p>${sources('index', ...(P.cwb[s.region] ? ['cwbProv'] : []))}`;
      },
      ccb: r => {
        const h = r && r.tax;
        return `<h4>${t('comp.ccb')}</h4><p>${t('tip.ccb')}</p>${h && s.children ? `<table>
          ${row(t('tip.ccbWo'), h.wo.ccb)}${row(t('tip.ccbWith'), h.hh.ccb)}${tot(t('ccbLostShort'), h.ccb)}</table>` : ''}<p class="m">${t('tip.ccbM')}</p>${sources('ccb')}`;
      },
      vat: r => `<h4>${t('tip.vatH')}</h4>
        <p>${t('tip.vat1', vr(s.vatRate) + '%', eur(100), eur(100 + s.vatRate, 2), eur(s.vatRate, 2))}</p>
        <p>${t('tip.vat2', vr(s.vatRate), vr(100 + s.vatRate), pct(x.vatShare(), 2))}</p>
        ${r ? `<p>${t('tip.vat3', eur(r.net), pct(x.vatShare(), 2), eur(r.parts.vat))}</p>` : ''}
        <p class="m">${t('tip.vatM')}</p>${sources('pwcOther')}`,
      net: r => `<h4>${t('bd.net')}</h4><p>${t('tip.net', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('yourNetPay')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? t('tip.yoursCalc', eur(r.net - r.parts.vat), pct((r.net - r.parts.vat) / r.cost)) : ''}</p>`,
    };
    const cost = () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`;
    const freelanceTips = {
      cost, gross: cost,
      sf: r => `<h4>${t('comp.sf')}</h4><p>${t(qc() ? 'tip.sfQc' : 'tip.sf')}</p>${r ? `<table>${contribRows(r.k)}${r.k.hsf ? row(t('bd.hsf'), r.k.hsf) : ''}${tot(t('youPay'), r.parts.sf)}</table>` : ''}${sources('t4127', ...(qc() ? ['qcParam'] : []))}`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('f.yourNetPay')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? ` <b>${eur(r.net - r.parts.vat)}</b> (${pct((r.net - r.parts.vat) / r.cost)})` : ''}</p>`,
    };
    return { tipBuilders, ministerTips, freelanceTips };
  }

  function breakdown(r, x) {
    const p = r.parts, min = r.regime === 'minister', e = r.emp, k = r.k, qc = x.s.region === 'QC', fl = r.regime === 'freelance';
    const L = [{ op: '', k: 'gross', label: t(fl ? 'f.basis.gross' : min ? 'bd.minGross' : 'bd.gross'), v: r.G }];
    if (!fl) L.push({ op: '+', k: 'er', label: t(qc ? 'bd.erQpp' : 'bd.erCpp'), v: e.cpp, tax: e.cpp, cls: 'sub' });
    if (!fl && e.ei) L.push({ op: '+', k: 'er', label: t('bd.erEi'), v: e.ei, tax: e.ei, cls: 'sub' });
    if (!fl && e.qpip) L.push({ op: '+', k: 'er', label: t('bd.erQpip'), v: e.qpip, tax: e.qpip, cls: 'sub' });
    if (!fl && e.payroll > .5) L.push({ op: '+', k: 'eht', label: t(qc ? 'bd.fssAll' : 'bd.eht'), v: e.payroll, tax: e.payroll, cls: 'sub' });
    if (!fl) L.push(
      { op: '=', k: 'cost', label: t(min ? 'bd.stateCost' : 'bd.cost'), v: r.cost, cls: 'tot' },
      { op: '', k: 'gross', label: t(min ? 'bd.minGross' : 'bd.gross'), v: r.G },
    );
    L.push(
      { op: '−', k: fl ? 'sf' : 'cpp', label: t(qc ? 'bd.qppAll' : 'bd.cppAll'), v: k.c1 + k.c2, tax: k.c1 + k.c2 },
    );
    if (k.ei) L.push({ op: '−', k: 'ei', label: t('bd.ei'), v: k.ei, tax: k.ei });
    if (k.qpip) L.push({ op: '−', k: fl ? 'sf' : 'ee', label: t('bd.qpip'), v: k.qpip, tax: k.qpip });
    if (k.hsf > .5) L.push({ op: '−', k: 'sf', label: t('bd.hsf'), v: k.hsf, tax: k.hsf });
    if (p.sp > .5) L.push({ op: '−', k: 'sp', label: t('comp.sp'), v: p.sp, tax: p.sp });
    L.push(
      { op: '', k: 'taxable', label: t('bd.taxable'), v: r.tax.me.ni, cls: 'sub' },
      { op: '−', k: 'fed', label: t('comp.fed'), v: p.fed, tax: p.fed },
      { op: '−', k: 'prov', label: `${t('comp.prov')} (${prName(x.s.region)})`, v: p.prov, tax: p.prov },
    );
    if (r.tax.me.pv.ohp > .5) L.push({ op: '', k: 'ohp', label: t('bd.ohpIncl'), v: r.tax.me.pv.ohp, cls: 'sub' });
    if (Math.abs(p.cwb) > .5) L.push({ op: p.cwb < 0 ? '+' : '−', k: 'cwb', label: t(p.cwb < 0 ? 'comp.cwb' : 'cwbLostShort'), v: Math.abs(p.cwb), tax: p.cwb });
    if (Math.abs(p.ccb) > .5) L.push({ op: p.ccb < 0 ? '+' : '−', k: 'ccb', label: t(p.ccb < 0 ? 'ccbGained' : 'ccbLostShort'), v: Math.abs(p.ccb), tax: p.ccb });
    L.push({ op: '=', k: 'net', label: t(fl ? 'f.yourNetSalary' : 'bd.net'), v: r.net, cls: 'tot' });
    return L;
  }

  // Thresholds are on net income (after deductions), the bands on monthly gross: firstMonthly converts.
  function zones(x) {
    loaded.value;
    const s = x.s, code = s.region, pr = PROV[code];
    if (!pr) return [];
    const se = s.regime === 'freelance', kind = se ? 'se' : undefined, couple = s.household === 'joint', kids = s.children, qc = code === 'QC';
    const pG = couple ? x.env().partner : 0, pN = Math.max(0, pG - contrib(pG, qc).cAdd);
    const hh = m => household(couple ? [m * x.months(), pG] : [m * x.months()], s, couple, kind);
    const at = test => x.firstMonthly(test) ?? 0, ni = v => at(m => hh(m).ps[0].ni >= v), gross = v => v / x.months();
    const range = (k, m0, m1, args, kd = 'trap') => m1 > m0 && { k, kind: kd, band: [m0, m1], args };
    const point = (k, m, kd, args) => m > 0 && { k, kind: kd, band: [m, m], args };

    // Workers benefit
    const w = cwbRules(code, couple, kids), cwbEnd = w.from + w.max / w.out, gone = pN - (couple ? Math.min(P.cwb.sec, pN) : 0) >= cwbEnd;
    const adj = m => cwbAdj(hh(m).ps.map(p => p.ni));
    // Provincial breaks for low incomes: they first cancel the tax, then shrink.
    const own = m => { const v = hh(m).ps[0].pv; return v.tax - v.ohp; }, breaks = m => hh(m).ps.reduce((a, p) => a + p.pv.red + p.pv.lift + p.pv.low, 0);
    const has = pr.otr || pr.red || P.low[code], rest = breaks(1e5) + .5;
    const fades = has ? at(m => own(m) > .5 && (breaks(m + 1) < breaks(m) - 1e-6 || breaks(m) <= rest)) : 0, faded = at(m => m > fades && breaks(m) <= rest);
    // Child benefit
    const c = P.ccb, n = Math.min(4, kids) - 1, young = Math.min(s.under3 || 0, kids);
    const full = young * c.u6 + (kids - young) * c.o6, last = kids ? c.t2 + (full - c.base2[n]) / c.r2[n] : 0;
    // Second federal and provincial brackets, one zone when they are close.
    const f = P.fed.b, f2 = f[1][0], p2 = pr.b[1][0], near = Math.abs(f2 - p2) < 12000;
    const f3 = f[2][0], p3 = pr.b.map(b => b[0]).find(v => v > f3 - 20000 && v < f3);
    const fedOn = at(m => hh(m).ps[0].fed.tax > 1), provOn = has ? fedOn : at(m => own(m) > 1), cwbFull = w.min + w.max / w.rate;
    const oh = v => pr.ohp && range(v === 48000 ? 'ohp' : v === 72000 ? 'ohp2' : 'ohp3', ni(v), ni(v + 600), [eur(ohp(v)), eur(ohp(v + 600))]);
    const place = prName(code);
    // Partner's spousal amount: gone once my own net income reaches it, federal or provincial, whichever is higher.
    const spGone = Math.max(fedBpa(pN), qc ? pr.bpa : P.spouse[code] ? P.spouse[code][0] + P.spouse[code][1] : pr.bpaFed ? 0 : pr.bpa);
    return [
      pN > spGone && range('spouse', 0, ni(spGone), [eur(fedBpa(pN)), place]),
      // For a freelancer whose partner earns, the spousal amount runs out where their own tax starts: no visible step.
      !(se && pN >= P.fed.bpa.min) && { k: 'taxStart', kind: 'step', band: [Math.min(fedOn, provOn), Math.max(fedOn, provOn)], args: [eur(P.fed.bpa.max), couple && pN < P.fed.bpa.max || !couple && kids > 0, !has && place] },
      // The Workers Benefit stops growing once the family's wages reach this.
      pG < cwbFull && s.pa && point('cwbFull', gross(cwbFull - pG), 'step', [eur(w.max), vr(w.rate * 100) + '%']),
      s.pa && !gone && range('cwb', at(m => adj(m) >= w.from), at(m => adj(m) >= cwbEnd), [eur(w.max), vr(w.out * 100) + '%', couple || kids > 0]),
      has && breaks(fades) > rest + 20 && range('provLow', fades, faded, [place, code === 'ON' && !se]),
      kids > 0 && pN < c.t1 && range('ccb', ni(c.t1 - pN), ni(c.t2 - pN), [vr(c.r1[n] * 100) + '%', vr(c.r2[n] * 100) + '%', eur(c.t1), eur(c.t2)]),
      kids > 0 && pN >= c.t1 && pN < c.t2 && point('ccbSlow', ni(c.t2 - pN), 'relief', [vr(c.r1[n] * 100) + '%', vr(c.r2[n] * 100) + '%', eur(c.t2)]),
      kids > 0 && pN < last && Math.abs(last - pN - (p3 || f3)) > 2500 && point('ccbEnd', ni(last - pN), 'relief', [eur(last), vr(c.r2[n] * 100) + '%']),
      !near && own(ni(p2)) > .5 && point('prov2', ni(p2), 'step', [place, vr(pr.b[0][1] * 100) + '%', vr(pr.b[1][1] * 100) + '%', eur(p2)]),
      { k: 'second', kind: 'step', band: near ? [ni(Math.min(f2, p2)), ni(Math.max(f2, p2))] : [ni(f2), ni(f2)], args: [eur(f2), near && eur(p2), place] },
      oh(48000), oh(72000), oh(200000),
      range('caps', gross(se ? P.cpp.ympe : P.ei.max), gross(P.cpp.yampe), [eur(P.cpp.ympe), eur(P.cpp.yampe), eur(P.ei.max), qc, se], 'relief'),
      { k: 'third', kind: 'step', band: [ni(p3 || f3), ni(f3)], args: [eur(f3), p3 && eur(p3), place, !!pr.surtax] },
      { k: 'top', kind: 'step', band: [ni(f[3][0]), ni(f[4][0])], args: [eur(f[3][0]), eur(f[4][0])] },
    ];
  }

  return {
    GAPS: ['noCheck', 'freelance', 'payrollTax', 'nunavut', 'cwbProv', 'lowRed', 'ccbYear', 'next', 'minWage', 'avgWage', 'mpPension', 'notIncl'],
    P, SRC, REF_WAGES, POLITICIANS, ROW_DEFS, COMP_KEYS, COMP_COLORS, BASE_TIP,
    currency: 'CAD', nextStep: 150,
    regions: [], sizes: ['small', 'large'], minRoles: MIN_ROLES, factors: [12], factorDigits: 0,
    vatStandard: region => (PROV[region] && PROV[region].sales) ?? 13,
    features: { pa: true, under3: true },
    local: null,
    state: { salary: 5500, factor: 12, minRole: 'mp', pa: true, under3: 0, commune: 'ON', region: '', local: 13.16, vatRate: 13, size: 'large' },
    urlFields: {
      cwb: ['pa', 'bool'], prov: ['commune', 'str'], u6: ['under3', 'num'], size: ['size', 'str', ['small', 'large']], role: ['minRole', 'str', MIN_ROLES],
    },
    parseCommunes: list => {
      PROV = {};
      const out = list.map(([name, code, top, sales, spec]) => {
        PROV[code] = { ...spec, sales };
        return { name, rate: top, region: code, sub: code, id: code };
      });
      loaded.value++;
      return out;
    },
    communeLabel: c => t('prov.' + c.id),
    communeTag: c => rate(c.rate),
    communeHint: c => t('provHint.' + (c.id === 'QC' ? 'qc' : c.id === 'ON' ? 'on' : 'std'), rate(c.rate), rate(PROV[c.id] ? PROV[c.id].sales : 0)),
    minSalary: role => GOV[role],
    env: s => ({ partner: Math.max(0, Number(s.partnerGross) || 0) }),
    compute,
    own: (p, plain, env) => ({ net: computeMinister(p.lo, plain, env, p.regime).net, allow: 0 }),
    segLabels: { cwb: 'cwbLost', ccb: 'ccbLost' }, recvLabels: { cwb: 'cwbReceived', ccb: 'ccbReceived' },
    polNote: p => 'polNote.' + p.regime,
    polTipNote: p => 'polNote.' + p.regime,
    polSrc: p => t('src.pol.' + p.key),
    polNoteLink: 'pay',
    refKeys: ['er', 'ee', 'se', 'fed', 'prov', 'qc', 'cr', 'vat', 'minister', 'notIncl'],
    tips, breakdown, zones,
    freelance: { kinds: ['sole'], src: { sole: ['line22200', 't4127'] } },
  };
};
