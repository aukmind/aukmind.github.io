// Chinese salary rules for income year 2026, Beijing or Shanghai social insurance. Loaded by ../index.html?country=cn.
window.TAX_COUNTRY = ({ t, eur, eur2, num, pct, int, vr, esc, link, sources }) => {
  const INF = Infinity;
  const REGIONS = ['bj', 'sh'];
  const SIZES = ['none', 'only', 'shared'];
  const MIN_ROLES = ['pres', 'premier'];

  const CITY = {
    // Beijing: bases from July 2026 (京人社发〔2026〕7号), housing fund year 2026.
    bj: { lo: 7270, hi: 36348, hfLo: 2540, hfHi: 36348, minWage: 2540,
      ee: { pen: .08, med: .02, unemp: .005 }, medFlat: 3,
      er: { pen: .16, med: .098, unemp: .005, inj: .002 }, fl: { rate: .21, flat: 593.68 } },
    // Shanghai: bases from July 2026 (average wage 12,577).
    sh: { lo: 7546, hi: 37731, hfLo: 2740, hfHi: 37731, minWage: 2740,
      ee: { pen: .08, med: .02, unemp: .005 }, medFlat: 0,
      er: { pen: .16, med: .09, unemp: .005, inj: .002 }, fl: { rate: .30, flat: 0 } },
  };

  const P = {
    basic: 60000, child: 24000, rent: 18000,
    elder: { none: 0, only: 36000, shared: 18000 },
    brackets: [[36000, .03], [144000, .10], [300000, .20], [420000, .25], [660000, .30], [960000, .35], [INF, .45]],
    // Business income scale, and the half cut on the first 2 million (until the end of 2027).
    biz: [[30000, .05], [90000, .10], [300000, .20], [500000, .30], [INF, .35]], bizHalf: 2e6,
    labourCosts: .2,
    monthly: [[3000, .03], [12000, .10], [25000, .20], [35000, .25], [55000, .30], [80000, .35], [INF, .45]],
  };

  const quick = table => { let lo = 0, q = 0, prev = 0; return table.map(([hi, r]) => { q += lo * (r - prev); prev = r; lo = hi; return [hi, r, q]; }); };
  const MONTHLY = quick(P.monthly);
  const progressive = (x, table = P.brackets) => { if (x <= 0) return 0; let lo = 0, tax = 0; for (const [hi, r] of table) { if (x > lo) tax += (Math.min(x, hi) - lo) * r; lo = hi; } return tax; };
  // Separate bonus: the rate comes from bonus / 12 on the monthly table, applied to the whole bonus.
  const bonusTax = b => { if (b <= 0) return 0; const row = MONTHLY.find(([hi]) => b / 12 <= hi); return b * row[1] - row[2]; };

  const REF_WAGES = [
    { key: 'min', m: 2540, year: 2026, color: '--w-min' },
    { key: 'avg', m: 12116, year: 2025, color: '--w-avg' },
  ];

  const LEADER = 11385 * 12;
  const GOV = { pres: LEADER, premier: LEADER };
  const DOC_LEADER = 'https://foreignpolicy.com/2015/01/21/running-china-on-1833-a-month-xi-jinping-salary/';
  const DOC_CMCC = 'https://www.chinamobileltd.com/en/ir/reports/ar2025.pdf';
  const POLITICIANS = [
    { kind: 'stat', key: 'pres', icon: '⭐', lo: LEADER, hi: LEADER, url: DOC_LEADER },
    { kind: 'stat', key: 'premier', icon: '🏛️', lo: LEADER, hi: LEADER, url: DOC_LEADER },
    { kind: 'corp', name: '何飚 He Biao', role: 'cmccCeo', lo: 625000, hi: 625000 + 297000 + 216000, url: DOC_CMCC },
    { kind: 'corp', name: '杨杰 Yang Jie', role: 'cmccChair', lo: 573000, hi: 573000 + 367000 + 864000, url: DOC_CMCC },
  ];

  const SRC = {
    iit: 'https://taxsummaries.pwc.com/peoples-republic-of-china/individual/taxes-on-personal-income',
    ded: 'https://taxsummaries.pwc.com/peoples-republic-of-china/individual/deductions',
    si: 'https://taxsummaries.pwc.com/peoples-republic-of-china/individual/other-taxes',
    bjBase: 'https://rsj.beijing.gov.cn/xxgk/2024zcwj/202608/t20260821_4831461.html',
    bjHf: 'https://gjj.beijing.gov.cn/web/zwgk61/2024zcwj/436433461/744103382/index.html',
    shBase: 'https://finance.eastmoney.com/a/202608193846435617.html',
    shMed: 'https://ybj.sh.gov.cn/cmsres/63/63eea49f9baa436c93a12759749d40d6/8d71a6ae4f2035f213b41a359da317a9.pdf',
    share: 'https://fgk.chinatax.gov.cn/zcfgk/c102440/c5209858/content.html',
    law: 'https://jiangsu.chinatax.gov.cn/art/2018/8/31/art_23636_1794.html',
    rules: 'https://www.gov.cn/zhengce/content/2018-12/22/content_5351177.htm',
    half: 'https://fgk.chinatax.gov.cn/zcfgk/c102416/c5210453/content.html',
    vatSmall: 'https://fgk.chinatax.gov.cn/zcfgk/c100012/c5247426/content.html',
    vat: 'https://taxsummaries.pwc.com/peoples-republic-of-china/individual/other-taxes',
    leaderPay: DOC_LEADER,
    cmcc: DOC_CMCC,
  };

  const socialOf = (G, c) => {
    const m = G / 12, base = m > 0 ? Math.min(Math.max(m, c.lo), c.hi) : 0;
    return { m, base, ee: m > 0 ? (base * (c.ee.pen + c.ee.med + c.ee.unemp) + c.medFlat) * 12 : 0 };
  };
  const hfOf = (G, c, rate) => { const base = G > 0 ? Math.min(Math.max(G / 12, c.hfLo), c.hfHi) : 0; return { base, ee: base * rate * 12 }; };

  // The child (half or whole each) and rent breaks go where the couple saves most. Your tax = the couple's tax with your pay − without it.
  function household(taxOf, s, env) {
    const kids = P.child * s.children, rent = s.cadre ? P.rent : 0, all = kids + rent;
    const partner = s.household === 'joint' && env && env.partner || null;
    if (!partner) { const you = taxOf(all); return { you, share: all, all, given: 0, ir: you.tax }; }
    const alone = partner(all);
    let best = null;
    for (const r of rent ? [rent, 0] : [0]) for (let k = 2 * s.children; k >= 0; k--) {
      const share = r + k * P.child / 2, you = taxOf(share), given = partner(all - share) - alone, ir = you.tax + given;
      if (!best || ir < best.ir - 1e-6) best = { you, share, all, given, ir };
    }
    return best;
  }

  const env = s => {
    const G = Math.max(0, Number(s.partnerGross) || 0), c = CITY[s.region] || CITY.bj;
    if (s.household !== 'joint' || !G) return {};
    const base = G - P.basic - socialOf(G, c).ee - hfOf(G, c, s.local / 100).ee;
    return { partner: special => progressive(base - special) };
  };

  function computeFreelance(G, s, env) {
    const c = CITY[s.region] || CITY.bj, gt = s.fl === 'gt';
    const sfFull = (c.lo * c.fl.rate + c.fl.flat) * 12, sf = Math.min(G, sfFull);
    const costs = gt ? 0 : P.labourCosts * G, elder = P.elder[s.size] || 0;
    const hh = household(share => {
      const special = elder + share, x = Math.max(0, G - costs - P.basic - sf - special);
      if (!gt) return { special, taxable: x, tax: progressive(x) };
      const full = progressive(x, P.biz), half = progressive(Math.min(x, P.bizHalf), P.biz) / 2;
      return { special, taxable: x, full, half, tax: full - half };
    }, s, env);
    const net = G - sf - hh.ir, vatShare = s.vatRate / (100 + s.vatRate);
    return { G, cost: G, net, vatShare, regime: 'freelance',
      u: { m: G / 12, kind: gt ? 'gt' : 'labour', sfFull, costs, ...hh.you, given: hh.given, city: c },
      parts: { er: 0, sf, ee: 0, ir: hh.ir, hf: 0, vat: s.vat ? Math.max(0, net) * vatShare : 0 } };
  }

  function compute(G, s, env) {
    if (s.regime === 'freelance') return computeFreelance(G, s, env);
    const c = CITY[s.region] || CITY.bj;
    const { m, base, ee } = socialOf(G, c);
    const eeRate = c.ee.pen + c.ee.med + c.ee.unemp, erRate = c.er.pen + c.er.med + c.er.unemp + c.er.inj;
    const er = base * erRate * 12;
    const hfRate = s.local / 100, hf = hfOf(G, c, hfRate), hfEe = hf.ee, hfEr = hfEe;
    const elder = P.elder[s.size] || 0;
    const bonus = s.factor > 12 ? G * (s.factor - 12) / s.factor : 0, sepBonus = bonusTax(bonus);
    const hh = household(share => {
      const special = elder + share, ded = P.basic + ee + hfEe + special;
      const merged = progressive(G - ded), sepMain = progressive(G - bonus - ded);
      const separate = bonus > 0 && sepMain + sepBonus < merged - 1e-6;
      return { special, merged, sepMain, separate, tax: separate ? sepMain + sepBonus : merged, taxable: Math.max(0, (separate ? G - bonus : G) - ded) };
    }, s, env);
    const net = G - ee - hfEe - hh.ir;
    const vatShare = s.vatRate / (100 + s.vatRate);
    const vat = s.vat ? Math.max(0, net) * vatShare : 0;
    const u = { m, base, hfBase: hf.base, eeRate, erRate, hfRate, hfEe, hfEr, bonus, sepBonus, ...hh.you, given: hh.given, city: c };
    return { G, cost: G + er + hfEr, net, u, vatShare,
      parts: { er, sf: 0, ee, ir: hh.ir, hf: hfEe + hfEr, vat } };
  }

  const COMP_KEYS = ['er', 'sf', 'ee', 'ir', 'hf', 'vat'];
  const COMP_COLORS = { er: 'var(--k-er)', sf: 'var(--k-ee)', ee: 'var(--k-ee)', ir: 'var(--k-ir)', hf: 'var(--k-vm)', vat: 'var(--k-vat)' };
  // The housing fund is your own savings account, so it's shown but not counted as tax (like Ireland's auto-enrolment).
  const ROW_DEFS = [
    { key: 'full', color: 'var(--c-full)', set: ['er', 'sf', 'ee', 'ir', 'vat'], base: 'cost' },
    { key: 'work', color: 'var(--c-work)', set: ['er', 'sf', 'ee', 'ir'], base: 'cost' },
    { key: 'employee', color: 'var(--c-emp)', set: ['ee', 'ir'], base: 'G' },
  ];
  const BASE_TIP = { cost: 'cost', G: 'gross' };

  const pc = (v, d = 1) => pct(v, Math.round(v * 1e4) % 100 ? d : 0);

  function tips(x) {
    const s = x.s;
    const c = CITY[s.region] || CITY.bj;
    const row = (label, v) => `<tr><td>${label}</td><td>${eur(v)}</td></tr>`;
    const tot = (label, v) => `<tr class="t"><td>${label}</td><td>${eur(v)}</td></tr>`;
    const givenNote = u => u && u.given > 0.5 ? `<p>${t('tip.given', eur(u.given))}</p>` : '';
    const bonusTip = n => () => `<h4>${t('tip.monthsPaid', n)}</h4><p>${t(n === 12 ? 'tip.f12' : 'tip.fBonus', n - 12)}</p>${sources('iit')}`;
    const tipBuilders = {
      ministerRules: () => `<h4>${t('ministerOn')}</h4><p>${t('tip.ministerRules')}</p>${sources('leaderPay')}`,
      factor12: bonusTip(12), factor13: bonusTip(13), factor14: bonusTip(14), factor15: bonusTip(15),
      joint: () => `<h4>${t('tip.jointH')}</h4><p>${t('tip.joint')}</p>${sources('share')}`,
      reg: () => `<h4>${t('region')}</h4><p>${t('tip.reg')}</p>${sources('bjBase', 'bjHf', 'shBase', 'si')}`,
      size: () => `<h4>${t('employerSize')}</h4><p>${t('tip.size', eur(3000), eur(1500))}</p>${sources('ded')}`,
      cadre: () => `<h4>${t('cadre')}</h4><p>${t('tip.cadre', eur(1500))}</p>${sources('ded')}`,
      hfRule: () => `<h4>${t('hfLabel')}</h4><p>${t('tip.hfRule')}</p>${sources('bjHf')}`,
      gross: r => `<h4>${t('bd.gross')}</h4><p>${r ? t('tip.grossCalc', eur(r.G / s.factor), s.factor, eur(r.G)) : ''} ${t('tip.gross')}</p>`,
      cost: r => {
        if (!r) return `<h4>${t('tip.costH')}</h4><p>${t('tip.costShort')}</p>`;
        return `<h4>${t('bd.cost')}</h4><table>${row(t('bd.gross'), r.G)}${row(t('comp.er'), r.parts.er)}${row(t('bd.hfEr'), r.u.hfEr)}${tot(t('tip.costH'), r.cost)}</table><p class="m">${t('tip.costM')}</p>`;
      },
      er: r => {
        const u = r && r.u;
        return `<h4>${t('comp.er')}</h4><p>${t('tip.er', eur(c.lo), eur(c.hi), pc(c.er.med))}</p>${u ? `<table>
          ${row(t('tip.siBase'), u.base)}
          ${tot(`${pc(u.erRate)} × ${eur(u.base)} × 12`, r.parts.er)}</table>` : ''}${sources(s.region === 'sh' ? 'shBase' : 'bjBase', 'si')}`;
      },
      ee: r => {
        const u = r && r.u;
        return `<h4>${t('comp.ee')}</h4><p>${t('tip.ee', eur(c.lo), eur(c.hi))}${c.medFlat ? ' ' + t('tip.eeFlat', eur(c.medFlat)) : ''}</p>${u ? `<table>
          ${row(t('tip.siBase'), u.base)}
          ${tot(`${pc(u.eeRate)} × ${eur(u.base)} × 12`, r.parts.ee)}</table>` : ''}${sources(s.region === 'sh' ? 'shBase' : 'bjBase', 'si')}`;
      },
      hf: r => {
        const u = r && r.u;
        return `<h4>${t('comp.hf')}</h4><p>${t('tip.hf', eur(c.hfLo), eur(c.hfHi))}</p>${u ? `<table>
          ${row(t('tip.hfBase'), u.hfBase)}
          ${row(t('bd.hfEe'), u.hfEe)}
          ${row(t('bd.hfEr'), u.hfEr)}
          ${tot(t('tip.hfTotal'), r.parts.hf)}</table>` : ''}<p class="m">${t('tip.hfM')}</p>${sources('bjHf')}`;
      },
      taxable: r => {
        const u = r && r.u;
        return `<h4>${t('bd.taxableCn')}</h4><p>${t('tip.taxable')}</p>${u ? `<table>
          ${row(u.separate ? t('tip.grossNoBonus') : t('bd.gross'), u.separate ? r.G - u.bonus : r.G)}
          ${row('− ' + t('tip.basic'), P.basic)}
          ${row('− ' + t('comp.ee'), r.parts.ee)}
          ${row('− ' + t('bd.hfEe'), u.hfEe)}
          ${row('− ' + t('tip.special'), u.special)}
          ${tot(t('bd.taxableCn'), u.taxable)}</table>` : ''}${sources('ded')}`;
      },
      ir: r => {
        const u = r && r.u;
        return `<h4>${t('comp.ir')}</h4><p>${t('tip.ir')}</p>${u && u.bonus > 0 ? `<table>
          ${row(t('tip.irMerged'), u.merged)}
          ${row(t('tip.irSep', eur(u.bonus)), u.sepMain + u.sepBonus)}
          ${tot(u.separate ? t('tip.irPickSep') : t('tip.irPickMerged'), r.parts.ir - u.given)}</table>` : ''}${givenNote(u)}${sources('iit', 'ded')}`;
      },
      vat: r => `<h4>${t('tip.vatH')}</h4>
        <p>${t('tip.vat1', vr(s.vatRate) + '%', eur(1000), eur(1000 + s.vatRate * 10), eur(s.vatRate * 10))}</p>
        <p>${t('tip.vat2', vr(s.vatRate), vr(100 + s.vatRate), pct(x.vatShare(), 2))}</p>
        ${r ? `<p>${t('tip.vat3', eur(r.net), pct(x.vatShare(), 2), eur(r.parts.vat))}</p>` : ''}
        <p class="m">${t('tip.vatM')}</p>${sources('vat')}`,
      net: r => `<h4>${t('bd.net')}</h4><p>${t('tip.net', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('yourNetPay')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? t('tip.yoursCalc', eur(r.net - r.parts.vat), pct((r.net - r.parts.vat) / r.cost)) : ''}</p>`,
    };
    const freelanceTips = {
      cost: () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`,
      gross: () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`,
      reg: () => `<h4>${t('region')}</h4><p>${t('f.tip.reg')}</p>${sources('bjBase', 'shBase', 'shMed')}`,
      sf: r => `<h4>${t('comp.sf')}</h4><p>${t('f.tip.sf', eur(c.lo), s.region === 'sh')}</p>${r ? `<table>
          ${row(`${pc(c.fl.rate)} × ${eur(c.lo)} × 12`, c.fl.rate * c.lo * 12)}
          ${c.fl.flat ? row(`${eur2(c.fl.flat)} × 12`, c.fl.flat * 12) : ''}
          ${tot(t('comp.sf'), r.parts.sf)}</table>` : ''}<p class="m">${t('f.tip.sfM')}</p>${sources(...(s.region === 'sh' ? ['shBase', 'shMed'] : ['bjBase']))}`,
      costs: r => `<h4>${t('bd.costs')}</h4><p>${t('f.tip.costs')}</p>${r ? `<table>${tot(`${pc(P.labourCosts)} × ${eur(r.G)}`, r.u.costs)}</table>` : ''}${sources('law')}`,
      taxable: r => `<h4>${t('bd.taxableCn')}</h4><p>${t('f.tip.taxable', s.fl)}</p>${r ? `<table>
          ${row(t('f.basis.gross'), r.G)}
          ${s.fl === 'gt' ? '' : row('− ' + t('bd.costs'), r.u.costs)}
          ${row('− ' + t('tip.basic'), P.basic)}
          ${row('− ' + t('comp.sf'), r.parts.sf)}
          ${row('− ' + t('tip.special'), r.u.special)}
          ${tot(t('bd.taxableCn'), r.u.taxable)}</table>` : ''}${sources(...(s.fl === 'gt' ? ['rules'] : ['law', 'ded']))}`,
      ir: r => `<h4>${t('comp.ir')}</h4><p>${t('f.tip.ir', s.fl, eur(P.bizHalf))}</p>${r && s.fl === 'gt' ? `<table>
          ${row(t('tip.bizFull'), r.u.full)}
          ${row('− ' + t('tip.bizHalf'), r.u.half)}
          ${tot(t('comp.ir'), r.u.tax)}</table>` : ''}${r ? givenNote(r.u) : ''}${sources(...(s.fl === 'gt' ? ['iit', 'half'] : ['iit', 'law']))}`,
      net: r => `<h4>${t('f.yourNetSalary')}</h4><p>${t('f.tip.net')}${r ? ` <b>${eur(r.net)}</b>` : ''}</p>`,
      yours: r => `<h4>${t('tip.yoursH')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? ` <b>${eur(r.net - r.parts.vat)}</b> (${pct((r.net - r.parts.vat) / r.cost)})` : ''}</p>`,
    };
    return { tipBuilders, ministerTips: {}, freelanceTips };
  }

  function breakdown(r) {
    const p = r.parts, u = r.u;
    const given = u.given > 0.5 && { op: '', k: 'ir', label: t('bd.given'), v: u.given, cls: 'sub' };
    if (r.regime === 'freelance') return [
      { op: '', k: 'gross', label: t('f.basis.gross'), v: r.G },
      { op: '−', k: 'sf', label: t('comp.sf'), v: p.sf, tax: p.sf },
      u.kind === 'labour' && { op: '', k: 'costs', label: t('bd.costs'), v: u.costs, cls: 'sub' },
      { op: '', k: 'taxable', label: t('bd.taxableCn'), v: u.taxable, cls: 'sub' },
      { op: '−', k: 'ir', label: t('comp.ir'), v: p.ir, tax: p.ir },
      given,
      { op: '=', k: 'net', label: t('f.yourNetSalary'), v: r.net, cls: 'tot' },
    ].filter(Boolean);
    return [
      { op: '', k: 'gross', label: t('bd.gross'), v: r.G },
      { op: '+', k: 'er', label: t('comp.er'), v: p.er, tax: p.er, cls: 'sub' },
      { op: '+', k: 'hf', label: t('bd.hfEr'), v: u.hfEr, cls: 'sub' },
      { op: '=', k: 'cost', label: t('bd.cost'), v: r.cost, cls: 'tot' },
      { op: '', k: 'gross', label: t('bd.gross'), v: r.G },
      { op: '−', k: 'ee', label: t('comp.ee'), v: p.ee, tax: p.ee },
      { op: '−', k: 'hf', label: t('bd.hfEe'), v: u.hfEe },
      { op: '', k: 'taxable', label: t('bd.taxableCn'), v: u.taxable, cls: 'sub' },
      { op: '−', k: 'ir', label: t('comp.ir'), v: p.ir, tax: p.ir },
      given,
      { op: '=', k: 'net', label: t('bd.net'), v: r.net, cls: 'tot' },
    ].filter(Boolean);
  }

  function zones(x) {
    const s = x.s, c = CITY[s.region] || CITY.bj, fl = s.regime === 'freelance' ? s.fl : '', months = x.months(), f = 12 / months;
    const at = m => compute(m * months, s, x.env());
    // Where your taxable income passes a bracket limit, seen just above it.
    const edge = (k, limit, ...args) => {
      const m = x.firstMonthly(v => at(v).u.taxable > limit + 1, 0, 3e5);
      return m && { k, kind: 'step', band: [m, m], args: [eur(limit), ...args] };
    };
    const B = P.brackets, Z = P.biz;
    if (fl) {
      const full = (c.lo * c.fl.rate + c.fl.flat);
      const social = { k: 'sfMin', kind: 'trap', band: [0, full], args: [eur(full)] };
      return fl === 'gt'
        ? [social, edge('g20', Z[1][0], vr(Z[1][1] * 50), vr(Z[2][1] * 50)), edge('g30', Z[2][0], vr(Z[2][1] * 50), vr(Z[3][1] * 50)), edge('gHalf', P.bizHalf)]
        : [social, edge('b10', B[0][0]), edge('b20', B[1][0]), edge('b45', B[5][0])];
    }
    // Crossing one of these limits with a bonus taxed apart moves the whole bonus to a higher rate.
    const cliffs = s.factor > 12 ? P.monthly.slice(0, -1).map(([hi], i) => {
      const m = hi * 12 / (s.factor - 12), a = at(m - 1), b = at(m + 1);
      return b.parts.ir - a.parts.ir > 1000 && { k: 'bonus' + (i + 1), kind: 'cliff', band: [m, m], args: [eur(hi * 12)] };
    }) : [];
    const share = (c.lo * (c.ee.pen + c.ee.med + c.ee.unemp) + c.medFlat) / c.minWage;
    return [
      { k: 'floor', kind: 'step', band: [c.lo * f, c.lo * f], args: [eur(c.lo), eur(c.minWage), pct(share, 0)] },
      { k: 'cap', kind: 'relief', band: [c.hi * f, c.hi * f], args: [eur(c.hi)] },
      edge('b10', B[0][0]), edge('b20', B[1][0]), edge('b45', B[5][0]),
      ...cliffs,
    ];
  }

  return {
    GAPS: ['check', 'halfYear', 'inj', 'child', 'rent', 'flBase', 'flVat', 'flAssess', 'flHf', 'leaders', 'cmcc', 'wages', 'notIncl'],
    P, SRC, REF_WAGES, POLITICIANS, ROW_DEFS, COMP_KEYS, COMP_COLORS, BASE_TIP,
    currency: 'CNY', nextStep: 1000,
    regions: REGIONS, sizes: SIZES, minRoles: MIN_ROLES, factors: [12, 13, 14, 15], factorDigits: 0, vatStandard: 13,
    features: { cadre: true },
    communes: false,
    local: { label: 'hfLabel', tip: 'hfRule', digits: 0, step: 1, range: () => [5, 12], notDue: () => false, hideInMinister: false, hideInFreelance: true },
    state: { salary: 12000, factor: 12, minRole: 'pres', cadre: false, commune: '', region: 'bj', local: 12, vatRate: 13, size: 'none' },
    urlFields: { city: ['region', 'str', REGIONS], hf: ['local', 'num'], elder: ['size', 'str', SIZES], rent: ['cadre', 'bool'], role: ['minRole', 'str', MIN_ROLES] },
    minSalary: role => GOV[role],
    env,
    compute,
    own: (p, plain, env) => ({ net: compute(p.lo, plain, env).net, allow: 0 }),
    polNote: () => 'polNote.stat',
    polTipNote: p => 'polTipNote.' + (p.role || p.key),
    polSrc: p => t('src.pol.' + (p.role || p.key)),
    polNoteLink: 'leaderPay',
    refKeys: ['si', 'hf', 'ded', 'ir', 'bonus', 'fl', 'vat', 'minister', 'notIncl'],
    tips, breakdown, zones,
    freelance: { kinds: ['labour', 'gt'], keepSizes: true, src: { labour: ['law', 'iit', 'bjBase'], gt: ['half', 'rules', 'bjBase'] } },
  };
};
