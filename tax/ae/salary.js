// United Arab Emirates (Dubai) salary rules for 2026. Loaded by ../index.html?country=ae.
window.TAX_COUNTRY = ({ t, eur, eur2, num, pct, int, vr, esc, link, sources }) => {
  const INF = Infinity;
  // The region row picks who you are: expats pay no social contributions, Emiratis pay GPSSA under the 2023 or the 1999 law.
  const REGIONS = ['expat', 'nat', 'natOld'];
  const SIZES = ['private', 'gov'];
  const MIN_ROLES = ['fnc', 'asec', 'usec'];
  // Shown on the row other countries use for rents: the highest diploma sets the Nafis amount.
  const DIPLOMAS = ['below', 'secondary', 'diploma', 'bachelor'];

  const P = {
    // Federal Decree-Law 57 of 2023, Emiratis first employed from 31 October 2023. Monthly contribution account salary.
    gNew: { ee: .11, er: .15, govShare: .025, govBelow: 20000, min: 3000, max: { private: 70000, gov: 100000 } },
    // Federal Law 7 of 1999, Emiratis registered before.
    gOld: { ee: .05, er: { private: .125, gov: .15 }, govShare: .025, min: 1000, max: { private: 50000, gov: 50000 } },
    iloe: { tier: 16000, lo: 5, hi: 10 },
    fnc: { pen: 2000 },
    // Freelancer: no tax up to `turnover` a year, then `rate` on profit above `free`. The relief sets the profit to zero.
    ct: { turnover: 1000000, free: 375000, rate: .09, relief: 3000000 },
    brackets: [[INF, 0]],
    // Nafis for new members since September 2026, a month. `alone`: below secondary school, no partner and no children.
    naf: { from: 6000, to: 20000, pay: { below: 4000, secondary: 4000, diploma: 5000, bachelor: 6000 }, alone: 3000, child: 600, childTo: 50000 },
  };

  const REF_WAGES = [
    { key: 'min', m: 6000, year: 2026, color: '--w-min' },
  ];

  const DOC_FAHR = 'https://fahr.gov.ae/Portal/Userfiles/Assets/Documents/1b46f5fb.pdf';
  const DOC_FNC = 'https://www.khaleejtimes.com/uae/what-perks-do-uaes-fnc-members-get';
  const PAY = { fnc: 50000 * 12, asec: 107000 * 12, usec: 131250 * 12 };
  const POLITICIANS = [
    { kind: 'stat', key: 'usec', icon: '💼', regime: 'usec', lo: PAY.usec, hi: PAY.usec, url: DOC_FAHR },
    { kind: 'stat', key: 'asec', icon: '📎', regime: 'asec', lo: PAY.asec, hi: PAY.asec, url: DOC_FAHR },
    { kind: 'stat', key: 'fnc', icon: '🏛️', regime: 'fnc', lo: PAY.fnc, hi: PAY.fnc, url: DOC_FNC },
  ];

  const SRC = {
    noTax: 'https://u.ae/en/information-and-services/finance-and-investment/taxation',
    gpssa: 'https://gpssa.gov.ae/pages/en/media-center/news/gpssa-reviews-most-prominent-features-federal-law-no-57-2023',
    gpssaNews: 'https://en.aletihad.ae/news/uae/4500975/gpssa-announces-17-304-emirati-contributors-under-federal-la',
    cas: 'https://www.kayrouzandassociates.com/insights/gpssa-registration-emirati-employees-uae',
    iloe: 'https://www.iloe.ae/',
    vat: 'https://tax.gov.ae/en/taxes/vat.aspx',
    minWage: 'https://taxnews.ey.com/news/2026-0219-uae-raises-minimum-salary-for-emirati-employees-in-the-private-sector-effective-1-january-2026',
    nafis: 'https://www.khaleejtimes.com/uae/nafis-salary-rules-change-september-employees-need-know',
    nafisGn: 'https://gulfnews.com/uae/3-key-nafis-updates-for-emiratis-working-in-private-sector-from-september-1.500645863',
    nafisKids: 'https://gulfnews.com/uae/nafis-sets-two-cases-for-emirati-women-in-private-sector-to-receive-child-allowance-1.500657039',
    welfare: 'https://moce.gov.ae/en/w/social-welfare',
    natural: 'https://mof.gov.ae/wp-content/uploads/2023/05/Cabinet-Decision-No.-49-of-2023.pdf',
    ctRates: 'https://u.ae/en/information-and-services/finance-and-investment/taxation/corporate-tax',
    relief: 'https://mof.gov.ae/en/news/ministry-of-finance-announces-extension-of-small-business-relief-for-corporate-tax-purposes-until-31-december-2029/',
    selfPension: 'https://www.khaleejtimes.com/uae/social-insurance-scheme-expanded',
    permit: 'https://www.middleeastbriefing.com/news/uae-freelance-licence-visa-costs-requirements-2026/',
    flCheck: 'https://mazeed.com/blog/uae-corporate-tax-for-natural-persons-the-aed-1-million-rule/',
    fahr: DOC_FAHR,
    fnc: DOC_FNC,
  };

  // GPSSA contributions on the monthly contribution account salary, clamped to the law's floor and ceiling.
  function pension(G, region, size) {
    const none = { cas: 0, ee: 0, er: 0, gov: 0, erRate: 0, govRate: 0 };
    if (region === 'expat' || G <= 0) return none;
    const law = region === 'nat' ? P.gNew : P.gOld;
    const cas = Math.min(Math.max(G / 12, law.min), law.max[size]);
    let erRate, govRate = 0;
    if (region === 'nat') {
      govRate = size === 'private' && cas < law.govBelow ? law.govShare : 0;
      erRate = law.er - govRate;
    } else {
      erRate = law.er[size];
      govRate = size === 'private' ? law.govShare : 0;
    }
    return { cas, ee: law.ee * cas * 12, er: erRate * cas * 12, gov: govRate * cas * 12, erRate, govRate, eeRate: law.ee, law };
  }

  // Unemployment insurance (ILOE), paid by the employee. The tier is set on basic salary; here the whole gross counts as basic.
  const iloe = G => G > 0 ? 12 * (G / 12 <= P.iloe.tier ? P.iloe.lo : P.iloe.hi) : 0;

  const nafisOn = s => !!s.pa && s.regime !== 'minister' && s.regime !== 'freelance' && s.region !== 'expat' && s.size === 'private';
  // Extra pay, the employee's own pension contribution paid for them, and the child allowance.
  function nafis(G, s, pen) {
    const n = P.naf, m = G / 12;
    if (!nafisOn(s) || m < n.from - 1e-6) return null;
    const inBand = m <= n.to + 1e-6, kids = s.children || 0;
    const pay = !inBand ? 0 : 12 * (s.rent === 'below' && s.household !== 'joint' && !kids ? n.alone : n.pay[s.rent]);
    const own = inBand ? pen.ee : 0, child = m <= n.childTo + 1e-6 ? 12 * n.child * kids : 0;
    return { pay, own, child, total: pay + own + child };
  }

  const withVat = (s, net) => s.vat ? Math.max(0, net) * s.vatRate / (100 + s.vatRate) : 0;

  // Office holders are Emiratis in the federal government, under the 2023 law; FNC members pay a flat pension deduction.
  function computeMinister(G, s, env, role = s.minRole) {
    const pen = role === 'fnc' ? (G > 0 ? P.fnc.pen * 12 : 0) : pension(G, 'nat', 'gov').ee;
    const er = role === 'fnc' ? 0 : pension(G, 'nat', 'gov').er;
    const net = G - pen;
    const vat = withVat(s, net);
    return { G, cost: G + er, net, u: { G, pen, role }, regime: 'minister',
      parts: { er, ee: pen, iloe: 0, ct: 0, naf: 0, vat } };
  }

  function computeFreelance(G, s) {
    const limit = s.fl === 'relief' ? P.ct.relief : P.ct.turnover, taxed = G > limit;
    const free = Math.min(G, P.ct.free), base = taxed ? G - free : 0, ct = P.ct.rate * base, net = G - ct;
    return { G, cost: G, net, u: { G, m: G / 12, taxed, limit, free, base }, regime: 'freelance',
      parts: { er: 0, ee: 0, iloe: 0, ct, naf: 0, vat: withVat(s, net) } };
  }

  function compute(G, s, env) {
    if (s.regime === 'freelance') return computeFreelance(G, s);
    if (s.regime === 'minister') return computeMinister(G, s, env);
    const pen = pension(G, s.region, s.size);
    const ui = iloe(G);
    const naf = nafis(G, s, pen), aid = naf ? naf.total : 0;
    const net = G - pen.ee - ui + aid;
    const vat = withVat(s, net);
    return { G, cost: G + pen.er, net, u: { G, m: G / s.factor }, pen, ui, naf,
      parts: { er: pen.er, ee: pen.ee, iloe: ui, ct: 0, naf: -aid, vat } };
  }

  const COMP_KEYS = ['er', 'ee', 'iloe', 'ct', 'naf', 'vat'];
  const COMP_COLORS = { er: 'var(--k-er)', ee: 'var(--k-ee)', iloe: 'var(--k-csg)', ct: 'var(--k-ir)', naf: 'var(--k-pa)', vat: 'var(--k-vat)' };
  const ROW_DEFS = [
    { key: 'full', color: 'var(--c-full)', set: ['er', 'ee', 'iloe', 'ct', 'naf', 'vat'], base: 'cost' },
    { key: 'work', color: 'var(--c-work)', set: ['er', 'ee', 'iloe', 'ct', 'naf'], base: 'cost' },
    { key: 'employee', color: 'var(--c-emp)', set: ['ee', 'iloe', 'naf'], base: 'G' },
  ];
  const BASE_TIP = { cost: 'cost', G: 'gross' };

  function tips(x) {
    const s = x.s;
    const row = (label, v) => `<tr><td>${label}</td><td>${eur(v)}</td></tr>`;
    const tot = (label, v) => `<tr class="t"><td>${label}</td><td>${eur(v)}</td></tr>`;
    const casRow = p => row(t('tip.cas'), p.cas * 12);
    const ministerTips = {
      gross: r => `<h4>${t('bd.minGross')}</h4><p>${t('tip.minGross')}</p>${sources('fahr', 'fnc')}`,
      cost: () => `<h4>${t('bd.stateCost')}</h4><p>${t('tip.stateCost')}</p>`,
      er: r => `<h4>${t('bd.minEr')}</h4><p>${t(s.minRole === 'fnc' ? 'tip.minErFnc' : 'tip.minEr')}</p>${r && r.parts.er ? `<table>${tot(t('total'), r.parts.er)}</table>` : ''}${sources('gpssa')}`,
      ee: r => `<h4>${t('bd.minEe')}</h4><p>${t(s.minRole === 'fnc' ? 'tip.minEeFnc' : 'tip.minEe')}</p>${r ? `<table>${tot(t('youPay'), r.parts.ee)}</table>` : ''}${sources(s.minRole === 'fnc' ? 'fnc' : 'gpssa')}`,
      iloe: () => `<h4>${t('comp.iloe')}</h4><p>${t('tip.minIloe')}</p>`,
    };
    const tipBuilders = {
      ministerRules: () => `<h4>${t('ministerOn')}</h4><p>${t('tip.ministerRules')}</p>${sources('fahr', 'fnc')}`,
      factor12: () => `<h4>${t('tip.monthsPaid', 12)}</h4><p>${t('tip.f12')}</p>`,
      joint: () => `<h4>${t('tip.jointH')}</h4><p>${t('tip.joint')}</p>${sources('noTax')}`,
      reg: () => `<h4>${t('region')}</h4><p>${t('tip.reg')}</p>${sources('gpssaNews', 'cas')}`,
      size: () => `<h4>${t('employerSize')}</h4><p>${t('tip.size')}</p>${sources('gpssa')}`,
      gross: r => `<h4>${t('bd.gross')}</h4><p>${r && r.u.m != null ? t('tip.grossCalc', eur2(r.u.m), s.factor, eur(r.G)) : ''} ${t('tip.gross')}</p>`,
      cost: r => {
        if (!r) return `<h4>${t('tip.costH')}</h4><p>${t('tip.costShort')}</p>`;
        return `<h4>${t('bd.cost')}</h4><table>${row(t('bd.gross'), r.G)}${row(t('comp.er'), r.parts.er)}${tot(t('tip.costH'), r.cost)}</table><p class="m">${t('tip.costM')}</p>`;
      },
      er: r => {
        const p = r && r.pen;
        return `<h4>${t('comp.er')}</h4><p>${t('tip.er')}</p>${p && p.cas ? `<table>
          ${casRow(p)}
          ${row(`${pct(p.erRate, 1)} × ${eur(p.cas * 12)}`, p.er)}
          ${p.gov ? row(t('tip.govPays', pct(p.govRate, 1)), p.gov) : ''}
          ${tot(t('total'), r.parts.er)}</table>` : `<p>${t('tip.noErExpat')}</p>`}${sources('gpssa', 'gpssaNews')}`;
      },
      govShare: r => `<h4>${t('bd.govShare')}</h4><p>${t('tip.govShare')}</p>${r && r.pen && r.pen.gov ? `<p>${eur(r.pen.gov)}</p>` : ''}${sources('gpssaNews')}`,
      ee: r => {
        const p = r && r.pen;
        return `<h4>${t('comp.ee')}</h4><p>${t('tip.ee')}</p>${p && p.cas ? `<table>
          ${casRow(p)}
          ${row(`${pct(p.eeRate, 0)} × ${eur(p.cas * 12)}`, p.ee)}
          ${tot(t('youPay'), p.ee)}</table>` : `<p>${t('tip.noEeExpat')}</p>`}${sources('gpssa', 'cas')}`;
      },
      iloe: r => `<h4>${t('comp.iloe')}</h4><p>${t('tip.iloe')}</p>${r && r.ui ? `<table>${tot(t('youPay'), r.ui)}</table>` : ''}${sources('iloe')}`,
      paToggle: () => `<h4>${t('comp.naf')}</h4><p>${t('tip.paToggle', eur(P.naf.from), eur(P.naf.to))}</p>${sources('nafis', 'nafisGn')}`,
      rent: () => `<h4>${t('rentLevel')}</h4><p>${t('tip.rent')}</p><table>${DIPLOMAS.map(k => row(t('rent.' + k), P.naf.pay[k])).join('')}</table>${sources('nafis', 'nafisGn')}`,
      naf: r => {
        const n = r && r.naf;
        return `<h4>${t('comp.naf')}</h4><p>${t('tip.naf', eur(P.naf.from), eur(P.naf.to), eur(P.naf.child), eur(P.naf.childTo))}</p>${n && n.total ? `<table>
          ${n.pay ? row(t('tip.nafPay'), n.pay) : ''}${n.own ? row(t('tip.nafOwn'), n.own) : ''}${n.child ? row(t('tip.nafChild'), n.child) : ''}
          ${tot(t('total'), n.total)}</table>` : ''}${sources('nafis', 'nafisGn', 'nafisKids')}`;
      },
      vat: r => `<h4>${t('tip.vatH')}</h4>
        <p>${t('tip.vat1', vr(s.vatRate) + '%', eur(100), eur(100 + s.vatRate, 2), eur(s.vatRate, 2))}</p>
        <p>${t('tip.vat2', vr(s.vatRate), vr(100 + s.vatRate), pct(x.vatShare(), 2))}</p>
        ${r ? `<p>${t('tip.vat3', eur(r.net), pct(x.vatShare(), 2), eur(r.parts.vat))}</p>` : ''}
        <p class="m">${t('tip.vatM')}</p>${sources('vat')}`,
      net: r => `<h4>${t('bd.net')}</h4><p>${t('tip.net', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('yourNetPay')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? t('tip.yoursCalc', eur(r.net - r.parts.vat), pct((r.net - r.parts.vat) / r.cost)) : ''}</p>`,
    };
    const basis = () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p><p class="m">${t('f.tip.permit')}</p>${sources('permit')}`;
    const freelanceTips = {
      gross: basis,
      cost: basis,
      taxable: r => `<h4>${t('bd.ctBase')}</h4><p>${t('f.tip.taxable', eur(P.ct.free))}</p>${r && r.u.taxed ? `<table>${row(t('f.basis.gross'), r.G)}${row(t('tip.ctFree'), -r.u.free)}${tot(t('bd.ctBase'), r.u.base)}</table>` : ''}${sources('ctRates')}`,
      ct: r => `<h4>${t('comp.ct')}</h4><p>${t('f.tip.ct', s.fl, eur(P.ct.turnover), eur(P.ct.relief), eur(P.ct.free), pct(P.ct.rate, 0))}</p>${r ? `<table>${tot(r.u.taxed ? `${pct(P.ct.rate, 0)} × ${eur(r.u.base)}` : t('tip.ctNone', eur(r.u.limit)), r.parts.ct)}</table>` : ''}${sources('natural', 'ctRates', 'relief')}`,
      net: r => `<h4>${t('f.yourNetSalary')}</h4><p>${t('f.tip.net')}${r ? ` <b>${eur(r.net)}</b>` : ''}</p>${sources('selfPension')}`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('f.yourNetPay')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? ` <b>${eur(r.net - r.parts.vat)}</b> (${pct((r.net - r.parts.vat) / r.cost)})` : ''}</p>`,
    };
    return { tipBuilders, ministerTips, freelanceTips };
  }

  function breakdown(r) {
    const p = r.parts, min = r.regime === 'minister';
    if (r.regime === 'freelance') return [
      { op: '', k: 'gross', label: t('f.basis.gross'), v: r.G },
      { op: '', k: 'taxable', label: t('bd.ctBase'), v: r.u.base, cls: 'sub' },
      { op: '−', k: 'ct', label: t('comp.ct'), v: p.ct, tax: p.ct },
      { op: '=', k: 'net', label: t('f.yourNetSalary'), v: r.net, cls: 'tot' },
    ];
    const L = [{ op: '', k: 'gross', label: t(min ? 'bd.minGross' : 'bd.gross'), v: r.G }];
    if (p.er > .5) L.push({ op: '+', k: 'er', label: t(min ? 'bd.minEr' : 'comp.er'), v: p.er, tax: p.er, cls: 'sub' });
    if (!min && r.pen.gov > .5) L.push({ op: '', k: 'govShare', label: t('bd.govShare'), v: r.pen.gov, cls: 'sub' });
    L.push(
      { op: '=', k: 'cost', label: t(min ? 'bd.stateCost' : 'bd.cost'), v: r.cost, cls: 'tot' },
      { op: '', k: 'gross', label: t(min ? 'bd.minGross' : 'bd.gross'), v: r.G },
      { op: '−', k: 'ee', label: t(min ? 'bd.minEe' : 'comp.ee'), v: p.ee, tax: p.ee },
    );
    if (p.iloe > .5) L.push({ op: '−', k: 'iloe', label: t('comp.iloe'), v: p.iloe, tax: p.iloe });
    if (p.naf < -.5) L.push({ op: '+', k: 'naf', label: t('comp.naf'), v: -p.naf, tax: p.naf });
    L.push({ op: '=', k: 'net', label: t('bd.net'), v: r.net, cls: 'tot' });
    return L;
  }

  function zones(x) {
    const s = x.s, k = 12 / x.months(), at = m => [m * k, m * k];
    if (s.regime === 'freelance') {
      const limit = s.fl === 'relief' ? P.ct.relief : P.ct.turnover;
      return [{ k: 'ct', kind: 'cliff', band: at(limit / 12), args: [s.fl, eur(limit), eur(P.ct.rate * (limit - P.ct.free)), eur(P.ct.free), pct(P.ct.rate, 0)] }];
    }
    const law = s.region === 'nat' ? P.gNew : s.region === 'natOld' ? P.gOld : null;
    const n = P.naf, on = nafisOn(s), pen = m => pension(m * 12, s.region, s.size), got = on && nafis(n.to * 12, s, pen(n.to));
    const state = s.region === 'nat' && s.size === 'private';
    return [
      on && { k: 'nafStart', kind: 'relief', band: at(n.from), args: [eur(nafis(n.from * 12, s, pen(n.from)).total / 12), eur(n.from)] },
      on && { k: 'nafEnd', kind: 'cliff', band: at(n.to), args: [eur(got.pay / 12), eur(got.own / 12), eur(n.to), state && eur(law.govShare * law.govBelow)] },
      on && s.children > 0 && { k: 'nafKids', kind: 'cliff', band: at(n.childTo), args: [eur(n.child * s.children), eur(n.childTo), s.children] },
      law && { k: 'floor', kind: 'step', band: at(law.min), args: [eur(law.min)] },
      state && !on && { k: 'govShare', kind: 'cliff', band: at(law.govBelow), args: [pct(law.govShare, 1), eur(law.govShare * law.govBelow * 12)] },
      law && { k: 'cap', kind: 'relief', band: at(law.max[s.size]), args: [eur(law.max[s.size])] },
    ];
  }

  // Social benefits a month on 1 January 2027, for the compare page and the map: see `social` in add_country.md.
  const SOCIAL = {
    minIncome: { name: 'برنامج أبوظبي للدعم الاجتماعي (Abu Dhabi Social Support)', single: null, couple: 11175, couple2: 15645, housing: 'none', housingSingle: null, from: '2024-01', src: ['https://www.issa.int/sites/default/files/documents/2025-10/United%20Arab%20Emirates.pdf', 'https://www.emaratalyoum.com/local-section/other/2024-01-20-1.1818800', 'https://u.ae/en/information-and-services/social-affairs/social-welfare/social-welfare-programmes', 'https://nexala.ai/laws/federal-decree-law-on-social-support-and-empowerment', 'https://app.reallaw.ai/en/legal-table/doc/edition-18-11-2025-4206'] },
    unemployment: { name: 'ILOE', rate: 60, base: 'gross', rateLater: null, laterFrom: null, min: null, max: 10000, atMedian: 3600, months: 3, needMonths: 12, needWithin: 12, from: '2023-01', src: ['https://www.iloe.ae/', 'https://www.issa.int/sites/default/files/documents/2025-10/United%20Arab%20Emirates.pdf'] },
    child: { name: 'Nafis', one: P.naf.child, two: 2 * P.naf.child, tested: true, until: 21, from: '2026-09', src: ['https://gulfnews.com/uae/nafis-sets-two-cases-for-emirati-women-in-private-sector-to-receive-child-allowance-1.500657039', 'https://gulfnews.com/uae/3-key-nafis-updates-for-emiratis-working-in-private-sector-from-september-1.500645863', 'https://nexala.ai/laws/cabinet-resolution-regarding-the-executive-regulations-of-federal-decree-by-law-regarding-social'] },
    leave: { motherWeeks: 8.6, motherPay: 88, fatherWeeks: 0, fatherPay: 0, sharedWeeks: 2, sharedPay: 100, from: '2026-12', src: ['https://u.ae/en/information-and-services/jobs/Sector-of-employment/employment-in-the-private-sector/Types-of-leaves', 'https://thenationalnews.com/news/uae/2026/12/16/uae-updates-maternity-rules-and-introduces-marriage-leave-for-government-workers'], fatherReserved: 1 },
    sick: { pay: 75, waitDays: 0, employerWeeks: 6.4, maxWeeks: 6.4, from: '2024-01', src: ['https://u.ae/en/information-and-services/jobs/Sector-of-employment/employment-in-the-private-sector/Types-of-leaves', 'https://www.issa.int/sites/default/files/documents/2025-10/United%20Arab%20Emirates.pdf'] },
    pension: { ageMen: 60, ageWomen: 60, floor: 7450, minFull: 10000, from: '2024-01', src: ['https://www.issa.int/sites/default/files/documents/2025-10/United%20Arab%20Emirates.pdf'] },
    health: { kind: 'tax' },
    // No recent official source confirms these.
    unsure: ['minIncome.single', 'unemployment.atMedian', 'child.one', 'child.two', 'pension.floor'],
  };

  return {
    social: SOCIAL,
    GAPS: ['law1999', 'cas', 'iloe', 'minWage', 'relief', 'permit', 'flPension', 'scale2012', 'fnc2015', 'noMinisters', 'nafis', 'nafisKids', 'nafisOld', 'welfare', 'notIncl'],
    P, SRC, REF_WAGES, POLITICIANS, ROW_DEFS, COMP_KEYS, COMP_COLORS, BASE_TIP,
    currency: 'AED', nextStep: 500,
    regions: REGIONS, sizes: SIZES, minRoles: MIN_ROLES, factors: [12], factorDigits: 0, vatStandard: 5,
    benefits: ['naf'], rents: DIPLOMAS,
    features: { pa: true },
    communes: false,
    local: null,
    state: { salary: 15000, factor: 12, minRole: 'fnc', commune: '', region: 'expat', local: 0, vatRate: 5, size: 'private', pa: true, rent: 'diploma' },
    urlFields: {
      status: ['region', 'str', REGIONS], sector: ['size', 'str', SIZES], role: ['minRole', 'str', MIN_ROLES], benefits: ['pa', 'bool'], diploma: ['rent', 'str', DIPLOMAS],
    },
    minSalary: role => PAY[role],
    env: () => ({}),
    compute,
    own: (p, plain, env) => ({ net: computeMinister(p.lo, plain, env, p.regime).net, allow: 0 }),
    segLabels: { naf: 'nafLost' }, recvLabels: { naf: 'nafReceived' },
    polNote: p => p.regime === 'fnc' ? 'polNote.fnc' : 'polNote.civil',
    polTipNote: p => 'polNote.civil',
    polSrc: p => t('src.pol.' + p.key),
    polNoteLink: 'fahr',
    refKeys: ['noTax', 'gpssa', 'old', 'iloe', 'nafis', 'vat', 'fl', 'minister', 'notIncl'],
    tips, breakdown, zones,
    freelance: { kinds: ['relief', 'normal'], max: { relief: P.ct.relief }, taxKeys: ['ct'], noCommune: ['relief', 'normal'], src: { relief: ['relief', 'flCheck'], normal: ['natural', 'ctRates', 'flCheck'] } },
  };
};
