// Cyprus salary rules for income year 2026 (tax reform in force from 1 January 2026). Loaded by ../index.html?country=cy.
window.TAX_COUNTRY = ({ t, eur, eur2, num, pct, int, vr, esc, link, sources }) => {
  const INF = Infinity;
  const MIN_ROLES = ['mp', 'minister', 'president'];
  const HOMES = ['none', 'home'];
  const RENTS = ['low', 'mid', 'high', 'top'];
  const KINDS = ['pro', 'senior', 'ltd'];

  const P = {
    brackets: [[22000, 0], [32000, .20], [42000, .25], [72000, .30], [INF, .35]],
    si: { ee: .088, er: .088, cap: 68904, red: .012, hrd: .005, coh: .02 },
    gesy: { ee: .0265, er: .029, cap: 180000 },
    kids: [1000, 1250, 1500], home: 2000, contribCap: 1 / 5,
    // Gross income limit for the child and housing deductions.
    familyLimit: (couple, n) => !couple && !n ? 40000 : n <= 2 ? 100000 : n <= 4 ? 150000 : 200000,
    // Self-employed: social insurance on a weekly amount set per profession (220.76 × 2.2 or × 4.45).
    fl: { si: .166, hrd: .005, gesy: .04, weeks: 52, week: { pro: 485.672, senior: 982.382 } },
    // Yearly child benefit per child for 1, 2, 3 and 4 or more children, by family income band, and the monthly single-parent allowance per child. The 2024 amounts, raised to match the 2026 totals in the press.
    child: {
      up: 1.0195, bands: [19500, 39000, 49000], end: [49000, 59000, 64000, 69000, INF],
      amounts: [[587.73, 525.86, 470.18, 0], [705.27, 643.41, 470.18, 426.88], [1293, 1231.13, 940.36, 853.75], [2072.51, 1886.91, 1559.02, 1404.36]],
      lone: [212.11, 212.11, 188.54, 0],
    },
    // Guaranteed minimum income per month: needs, the pay per earner that doesn't count, and rent per m² by district.
    gmi: { first: 480, spouse: 240, child: 144, keep: [[50, 1], [200, .4], [500, .2]], m2: [55, 25, 20], perM2: { low: 2.94, mid: 3.5, high: 4.06, top: 4.41 } },
    ltd: { salary: 22000, cit: .15, sdc: .05, gesy: .0265 },
  };
  const MIN_WAGE = 1088;

  // Monthly gross: minimum wage after six months with the employer, CYSTAT median and mean for 2025.
  const REF_WAGES = [
    { key: 'min', m: MIN_WAGE, year: 2026, color: '--w-min' },
    { key: 'med', m: 1953, year: 2025, color: '--w-med' },
    { key: 'avg', m: 2591, year: 2025, color: '--w-avg' },
  ];

  // Monthly gross with allowances, from 1 January 2026 (Treasury). A 13th payment of basic pay comes on top.
  const ROLE = { president: 14401, ag: 13531, speaker: 11456, minister: 9343, mp: 7911 };
  const DOC_PAY = 'https://en.sigmalive.com/cyprus-treasury-publishes-salaries-of-all-state-officials/';
  const DOC_MP = 'https://en.sigmalive.com/salaries-and-allowances-of-mps-and-speaker-explained/';
  const stat = (key, icon, url, hi) => ({ kind: 'stat', key, icon, regime: key, lo: ROLE[key] * 12, hi: hi || ROLE[key] * 12, url });
  const POLITICIANS = [
    stat('president', '⭐', DOC_PAY),
    stat('ag', '⚖️', DOC_PAY),
    stat('speaker', '🎙️', DOC_PAY),
    stat('minister', '💼', DOC_PAY),
    stat('mp', '🏛️', DOC_MP, 99612),
  ];

  const SRC = {
    scale: 'https://www.businessincyprus.gov.cy/business-sectors/registering-for-income-tax-and-value-added-tax/',
    reform: 'https://www.grantthornton.com.cy/globalassets/1.-member-firms/cyprus/shareable-pdf/grant-thornton-cyprus---tax-reform-package-2026.11.pdf',
    faq: 'https://www.ramco.com/hubfs/compliance-portal/faqs-last-eng-trns.pdf',
    kidsDed: 'https://pgeconomides.eu/news/cyprus-tax-reform-2026-personal-tax-changes-impacting-payroll/',
    si: 'https://www.mondaq.com/cyprus/insurance-laws-and-products/1731958/amendment-to-the-maximum-amount-of-insurable-earnings-for-2026',
    si13: 'https://eurofast.eu/cyprus-the-13th-14th-salary-in-private-sector/',
    gesy: 'https://cy.andersen.com/wp-content/uploads/2026/05/Doing-Business-Guide-2026.pdf',
    selfMin: 'https://www.mlsi.gov.cy/mlsi/sid/sidv2.nsf/All/1AFCD6556B9763F3C2258D6500224FE1?OpenDocument',
    selfPay: 'https://www.mlsi.gov.cy/mlsi/sid/sidv2.nsf/All/98A7CEC1EAD7EFDFC2258D6500228BF6?OpenDocument',
    selfReal: 'https://www.businessincyprus.gov.cy/social-insurance-registration-and-contributions/',
    company: 'https://cy.andersen.com/news/cyprus-news-cyprus-tax-reform-comprehensive-update-effective-from-1-january-2026/',
    minWage: 'https://www.harriskyriakides.law/insights/news/cyprus-minimum-wage-2026-employer-duties/',
    wages: 'https://cyprus-mail.com/2026/10/19/almost-one-in-four-workers-in-cyprus-earns-less-than-e1500-a-month',
    vat: 'https://taxsummaries.pwc.com/cyprus/individual/other-taxes',
    gmi: 'https://oecd.org/content/dam/oecd/en/topics/policy-sub-issues/incomes-support-redistribution-and-work-incentives/TaxBEN-Cyprus-latest.pdf',
    child: 'https://en.politis.com.cy/news/cy-news/1031549/child-benefit-expansion-broadens-eligibility-but-offers-limited-increases',
    child27: 'https://cyprus-mail.com/2026/12/10/updated-law-makes-more-families-eligible-for-child-benefit',
    polPay: DOC_PAY,
    mpPay: DOC_MP,
  };

  const slices = (x, br) => {
    const out = []; let lo = 0;
    for (const [hi, r] of br) { if (x > lo) out.push({ from: lo, to: Math.min(x, hi), r, amt: (Math.min(x, hi) - lo) * r }); lo = hi; }
    return out;
  };
  const scale = x => slices(x, P.brackets).reduce((a, b) => a + b.amt, 0);

  const employee = G => {
    const si = P.si.ee * Math.min(G, P.si.cap), gesy = P.gesy.ee * Math.min(G, P.gesy.cap);
    return { G, si, gesy, ins: si + gesy };
  };
  const employerSide = G => {
    const capped = Math.min(G, P.si.cap);
    const si = P.si.er * capped, funds = (P.si.red + P.si.hrd) * capped, coh = P.si.coh * G, gesy = P.gesy.er * Math.min(G, P.gesy.cap);
    return { si, funds, coh, gesy, er: si + funds + coh + gesy };
  };

  const kidTotal = n => Array.from({ length: n }, (_, i) => P.kids[Math.min(i, 2)]).reduce((a, b) => a + b, 0);

  // One person: contributions come off within the 1/5 cap, then the child and housing deductions. `pay` is the part of G that income tax looks at.
  function personTax(u, ded) {
    const pay = u.pay ?? u.G;
    const contrib = Math.min(u.ins, pay * P.contribCap);
    const before = Math.max(0, pay - contrib);
    const taxable = Math.max(0, before - ded);
    return { G: pay, contrib, before, taxable, raw: scale(before), slices: slices(before, P.brackets), tax: scale(taxable) };
  }

  // Each partner deducts the full amounts (a single parent the child amount twice), if gross family income stays within the limit.
  function householdTax(mine, partner, s) {
    const kids = s.children, limit = P.familyLimit(!!partner, kids), family = mine.G + (partner ? partner.G : 0), ok = family <= limit;
    const kidDed = ok ? kidTotal(kids) * (partner ? 1 : 2) : 0, homeDed = ok && s.size === 'home' ? P.home : 0;
    const me = personTax(mine, kidDed + homeDed), them = partner ? personTax(partner, kidDed + homeDed) : null;
    const raw = me.raw + (them ? them.raw : 0), total = me.tax + (them ? them.tax : 0);
    return { me, them, family, limit, ok, kidDed, homeDed, raw, total };
  }

  const none = employee(0);

  // Your share = the household with your pay minus the household without it.
  function incomeTaxes(u, s, env) {
    const couple = s.household === 'joint', pu = couple ? env.partner : null;
    const hh = householdTax(u, pu, s);
    const wo = couple ? householdTax(none, pu, s) : null;
    const ir = hh.raw - (wo ? wo.raw : 0);
    const kids = (hh.total - hh.raw) - (wo ? wo.total - wo.raw : 0);
    return { hh, wo, ir, kids };
  }

  // Self-employed: insurance on the amount set for the profession, or on real profit when that is lower.
  function soleTrader(G, kind) {
    const siBase = Math.min(G, P.fl.week[kind] * P.fl.weeks), gesyBase = Math.min(G, P.gesy.cap);
    const si = P.fl.si * siBase, hrd = P.fl.hrd * siBase, gesy = P.fl.gesy * gesyBase;
    return { G, siBase, gesyBase, si, hrd, gesy, ins: si + hrd + gesy, sf: si + hrd + gesy, cit: 0, sdc: 0 };
  }

  // One-person Ltd: a salary up to the tax-free amount, everything else paid out as a dividend.
  const erRate = P.si.er + P.si.red + P.si.hrd + P.si.coh + P.gesy.er;
  function company(G) {
    const pay = Math.min(P.ltd.salary, G / (1 + erRate)), w = employee(pay), er = employerSide(pay).er;
    const profit = G - pay - er, cit = P.ltd.cit * profit, div = profit - cit;
    const sdc = P.ltd.sdc * div, divGesyBase = Math.min(div, P.gesy.cap - pay), divGesy = P.ltd.gesy * divGesyBase;
    return { G: pay + div, pay, w, er, ins: w.ins, profit, cit, div, sdc, divGesyBase, divGesy, sf: er + w.ins + divGesy };
  }
  const freelancer = (G, kind) => kind === 'ltd' ? company(G) : soleTrader(G, kind);

  // Yearly child benefit and single-parent allowance at a gross family income.
  function childHelp(income, couple, kids) {
    const c = P.child, i = c.bands.filter(b => income > b).length;
    if (!kids || income > c.end[Math.min(kids, 5) - 1]) return { child: 0, lone: 0 };
    return { child: c.up * kids * c.amounts[Math.min(kids, 4) - 1][i], lone: couple ? 0 : c.up * kids * 12 * c.lone[i] };
  }

  // Monthly pay an earner keeps before the minimum income counts it.
  function keptPay(m) {
    let v = 0, lo = 0;
    for (const [hi, k] of P.gmi.keep) { v += k * Math.max(0, Math.min(m, hi) - lo); lo = hi; }
    return v;
  }

  // Help for a household where each earner has this gross pay a year. The minimum income counts pay before contributions, and the child money.
  function benefits(pays, s) {
    const g = P.gmi, couple = s.household === 'joint', kids = s.children;
    const { child, lone } = childHelp(pays.reduce((a, b) => a + b, 0), couple, kids);
    const area = g.m2[0] + (kids ? g.m2[1] : 0) + g.m2[2] * Math.floor(kids / 2), rent = s.size === 'home' ? area * g.perM2[s.rent] : 0;
    const need = g.first + (couple ? g.spouse : 0) + kids * g.child + rent;
    const counted = pays.reduce((a, G) => a + G / 12 - keptPay(G / 12), 0);
    const gmi = Math.max(0, need - counted - (child + lone) / 12);
    return { child, lone, rent, need, counted, gmi, total: child + lone + 12 * gmi };
  }

  // Help for a household without any pay isn't counted as something your job takes away.
  function benefitShare(G, s, env) {
    if (!s.pa || s.regime === 'minister') return { ben: 0, det: null, wo: null };
    const other = s.household === 'joint' ? env.partner.G : 0;
    const det = benefits(other > 0 ? [G, other] : [G], s), wo = other > 0 ? benefits([other], s) : null;
    return { ben: det.total - (wo ? wo.total : 0), det, wo };
  }

  function computeFreelance(G, s, env) {
    const kind = KINDS.includes(s.fl) ? s.fl : KINDS[0], u = freelancer(G, kind);
    const tax = incomeTaxes(u, s, env);
    const help = benefitShare(u.G, s, env);
    const net = G - u.sf - u.cit - u.sdc - tax.ir - tax.kids + help.ben;
    const vatShare = s.vatRate / (100 + s.vatRate);
    return { G, cost: G, net, u, tax, help, kind, vatShare, regime: 'freelance',
      parts: { er: 0, ee: 0, sf: u.sf, cit: u.cit, sdc: u.sdc, ir: tax.ir, kids: tax.kids, ben: -help.ben, vat: s.vat ? Math.max(0, net) * vatShare : 0 } };
  }

  function compute(G, s, env) {
    if (s.regime === 'freelance') return computeFreelance(G, s, env);
    const u = employee(G);
    u.m = G / s.factor;
    const tax = incomeTaxes(u, s, env);
    const emp = employerSide(G);
    const help = benefitShare(G, s, env);
    const net = G - u.ins - tax.ir - tax.kids + help.ben;
    const vatShare = s.vatRate / (100 + s.vatRate);
    const vat = s.vat ? Math.max(0, net) * vatShare : 0;
    return { G, cost: G + emp.er, net, u, tax, help, emp, vatShare, regime: s.regime === 'minister' ? 'minister' : undefined,
      parts: { er: emp.er, ee: u.ins, sf: 0, cit: 0, sdc: 0, ir: tax.ir, kids: tax.kids, ben: -help.ben, vat } };
  }

  const COMP_KEYS = ['er', 'ee', 'sf', 'cit', 'sdc', 'ir', 'kids', 'ben', 'vat'];
  const COMP_COLORS = { er: 'var(--k-er)', ee: 'var(--k-ee)', sf: 'var(--k-ee)', cit: 'var(--k-reg)', sdc: 'var(--k-vm)', ir: 'var(--k-ir)', kids: 'var(--k-com)', ben: 'var(--k-pa)', vat: 'var(--k-vat)' };
  const ROW_DEFS = [
    { key: 'full', color: 'var(--c-full)', set: ['er', 'ee', 'sf', 'cit', 'sdc', 'ir', 'kids', 'ben', 'vat'], base: 'cost' },
    { key: 'work', color: 'var(--c-work)', set: ['er', 'ee', 'sf', 'cit', 'sdc', 'ir', 'kids', 'ben'], base: 'cost' },
    { key: 'employee', color: 'var(--c-emp)', set: ['ee', 'ir', 'kids', 'ben'], base: 'G' },
  ];
  const BASE_TIP = { cost: 'cost', G: 'gross' };

  function tips(x) {
    const s = x.s;
    const row = (label, v) => `<tr><td>${label}</td><td>${eur(v)}</td></tr>`;
    const tot = (label, v) => `<tr class="t"><td>${label}</td><td>${eur(v)}</td></tr>`;
    const capped = G => Math.min(G, P.si.cap);
    const irTable = p => `${row(t('tip.irIncome'), p.G)}${row('− ' + t('bd.contrib'), -p.contrib)}${row('= ' + t('bd.taxable'), p.before)}
      ${p.slices.filter(b => b.r > 0).map(b => row(`${eur(b.from)} – ${eur(b.to)} × ${pct(b.r, 0)}`, b.amt)).join('')}
      ${tot(t('tip.irPerson'), p.raw)}`;
    const ministerTips = {
      gross: () => `<h4>${t('bd.minGross')}</h4><p>${t('tip.minGross')}</p>${sources('polPay', 'mpPay')}`,
      cost: () => `<h4>${t('bd.stateCost')}</h4><p>${t('tip.stateCost')}</p>`,
    };
    const tipBuilders = {
      ministerRules: () => `<h4>${t('ministerOn')}</h4><p>${t('tip.ministerRules')}</p>${sources('polPay', 'mpPay')}`,
      factor12: () => `<h4>${t('tip.monthsPaid', 12)}</h4><p>${t('tip.f12')}</p>`,
      factor13: () => `<h4>${t('tip.monthsPaid', 13)}</h4><p>${t('tip.f13')}</p>${sources('si13')}`,
      joint: () => `<h4>${t('tip.jointH')}</h4><p>${t('tip.joint')}</p>${sources('faq', 'reform')}`,
      size: () => `<h4>${t('employerSize')}</h4><p>${t('tip.size', eur(P.home), eur(P.familyLimit(false, 0)), eur(P.familyLimit(true, 0)))}</p>${sources('faq')}`,
      gross: r => `<h4>${t('bd.gross')}</h4><p>${r ? t('tip.grossCalc', eur2(r.u.m), s.factor, eur(r.G)) : ''} ${t('tip.gross')}</p>`,
      cost: r => {
        if (!r) return `<h4>${t('tip.costH')}</h4><p>${t('tip.costShort')}</p>`;
        return `<h4>${t('bd.cost')}</h4><table>${row(t('bd.gross'), r.G)}${row(t('comp.er'), r.parts.er)}${tot(t('tip.costH'), r.cost)}</table><p class="m">${t('tip.costM')}</p>`;
      },
      er: r => `<h4>${t('comp.er')}</h4><p>${t('tip.er', eur(P.si.cap), eur(P.gesy.cap))}</p>${r ? `<table>
          ${row(`${t('bd.erSi')} ${pct(P.si.er, 1)} × ${eur(capped(r.G))}`, r.emp.si)}
          ${row(`${t('bd.erFunds')} ${pct(P.si.red + P.si.hrd, 1)} × ${eur(capped(r.G))}`, r.emp.funds)}
          ${row(`${t('bd.erCoh')} ${pct(P.si.coh, 0)} × ${eur(r.G)}`, r.emp.coh)}
          ${row(`${t('bd.erGesy')} ${pct(P.gesy.er, 1)} × ${eur(Math.min(r.G, P.gesy.cap))}`, r.emp.gesy)}
          ${tot(`${t('total')} ${pct(r.parts.er / r.G, 2)}`, r.parts.er)}</table>` : ''}${sources('si', 'gesy')}`,
      erSi: () => `<h4>${t('bd.erSi')}</h4><p>${t('tip.erSi', eur(P.si.cap))}</p>${sources('si')}`,
      erFunds: () => `<h4>${t('bd.erFunds')}</h4><p>${t('tip.erFunds', eur(P.si.cap))}</p>${sources('si')}`,
      erCoh: () => `<h4>${t('bd.erCoh')}</h4><p>${t('tip.erCoh')}</p>${sources('si')}`,
      erGesy: () => `<h4>${t('bd.erGesy')}</h4><p>${t('tip.erGesy', eur(P.gesy.cap))}</p>${sources('gesy')}`,
      ee: r => `<h4>${t('comp.ee')}</h4><p>${t('tip.ee', eur(P.si.cap), eur(P.gesy.cap))}</p>${r ? `<table>
          ${row(`${t('bd.eeSi')} ${pct(P.si.ee, 1)} × ${eur(capped(r.G))}`, r.u.si)}
          ${row(`${t('bd.eeGesy')} ${pct(P.gesy.ee, 2)} × ${eur(Math.min(r.G, P.gesy.cap))}`, r.u.gesy)}
          ${tot(t('youPay'), r.u.ins)}</table>` : ''}${sources('si', 'gesy')}`,
      eeSi: () => `<h4>${t('bd.eeSi')}</h4><p>${t('tip.eeSi', eur(P.si.cap))}</p>${sources('si', 'si13')}`,
      eeGesy: () => `<h4>${t('bd.eeGesy')}</h4><p>${t('tip.eeGesy', eur(P.gesy.cap))}</p>${sources('gesy')}`,
      contrib: () => `<h4>${t('bd.contrib')}</h4><p>${t('tip.contrib')}</p>${sources('faq', 'reform')}`,
      taxable: r => `<h4>${t('bd.taxable')}</h4><p>${t('tip.taxable', r ? ` = <b>${eur(r.tax.hh.me.before)}</b>` : '')}</p>`,
      ir: r => {
        if (!r) return `<h4>${t('comp.ir')}</h4><p>${t('tip.irShort')}</p>${sources('scale', 'reform')}`;
        return `<h4>${t('comp.ir')}</h4><p class="m">${t('tip.irM')}</p><table>${irTable(r.tax.hh.me)}</table>${sources('scale', 'reform')}`;
      },
      kids: r => {
        const d = r && r.tax, any = s.children > 0 || s.size === 'home';
        return `<h4>${t('comp.kids')}</h4><p>${t('tip.kids', ...P.kids.map(v => eur(v)), eur(P.home))}</p>${d && any ? `<table>
          ${row(t('tip.kidsFamily'), d.hh.family)}
          ${row(t('tip.kidsLimit'), d.hh.limit)}
          ${s.children ? row(t('tip.kidsPer'), d.hh.kidDed) : ''}
          ${s.size === 'home' ? row(t('tip.homePer'), d.hh.homeDed) : ''}
          ${row(t('tip.kidsSaved'), d.hh.raw - d.hh.total)}
          ${d.wo ? row('− ' + t('tip.kidsWithout'), -(d.wo.raw - d.wo.total)) : ''}
          ${tot(t('tip.irYours'), -r.parts.kids)}</table>
          ${!d.hh.ok ? `<p class="m">${t('tip.kidsLost', eur(d.hh.limit))}</p>` : ''}` : ''}${sources('faq', 'kidsDed')}`;
      },
      paToggle: () => `<h4>${t('includePa')}</h4><p>${t('tip.paToggle')}</p>${sources('gmi', 'child')}`,
      rent: () => `<h4>${t('rentLevel')}</h4><p>${t('tip.rent', eur(benefits([], { ...s, size: 'home' }).rent), s.size === 'home')}</p>${sources('gmi')}`,
      ben: r => {
        const d = r && r.help.det, o = d && r.help.wo;
        return `<h4>${t('comp.ben')}</h4><p>${t('tip.ben')}</p>${d ? `<table>
          ${s.children ? row(t('ben.child'), d.child) : ''}${d.lone ? row(t('ben.lone'), d.lone) : ''}
          ${d.gmi > .5 ? `${row(t('ben.need'), d.need)}${row(t('ben.counted'), d.counted + (d.child + d.lone) / 12)}` : ''}${row(t('ben.gmi'), 12 * d.gmi)}
          ${tot(t('ben.year'), d.total)}
          ${o && o.total ? row('− ' + t('ben.without'), -o.total) : ''}
          ${o ? tot(t('tip.irYours'), -r.parts.ben) : ''}</table>` : ''}<p class="m">${t('tip.benM')}</p>${sources('gmi', 'child')}`;
      },
      vat: r => `<h4>${t('tip.vatH')}</h4>
        <p>${t('tip.vat1', vr(s.vatRate) + '%', eur(100), eur(100 + s.vatRate, 2), eur(s.vatRate, 2))}</p>
        <p>${t('tip.vat2', vr(s.vatRate), vr(100 + s.vatRate), pct(x.vatShare(), 2))}</p>
        ${r ? `<p>${t('tip.vat3', eur(r.net), pct(x.vatShare(), 2), eur(r.parts.vat))}</p>` : ''}
        <p class="m">${t('tip.vatM')}</p>${sources('vat')}`,
      net: r => `<h4>${t('bd.net')}</h4><p>${t('tip.net', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('yourNetPay')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? t('tip.yoursCalc', eur(r.net - r.parts.vat), pct((r.net - r.parts.vat) / r.cost)) : ''}</p>`,
    };
    const ltd = s.fl === 'ltd', flBase = eur(P.fl.week[ltd ? 'pro' : s.fl in P.fl.week ? s.fl : 'pro'] * P.fl.weeks);
    const freelanceTips = {
      cost: () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`,
      gross: () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`,
      sf: r => ltd
        ? `<h4>${t('comp.sf')}</h4><p>${t('tip.sfLtd', eur(P.ltd.salary))}</p>${r ? `<table>${row(t('bd.erLtd'), r.u.er)}${row(t('bd.eeLtd'), r.u.w.ins)}${row(t('bd.divGesy'), r.u.divGesy)}${tot(t('total'), r.u.sf)}</table>` : ''}${sources('si', 'gesy')}`
        : `<h4>${t('comp.sf')}</h4><p>${t('tip.sf', flBase, eur(P.gesy.cap))}</p>${r ? `<table>${row(`${t('bd.flSi')} ${pct(P.fl.si, 1)} × ${eur(r.u.siBase)}`, r.u.si)}${row(`${t('bd.flHrd')} ${pct(P.fl.hrd, 1)} × ${eur(r.u.siBase)}`, r.u.hrd)}${row(`${t('bd.eeGesy')} ${pct(P.fl.gesy, 0)} × ${eur(r.u.gesyBase)}`, r.u.gesy)}${tot(t('total'), r.u.sf)}</table>` : ''}${sources('selfMin', 'selfPay')}`,
      flSi: () => `<h4>${t('bd.flSi')}</h4><p>${t('tip.flSi', flBase, eur(P.si.cap))}</p>${sources('selfMin', 'selfPay', 'selfReal')}`,
      flHrd: () => `<h4>${t('bd.flHrd')}</h4><p>${t('tip.flHrd')}</p>${sources('selfPay')}`,
      flGesy: () => `<h4>${t('bd.eeGesy')}</h4><p>${t('tip.flGesy', eur(P.gesy.cap))}</p>${sources('selfPay', 'gesy')}`,
      contrib: r => `<h4>${t('bd.contrib')}</h4><p>${t('tip.flContrib')}</p>${r && !ltd ? `<table>${row(t('comp.sf'), r.u.ins)}${row(t('tip.fifth'), r.G * P.contribCap)}${tot(t('bd.contrib'), r.tax.hh.me.contrib)}</table>` : ''}${sources('faq', 'reform')}`,
      taxable: r => `<h4>${t('bd.taxable')}</h4><p>${t('tip.flTaxable', r ? ` = <b>${eur(r.tax.hh.me.before)}</b>` : '')}</p>`,
      ir: r => !r ? `<h4>${t('comp.ir')}</h4><p>${t('tip.irShort')}</p>${sources('scale', 'reform')}`
        : `<h4>${t('comp.ir')}</h4><p class="m">${t(ltd ? 'tip.irLtd' : 'tip.irM')}</p><table>${irTable(r.tax.hh.me)}</table>${sources('scale', 'reform')}`,
      ltdPay: () => `<h4>${t('bd.ltdPay')}</h4><p>${t('tip.ltdPay', eur(P.ltd.salary))}</p>${sources('scale')}`,
      profit: () => `<h4>${t('bd.profit')}</h4><p>${t('tip.profit')}</p>`,
      cit: r => `<h4>${t('comp.cit')}</h4><p>${t('tip.cit')}</p>${r && r.u.profit != null ? `<table>${tot(`${pct(P.ltd.cit, 0)} × ${eur(r.u.profit)}`, r.u.cit)}</table>` : ''}${sources('company')}`,
      sdc: r => `<h4>${t('comp.sdc')}</h4><p>${t('tip.sdc')}</p>${r && r.u.div != null ? `<table>${tot(`${pct(P.ltd.sdc, 0)} × ${eur(r.u.div)}`, r.u.sdc)}</table>` : ''}${sources('company')}`,
      divGesy: r => `<h4>${t('bd.divGesy')}</h4><p>${t('tip.divGesy', eur(P.gesy.cap))}</p>${r && r.u.div != null ? `<table>${tot(`${pct(P.ltd.gesy, 2)} × ${eur(r.u.divGesyBase)}`, r.u.divGesy)}</table>` : ''}${sources('vat')}`,
      net: r => `<h4>${t('f.yourNetSalary')}</h4><p>${t(ltd ? 'tip.netLtd' : 'tip.netFl', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('f.yourNetSalary')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? ` <b>${eur(r.net - r.parts.vat)}</b> (${pct((r.net - r.parts.vat) / r.cost)})` : ''}</p>`,
    };
    return { tipBuilders, ministerTips, freelanceTips };
  }

  function breakdown(r) {
    const p = r.parts, min = r.regime === 'minister', me = r.tax.hh.me, u = r.u;
    const irLines = [
      { op: '', k: 'contrib', label: t('bd.contrib'), v: me.contrib, cls: 'sub' },
      { op: '', k: 'taxable', label: t('bd.taxable'), v: me.before, cls: 'sub' },
      { op: '−', k: 'ir', label: t('comp.ir'), v: p.ir, tax: p.ir },
    ];
    if (Math.abs(p.kids) > .5) irLines.push({ op: p.kids < 0 ? '+' : '−', k: 'kids', label: t(p.kids < 0 ? 'kidsReceived' : 'kidsLost'), v: Math.abs(p.kids), tax: p.kids });
    if (Math.abs(p.ben) > .5) irLines.push({ op: p.ben < 0 ? '+' : '−', k: 'ben', label: t(p.ben < 0 ? 'benReceived' : 'benLost'), v: Math.abs(p.ben), tax: p.ben });
    if (r.regime === 'freelance') return [
      { op: '', k: 'gross', label: t('f.basis.gross'), v: r.G },
      ...(r.kind === 'ltd' ? [
        { op: '', k: 'ltdPay', label: t('bd.ltdPay'), v: u.pay, cls: 'sub' },
        { op: '−', k: 'sf', label: t('bd.erLtd'), v: u.er, tax: u.er },
        { op: '−', k: 'sf', label: t('bd.eeLtd'), v: u.w.ins, tax: u.w.ins },
        { op: '', k: 'profit', label: t('bd.profit'), v: u.profit, cls: 'sub' },
        { op: '−', k: 'cit', label: t('comp.cit'), v: u.cit, tax: u.cit },
        { op: '−', k: 'sdc', label: t('comp.sdc'), v: u.sdc, tax: u.sdc },
        { op: '−', k: 'divGesy', label: t('bd.divGesy'), v: u.divGesy, tax: u.divGesy },
      ] : [
        { op: '−', k: 'flSi', label: t('bd.flSi'), v: u.si, tax: u.si },
        { op: '−', k: 'flHrd', label: t('bd.flHrd'), v: u.hrd, tax: u.hrd },
        { op: '−', k: 'flGesy', label: t('bd.eeGesy'), v: u.gesy, tax: u.gesy },
      ]),
      ...irLines,
      { op: '=', k: 'net', label: t('f.yourNetSalary'), v: r.net, cls: 'tot' },
    ];
    const L = [
      { op: '', k: 'gross', label: t(min ? 'bd.minGross' : 'bd.gross'), v: r.G },
      { op: '+', k: 'erSi', label: t('bd.erSi'), v: r.emp.si, tax: r.emp.si, cls: 'sub' },
      { op: '+', k: 'erFunds', label: t('bd.erFunds'), v: r.emp.funds, tax: r.emp.funds, cls: 'sub' },
      { op: '+', k: 'erCoh', label: t('bd.erCoh'), v: r.emp.coh, tax: r.emp.coh, cls: 'sub' },
      { op: '+', k: 'erGesy', label: t('bd.erGesy'), v: r.emp.gesy, tax: r.emp.gesy, cls: 'sub' },
      { op: '=', k: 'cost', label: t(min ? 'bd.stateCost' : 'bd.cost'), v: r.cost, cls: 'tot' },
      { op: '', k: 'gross', label: t(min ? 'bd.minGross' : 'bd.gross'), v: r.G },
      { op: '−', k: 'eeSi', label: t('bd.eeSi'), v: r.u.si, tax: r.u.si },
      { op: '−', k: 'eeGesy', label: t('bd.eeGesy'), v: r.u.gesy, tax: r.u.gesy },
      ...irLines,
    ];
    L.push({ op: '=', k: 'net', label: t('bd.net'), v: r.net, cls: 'tot' });
    return L;
  }

  function zones(x) {
    const s = x.s, fl = s.regime === 'freelance', kind = s.fl in P.fl.week || s.fl === 'ltd' ? s.fl : KINDS[0], ltd = fl && kind === 'ltd', env = x.env(), k = 1 / x.months();
    const couple = s.household === 'joint', partner = couple ? env.partner : null;
    const person = G => fl ? freelancer(G, kind) : employee(G);
    const hh = G => householdTax(person(G), partner, s);
    // Yearly income where a test turns true, as monthly pay.
    const at = (test, lo = 0) => { const m = x.firstMonthly(mm => test(mm / k), lo * k, 60000); return m == null ? null : m; };
    const step = (key, m, ...args) => m != null && { k: key, kind: 'step', band: [m, m], args };
    const relief = (key, m, ...args) => m != null && { k: key, kind: 'relief', band: [m, m], args };
    const over = (i, G) => hh(G).me.taxable > P.brackets[i][0];
    const limit = P.familyLimit(couple, s.children), hasDed = s.children > 0 || s.size === 'home';
    const lost = !hasDed || (partner && partner.G > limit) ? null : at(G => hh(G).family > limit);
    // What crossing the limit costs the household in a year.
    const loss = lost == null ? 0 : hh(lost / k + 1).total - hh(lost / k - 1).total;
    // Self-employed: past this income the contributions fit in the one-fifth limit, so extra income is taxed almost in full.
    const fifth = fl && !ltd ? at(G => person(G).ins < G * P.contribCap, P.fl.week[kind] * P.fl.weeks) : null;
    const start = at(G => over(0, G)), band2 = at(G => over(2, G)), merged = fifth && band2 && Math.abs(fifth - band2) < 200;
    const siEnd = fl ? P.fl.week[kind] * P.fl.weeks : P.si.cap;
    const n = Number(s.children) || 0, other = partner ? partner.G : 0, got = G => compute(G, s, env).help.det;
    // Family income at which the child money drops, and what one euro more then costs a year.
    const drops = !s.pa || !n ? [] : [...P.child.bands, P.child.end[Math.min(n, 5) - 1]].filter((b, i, a) => b < INF && a.indexOf(b) === i && b > other).map(b => {
      const h = childHelp(b, couple, n), h1 = childHelp(b + 1, couple, n), cost = h.child + h.lone - h1.child - h1.lone, m = at(G => person(G).G + other > b);
      return m != null && cost > 50 && { k: h1.child ? 'child' + P.child.bands.indexOf(b) : 'childEnd', kind: 'cliff', band: [m, m], args: [eur(b), eur(cost), h.lone > h1.lone ? (h1.lone ? 'less' : 'end') : '', h1.child > 0, other > 0] };
    });
    const gmiEnd = s.pa && got(1).gmi > 0 ? x.firstMonthly(m => got(m / k).gmi <= 0) : 0;
    return [
      gmiEnd > 150 && { k: 'gmi', kind: 'trap', band: [.01, gmiEnd], args: [eur(got(1).need), gmiEnd > 550 && eur(keptPay(500)), other > 0, s.size === 'home', n] },
      ...drops,
      !ltd && step('taxStart', start, eur(P.brackets[0][0]), pct(P.brackets[1][1], 0), fl),
      ...(ltd ? [] : [1, 2, 3].filter(i => !(i === 2 && merged)).map(i => step('band' + i, at(G => over(i, G)), eur(P.brackets[i][0]), pct(P.brackets[i][1], 0), pct(P.brackets[i + 1][1], 0)))),
      merged && { k: 'fifth2', kind: 'step', band: [Math.min(band2, fifth), Math.max(band2, fifth)], args: [eur(P.brackets[2][0]), pct(P.brackets[2][1], 0), pct(P.brackets[3][1], 0)] },
      !merged && fifth > start && step('fifth', fifth),
      !ltd && relief('siCap', siEnd * k, eur(siEnd), pct(fl ? P.fl.si + P.fl.hrd : P.si.ee, 1), pct(P.si.er + P.si.red + P.si.hrd, 1), fl),
      loss > 50 && { k: 'dedLost', kind: 'cliff', band: [lost, lost], args: [eur(limit), eur(loss), couple, s.children > 0, s.size === 'home'] },
      relief('gesyCap', at(G => person(G).G > P.gesy.cap), eur(P.gesy.cap), fl),
    ];
  }

  // Social benefits a month on 1 January 2027, for the compare page and the map: see `social` in add_country.md.
  const SOCIAL = {
    minIncome: { name: 'Ελάχιστο Εγγυημένο Εισόδημα (guaranteed minimum income)', single: P.gmi.first, couple: 720, couple2: 1008, housing: 'separate', housingSingle: 223.3, from: '2026-01', src: ['https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'] },
    unemployment: { name: 'επίδομα ανεργίας', rate: 60, base: 'gross', rateLater: null, laterFrom: null, min: null, max: 1530.62, atMedian: 1072, months: 6, needMonths: 6, needWithin: null, from: '2026-01', src: ['https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'] },
    child: { name: 'επίδομα τέκνου', one: 46.92, two: 114.67, tested: true, until: 18, from: '2027-01', src: ['https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en', 'https://cyprus-mail.com/2026/09/10/cabinet-approves-e12-5-million-child-benefit-reform', 'https://cyprus-mail.com/2026/12/10/updated-law-makes-more-families-eligible-for-child-benefit', 'https://ink.com/articles/659002/neo-epidoma-teknoy-poioi-kerdizoyn-apo-tis-ayxiseis-kai-ta-nea-oria-pinakas'] },
    leave: { motherWeeks: 22, motherPay: 72, fatherWeeks: 2, fatherPay: 72, sharedWeeks: 16, sharedPay: 66, from: '2026-01', src: ['https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en', 'https://www.mondaq.com/cyprus/employee-rights-labour-relations/1457304/extension-of-maternity-leave-from-the-first-childbirth'], fatherReserved: 10 },
    sick: { pay: 48.6, waitDays: 3, employerWeeks: 0, maxWeeks: 52, from: '2026-01', src: ['https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'] },
    pension: { ageMen: 65, ageWomen: 65, floor: 728, minFull: 487.88, from: '2026-01', src: ['https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en', 'https://www.kiprinform.com/en/articles/pensions-and-social-insurance-in-cyprus/'] },
    health: { kind: 'insurance' },
    // No recent official source confirms these.
    unsure: ['child.one', 'child.two'],
  };

  return {
    social: SOCIAL,
    benParts: r => { const f = d => d && { ...d, gmi: 12 * d.gmi }; return { ben: r.help && r.help.det && [f(r.help.det), f(r.help.wo), 1, { child: t('benName.child'), lone: t('benName.lone'), gmi: t('benName.gmi') }] }; },
    GAPS: ['benAmounts', 'benGmi', 'benYear', 'nursery', 'dedUse', 'familyIncome', 'flBase', 'flDeduct', 'ltd', 'si13', 'next', 'deductions', 'wages', 'minWage', 'official13', 'officialTax', 'notIncl'],
    P, SRC, REF_WAGES, POLITICIANS, ROW_DEFS, COMP_KEYS, COMP_COLORS, BASE_TIP,
    currency: 'EUR', nextStep: 100,
    regions: [], sizes: HOMES, minRoles: MIN_ROLES, factors: [12, 13], factorDigits: 0, vatStandard: 19,
    benefits: ['ben'], rents: RENTS,
    features: { pa: true },
    communes: false,
    local: null,
    state: { salary: 2000, factor: 12, minRole: 'minister', commune: '', region: '', local: 0, vatRate: 19, size: 'none', pa: true, rent: 'high' },
    urlFields: { home: ['size', 'str', HOMES], benefits: ['pa', 'bool'], rent: ['rent', 'str', RENTS], role: ['minRole', 'str', MIN_ROLES] },
    minSalary: role => ROLE[role] * 12,
    env: s => ({ partner: employee(Math.max(0, Number(s.partnerGross) || 0)) }),
    compute,
    own: (p, plain, env) => ({ net: compute(p.lo, { ...plain, regime: 'minister' }, env).net, allow: 0 }),
    segLabels: { kids: 'kidsLost', ben: 'benLost' }, recvLabels: { kids: 'kidsReceived', ben: 'benReceived' },
    polNote: p => 'polNote.' + (p.regime === 'mp' ? 'mp' : 'official'),
    polTipNote: p => 'polTipNote.' + (p.role || p.key),
    polSrc: p => t('src.pol.' + (p.role || p.key)),
    polNoteLink: 'polPay',
    refKeys: ['er', 'ee', 'fl', 'ir', 'kids', 'vat', 'minister', 'ben', 'notIncl'],
    tips, breakdown, zones,
    freelance: { kinds: KINDS, keepSizes: true, taxKeys: ['cit', 'sdc'], src: { pro: ['selfMin', 'selfPay', 'scale'], senior: ['selfMin', 'selfPay', 'scale'], ltd: ['company', 'reform'] } },
  };
};
