// South Korean salary rules for income year 2026 (Income Tax Act as in force in December 2026). Loaded by ../index.html?country=kr.
window.TAX_COUNTRY = ({ t, eur, eur2, num, pct, int, vr, esc, link, sources }) => {
  const INF = Infinity;
  const AGES = ['old', 'young'];
  const SIZES = ['s', 'p', 'm', 'l'];
  // The four rent zones of the housing benefit: other places, big cities, Gyeonggi and Incheon, Seoul.
  const RENTS = ['low', 'mid', 'high', 'top'];
  const MIN_ROLES = ['min', 'pm', 'dpm', 'pres', 'mp'];

  const P = {
    // Pension: ceiling and floor of monthly income, January to June then July to December.
    pen: .0475, penCaps: [6370000, 6590000], penMins: [400000, 410000],
    hlt: .03595, ltc: .1314, hltCap: 4591740, hltMin: 20160,
    ei: .009, eiEr: { s: .0025, p: .0045, m: .0065, l: .0085 }, acc: .0147,
    earned: [[5e6, .70], [15e6, .40], [45e6, .15], [100e6, .05], [INF, .02]], earnedMax: 20e6,
    brackets: [[14e6, .06], [50e6, .15], [88e6, .24], [150e6, .35], [300e6, .38], [500e6, .40], [1e9, .42], [INF, .45]],
    personal: 1.5e6, single: 1e6, spouseMax: 5e6, std: 130000, stdFl: 70000,
    child: [0, 250000, 550000], childExtra: 400000,
    local: .10,
    // Work benefit: rises to `max` at `up`, flat until `flat`, gone at `end` (yearly household income).
    eitc: { solo: { up: 4e6, flat: 9e6, end: 22e6, max: 1.65e6 }, one: { up: 7e6, flat: 14e6, end: 32e6, max: 2.85e6 }, two: { up: 8e6, flat: 17e6, end: 44e6, max: 3.3e6 } },
    twoMin: 3e6,
    ctc: { one: 21e6, two: 25e6, end: 70e6, max: 1e6, min: 5e5 },
    // Software freelancer, code 940926: simple rate (basic up to `step`, lower above) and standard rate.
    fl: { simple: .644, over: .502, step: 40e6, simpleMax: 36e6, std: .209, noBooks: 48e6, books: 75e6, penalty: .2, eitcRate: .9, dependent: 5e6,
      insExp: .209, ei: .008, acc: .0025, eiFrom: 800000, eiCap: 649160 / 2 },
    // Civil servants' pension: ceiling = 1.6 x average monthly pay, January to April then May to December.
    gov: { pen: .09, caps: [1.6 * 5710000, 1.6 * 5950000] },
    mpFree: 47040000,
    // Basic living benefits, a month: limits as a share of the official median income by household size (1 to 7, then per person).
    wel: {
      median: [2564238, 4199292, 5359036, 6494738, 7556719, 8555952, 9515150], medianMore: 959198, counts: .7,
      live: .32, house: .48, edu: .5, solo: .65, houseCut: .3, school: 502000 / 12, kid: 230000, supplies: 100000 / 12,
      rent: { low: [212000, 238000, 283000, 329000, 340000, 402000], mid: [247000, 275000, 327000, 381000, 394000, 463000], high: [300000, 335000, 401000, 463000, 479000, 568000], top: [369000, 414000, 492000, 571000, 591000, 699000] },
    },
  };
  const STEP = 150000;
  const MIN_WAGE = 10320 * 209;

  const REF_WAGES = [
    { key: 'min', m: MIN_WAGE, year: 2026, color: '--w-min' },
    { key: 'med', m: 2880000, year: 2024, color: '--w-med' },
    { key: 'avg', m: 3750000, year: 2024, color: '--w-avg' },
  ];

  // Fixed yearly pay of political officials, 공무원보수규정 별표 32 as amended on 7 July 2026.
  const GOV = { pres: 271772000, pm: 210690000, dpm: 159401000, min: 154932000, vmin: 150467000, mp: 160925680 };
  const DOC_PAY = 'https://www.law.go.kr/법령/공무원보수규정';
  const DOC_MP = 'https://v.daum.net/v/WdzvOHztov';
  const ELECTED = ['pres', 'mp'];
  const POLITICIANS = [
    { kind: 'stat', regime: 'official', key: 'pres', icon: '🇰🇷', lo: GOV.pres, hi: GOV.pres, url: DOC_PAY },
    { kind: 'stat', regime: 'official', key: 'pm', icon: '⭐', lo: GOV.pm, hi: GOV.pm, url: DOC_PAY },
    { kind: 'stat', regime: 'official', key: 'dpm', icon: '🧭', lo: GOV.dpm, hi: GOV.dpm, url: DOC_PAY },
    { kind: 'stat', regime: 'official', key: 'min', icon: '💼', lo: GOV.min, hi: GOV.min, url: DOC_PAY },
    { kind: 'stat', regime: 'official', key: 'vmin', icon: '📎', lo: GOV.vmin, hi: GOV.vmin, url: DOC_PAY },
    { kind: 'stat', regime: 'official', key: 'mp', icon: '🏛️', lo: GOV.mp, hi: GOV.mp, url: DOC_MP },
  ];

  const SRC = {
    itax: 'https://www.law.go.kr/법령/소득세법',
    pwcRates: 'https://taxsummaries.pwc.com/republic-of-korea/individual/taxes-on-personal-income',
    pwcDed: 'https://taxsummaries.pwc.com/republic-of-korea/individual/deductions',
    pwcCredits: 'https://taxsummaries.pwc.com/republic-of-korea/individual/other-tax-credits-and-incentives',
    social: 'https://taxsummaries.pwc.com/republic-of-korea/individual/other-taxes',
    nps: 'https://www.nps.or.kr/pnsinfo/ntpsklg/getOHAF0097M0.do',
    nhis: 'https://www.nhis.or.kr/lm/lmxsrv/law/lawFullContent.do?SEQ=39',
    nhisRate: 'https://www.nhis.or.kr/renewal_popup/poster/20260204_poster_longdesc_1.html',
    ei: 'https://www.nepla.ai/law/고용보험 및 산업재해보상보험의 보험료징수 등에 관한 법률 시행령',
    comwel: 'https://www.moel.go.kr/news/enews/report/enewsView.do?news_seq=18810',
    childAge: 'https://www.law.go.kr/LSW/lsRvsDocInfoR.do?lsiSeq=285523',
    eitc: 'https://www.nts.go.kr/nts/cm/cntnts/cntntsView.do?cntntsId=7783',
    ctc: 'https://www.law.go.kr/LSW/flDownload.do?flSeq=170015449',
    wel: 'https://mohw.go.kr/menu.es?mid=a10708010300',
    welRent: 'https://www.easylaw.go.kr/CSA/template/hwp/csm/1533/3-2-2-9/parsed/content.view.html',
    welCount: 'https://www.yeonsu.go.kr/UpFiles/board_56/2020%EB%85%84_%EA%B5%AD%EB%AF%BC%EA%B8%B0%EC%B4%88%EC%83%9D%ED%99%9C%EB%B3%B4%EC%9E%A5%EC%82%AC%EC%97%85%EC%95%88%EB%82%B4.pdf',
    welSchool: 'https://m.korea.kr/news/reporterView.do?newsId=148960705',
    welSolo: 'https://www.mogef.go.kr/sp/fam/sp_fam_f006.do',
    expense: 'https://www.law.go.kr/LSW/flDownload.do?flSeq=162974109',
    noBooks: 'https://www.nts.go.kr/nts/cm/cntnts/cntntsView.do?cntntsId=7668',
    flIns: 'https://www.moel.go.kr/info/lawinfo/instruction/view.do?bbs_seq=20260600685',
    minWage: 'https://www.moel.go.kr/news/enews/report/enewsView.do?news_seq=19744',
    wages: 'https://eiec.kdi.re.kr/policy/materialView.do?num=278374',
    next: 'https://www.nabo.go.kr/board/file/down.do?fid=33319816',
    govPay: DOC_PAY,
    mpPay: DOC_MP,
  };

  function onScale(T, br) {
    let tax = 0, lo = 0;
    for (const [hi, r] of br) {
      if (T > lo) tax += (Math.min(T, hi) - lo) * r;
      lo = hi;
    }
    return tax;
  }
  const earnedDed = G => Math.min(P.earnedMax, onScale(G, P.earned));
  function earnedCredit(scale, G) {
    const raw = scale <= 1.3e6 ? .55 * scale : 715000 + .30 * (scale - 1.3e6);
    let cap;
    if (G <= 33e6) cap = 740000;
    else if (G <= 70e6) cap = Math.max(660000, 740000 - (G - 33e6) * .008);
    else if (G <= 120e6) cap = Math.max(500000, 660000 - (G - 70e6) / 2);
    else cap = Math.max(200000, 500000 - (G - 120e6) / 2);
    return Math.min(raw, cap);
  }
  const childCredit = n => n <= 2 ? P.child[n] : P.child[2] + (n - 2) * P.childExtra;

  function social(G, size) {
    const m = G / 12;
    const pen = yearPension(m, P.pen, P.penCaps);
    const health = Math.min(m * P.hlt, P.hltCap) * 12;
    const hlt = health * (1 + P.ltc);
    const ei = P.ei * G;
    const eiEr = (P.ei + P.eiEr[size]) * G, acc = P.acc * G;
    return { m, pen, health, hlt, ei, eiEr, acc, er: pen + hlt + eiEr + acc };
  }

  // Year-end settlement: the premiums deduction or the flat 130,000 credit, whichever leaves less tax.
  function incomeTax(G, so, s, spouse) {
    const { kids, basic, cc } = family(s, spouse);
    const ded = earnedDed(G), wage = G - ded;
    const run = itemised => {
      const prem = itemised ? so.hlt + so.ei : 0;
      const base = Math.max(0, wage - basic - so.pen - prem);
      const scale = onScale(base, P.brackets);
      const ec = earnedCredit(scale, G);
      const std = itemised ? 0 : P.std;
      const credits = Math.min(scale, ec + cc + std);
      return { prem, base, scale, ec, cc: Math.min(cc, Math.max(0, scale - ec)), std, credits, tax: scale - credits };
    };
    const a = run(true), b = run(false);
    return { ded, wage, basic, kids, ...(b.tax < a.tax ? b : a), itemised: !(b.tax < a.tax) };
  }
  function family(s, spouse) {
    const kids = s.children, solo = s.household !== 'joint' && kids > 0;
    return { kids, solo, basic: P.personal * (1 + (spouse ? 1 : 0) + kids) + (solo ? P.single : 0), cc: s.region === 'old' ? childCredit(kids) : 0 };
  }

  // Yearly household benefits. The child benefit is cut by the child credit already used.
  function benefits(mine, partner, s, cc) {
    const kids = s.children, joint = s.household === 'joint', y = mine + partner;
    const type = joint && Math.min(mine, partner) >= P.twoMin ? 'two' : joint || kids ? 'one' : 'solo';
    const e = P.eitc[type], from = P.ctc[type] || P.ctc.one;
    const work = y <= 0 || y >= e.end ? 0 : y < e.up ? e.max * y / e.up : y <= e.flat ? e.max : e.max * (e.end - y) / (e.end - e.flat);
    const perChild = y <= 0 || y >= P.ctc.end ? 0 : P.ctc.max - (P.ctc.max - P.ctc.min) * Math.max(0, y - from) / (P.ctc.end - from);
    return { type, y, work, child: Math.max(0, perChild * kids - cc) };
  }
  // What your pay adds to (or takes from) the household's benefits.
  function benefitOf(mine, s, env, cc) {
    if (!s.pa) return null;
    const partner = s.household === 'joint' ? env.partnerG : 0;
    const now = benefits(mine, partner, s, cc), wo = partner ? benefits(0, partner, s, s.region === 'old' ? childCredit(s.children) : 0) : { work: 0, child: 0 };
    return { ...now, partner, wo, without: wo.work + wo.child, v: now.work + now.child - wo.work - wo.child };
  }

  const medianFor = n => P.wel.median[Math.min(n, 7) - 1] + Math.max(0, n - 7) * P.wel.medianMore;
  // From seven people, the rent limit goes up by 10% for every two more.
  const rentFor = (n, rent) => P.wel.rent[rent][Math.min(n, 6) - 1] * (1 + .1 * Math.floor(Math.max(0, n - 6) / 2));
  // Monthly benefits of a tenant without savings, from the household's monthly income before tax.
  function living(income, s) {
    const w = P.wel, kids = s.children, lone = s.household !== 'joint' && kids > 0, n = (s.household === 'joint' ? 2 : 1) + kids, med = medianFor(n);
    const counted = w.counts * income, limit = Math.round(w.live * med), under = share => counted <= Math.round(share * med);
    const live = Math.max(0, limit - counted), house = under(w.house) ? Math.max(0, rentFor(n, s.rent) - w.houseCut * Math.max(0, counted - limit)) : 0;
    const edu = under(w.edu) ? kids * w.school : 0, solo = lone && under(w.solo) ? kids * (w.kid + (edu ? 0 : w.supplies)) : 0;
    return { n, counted, limit, live, house, edu, solo, total: live + house + edu + solo };
  }
  function livingOf(mine, s, env) {
    if (!s.pa) return null;
    const partner = s.household === 'joint' ? env.partnerG : 0, now = living((mine + partner) / 12, s), wo = partner ? living(partner / 12, s) : null, without = wo ? wo.total : 0;
    return { ...now, wo, without, v: 12 * (now.total - without) };
  }

  const yearPension = (m, rate, caps, mins) => rate * caps.reduce((a, cap, i) => a + 6 * Math.max(mins ? mins[i] : 0, Math.min(m, cap)), 0);

  function computeFreelance(G, s, env) {
    const f = P.fl, simple = s.fl === 'simple', books = !simple && G >= f.books, per = 1 + P.ltc, rate = 2 * P.hlt;
    const joint = s.household === 'joint', cap = 12 * P.hltCap;
    let exp = simple ? f.simple * Math.min(G, f.step) + f.over * Math.max(0, G - f.step) : books ? 0 : f.std * G;
    // With real books, your own health premium is the only cost, and it lowers the income it is based on.
    if (books) exp = Math.min(cap * per, G * rate * per / (1 + rate * per));
    const profit = G - exp;
    const dependent = joint && env.partnerG > 0 && profit <= f.dependent;
    let health = dependent ? 0 : Math.max(12 * P.hltMin, Math.min(cap, rate * profit));
    let pen = yearPension(profit / 12, 2 * P.pen, P.penCaps, P.penMins);
    const insBase = (1 - f.insExp) * G, ei = insBase / 12 >= f.eiFrom ? Math.min(f.ei * insBase, 12 * f.eiCap) : 0, acc = f.acc * insBase;
    const fit = Math.min(1, G / (health * per + pen + ei + acc));
    health *= fit; pen *= fit;
    const hlt = health * per;
    const spouse = joint && env.partnerG <= P.spouseMax, { basic, cc, solo, kids } = family(s, spouse);
    const base = Math.max(0, profit - basic - pen), scale = onScale(base, P.brackets);
    const penalty = !simple && !books && G >= f.noBooks ? f.penalty * scale : 0;
    const credits = Math.min(scale, cc + P.stdFl), ccUsed = Math.min(cc, scale), ir = scale - credits + penalty, loc = P.local * ir;
    const ben = benefitOf(f.eitcRate * G, s, env, ccUsed), wel = livingOf(profit, s, env);
    const net = G - pen - hlt - (ei + acc) * fit - ir - loc + (ben ? ben.v + wel.v : 0);
    const vatShare = s.vatRate / (100 + s.vatRate);
    return { G, cost: G, net, vatShare, regime: 'freelance',
      u: { m: G / 12, kind: s.fl, books, exp, profit, dependent, pen, health, hlt, insBase, eiFl: ei * fit, accFl: acc * fit, spouse, solo, kids, basic, base, scale, penalty, std: P.stdFl, cc: ccUsed, credits, ben, wel },
      parts: { er: 0, pen, hlt, ei: (ei + acc) * fit, ir, loc, ben: ben ? -ben.v : 0, wel: wel ? -wel.v : 0, vat: s.vat ? Math.max(0, net) * vatShare : 0 } };
  }

  // Politicians: no employment or accident insurance. Elected ones are in the National Pension, appointed ones in the civil servants' plan.
  function officialSocial(G, role) {
    const m = G / 12, elected = ELECTED.includes(role);
    const pen = elected ? yearPension(m, P.pen, P.penCaps) : P.gov.pen * (4 * Math.min(m, P.gov.caps[0]) + 8 * Math.min(m, P.gov.caps[1]));
    const health = Math.min(m * P.hlt, P.hltCap) * 12, hlt = health * (1 + P.ltc);
    return { m, elected, pen, health, hlt, ei: 0, eiEr: 0, acc: 0, er: pen + hlt };
  }

  function compute(G, s, env) {
    if (s.regime === 'freelance') return computeFreelance(G, s, env);
    const official = s.regime === 'minister', free = official && s.minRole === 'mp' ? Math.min(P.mpFree, G) : 0, pay = G - free;
    const so = official ? officialSocial(pay, s.minRole) : social(G, s.size);
    const spouse = s.household === 'joint' && !!env && env.partnerG <= P.spouseMax;
    const it = incomeTax(pay, so, s, spouse);
    const ir = it.tax, loc = P.local * ir, ben = official ? null : benefitOf(G, s, env, it.cc), wel = official ? null : livingOf(G, s, env);
    const net = G - so.pen - so.hlt - so.ei - ir - loc + (ben ? ben.v + wel.v : 0);
    const vatShare = s.vatRate / (100 + s.vatRate);
    const vat = s.vat ? Math.max(0, net) * vatShare : 0;
    return { G, cost: G + so.er, net, u: { ...so, ...it, m: G / 12, spouse, free, pay, solo: family(s, spouse).solo, ben, wel }, vatShare, regime: official ? 'minister' : undefined,
      parts: { er: so.er, pen: so.pen, hlt: so.hlt, ei: so.ei, ir, loc, ben: ben ? -ben.v : 0, wel: wel ? -wel.v : 0, vat } };
  }

  const COMP_KEYS = ['er', 'pen', 'hlt', 'ei', 'ir', 'loc', 'ben', 'wel', 'vat'];
  const COMP_COLORS = { er: 'var(--k-er)', pen: 'var(--k-ee)', hlt: 'var(--k-vm)', ei: 'var(--k-bbsz)', ir: 'var(--k-ir)', loc: 'var(--k-com)', ben: 'var(--k-pa)', wel: 'var(--k-reg)', vat: 'var(--k-vat)' };
  const ROW_DEFS = [
    { key: 'full', color: 'var(--c-full)', set: COMP_KEYS, base: 'cost' },
    { key: 'work', color: 'var(--c-work)', set: ['er', 'pen', 'hlt', 'ei', 'ir', 'loc', 'ben', 'wel'], base: 'cost' },
    { key: 'employee', color: 'var(--c-emp)', set: ['pen', 'hlt', 'ei', 'ir', 'loc', 'ben', 'wel'], base: 'G' },
  ];
  const BASE_TIP = { cost: 'cost', G: 'gross' };

  const pc = r => pct(r, Math.round(r * 1e4) % 100 ? (Math.round(r * 1e5) % 10 ? 3 : 2) : 0);

  function tips(x) {
    const s = x.s;
    const row = (label, v) => `<tr><td>${label}</td><td>${eur(v)}</td></tr>`;
    const tot = (label, v) => `<tr class="t"><td>${label}</td><td>${eur(v)}</td></tr>`;
    const scaleRows = r => {
      let lo = 0;
      return P.brackets.map(([hi, rate]) => {
        const part = Math.max(0, Math.min(r.u.base, hi) - lo);
        const out = part > 0 ? row(`${pc(rate)} × ${eur(part)}`, part * rate) : '';
        lo = hi;
        return out;
      }).join('');
    };
    const basicRows = r => row(t('tip.basic', 1 + (r.u.spouse ? 1 : 0) + s.children), -(r.u.basic - (r.u.solo ? P.single : 0))) + (r.u.solo ? row(t('tip.soloDed'), -P.single) : '');
    const benRows = b => !b ? '' : `<table>${row(t('tip.benIncome'), b.y)}${row(t('tip.benWork'), b.work)}${b.child || s.children ? row(t('tip.benChild'), b.child) : ''}
      ${b.partner ? row(t('tip.benWithout'), -b.without) : ''}${tot(t(b.v < 0 ? 'benLost' : 'benReceived'), Math.abs(b.v))}</table>`;
    const tipBuilders = {
      ministerRules: () => `<h4>${t('ministerOn')}</h4><p>${t('tip.ministerRules')}</p>${sources('govPay', 'mpPay')}`,
      factor12: () => `<h4>${t('tip.monthsPaid', 12)}</h4><p>${t('tip.f12')}</p>`,
      joint: () => `<h4>${t('tip.jointH')}</h4><p>${t('tip.joint', eur(P.spouseMax), eur(P.personal))}</p>${sources('itax')}`,
      reg: () => `<h4>${t('region')}</h4><p>${t('tip.reg', eur(P.child[1]), eur(P.child[2]), eur(P.childExtra))}</p>${sources('childAge', 'itax')}`,
      paToggle: () => `<h4>${t('tip.benH')}</h4><p>${t('tip.paToggle')}</p>${sources('eitc', 'ctc', 'wel', 'welSolo')}`,
      rent: () => `<h4>${t('rentLevel')}</h4><p>${t('tip.rent', eur(rentFor((s.household === 'joint' ? 2 : 1) + s.children, s.rent)))}</p>${sources('welRent')}`,
      wel: r => {
        const w = r && r.u.wel;
        return `<h4>${t('comp.wel')}</h4><p>${t('tip.wel')}</p>${w ? `<table>
          ${row(t('tip.welCounted'), w.counted)}${['live', 'house', 'edu', 'solo'].filter(k => w[k] > .5).map(k => row('+ ' + t('wel.' + k), w[k])).join('')}
          ${tot(t('tip.welMonth'), w.total)}${w.without ? row(t('tip.benWithout'), -w.without) : ''}
          ${tot(t('tip.welYear'), w.v)}</table>` : ''}<p class="m">${t('tip.welM')}</p>${sources('wel', 'welRent', 'welCount', 'welSchool', ...(s.household !== 'joint' && s.children ? ['welSolo'] : []))}`;
      },
      size: () => `<h4>${t('employerSize')}</h4><p>${t('tip.size')}</p>${sources('ei', 'social')}`,
      gross: r => `<h4>${t('bd.gross')}</h4><p>${r ? t('tip.grossCalc', eur(r.u.m), s.factor, eur(r.G)) : ''} ${t('tip.gross')}</p>`,
      cost: r => {
        if (!r) return `<h4>${t('tip.costH')}</h4><p>${t('tip.costShort')}</p>`;
        return `<h4>${t('bd.cost')}</h4><table>${row(t('bd.gross'), r.G)}${row(t('comp.er'), r.parts.er)}${tot(t('tip.costH'), r.cost)}</table><p class="m">${t('tip.costM')}</p>`;
      },
      er: r => `<h4>${t('comp.er')}</h4><p>${t('tip.er')}</p>${r ? `<table>
          ${row(t('tip.erPen'), r.u.pen)}${row(t('tip.erHlt'), r.u.hlt)}
          ${row(`${pc(P.ei + P.eiEr[s.size])} × ${eur(r.G)} (${t('comp.ei')})`, r.u.eiEr)}
          ${row(`${pc(P.acc)} × ${eur(r.G)} (${t('tip.acc')})`, r.u.acc)}
          ${tot(t('comp.er'), r.parts.er)}</table>` : ''}${sources('social', 'ei', 'comwel')}`,
      pen: r => `<h4>${t('comp.pen')}</h4><p>${t('tip.pen', eur(P.penCaps[0]), eur(P.penCaps[1]))}</p>${r ? `<table>${tot(`${pc(P.pen)} × ${eur(r.u.pen / P.pen)}`, r.u.pen)}</table>` : ''}${sources('nps', 'social')}`,
      hlt: r => `<h4>${t('comp.hlt')}</h4><p>${t('tip.hlt', eur(P.hltCap))}</p>${r ? `<table>${row(`${pc(P.hlt)} × ${eur(r.u.pay)}`, r.u.health)}${row(`${pc(P.ltc)} × ${eur(r.u.health)}`, r.u.health * P.ltc)}${tot(t('comp.hlt'), r.parts.hlt)}</table>` : ''}${sources('nhisRate', 'nhis')}`,
      ei: r => `<h4>${t('comp.ei')}</h4><p>${t('tip.ei')}</p>${r ? `<table>${tot(`${pc(P.ei)} × ${eur(r.G)}`, r.parts.ei)}</table>` : ''}${sources('social', 'ei')}`,
      earned: r => `<h4>${t('bd.earned')}</h4><p>${t('tip.earned')}</p>${r ? `<table>${row(t('bd.gross'), r.u.pay)}${row('− ' + t('bd.earned'), -r.u.ded)}${tot(t('tip.wageIncome'), r.u.wage)}</table>` : ''}${sources('itax', 'pwcDed')}`,
      taxable: r => `<h4>${t('bd.taxableKr')}</h4><p>${t('tip.taxable')}</p>${r ? `<table>
          ${row(t('tip.wageIncome'), r.u.wage)}
          ${basicRows(r)}
          ${row(t('comp.pen'), -r.u.pen)}
          ${r.u.itemised ? row(t('tip.prem'), -r.u.prem) : ''}
          ${tot(t('bd.taxableKr'), r.u.base)}</table>` : ''}${sources('itax', 'pwcDed')}`,
      scale: r => `<h4>${t('bd.scale')}</h4><p>${t('tip.scale')}</p>${r ? `<table>${scaleRows(r)}${tot(t('bd.scale'), r.u.scale)}</table>` : ''}${sources('itax', 'pwcRates')}`,
      cred: r => `<h4>${t('bd.cred')}</h4><p>${t('tip.cred')}</p>${r ? `<table>
          ${row(t('tip.ec'), r.u.ec)}
          ${r.u.cc ? row(t('tip.cc', s.children), r.u.cc) : ''}
          ${r.u.std ? row(t('tip.std'), r.u.std) : ''}
          ${tot(t('tip.credUsed'), r.u.credits)}</table><p class="m">${t(r.u.itemised ? 'tip.choseItem' : 'tip.choseStd')}</p>` : ''}${sources('itax', 'pwcCredits')}`,
      ir: r => `<h4>${t('comp.ir')}</h4><p>${t('tip.ir')}</p>${r ? `<table>${row(t('bd.scale'), r.u.scale)}${row('− ' + t('bd.cred'), -r.u.credits)}${tot(t('comp.ir'), r.parts.ir)}</table>` : ''}${sources('itax', 'pwcRates')}`,
      loc: r => `<h4>${t('comp.loc')}</h4><p>${t('tip.loc')}</p>${r ? `<table>${tot(`${pc(P.local)} × ${eur(r.parts.ir)}`, r.parts.loc)}</table>` : ''}${sources('pwcRates')}`,
      ben: r => `<h4>${t('tip.benH')}</h4><p>${t('tip.ben')}</p>${r ? benRows(r.u.ben) : ''}<p class="m">${t('tip.benM')}</p>${sources('eitc', 'ctc')}`,
      vat: r => `<h4>${t('tip.vatH')}</h4>
        <p>${t('tip.vat1', vr(s.vatRate) + '%', eur(1000000), eur(1000000 + s.vatRate * 10000), eur(s.vatRate * 10000))}</p>
        <p>${t('tip.vat2', vr(s.vatRate), vr(100 + s.vatRate), pct(x.vatShare(), 2))}</p>
        ${r ? `<p>${t('tip.vat3', eur(r.net), pct(x.vatShare(), 2), eur(r.parts.vat))}</p>` : ''}
        <p class="m">${t('tip.vatM')}</p>${sources('social')}`,
      net: r => `<h4>${t('bd.net')}</h4><p>${t('tip.net', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('yourNetPay')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? t('tip.yoursCalc', eur(r.net - r.parts.vat), pct((r.net - r.parts.vat) / r.cost)) : ''}</p>`,
    };
    const f = P.fl;
    const ministerTips = {
      er: r => `<h4>${t('comp.er')}</h4><p>${t('tip.minEr')}</p>${r ? `<table>${row(t('tip.erPen'), r.u.pen)}${row(t('tip.erHlt'), r.u.hlt)}${tot(t('comp.er'), r.parts.er)}</table>` : ''}${sources('govPay')}`,
      pen: r => r && !r.u.elected ? `<h4>${t('comp.pen')}</h4><p>${t('tip.minPen', pc(P.gov.pen), eur(P.gov.caps[1]))}</p><table>${tot(`${pc(P.gov.pen)} × ${eur(r.u.pen / P.gov.pen)}`, r.u.pen)}</table>` : tipBuilders.pen(r),
      mpFree: () => `<h4>${t('bd.mpFree')}</h4><p>${t('tip.mpFree')}</p>${sources('mpPay')}`,
    };
    const freelanceTips = {
      cost: () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`,
      gross: () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')} ${t('f.tip.withheld')}</p>`,
      reg: () => tipBuilders.reg(),
      exp: r => `<h4>${t('bd.exp')}</h4><p>${t(r && r.u.books ? 'f.tip.expBooks' : 'f.tip.exp.' + s.fl, eur(f.books))}</p>${r ? `<table>${
        r.u.books ? tot(t('comp.hlt'), r.u.exp) : s.fl === 'simple' ? row(`${pc(f.simple)} × ${eur(Math.min(r.G, f.step))}`, f.simple * Math.min(r.G, f.step)) + (r.G > f.step ? row(`${pc(f.over)} × ${eur(r.G - f.step)}`, f.over * (r.G - f.step)) : '') + tot(t('bd.exp'), r.u.exp)
        : tot(`${pc(f.std)} × ${eur(r.G)}`, r.u.exp)}</table>` : ''}${sources('expense', 'noBooks')}`,
      profit: r => `<h4>${t('bd.profit')}</h4><p>${t('f.tip.profit')}${r ? ` <b>${eur(r.u.profit)}</b>` : ''}</p>${sources('expense')}`,
      pen: r => `<h4>${t('comp.pen')}</h4><p>${t('f.tip.pen', eur(P.penMins[1]), eur(P.penCaps[1]))}</p>${r ? `<table>${tot(`${pc(2 * P.pen)} × ${eur(r.u.pen / 2 / P.pen)}`, r.u.pen)}</table>` : ''}${sources('nps')}`,
      hlt: r => `<h4>${t('comp.hlt')}</h4><p>${t(r && r.u.dependent ? 'f.tip.hltDep' : 'f.tip.hlt', r && r.u.dependent ? eur(f.dependent) : eur(P.hltCap), eur(P.hltMin))}</p>${r && !r.u.dependent ? `<table>${row(t('f.tip.hltRow', pc(2 * P.hlt), eur(r.u.profit)), r.u.health)}${row(`${pc(P.ltc)} × ${eur(r.u.health)}`, r.u.health * P.ltc)}${tot(t('comp.hlt'), r.parts.hlt)}</table>` : ''}${sources('nhisRate', 'nhis')}`,
      ei: r => `<h4>${t('f.comp.ei')}</h4><p>${t('f.tip.ei', eur(f.eiFrom))}</p>${r ? `<table>${row(`${pc(f.ei)} × ${eur(r.u.insBase)} (${t('comp.ei')})`, r.u.eiFl)}${row(`${pc(f.acc)} × ${eur(r.u.insBase)} (${t('f.tip.accRow')})`, r.u.accFl)}${tot(t('f.comp.ei'), r.parts.ei)}</table>` : ''}${sources('ei', 'flIns')}`,
      taxable: r => `<h4>${t('bd.taxableKr')}</h4><p>${t('f.tip.taxable')}</p>${r ? `<table>${row(t('bd.profit'), r.u.profit)}${basicRows(r)}${row(t('comp.pen'), -r.u.pen)}${tot(t('bd.taxableKr'), r.u.base)}</table>` : ''}${sources('itax')}`,
      cred: r => `<h4>${t('bd.cred')}</h4><p>${t('f.tip.cred')}</p>${r ? `<table>${r.u.cc ? row(t('tip.cc', s.children), r.u.cc) : ''}${row(t('tip.std'), r.u.std)}${tot(t('tip.credUsed'), r.u.credits)}</table>` : ''}${sources('itax', 'childAge')}`,
      penalty: r => `<h4>${t('bd.penalty')}</h4><p>${t('f.tip.penalty', eur(f.noBooks), eur(f.books))}</p>${r ? `<table>${tot(`${pc(f.penalty)} × ${eur(r.u.scale)}`, r.u.penalty)}</table>` : ''}${sources('noBooks')}`,
      ir: r => `<h4>${t('comp.ir')}</h4><p>${t('f.tip.ir')}</p>${r ? `<table>${row(t('bd.scale'), r.u.scale)}${row('− ' + t('bd.cred'), -r.u.credits)}${r.u.penalty ? row(t('bd.penalty'), r.u.penalty) : ''}${tot(t('comp.ir'), r.parts.ir)}</table>` : ''}${sources('itax', 'pwcRates')}`,
      wel: r => tipBuilders.wel(r) + `<p class="m">${t('f.tip.wel')}</p>`,
      ben: r => tipBuilders.ben(r) + `<p class="m">${t('f.tip.ben', pc(f.eitcRate))}</p>`,
      net: r => `<h4>${t('f.yourNetSalary')}</h4><p>${t('f.tip.net')}${r ? ` <b>${eur(r.net)}</b>` : ''}</p>`,
    };
    return { tipBuilders, ministerTips, freelanceTips };
  }

  function breakdown(r) {
    const p = r.parts, u = r.u, sub = 'sub';
    const ben = Math.abs(p.ben) > .5 && { op: p.ben < 0 ? '+' : '−', k: 'ben', label: t(p.ben < 0 ? 'benReceived' : 'benLost'), v: Math.abs(p.ben), tax: p.ben };
    const wel = Math.abs(p.wel) > .5 && { op: p.wel < 0 ? '+' : '−', k: 'wel', label: t(p.wel < 0 ? 'welReceived' : 'welLost'), v: Math.abs(p.wel), tax: p.wel };
    const tail = [
      { op: '', k: 'taxable', label: t('bd.taxableKr'), v: u.base, cls: sub },
      { op: '', k: 'scale', label: t('bd.scale'), v: u.scale, cls: sub },
      { op: '', k: 'cred', label: t('bd.cred'), v: -u.credits, cls: sub },
      u.penalty > 0 && { op: '', k: 'penalty', label: t('bd.penalty'), v: u.penalty, cls: sub },
      { op: '−', k: 'ir', label: t('comp.ir'), v: p.ir, tax: p.ir },
      { op: '−', k: 'loc', label: t('comp.loc'), v: p.loc, tax: p.loc },
      ben,
      wel,
    ];
    if (r.regime === 'freelance') return [
      { op: '', k: 'gross', label: t('f.basis.gross'), v: r.G },
      { op: '', k: 'exp', label: t('bd.exp'), v: -u.exp, cls: sub },
      { op: '', k: 'profit', label: t('bd.profit'), v: u.profit, cls: sub },
      { op: '−', k: 'pen', label: t('comp.pen'), v: p.pen, tax: p.pen },
      { op: '−', k: 'hlt', label: t('comp.hlt'), v: p.hlt, tax: p.hlt },
      { op: '−', k: 'ei', label: t('f.comp.ei'), v: p.ei, tax: p.ei },
      ...tail,
      { op: '=', k: 'net', label: t('f.yourNetSalary'), v: r.net, cls: 'tot' },
    ].filter(Boolean);
    return [
      { op: '', k: 'gross', label: t('bd.gross'), v: r.G },
      { op: '+', k: 'er', label: t('comp.er'), v: p.er, tax: p.er, cls: sub },
      { op: '=', k: 'cost', label: t('bd.cost'), v: r.cost, cls: 'tot' },
      { op: '', k: 'gross', label: t('bd.gross'), v: r.G },
      { op: '−', k: 'pen', label: t('comp.pen'), v: p.pen, tax: p.pen },
      { op: '−', k: 'hlt', label: t('comp.hlt'), v: p.hlt, tax: p.hlt },
      p.ei > 0 && { op: '−', k: 'ei', label: t('comp.ei'), v: p.ei, tax: p.ei },
      u.free > 0 && { op: '', k: 'mpFree', label: t('bd.mpFree'), v: -u.free, cls: sub },
      { op: '', k: 'earned', label: t('bd.earned'), v: -u.ded, cls: sub },
      ...tail,
      { op: '=', k: 'net', label: t('bd.net'), v: r.net, cls: 'tot' },
    ].filter(Boolean);
  }

  function zones(x) {
    const s = x.s, env = x.env(), n = x.months(), free = s.regime === 'freelance', f = P.fl, kids = s.children, joint = s.household === 'joint', partner = joint ? env.partnerG : 0;
    const at = m => compute(m * n, s, env), find = test => x.firstMonthly(m => test(at(m)), 1, 5e8), Z = [], points = [];
    const range = (k, kind, m0, m1, ...args) => { if (m0 != null && m1 > 1) Z.push({ k, kind, band: [m0, m1], args }); };
    // Two jumps closer than one raise can't be read apart: the first one listed keeps the zone and names the other.
    const point = (k, kind, m, ...args) => {
      if (m == null || m <= 1) return;
      const near = points.find(p => m - p.band[0] < 1.5 * STEP && p.band[0] - m < 1.15 * STEP);
      if (near) near.args[0].push(t('zone.' + k)); else points.push({ k, kind, band: [m, m], args: [[], ...args] });
    };

    if (s.pa) {
      const pay = y => (y - partner) / (free ? f.eitcRate : 1) / n, two = partner >= P.twoMin, e = P.eitc[two ? 'two' : joint || kids ? 'one' : 'solo'];
      const w = P.wel, until = test => { const m = find(r => !test(r.u.wel)); return m > 2 ? m : 0; };
      const live = until(u => u.live > 0), house = until(u => u.house > 0), bonus = pay(e.end), part = free ? at(1).u.profit / at(1).G : 1;
      if (live > STEP) range('live', 'trap', 0, live, pct(w.counts * part, 0), !!partner, !partner && eur(e.max), eur(rentFor(at(1).u.wel.n, s.rent)));
      if (house > live + STEP) range('house', 'trap', live, house, pct(w.houseCut * w.counts * part, 0), bonus > live && bonus <= house + STEP);
      if (house) point('houseEnd', 'cliff', house, eur(at(house - 1).u.wel.house), !!partner);
      const edu = kids ? until(u => u.edu > 0) : 0, alone = kids && !joint ? until(u => u.solo > 0) : 0;
      if (edu - house > 1.2 * STEP) points.push({ k: 'eduEnd', kind: 'cliff', band: [edu, edu], args: [[], eur(12 * kids * w.school), !!partner] });
      else if (edu) point('eduEnd', 'cliff', edu, eur(12 * kids * w.school), !!partner);
      if (alone) point('soloEnd', 'cliff', alone, eur(at(alone - 1).u.wel.solo), kids);
      const from = Math.max(e.flat, partner + (two ? P.twoMin : 0), (Math.max(live, house) * n) * (free ? f.eitcRate : 1) + partner);
      if (bonus > Math.max(live, house) + STEP && e.end > from) range('workFade', 'trap', pay(from), pay(e.end), eur(e.max), eur(e.flat), eur(e.end), !!partner);
      const last = pay(P.ctc.end), lost = kids && last > 1 ? at(last - 1).u.ben.child : 0;
      if (lost > 0) point('childEnd', 'cliff', last, eur(P.ctc.end), eur(lost), !!partner);
    }
    if (free) {
      if (s.fl === 'std') {
        point('books', 'cliff', f.books / n, eur(f.books), pct(f.std, 1));
        point('noBooks', 'cliff', f.noBooks / n, eur(f.noBooks), pct(f.penalty, 0));
      }
      if (partner) point('dependent', 'cliff', find(r => r.u.profit > f.dependent), eur(f.dependent));
    } else {
      point('cut70', 'cliff', 70e6 / n, eur(70e6), eur(660000), eur(500000));
      point('cut120', 'cliff', 120e6 / n, eur(120e6), eur(500000), eur(200000));
    }
    point('taxStart', 'step', find(r => r.parts.ir > 0), free);
    if (free) point('floor', 'step', find(r => r.u.profit / 12 >= P.penMins[1]), eur(P.penMins[1]), pc(2 * P.pen));
    else point('creditMax', 'step', find(r => r.u.scale > 1.3e6 && r.u.ec < 715000 + .3 * (r.u.scale - 1.3e6) - 1), eur(740000));
    P.brackets.slice(1).forEach(([, rate], i) => {
      const m = find(r => r.u.base > P.brackets[i][0]);
      if (m && at(m).parts.ir > 0) point('br' + Math.round(rate * 100), 'step', m, eur(P.brackets[i][0]), pct(P.brackets[i][1], 0), pct(rate, 0), pct(rate * (1 + P.local), 1));
    });
    const cap = v => find(r => (free ? r.u.profit / 12 : r.u.m) >= v);
    range('penCap', 'relief', cap(P.penCaps[0]), cap(P.penCaps[1]), eur(P.penCaps[0]), eur(P.penCaps[1]), pc(free ? 2 * P.pen : P.pen), free);
    point('hltCap', 'relief', cap(P.hltCap / (free ? 2 : 1) / P.hlt), eur(P.hltCap), free);
    const next = m => { const a = at(Math.max(1, m)), b = at(Math.max(1, m) + STEP); return 1 - (b.net - a.net) / (b.cost - a.cost); };
    const seen = z => { const m = z.band[0], before = next(m - 1.5 * STEP); return z.kind === 'cliff' || Math.max(Math.abs(next(m) - before), Math.abs(next(m + .15 * STEP) - before)) >= .02; };
    const top = free && s.fl === 'simple' ? f.simpleMax / n + 2 * STEP : Infinity;
    return [...Z, ...points.filter(seen)].filter(z => z.band[0] < top);
  }

  // Social benefits a month on 1 January 2027, for the compare page and the map: see `social` in add_country.md.
  const SOCIAL = {
    minIncome: { name: '생계급여 (saenggye geubyeo)', single: 875533, couple: 1433806, couple2: 2217563, housing: 'separate', housingSingle: P.wel.rent.mid[3], from: '2027-01', src: ['https://www.newsis.com/view/NISX20260728_0003726285', 'https://studygov.kr/blog/20170-2027-saenggyegeubyeo-geumaek-gaguwonsu/', 'https://govgrant.kr/housing-benefit-2027-amount/', 'https://mohw.go.kr/menu.es?mid=a10708010300'] },
    unemployment: { name: '구직급여 (gujik geubyeo)', rate: 60, base: 'gross', rateLater: null, laterFrom: null, min: 2054400, max: 2116000, atMedian: 2054400, months: 7, needMonths: 7, needWithin: 18, from: '2027-01', src: ['https://www.easylaw.go.kr/CSA/template/hwp/csm/722/2-3-1-9/parsed/content.view.html', 'https://www.easylaw.go.kr/CSA/template/hwp/csm/722/2-1-1-14/parsed/content.view.html', 'https://eiec.kdi.re.kr/policy/materialView.do?num=292249', 'https://www.etoday.co.kr/news/view/2666241'] },
    child: { name: '아동수당 (adong sudang)', one: 100000, two: 200000, tested: false, until: 10, from: '2027-01', src: ['https://www.bokjiro.go.kr/ssis-tbu/cms/pc/news/news/1309692_1114.html', 'https://www.korea.kr/news/policyNewsView.do?newsId=148961693', 'https://kbthink.com/investment/issues/2027-policy-changes.html'] },
    leave: { motherWeeks: 13, motherPay: 92, fatherWeeks: 4, fatherPay: 100, sharedWeeks: 156, sharedPay: 69, from: '2026-01', src: ['https://m.easylaw.go.kr/MOB/CsmInfoRetrieve.laf?csmSeq=2604&ccfNo=2&cciNo=3&cnpClsNo=1', 'https://www.easylaw.go.kr/CSA/template/hwp/csm/1380/2-1-2-9/parsed/content.view.html'], fatherReserved: 82 },
    sick: { pay: 0, waitDays: 0, employerWeeks: 0, maxWeeks: 0, from: '2026-01', src: ['https://www.nhis.or.kr/renewal_popup/poster/20260204_poster_longdesc_1.html', 'https://www.mohw.go.kr/menu.es?mid=a10705020300'] },
    pension: { ageMen: 63, ageWomen: 63, floor: 875533, minFull: null, from: '2027-01', src: ['https://www.nps.or.kr/pnsinfo/ntpsklg/getOHAF0056M0.do?utm', 'https://www.easylaw.go.kr/CSA/template/hwp/csm/1963/3-2-1-6/parsed/content.view.html', 'https://mohw.go.kr/menu.es?mid=a10708010300', 'https://www.newsis.com/view/NISX20260728_0003726285'] },
    health: { kind: 'insurance' },
    // No recent official source confirms these.
    unsure: ['leave.motherPay'],
  };

  return {
    social: SOCIAL,
    benParts: r => ({ ben: r.u.ben && [r.u.ben, r.u.ben.wo, 1, { work: t('tip.benWork'), child: t('benName.child') }], wel: r.u.wel && [r.u.wel, r.u.wel.wo, 12, { live: t('wel.live'), house: t('wel.house'), edu: t('wel.edu'), solo: t('wel.solo') }] }),
    GAPS: ['check', 'yearEnd', 'ben', 'wel', 'welCount', 'welAid', 'welYoung', 'welDuru', 'welOut', 'flRate', 'flBooks', 'flHealth', 'flIns', 'flPension', 'flVat', 'next', 'acc', 'wages', 'mp', 'polPen', 'childShare', 'notIncl'],
    P, SRC, REF_WAGES, POLITICIANS, ROW_DEFS, COMP_KEYS, COMP_COLORS, BASE_TIP,
    currency: 'KRW', nextStep: STEP,
    regions: AGES, sizes: SIZES, minRoles: MIN_ROLES, factors: [12], factorDigits: 0, vatStandard: 10,
    benefits: ['ben', 'wel'], rents: RENTS,
    features: { pa: true },
    communes: false,
    local: null,
    state: { salary: 3500000, factor: 12, minRole: 'min', commune: '', region: 'old', local: 0, vatRate: 10, size: 's', pa: true, rent: 'mid' },
    urlFields: { ben: ['pa', 'bool'], rent: ['rent', 'str', RENTS], ages: ['region', 'str', AGES], size: ['size', 'str', SIZES], role: ['minRole', 'str', MIN_ROLES] },
    minSalary: role => GOV[role],
    env: s => ({ partnerG: Math.max(0, Number(s.partnerGross) || 0) }),
    compute,
    own: (p, plain, env) => ({ net: compute(p.lo, { ...plain, regime: 'minister', minRole: p.key }, env).net, allow: 0 }),
    segLabels: { ben: 'benLost', wel: 'welLost' }, recvLabels: { ben: 'benReceived', wel: 'welReceived' },
    polNote: p => ELECTED.includes(p.key) ? 'polNote.elected' : 'polNote.appointed',
    polTipNote: p => 'polTipNote.' + p.key,
    polSrc: p => t('src.pol.' + p.key),
    polNoteLink: 'govPay',
    refKeys: ['er', 'social', 'earned', 'ir', 'cred', 'loc', 'ben', 'wel', 'fl', 'vat', 'minister', 'notIncl'],
    tips, breakdown, zones,
    freelance: { kinds: ['std', 'simple'], max: { simple: P.fl.simpleMax }, src: { std: ['expense', 'noBooks', 'flIns'], simple: ['expense', 'flIns'] } },
  };
};
