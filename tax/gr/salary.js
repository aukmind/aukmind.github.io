// Greek salary rules for income year 2026 (law 5246/2025 scale). Loaded by ../index.html?country=gr.
window.TAX_COUNTRY = ({ t, eur, eur2, num, pct, int, vr, esc, link, sources }) => {
  const INF = Infinity;
  const AGES = ['none', 'u25', 'u30'];
  const MIN_ROLES = ['dep', 'min'];

  const MIN_WAGE = 920;

  const P = {
    ee: .1337, er: .2179,
    // EFKA ceiling per payment, bonuses included.
    ceil: 7761.94,
    brackets: [[10000, .09], [20000, .20], [30000, .26], [40000, .34], [60000, .39], [INF, .44]],
    red: [777, 900, 1120, 1340, 1580, 1780], redExtra: 220,
    phaseFrom: 12000, phase: .02,
    // Self-employed, cheapest EFKA class: pension, health in cash, health in kind, unemployment, per month.
    self: [185.09, 5.97, 59.71, 10],
    // Minimum income a sole trader is taxed on: the yearly minimum wage, half for a single parent.
    deemed: MIN_WAGE * 14, deemedParent: .5,
  };
  const SELF_YEAR = 12 * P.self.reduce((a, b) => a + b, 0);

  const REF_WAGES = [
    { key: 'min', m: MIN_WAGE, year: 2026, color: '--w-min' },
    { key: 'avg', m: 1516, year: 2025, color: '--w-avg' },
  ];

  // Monthly gross for 2026, paid 12 times a year.
  const MONTHLY = { pres: 11561, pm: 8250, min: 7583, dep: 6741, mp: 5135, gs: 5121 };
  const GOV = Object.fromEntries(Object.entries(MONTHLY).map(([k, v]) => [k, v * 12]));
  const DOC_GOV = 'https://www.zougla.gr/politiki/kardoulas-aftos-einai-o-misthos-ton-kratikon-axiomatouchon-kai-ton-archonton-tis-topikis-aftodioikisis-to-2026/';
  const POLITICIANS = [
    { kind: 'stat', key: 'pres', icon: '🏰', lo: GOV.pres, hi: GOV.pres, url: DOC_GOV },
    { kind: 'stat', key: 'pm', icon: '⭐', lo: GOV.pm, hi: GOV.pm, url: DOC_GOV },
    { kind: 'stat', key: 'min', icon: '💼', lo: GOV.min, hi: GOV.min, url: DOC_GOV },
    { kind: 'stat', key: 'dep', icon: '📎', lo: GOV.dep, hi: GOV.dep, url: DOC_GOV },
    { kind: 'stat', key: 'mp', icon: '🏛️', lo: GOV.mp, hi: GOV.mp, url: DOC_GOV },
    { kind: 'stat', key: 'gs', icon: '🖇️', lo: GOV.gs, hi: GOV.gs, url: DOC_GOV },
  ];

  const SRC = {
    scale: 'https://www.taxheaven.gr/news/75344/klimakes-forologias-2026',
    law: 'https://www.taxheaven.gr/law/5246/2025/arthro/3',
    red: 'https://www.taxheaven.gr/law/4172/2013/arthro/16',
    spouses: 'https://www.taxheaven.gr/circulars/36549/e-2103-2021',
    efka: 'https://taxsummaries.pwc.com/greece/individual/other-taxes',
    ceil: 'https://www.taxheaven.gr/circulars/51983/d-15-d-1865',
    self: 'https://www.taxheaven.gr/circulars/52023/egkyklios-e-efka-6-2026',
    deemed: 'https://www.epixeiro.gr/tax-insurance/article/486665/n-5355-2026-oi-vasikes-forologhikes-allaghes-ghia-epikheiriseis-kai-fisika-prosopa',
    minWage: 'https://www.powergame.gr/asfalisi/1328889/katotatos-misthos-se-efarmogi-i-nea-afxisi-poio-einai-to-katharo-poso/',
    ergani: 'https://www.skai.gr/news/greece/kerameos-espase-to-fragma-ton-1500-eyro-o-mesos-misthos',
    vat: 'https://www.aade.gr/epiheiriseis/forologikes-ypohreoseis/fpa',
    govPay: DOC_GOV,
    govLaw: 'https://www.taxheaven.gr/law/5079/2023/arthro/107',
  };

  // The 2026 scale, adjusted for dependent children and age.
  function scaleFor(kids, age) {
    const b = P.brackets.map(([hi, r]) => [hi, r]);
    if (kids >= 1) b[1][1] = [.18, .16, .09, 0][Math.min(kids, 4) - 1];
    if (kids >= 4) b[0][1] = 0;
    if (kids >= 1) b[2][1] = Math.max(0, [.24, .22, .20, .18][Math.min(kids, 4) - 1] - .02 * Math.max(0, kids - 4));
    if (age === 'u25') b[0][1] = b[1][1] = 0;
    if (age === 'u30') b[1][1] = Math.min(b[1][1], .09);
    return b;
  }
  function onScale(T, br) {
    let tax = 0, lo = 0;
    for (const [hi, r] of br) {
      if (T > lo) tax += (Math.min(T, hi) - lo) * r;
      lo = hi;
    }
    return tax;
  }
  const redBase = kids => kids <= 5 ? P.red[kids] : P.red[5] + (kids - 5) * P.redExtra;
  const redFor = (T, kids) => Math.max(0, redBase(kids) - (kids >= 5 ? 0 : P.phase * Math.max(0, T - P.phaseFrom)));

  function person(G, factor, kids, age) {
    const insured = Math.min(G / factor, P.ceil) * factor;
    const ee = P.ee * insured, er = P.er * insured;
    const T = Math.max(0, G - ee);
    const br = scaleFor(kids, age);
    const scale = onScale(T, br);
    const red = Math.min(scale, redFor(T, kids));
    return { G, m: G / factor, insured, ee, er, T, br, scale, red, tax: scale - red };
  }

  const deemedFor = s => P.deemed * (s.children > 0 && s.household !== 'joint' ? P.deemedParent : 1);

  // Fixed contributions, then the scale without the employee tax cut, on the real profit or the legal minimum.
  function computeFreelance(G, s) {
    const sf = Math.min(G, SELF_YEAR), profit = G - sf, deemed = deemedFor(s);
    const T = Math.max(profit, deemed), br = scaleFor(s.children, s.region), scale = onScale(T, br);
    const tax = Math.min(scale, profit), net = profit - tax, vatShare = s.vatRate / (100 + s.vatRate);
    return { G, cost: G, net, vatShare, regime: 'freelance', u: { G, m: G / 12, profit, deemed, T, br, scale, red: 0, tax },
      parts: { er: 0, ee: 0, sf, ir: tax, vat: s.vat ? net * vatShare : 0 } };
  }

  function compute(G, s) {
    if (s.regime === 'freelance') return computeFreelance(G, s);
    const u = person(G, s.factor, s.children, s.region);
    const net = G - u.ee - u.tax;
    const vatShare = s.vatRate / (100 + s.vatRate);
    const vat = s.vat ? Math.max(0, net) * vatShare : 0;
    return { G, cost: G + u.er, net, u, vatShare, parts: { er: u.er, ee: u.ee, sf: 0, ir: u.tax, vat } };
  }

  const COMP_KEYS = ['er', 'ee', 'sf', 'ir', 'vat'];
  const COMP_COLORS = { er: 'var(--k-er)', ee: 'var(--k-ee)', sf: 'var(--k-ee)', ir: 'var(--k-ir)', vat: 'var(--k-vat)' };
  const ROW_DEFS = [
    { key: 'full', color: 'var(--c-full)', set: ['er', 'ee', 'sf', 'ir', 'vat'], base: 'cost' },
    { key: 'work', color: 'var(--c-work)', set: ['er', 'ee', 'sf', 'ir'], base: 'cost' },
    { key: 'employee', color: 'var(--c-emp)', set: ['ee', 'ir'], base: 'G' },
  ];
  const BASE_TIP = { cost: 'cost', G: 'gross' };

  const pc = r => pct(r, Math.round(r * 1e4) % 100 ? 2 : 0);

  function tips(x) {
    const s = x.s;
    const row = (label, v) => `<tr><td>${label}</td><td>${eur(v)}</td></tr>`;
    const tot = (label, v) => `<tr class="t"><td>${label}</td><td>${eur(v)}</td></tr>`;
    const capNote = r => r && r.u.insured < r.G - .5 ? `<p class="m">${t('tip.capped', eur2(P.ceil))}</p>` : '';
    const scaleRows = r => {
      let lo = 0;
      return r.u.br.map(([hi, rate]) => {
        const part = Math.max(0, Math.min(r.u.T, hi) - lo);
        const out = part > 0 ? row(`${pc(rate)} × ${eur(part)}`, part * rate) : '';
        lo = hi;
        return out;
      }).join('');
    };
    const tipBuilders = {
      ministerRules: () => `<h4>${t('ministerOn')}</h4><p>${t('tip.ministerRules')}</p>${sources('govPay', 'govLaw')}`,
      factor14: () => `<h4>${t('tip.monthsPaid', 14)}</h4><p>${t('tip.f14')}</p>`,
      factor12: () => `<h4>${t('tip.monthsPaid', 12)}</h4><p>${t('tip.f12')}</p>`,
      joint: () => `<h4>${t('tip.jointH')}</h4><p>${t('tip.joint')}</p>${sources('spouses')}`,
      reg: () => `<h4>${t('region')}</h4><p>${t('tip.reg')}</p>${sources('scale')}`,
      gross: r => `<h4>${t('bd.gross')}</h4><p>${r ? t('tip.grossCalc', eur(r.u.m), s.factor, eur(r.G)) : ''} ${t('tip.gross')}</p>`,
      cost: r => {
        if (!r) return `<h4>${t('tip.costH')}</h4><p>${t('tip.costShort')}</p>`;
        return `<h4>${t('bd.cost')}</h4><table>${row(t('bd.gross'), r.G)}${row(t('comp.er'), r.parts.er)}${tot(t('tip.costH'), r.cost)}</table><p class="m">${t('tip.costM')}</p>`;
      },
      er: r => `<h4>${t('comp.er')}</h4><p>${t('tip.er', eur2(P.ceil))}</p>${r ? `<table>${tot(`${pct(P.er, 2)} × ${eur(r.u.insured)}`, r.u.er)}</table>` : ''}${capNote(r)}${sources('efka', 'ceil')}`,
      ee: r => `<h4>${t('comp.ee')}</h4><p>${t('tip.ee', eur2(P.ceil))}</p>${r ? `<table>${tot(`${pct(P.ee, 2)} × ${eur(r.u.insured)}`, r.u.ee)}</table>` : ''}${capNote(r)}${sources('efka', 'ceil')}`,
      taxable: r => `<h4>${t('bd.taxableGr')}</h4><p>${t('tip.taxable', r ? ` = <b>${eur(r.u.T)}</b>` : '')}</p>`,
      scale: r => `<h4>${t('bd.scale')}</h4><p>${t('tip.scale')}</p>${r ? `<table>${scaleRows(r)}${tot(t('bd.scale'), r.u.scale)}</table>` : ''}${sources('scale')}`,
      red: r => `<h4>${t('bd.red')}</h4><p>${t('tip.red')}</p>${r ? `<table>
          ${row(t('tip.redBase', s.children), redBase(s.children))}
          ${s.children < 5 && r.u.T > P.phaseFrom ? row(t('tip.redPhase', eur(r.u.T - P.phaseFrom)), -Math.min(redBase(s.children), P.phase * (r.u.T - P.phaseFrom))) : ''}
          ${tot(t('tip.redUsed'), r.u.red)}</table>` : ''}${sources('red')}`,
      ir: r => `<h4>${t('comp.ir')}</h4><p>${t('tip.ir')}</p>${r ? `<table>${row(t('bd.scale'), r.u.scale)}${row('− ' + t('bd.red'), -r.u.red)}${tot(t('comp.ir'), r.u.tax)}</table>` : ''}${sources('scale', 'red')}`,
      vat: r => `<h4>${t('tip.vatH')}</h4>
        <p>${t('tip.vat1', vr(s.vatRate) + '%', eur(1000), eur(1000 + s.vatRate * 10), eur(s.vatRate * 10))}</p>
        <p>${t('tip.vat2', vr(s.vatRate), vr(100 + s.vatRate), pct(x.vatShare(), 2))}</p>
        ${r ? `<p>${t('tip.vat3', eur(r.net), pct(x.vatShare(), 2), eur(r.parts.vat))}</p>` : ''}
        <p class="m">${t('tip.vatM')}</p>${sources('vat')}`,
      net: r => `<h4>${t('bd.net')}</h4><p>${t('tip.net', r ? t('tip.netCalc', eur(r.net), eur(r.net / s.factor)) : '')}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('yourNetPay')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? t('tip.yoursCalc', eur(r.net - r.parts.vat), pct((r.net - r.parts.vat) / r.cost)) : ''}</p>`,
    };
    const forced = r => r && r.u.T > r.u.profit;
    const freelanceTips = {
      cost: () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`,
      gross: () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`,
      sf: r => `<h4>${t('comp.sf')}</h4><p>${t('tip.sf', eur2(SELF_YEAR / 12))}</p><table>
          ${row(t('tip.sfPension'), P.self[0] * 12)}${row(t('tip.sfHealth'), (P.self[1] + P.self[2]) * 12)}${row(t('tip.sfJob'), P.self[3] * 12)}${tot(t('comp.sf'), SELF_YEAR)}</table>${r && r.parts.sf < SELF_YEAR - .5 ? `<p class="m">${t('tip.sfShort')}</p>` : ''}${sources('self')}`,
      profit: r => `<h4>${t('bd.profit')}</h4><p>${t('tip.profit')}</p>${r ? `<table>${row(t('f.basis.gross'), r.G)}${row('− ' + t('comp.sf'), -r.parts.sf)}${tot(t('bd.profit'), r.u.profit)}</table>` : ''}`,
      taxable: r => `<h4>${t('bd.taxableGr')}</h4><p>${t('tip.deemed', eur(P.deemed), eur(MIN_WAGE), eur(P.deemed * P.deemedParent))}</p>${r ? `<table>${row(t('bd.profit'), r.u.profit)}${row(t('tip.deemedMin'), r.u.deemed)}${tot(t('bd.taxableGr'), r.u.T)}</table>` : ''}${sources('deemed', 'scale')}`,
      ir: r => `<h4>${t('comp.ir')}</h4><p>${t('tip.irFl')}</p>${forced(r) ? `<p>${t('tip.irForced', eur(r.u.profit), eur(r.u.T))}</p>` : ''}${r ? `<table>${scaleRows(r)}${tot(t('comp.ir'), r.u.tax)}</table>` : ''}${sources('scale')}`,
      net: r => `<h4>${t('f.yourNetSalary')}</h4><p>${t('tip.netFl', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('f.yourNetPay')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? ` <b>${eur(r.net - r.parts.vat)}</b> (${pct((r.net - r.parts.vat) / r.cost)})` : ''}</p>`,
    };
    return { tipBuilders, ministerTips: {}, freelanceTips };
  }

  function breakdown(r) {
    const p = r.parts;
    if (r.regime === 'freelance') return [
      { op: '', k: 'gross', label: t('f.basis.gross'), v: r.G },
      { op: '−', k: 'sf', label: t('comp.sf'), v: p.sf, tax: p.sf },
      { op: '=', k: 'profit', label: t('bd.profit'), v: r.u.profit, cls: 'sub' },
      { op: '', k: 'taxable', label: t(r.u.T > r.u.profit ? 'bd.deemed' : 'bd.taxableGr'), v: r.u.T, cls: 'sub' },
      { op: '−', k: 'ir', label: t('comp.ir'), v: p.ir, tax: p.ir },
      { op: '=', k: 'net', label: t('f.yourNetSalary'), v: r.net, cls: 'tot' },
    ];
    return [
      { op: '', k: 'gross', label: t('bd.gross'), v: r.G },
      { op: '+', k: 'er', label: t('comp.er'), v: p.er, tax: p.er, cls: 'sub' },
      { op: '=', k: 'cost', label: t('bd.cost'), v: r.cost, cls: 'tot' },
      { op: '', k: 'gross', label: t('bd.gross'), v: r.G },
      { op: '−', k: 'ee', label: t('comp.ee'), v: p.ee, tax: p.ee },
      { op: '', k: 'taxable', label: t('bd.taxableGr'), v: r.u.T, cls: 'sub' },
      { op: '', k: 'scale', label: t('bd.scale'), v: r.u.scale, cls: 'sub' },
      { op: '', k: 'red', label: t('bd.red'), v: -r.u.red, cls: 'sub' },
      { op: '−', k: 'ir', label: t('comp.ir'), v: p.ir, tax: p.ir },
      { op: '=', k: 'net', label: t('bd.net'), v: r.net, cls: 'tot' },
    ];
  }

  function zones(x) {
    const s = x.s, yr = x.months(), kids = s.children, fl = s.regime === 'freelance', br = scaleFor(kids, s.region);
    // Monthly pay or turnover that gives a taxable income of T.
    const cap = P.ceil * s.factor, at = T => (fl ? T + SELF_YEAR : T <= cap * (1 - P.ee) ? T / (1 - P.ee) : T + P.ee * cap) / yr;
    const list = [], step = (k, T, ...args) => list.push({ k, kind: 'step', band: [at(T), at(T)], args });
    let start;
    if (fl) {
      const deemed = deemedFor(s), tax = onScale(deemed, br), none = (SELF_YEAR + tax) / yr;
      list.push({ k: 'fixed', kind: 'trap', band: [0, none], args: [eur2(SELF_YEAR / 12), tax > 0 ? eur(tax) : null, eur(deemed)] });
      start = tax > 0 ? deemed : 0;
      if (tax > 0) step('deemed', deemed, eur(deemed), eur(MIN_WAGE), deemed < P.deemed);
    } else {
      start = 0;
      while (onScale(start, br) - redFor(start, kids) < .5) start += 1;
      step('taxStart', start, eur(start), eur(redBase(kids)), kids < 5 ? eur(P.phaseFrom) : null, kids < 5 ? eur(P.phaseFrom + redBase(kids) / P.phase) : null, start < P.deemed * (1 - P.ee), pc(br.find(b => start < b[0])[1]));
    }
    for (const [i, k] of [[1, 'b10'], [2, 'b20'], [3, 'b30'], [4, 'b40'], [5, 'b60']]) {
      const lim = br[i - 1][0];
      if (br[i][1] - br[i - 1][1] >= .03 && lim >= start && (at(lim) - at(start) >= 100 || fl)) step(k, lim, eur(lim), pc(br[i - 1][1]), pc(br[i][1]), fl);
    }
    if (!fl) list.push({ k: 'ceiling', kind: 'relief', band: [cap / yr, cap / yr], args: [eur2(P.ceil), pct(P.er + P.ee, 2)] });
    return list;
  }

  return {
    GAPS: ['next', 'flClass', 'flYears', 'flClients', 'flCosts', 'polPay', 'mpAllow', 'polEfka', 'spouses', 'phase', 'wages', 'netCheck', 'notIncl'],
    P, SRC, REF_WAGES, POLITICIANS, ROW_DEFS, COMP_KEYS, COMP_COLORS, BASE_TIP,
    currency: 'EUR', nextStep: 100,
    regions: AGES, sizes: [], minRoles: MIN_ROLES, factors: [14, 12], factorDigits: 0, vatStandard: 24,
    features: {},
    communes: false,
    local: null,
    state: { salary: 1500, factor: 14, minRole: 'min', commune: '', region: 'none', local: 0, vatRate: 24, size: 'all' },
    urlFields: { age: ['region', 'str', AGES], months: ['factor', 'num', [14, 12]], role: ['minRole', 'str', MIN_ROLES] },
    minSalary: role => GOV[role],
    env: () => ({}),
    compute,
    own: (p, plain, env) => ({ net: compute(p.lo, plain, env).net, allow: 0 }),
    polNote: () => 'polNote.stat',
    polTipNote: p => 'polTipNote.' + p.key,
    polSrc: p => t('src.pol.' + p.key),
    polNoteLink: 'govPay',
    refKeys: ['er', 'ee', 'ir', 'kids', 'young', 'red', 'vat', 'freelance', 'minister', 'notIncl'],
    tips, breakdown, zones,
    freelance: { kinds: ['ep'], src: { ep: ['self', 'deemed'] } },
  };
};
