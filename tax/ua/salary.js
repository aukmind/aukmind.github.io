// Ukrainian salary rules for income year 2026, under martial law. Loaded by ../index.html?country=ua.
window.TAX_COUNTRY = ({ t, eur, eur2, num, pct, int, vr, esc, link, sources }) => {
  const INF = Infinity;
  const REGIONS = ['none', 'lone'];
  const MIN_ROLES = ['min', 'pm', 'mp', 'pres'];

  const BILLS = ['none', 'low', 'mid', 'high'];

  const MIN_WAGE = 8647;
  const P = {
    // FOP, simplified system. Fixed amounts are shares of the minimum wage; limits are 1,167 and 834 of them.
    g3: { st: .05, vz: .01, max: 1167 * MIN_WAGE }, g2: { st: .2 * MIN_WAGE, vz: .1 * MIN_WAGE, max: 834 * MIN_WAGE },
    pdfo: .18, vz: .05, esv: .22,
    esvMin: MIN_WAGE, esvMax: 20 * MIN_WAGE,
    // Податкова соціальна пільга: half the 3,328 subsistence minimum; the income limit scales with the children.
    psp: 1664, pspLimit: 4660,
    // Basic social assistance, monthly: the amount for the applicant and each child, and the share for another adult.
    bsd: { base: 4500, adult: .7 },
    // Housing subsidy: the bills above your own share. Bills of a one-person flat without heating, on average and with heating, and the floor space norm.
    sub: { living: 3209, k: 2, share: .15, bill: { low: 1318, mid: (3852 * 7 + 1318 * 5) / 12, high: 3852 }, home: 35.22, person: 13.65 },
    // What a sole trader is counted as earning for both, in minimum wages.
    fopPay: { g2: 2, g3: 3 },
    brackets: [[INF, .18]],
  };

  const REF_WAGES = [
    { key: 'min', m: MIN_WAGE, year: 2026, color: '--w-min' },
    { key: 'avg', m: 33502, year: 2026, color: '--w-avg' },
  ];

  const PM = 157105 * 12, MIN = 1750000, MP = 33280 * 12, PRES = 336000;
  const GOV = { pm: PM, min: MIN, mp: MP, pres: PRES };
  const DOC_CAB = 'https://www.kmu.gov.ua/news/informatsiia-pro-zarobitnu-platu-za-lystopad-2026-roku';
  const DOC_MIN = 'https://www.slovoidilo.ua/2026/04/01/infografika/polityka/deklaracziyi-ministriv-skilky-zarobyv-chynnyj-sklad-kabminu-2025-roczi';
  const DOC_MP = 'https://netfreedom.org.ua/zarplata-deputata-realni-czyfry-ta-detali-2026-roku/';
  const DOC_PRES = 'https://www.president.gov.ua/news/prezident-ukrayini-oprilyudniv-deklaraciyu-pro-dohodi-j-vitr-103625';
  const POLITICIANS = [
    { kind: 'stat', key: 'pm', icon: '⭐', lo: PM, hi: PM, url: DOC_CAB },
    { kind: 'stat', key: 'min', icon: '💼', lo: 1734000, hi: 1793000, url: DOC_MIN },
    { kind: 'stat', key: 'mp', icon: '🏛️', lo: MP, hi: 731200, url: DOC_MP },
    { kind: 'stat', key: 'pres', icon: '🇺🇦', lo: PRES, hi: PRES, url: DOC_PRES },
    { kind: 'gov', name: 'Андрій Пишний', role: 'nbu', lo: 7020000, hi: 7020000, url: 'https://news.telegraf.com.ua/ukr/dengi/2025-04-15/5905654-desyatki-milyoniv-zarplati-i-shaleni-pensii-khto-v-pravlinni-nbu-zarobiv-naybilshe-reyting' },
    { kind: 'corp', name: 'Сергій Корецький', role: 'naftogaz', lo: Math.round(14400000 / 7.5 * 12), hi: Math.round(14400000 / 7.5 * 12), url: 'https://tsn.ua/ukrayina/novyy-premyer-zadeklaruvav-milyonni-vyplaty-vid-naftohazu-z-choho-sklalasia-suma-3135353.html' },
  ];

  const SRC = {
    pdfo: 'https://tax.gov.ua/data/material/000/840/976506/Podatkov_Zm_ni_2026_klyuchov_pokazniki_1_.pdf',
    vz: 'https://sud.ua/uk/news/ukraine/362568-voennyy-sbor-na-nasledstvo-i-darovanie-komu-pridetsya-platit-5',
    esv: 'https://buhplatforma.com.ua/news/111740-maksymalna-baza-narakhuvannia-yesv-u-2026-rotsi',
    psp: 'https://news.dtkt.ua/taxation/pdfo/109194-podatkova-socialna-pilga-na-ditei-u-2026-roci-rozraxunok-granicnogo-doxodu-ta-dokumentalne-pidtverdzennia',
    pspTwo: 'https://24tv.ua/economy/hto-matime-pravo-podatkovu-sotsialnu-pilgu-ukrayini-2026_n3103164',
    pspLone: 'https://news.dtkt.ua/taxation/pdfo/111925-psp-dlia-odinokix-batkiv-2026-umovi-ta-poriadok-otrimannia',
    vzLaw: 'https://forbes.ua/news/zelenskiy-pidpisav-zakon-pro-prodovzhennya-dii-viyskovogo-zboru-na-tri-roki-pislya-viyni-14042026-37930',
    fl3: 'https://news.dtkt.ua/simple/individual-single-tax/115165-jedinii-podatok-u-2026-roci-vibir-grupi-umovi-limiti-podatki-ta-zvitnist',
    flEx: 'https://dou.ua/lenta/news/whats-new-taxes-2026/',
    minWage: 'https://biz.ligazakon.net/aktualno/15504_mnmalna-zarplata-ta-prozhitkoviy-mnmum-2026-yak-zmnyatsya-podatki-ta-shtrafi-dlya-pdprimtsv',
    avgWage: 'https://slovoidilo.ua/2026/11/30/novyna/suspilstvo/derzhstat-nazvav-serednyu-zarplatu-shtatnoho-praczivnyka-zhovten',
    bsd: 'https://sud.ua/uk/news/obshchestvo/351349-bazovaya-sotsialnaya-pomosch-dlya-semey-usloviya-summy-i-primery-rascheta',
    bsdRules: 'https://buhgalter.com.ua/upload/news/2025/7/%D0%9F%D0%BE%D1%81%D1%82%20371.doc',
    bsdIncome: 'https://news.dtkt.ua/society/community/101943-bazova-socialna-dopomoga-iak-vraxovuiutsia-doxodi',
    sub: 'https://fakty.com.ua/ua/ukraine/20260901-yak-rozrahuvaty-subsydiyu-u-2026-rotsi-formula-ta-pryklad-rozrahunku/',
    subBill: 'https://tsn.ua/exclusive/pastka-na-680-hryven-cherez-iaku-dribnytsiu-mozna-vtratyty-subsydiiu-na-opaliuvalnyy-sezon-3167483.html',
    fopPay: 'https://buhplatforma.com.ua/news/84222-dokhodi-fop-pid-chas-priznachennya-subsidii',
    vat: 'https://zakon.rada.gov.ua/laws/show/2755-17#n4528',
    cabPay: DOC_CAB,
    minPay: DOC_MIN,
    mpPay: DOC_MP,
    presPay: DOC_PRES,
  };

  // Monthly relief and its limit, by number of children and single-parent status.
  function pspRule(kids, lone) {
    if (lone && kids > 0) return { per: 1.5 * P.psp, amount: 1.5 * P.psp * kids, limit: P.pspLimit * kids };
    if (kids >= 2) return { per: P.psp, amount: P.psp * kids, limit: P.pspLimit * kids };
    return { per: P.psp, amount: P.psp, limit: P.pspLimit };
  }

  const isLone = s => s.region === 'lone' && s.household !== 'joint';

  const homeSize = s => 1 + (s.household === 'joint' ? 1 : 0) + s.children;
  const billOf = s => (P.sub.bill[s.rent] || 0) * (P.sub.home + P.sub.person * homeSize(s)) / (P.sub.home + P.sub.person);

  // Both benefits for a month, on household pay after tax. No savings.
  function benefitMonth(pay, s) {
    const c = P.sub, n = homeSize(s), need = P.bsd.base * (1 + s.children + (s.household === 'joint' ? P.bsd.adult : 0));
    const bsd = s.bsd ? Math.max(0, need - pay) : 0;
    const income = pay + bsd, rate = income / n / c.living / c.k * c.share, own = rate * income, bill = billOf(s);
    const sub = Math.max(0, bill - own);
    return { total: bsd + sub, bsd, sub, need, pay, rate, own, bill };
  }

  // As elsewhere, help for a home without any pay isn't counted as something your job takes away.
  function benefits(pay, s, env) {
    if (!s.pa || s.regime === 'minister' || !(pay > 0) || (!s.bsd && !P.sub.bill[s.rent])) return { ben: 0 };
    const other = s.household === 'joint' && env && env.partnerNet || 0;
    const benDet = benefitMonth(pay + other, s), benWo = other ? benefitMonth(other, s) : { total: 0 };
    return { ben: 12 * (benDet.total - benWo.total), benDet, benWo };
  }

  function computeFreelance(G, s, env) {
    const g = P[s.fl] || P.g3, fixed = s.fl === 'g2';
    const sf = P.esv * MIN_WAGE * 12, st = g.st * (fixed ? 12 : G), vz = g.vz * (fixed ? 12 : G);
    const b = benefits(G > 0 ? (P.fopPay[s.fl] || P.fopPay.g3) * MIN_WAGE : 0, s, env);
    const net = G - sf - st - vz + b.ben, vatShare = s.vatRate / (100 + s.vatRate);
    return { G, cost: G, net, vatShare, regime: 'freelance', u: { m: G / 12, kind: s.fl }, b,
      parts: { er: 0, sf, vz, ir: 0, st, psp: 0, ben: -b.ben, vat: s.vat ? Math.max(0, net) * vatShare : 0 } };
  }

  // Your partner has the ordinary relief: only one parent gets the limit times the number of children.
  const env = s => {
    const m = s.household === 'joint' ? Math.max(0, Number(s.partnerGross) || 0) / s.factor : 0;
    return { partnerNet: m * (1 - P.pdfo - P.vz) + (m > 0 && m <= P.pspLimit ? P.pdfo * Math.min(pspRule(s.children, false).amount, m) : 0) };
  };

  function compute(G, s, env) {
    if (s.regime === 'freelance') return computeFreelance(G, s, env);
    const m = G / s.factor;
    const rule = pspRule(s.children, isLone(s));
    const psp = m > 0 && m <= rule.limit ? Math.min(rule.amount, m) : 0;
    const esvBase = m > 0 ? Math.min(Math.max(m, P.esvMin), P.esvMax) : 0;
    const er = P.esv * esvBase * s.factor;
    const ir = P.pdfo * G, relief = P.pdfo * psp * s.factor, vz = P.vz * G;
    const b = benefits((G - ir + relief - vz) / s.factor, s, env);
    const net = G - ir + relief - vz + b.ben;
    const vatShare = s.vatRate / (100 + s.vatRate);
    const vat = s.vat ? Math.max(0, net) * vatShare : 0;
    const u = { m, rule, psp, esvBase, taxable: G - psp * s.factor };
    return { G, cost: G + er, net, u, vatShare, b,
      parts: { er, sf: 0, vz, ir, st: 0, psp: -relief, ben: -b.ben, vat } };
  }

  const COMP_KEYS = ['er', 'sf', 'vz', 'ir', 'st', 'psp', 'ben', 'vat'];
  const COMP_COLORS = { er: 'var(--k-er)', sf: 'var(--k-ee)', vz: 'var(--k-csg)', ir: 'var(--k-ir)', st: 'var(--k-ir)', psp: 'var(--k-pa)', ben: 'var(--k-reg)', vat: 'var(--k-vat)' };
  const ROW_DEFS = [
    { key: 'full', color: 'var(--c-full)', set: ['er', 'sf', 'vz', 'ir', 'st', 'psp', 'ben', 'vat'], base: 'cost' },
    { key: 'work', color: 'var(--c-work)', set: ['er', 'sf', 'vz', 'ir', 'st', 'psp', 'ben'], base: 'cost' },
    { key: 'employee', color: 'var(--c-emp)', set: ['vz', 'ir', 'psp', 'ben'], base: 'G' },
  ];
  const BASE_TIP = { cost: 'cost', G: 'gross' };

  function tips(x) {
    const s = x.s;
    const row = (label, v) => `<tr><td>${label}</td><td>${eur(v)}</td></tr>`;
    const tot = (label, v) => `<tr class="t"><td>${label}</td><td>${eur(v)}</td></tr>`;
    const tipBuilders = {
      ministerRules: () => `<h4>${t('ministerOn')}</h4><p>${t('tip.ministerRules')}</p>${sources('cabPay', 'minPay', 'mpPay')}`,
      factor12: () => `<h4>${t('tip.monthsPaid', 12)}</h4><p>${t('tip.f12')}</p>`,
      joint: () => `<h4>${t('tip.jointH')}</h4><p>${t('tip.joint')}</p>${sources('psp', 'pspTwo')}`,
      reg: () => `<h4>${t('region')}</h4><p>${t('tip.reg', eur(1.5 * P.psp))}</p>${sources('pspLone')}`,
      paToggle: () => `<h4>${t('comp.ben')}</h4><p>${t('tip.paToggle')}</p>${sources('bsd', 'sub')}`,
      bsd: () => `<h4>${t('opt.bsd')}</h4><p>${t('tip.bsd', eur(benefitMonth(0, s).need))}</p>${sources('bsd', 'bsdRules', 'bsdIncome')}`,
      rent: () => `<h4>${t('rentLevel')}</h4><p>${t('tip.rent', s.rent === 'none' ? '' : eur(billOf(s)))}</p>${sources('sub', 'subBill')}`,
      ben: r => {
        const d = r && r.b && r.b.benDet, w = d && r.b.benWo;
        return `<h4>${t('comp.ben')}</h4><p>${t('tip.ben')}</p>${d ? `<table>
          ${row(t('tip.benPay'), d.pay)}
          ${s.bsd ? row(t('tip.benNeed'), d.need) + row('+ ' + t('ben.bsd'), d.bsd) : ''}
          ${d.bill ? row(t('tip.subBill'), d.bill) + row(t('tip.subOwn', pct(d.rate)), d.own) + row('+ ' + t('ben.sub'), d.sub) : ''}
          ${tot(t('tip.benMonth'), d.total)}
          ${w.total ? row('− ' + t('tip.benWithout'), -w.total) : ''}
          ${tot(t('tip.benYear'), r.b.ben)}</table>` : ''}${s.regime === 'freelance' ? `<p>${t('f.tip.benPay', P.fopPay[s.fl] || P.fopPay.g3, eur((P.fopPay[s.fl] || P.fopPay.g3) * MIN_WAGE))}</p>` : ''}${sources('bsd', 'bsdIncome', 'sub', ...(s.regime === 'freelance' ? ['fopPay'] : []))}`;
      },
      gross: r => `<h4>${t('bd.gross')}</h4><p>${r ? t('tip.grossCalc', eur(r.u.m), s.factor, eur(r.G)) : ''} ${t('tip.gross')}</p>`,
      cost: r => {
        if (!r) return `<h4>${t('tip.costH')}</h4><p>${t('tip.costShort')}</p>`;
        return `<h4>${t('bd.cost')}</h4><table>${row(t('bd.gross'), r.G)}${row(t('comp.er'), r.parts.er)}${tot(t('tip.costH'), r.cost)}</table><p class="m">${t('tip.costM')}</p>`;
      },
      er: r => `<h4>${t('comp.er')}</h4><p>${t('tip.er', eur(P.esvMin), eur(P.esvMax))}</p>${r ? `<table>${row(t('tip.esvBase'), r.u.esvBase)}${tot(`22% × ${eur(r.u.esvBase)} × ${s.factor}`, r.parts.er)}</table>` : ''}${sources('esv', 'minWage')}`,
      vz: r => `<h4>${t('comp.vz')}</h4><p>${t('tip.vz')}</p>${r ? `<table>${tot(`5% × ${eur(r.G)}`, r.parts.vz)}</table>` : ''}${sources('vz', 'vzLaw')}`,
      taxable: r => `<h4>${t('bd.taxableUa')}</h4><p>${t('tip.taxable', r ? ` = <b>${eur(r.u.taxable)}</b>` : '')}</p>`,
      ir: r => `<h4>${t('comp.ir')}</h4><p>${t('tip.ir')}</p>${r ? `<table>${tot(`18% × ${eur(r.G)}`, r.parts.ir)}</table>` : ''}${sources('pdfo')}`,
      psp: r => {
        const u = r && r.u;
        return `<h4>${t('comp.psp')}</h4><p>${t('tip.psp', eur(P.psp), eur(P.pspLimit))}</p>${u ? `<table>
          ${row(t('tip.pspAmount'), u.rule.amount)}
          ${row(t('tip.pspLimit'), u.rule.limit)}
          ${row(t('tip.pspYourPay'), u.m)}
          ${tot(t('tip.pspValue'), -r.parts.psp)}</table>` : ''}<p class="m">${t('tip.pspM')}</p>${sources('psp', 'pspTwo')}`;
      },
      vat: r => `<h4>${t('tip.vatH')}</h4>
        <p>${t('tip.vat1', vr(s.vatRate) + '%', eur(1000), eur(1000 + s.vatRate * 10), eur(s.vatRate * 10))}</p>
        <p>${t('tip.vat2', vr(s.vatRate), vr(100 + s.vatRate), pct(x.vatShare(), 2))}</p>
        ${r ? `<p>${t('tip.vat3', eur(r.net), pct(x.vatShare(), 2), eur(r.parts.vat))}</p>` : ''}
        <p class="m">${t('tip.vatM')}</p>${sources('vat')}`,
      net: r => `<h4>${t('bd.net')}</h4><p>${t('tip.net', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('yourNetPay')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? t('tip.yoursCalc', eur(r.net - r.parts.vat), pct((r.net - r.parts.vat) / r.cost)) : ''}</p>`,
    };
    const fixed = s.fl === 'g2', own = P.esv * MIN_WAGE;
    const levy = (key, rate, part) => r => `<h4>${t('comp.' + key)}</h4><p>${t('f.tip.' + key, s.fl, eur2(rate))}</p>${r ? `<table>${tot(fixed ? `12 × ${eur2(rate)}` : `${pct(rate, 0)} × ${eur(r.G)}`, r.parts[key])}</table>` : ''}${sources('fl3', part)}`;
    const freelanceTips = {
      cost: () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`,
      gross: () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`,
      joint: () => `<h4>${t('tip.jointH')}</h4><p>${t('f.tip.joint')}</p>`,
      sf: r => `<h4>${t('comp.sf')}</h4><p>${t('f.tip.sf', eur(own * 12), eur2(own))}</p>${r ? `<table>${tot(`22% × ${eur(MIN_WAGE)} × 12`, r.parts.sf)}</table>` : ''}${sources('fl3', 'flEx')}`,
      st: levy('st', P[s.fl]?.st || 0, 'flEx'),
      vz: levy('vz', P[s.fl]?.vz || 0, 'vzLaw'),
      net: r => `<h4>${t('f.yourNetSalary')}</h4><p>${t('f.tip.net')}${r ? ` <b>${eur(r.net)}</b>` : ''}</p>`,
      yours: r => `<h4>${t('tip.yoursH')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? ` <b>${eur(r.net - r.parts.vat)}</b> (${pct((r.net - r.parts.vat) / r.cost)})` : ''}</p>`,
    };
    return { tipBuilders, ministerTips: {}, freelanceTips };
  }

  function breakdown(r) {
    const p = r.parts, ben = Math.abs(p.ben) > .5 && { op: p.ben < 0 ? '+' : '−', k: 'ben', label: t('comp.ben'), v: Math.abs(p.ben), tax: p.ben };
    if (r.regime === 'freelance') return [
      { op: '', k: 'gross', label: t('f.basis.gross'), v: r.G },
      { op: '−', k: 'sf', label: t('comp.sf'), v: p.sf, tax: p.sf },
      { op: '−', k: 'st', label: t('comp.st'), v: p.st, tax: p.st },
      { op: '−', k: 'vz', label: t('comp.vz'), v: p.vz, tax: p.vz },
      ben,
      { op: '=', k: 'net', label: t('f.yourNetSalary'), v: r.net, cls: 'tot' },
    ].filter(Boolean);
    const L = [
      { op: '', k: 'gross', label: t('bd.gross'), v: r.G },
      { op: '+', k: 'er', label: t('comp.er'), v: p.er, tax: p.er, cls: 'sub' },
      { op: '=', k: 'cost', label: t('bd.cost'), v: r.cost, cls: 'tot' },
      { op: '', k: 'gross', label: t('bd.gross'), v: r.G },
      { op: '−', k: 'vz', label: t('comp.vz'), v: p.vz, tax: p.vz },
      { op: '−', k: 'ir', label: t('comp.ir'), v: p.ir, tax: p.ir },
    ];
    if (Math.abs(p.psp) > .5) {
      L.push({ op: '', k: 'taxable', label: t('bd.taxableUa'), v: r.u.taxable, cls: 'sub' });
      L.push({ op: '+', k: 'psp', label: t('comp.psp'), v: -p.psp, tax: p.psp });
    }
    if (ben) L.push(ben);
    L.push({ op: '=', k: 'net', label: t('bd.net'), v: r.net, cls: 'tot' });
    return L;
  }

  function zones(x) {
    const s = x.s;
    if (s.regime === 'freelance') return [];
    const k = 12 / x.months(), lone = isLone(s) && s.children > 0, rule = pspRule(s.children, isLone(s));
    const at = v => [v * k, v * k], months = x.months(), env = x.env();
    const det = m => compute(m * months, s, env).b.benDet;
    const both = s.household === 'joint' && env.partnerNet > 0;
    let bsdEnd = 0, subEnd = 0, sub = null;
    if (s.pa && s.bsd && det(1).bsd > 0) bsdEnd = x.firstMonthly(m => det(m).bsd <= 0);
    if (s.pa && P.sub.bill[s.rent] && det(bsdEnd + 1).sub > 0) {
      subEnd = x.firstMonthly(m => det(m).sub <= 0, bsdEnd);
      const from = Math.max(bsdEnd, .01);
      if (subEnd > from + 5000) sub = { k: 'sub', kind: 'trap', band: [from, subEnd], args: [eur(det(from).bill), bsdEnd > 0, both] };
    }
    const hidden = m => m <= bsdEnd;
    return [
      bsdEnd > 0 && { k: 'bsd', kind: 'trap', band: [0, bsdEnd], args: [eur(det(1).need), both, bsdEnd > P.esvMin * k, eur(P.esvMin), !!sub] },
      sub,
      !hidden(rule.limit * k) && { k: 'psp', kind: 'cliff', band: at(rule.limit), args: [eur(rule.limit), eur(P.pdfo * rule.amount), lone ? 'lone' : s.children > 1 ? 'kids' : 'base'] },
      !hidden(P.esvMin * k) && { k: 'floor', kind: 'step', band: at(P.esvMin), args: [eur(P.esvMin), eur(P.esv * P.esvMin)] },
      { k: 'cap', kind: 'relief', band: at(P.esvMax), args: [eur(P.esvMax)] },
    ];
  }

  // Social benefits a month on 1 January 2027, for the compare page and the map: see `social` in add_country.md.
  const SOCIAL = {
    minIncome: { name: 'базова соціальна допомога', single: P.bsd.base, couple: 7650, couple2: 16650, housing: 'separate', housingSingle: null, from: '2025-07', src: ['https://buhgalter.com.ua/upload/news/2025/7/%D0%9F%D0%BE%D1%81%D1%82%20371.doc', 'https://sud.ua/uk/news/obshchestvo/351349-bazovaya-sotsialnaya-pomosch-dlya-semey-usloviya-summy-i-primery-rascheta'] },
    unemployment: { name: 'допомога по безробіттю', rate: 55, base: 'gross', rateLater: 27.5, laterFrom: 2, min: 3900, max: 9546, atMedian: 9546, months: 3, needMonths: 7, needWithin: 12, from: '2027-01', src: ['https://kodeksy.com.ua/articles/umovy-pryznachennia-tryvalist-ta-rozmir-vyplaty-dopomohy-po-bezrobittiu.html', 'https://news.finance.ua/ua/dopomoha-po-bezrobittyu-v-2026-roci-vid-choho-zalezhyt-rozmir-vyplaty-sumy', 'https://novyny.live/ekonomi/dopomoga-po-bezrobittiu-u-zhovtni-khto-maie-pravo-na-maksimalnu-sumu-349459.html/amp', 'https://news.dtkt.ua/society/community/116816-osnovni-pokazniki-ta-minimumi-derzbiudzetu-2027-zakon-5119-oficiino-opublikovano'] },
    child: { name: null, one: 0, two: 0, tested: false, until: null, from: '2026-01', src: ['https://news.dtkt.ua/labor/social-protection/107913-iak-praciuje-sistema-derzavnoyi-dopomogi-simiam-z-ditmi-u-2026-roci'] },
    leave: { motherWeeks: 18, motherPay: 100, fatherWeeks: 2, fatherPay: 100, sharedWeeks: 44, sharedPay: 21, fatherReserved: 2, from: '2026-01', src: ['https://7eminar.ua/news/25868-dopomoga-po-vagitnosti-ta-pologax-u-2026-roci-yak-oformiti', 'https://news.dtkt.ua/labor/labor-relations/103057-vidpustka-pri-narodzenni-ditini-u-2026-roci-dokumentalne-oformlennia-ta-oplata', 'https://zn.ua/ukr/UKRAINE/viplati-na-ditej-shcho-zminilosja-u-2026-rotsi.html'] },
    sick: { pay: 70, waitDays: 0, employerWeeks: 0.7, maxWeeks: null, from: '2026-01', src: ['https://news.dtkt.ua/labor/social-protection/106174-likarniani-i-dekretni-u-2026-roci-prakticni-poradi-pokrokovii-algoritm-ta-11-prikladiv-rozraxunku'] },
    pension: { ageMen: 60, ageWomen: 60, floor: 863.4, minFull: 4213, from: '2027-01', src: ['https://fakty.com.ua/ua/ukraine/20261121-vik-vyhodu-na-pensiyu-v-ukrayini-dlya-cholovikiv-ta-zhinok-u-2026-rotsi-yakyj-stazh-potriben/', 'https://7eminar.ua/news/10416-derzavna-socialna-dopomoga-osobam-yaki-ne-mayut-prava-na-pensiyu', 'https://novyny.live/ekonomi/bez-prava-na-pensiiu-iaku-dopomogu-garantuiut-65-richnim-357453.html/amp', 'https://news.dtkt.ua/labor/pensions/116910-minimalna-pensiia-4213-grn-pislia-65-rokiv-u-2026-roci-umovi-vid-pfu', 'https://news.dtkt.ua/society/community/116816-osnovni-pokazniki-ta-minimumi-derzbiudzetu-2027-zakon-5119-oficiino-opublikovano', 'https://www.kmu.gov.ua/news/biudzhet-2027-sotsialnyi-zakhyst-i-pidtrymka-hromadian', 'https://news.dtkt.ua/society/community/117333-bazova-socialna-dopomoga-u-2026-2027-rokax-xto-moze-otrimati-viplatu-ta-iak-yiyi-oformiti'] },
    health: { kind: 'tax' },
    // No recent official source confirms these.
    unsure: ['pension.floor', 'pension.minFull', 'unemployment.max', 'unemployment.atMedian', 'sick.pay', 'leave.fatherPay'],
  };

  return {
    social: SOCIAL,
    benParts: r => ({ ben: r.b && r.b.benDet && [r.b.benDet, r.b.benWo, 12, { bsd: t('ben.bsd'), sub: t('ben.sub') }] }),
    GAPS: ['wartime', 'next', 'psp2', 'pspMonth', 'bsd', 'bsdRules', 'sub', 'subRules', 'fop', 'avgWage', 'pmPay', 'minPay', 'mpPay', 'declared', 'notIncl'],
    P, SRC, REF_WAGES, POLITICIANS, ROW_DEFS, COMP_KEYS, COMP_COLORS, BASE_TIP,
    currency: 'UAH', nextStep: 5000,
    regions: REGIONS, sizes: [], minRoles: MIN_ROLES, factors: [12], factorDigits: 0, vatStandard: 20,
    benefits: ['ben'],
    features: { pa: true },
    rents: BILLS, options: [{ key: 'bsd' }],
    communes: false,
    local: null,
    state: { salary: 30000, factor: 12, minRole: 'pm', commune: '', region: 'none', local: 0, vatRate: 20, size: 'all', pa: true, bsd: false, rent: 'none' },
    urlFields: { parent: ['region', 'str', REGIONS], benefits: ['pa', 'bool'], bsd: ['bsd', 'bool'], bills: ['rent', 'str', BILLS], role: ['minRole', 'str', MIN_ROLES] },
    minSalary: role => GOV[role],
    env,
    compute,
    own: (p, plain, env) => ({ net: compute(p.lo, plain, env).net, allow: 0 }),
    segLabels: { psp: 'pspLost', ben: 'benLost' }, recvLabels: { psp: 'pspReceived', ben: 'benReceived' },
    polNote: () => 'polNote.stat',
    polTipNote: p => 'polTipNote.' + (p.role || p.key),
    polSrc: p => t('src.pol.' + (p.role || p.key)),
    polNoteLink: 'cabPay',
    refKeys: ['er', 'vz', 'ir', 'psp', 'ben', 'fl', 'vat', 'minister', 'war', 'notIncl'],
    tips, breakdown, zones,
    freelance: { kinds: ['g3', 'g2'], max: { g3: P.g3.max, g2: P.g2.max }, taxKeys: ['st'], noCommune: ['g3', 'g2'], src: { g3: ['fl3', 'flEx'], g2: ['fl3', 'flEx'] } },
  };
};
