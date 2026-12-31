// Greek salary rules for income year 2026 (law 5246/2025 scale). Loaded by ../index.html?country=gr.
window.TAX_COUNTRY = ({ t, eur, eur2, num, pct, int, vr, esc, link, sources }) => {
  const INF = Infinity;
  const AGES = ['none', 'u25', 'u30'];
  const MIN_ROLES = ['dep', 'min'];
  const RENTS = ['none', 'low', 'mid', 'high'];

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
    // Monthly amounts. Limits are on the household's yearly income after contributions, before tax.
    child: { scale: { partner: .5, child: .25 }, bands: [[6000, 70], [10000, 42], [15000, 28]] },
    house: { per: 35, max: 210, limit: 3500, limitMax: 21000 },
    gmi: { first: 216, adult: 108, child: 54, max: 972, counted: .8, floor: 10 },
    refund: { max: 800, perKid: 50, single: 25000, couple: 35000, lone: 39000, kid: 5000 },
    // Our own guess of a rent for 1 to 4 people, then per extra person.
    rent: { size: [400, 450, 500, 600, 50], level: { none: 0, low: .7, mid: 1, high: 1.4 } },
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
    house: 'https://opeka.gr/stegasi/epidoma-stegasis/',
    child: 'https://www.odigostoupoliti.eu/opeka-anoigei-aitisi-a21-gia-to-epidoma-paidiou-2026-pote-plironetai-dosi/',
    childScale: 'https://oecd.org/content/dam/oecd/en/topics/policy-sub-issues/incomes-support-redistribution-and-work-incentives/TaxBEN-Greece-latest.pdf',
    refund: 'https://www.taxheaven.gr/news/73744/epistrofh-enoikioy-ta-nea-eisodhmatika-krithria',
    gmi: 'https://oecd.org/content/dam/oecd/en/topics/policy-sub-issues/incomes-support-redistribution-and-work-incentives/TaxBEN-Greece-latest.pdf',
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

  function rentFor(people, level) {
    const z = P.rent;
    return z.level[level] * (z.size[Math.min(people, 4) - 1] + Math.max(0, people - 4) * z.size[4]);
  }

  // F: the household's yearly income after contributions. paid: the part of it that was really earned.
  function benefits(F, paid, couple, kids, level) {
    const lone = !couple && kids > 0 ? 1 : 0, people = (couple ? 2 : 1) + kids, c = P.child, h = P.house, g = P.gmi, f = P.refund;
    // A lone parent's first child counts as an adult.
    const units = people + lone, scale = 1 + (couple ? c.scale.partner : 0) + c.scale.child * (kids + lone);
    const band = c.bands.find(b => F / scale <= b[0]), child = band ? band[1] * (kids + Math.max(0, kids - 2)) : 0;
    const rent = rentFor(people, level), houseLimit = Math.min(h.limitMax, h.limit * (units + 1));
    const house = F <= houseLimit ? Math.min(rent, h.max, h.per * (units + 1)) : 0;
    const gap = Math.min(g.max, g.first + g.adult * (couple ? 1 : lone) + g.child * (kids - lone)) - g.counted * paid / 12 - child;
    const gmi = gap >= g.floor ? gap : 0;
    const refundLimit = couple ? f.couple + f.kid * kids : lone ? f.lone + f.kid * (kids - 1) : f.single;
    const refund = F <= refundLimit ? Math.min(rent, f.max + f.perKid * kids) : 0;
    return { F, scale, child, house, gmi, refund, rent, houseLimit, refundLimit, total: 12 * (child + house + gmi) + refund };
  }

  // What a household without any pay would get isn't counted as something your job takes away.
  function benefitShare(u, paid, s, env) {
    if (!s.pa || s.regime === 'minister') return { ben: 0, on: null, wo: null };
    const couple = s.household === 'joint', p = couple ? env.partner.T : 0;
    const on = benefits(u.T + p, paid + p, couple, s.children, s.rent), wo = p > 0 ? benefits(p, p, couple, s.children, s.rent) : null;
    return { ben: on.total - (wo ? wo.total : 0), on, wo };
  }

  // Fixed contributions, then the scale without the employee tax cut, on the real profit or the legal minimum.
  function computeFreelance(G, s, env) {
    const sf = Math.min(G, SELF_YEAR), profit = G - sf, deemed = deemedFor(s);
    const T = Math.max(profit, deemed), br = scaleFor(s.children, s.region), scale = onScale(T, br);
    const tax = Math.min(scale, profit), b = benefitShare({ T }, profit, s, env), net = profit - tax + b.ben, vatShare = s.vatRate / (100 + s.vatRate);
    return { G, cost: G, net, b, vatShare, regime: 'freelance', u: { G, m: G / 12, profit, deemed, T, br, scale, red: 0, tax },
      parts: { er: 0, ee: 0, sf, ir: tax, ben: -b.ben, vat: s.vat ? Math.max(0, net) * vatShare : 0 } };
  }

  function compute(G, s, env) {
    if (s.regime === 'freelance') return computeFreelance(G, s, env);
    const u = person(G, s.factor, s.children, s.region);
    const b = benefitShare(u, u.T, s, env), net = G - u.ee - u.tax + b.ben;
    const vatShare = s.vatRate / (100 + s.vatRate);
    const vat = s.vat ? Math.max(0, net) * vatShare : 0;
    return { G, cost: G + u.er, net, u, b, vatShare, parts: { er: u.er, ee: u.ee, sf: 0, ir: u.tax, ben: -b.ben, vat } };
  }

  const COMP_KEYS = ['er', 'ee', 'sf', 'ir', 'ben', 'vat'];
  const COMP_COLORS = { er: 'var(--k-er)', ee: 'var(--k-ee)', sf: 'var(--k-ee)', ir: 'var(--k-ir)', ben: 'var(--k-pa)', vat: 'var(--k-vat)' };
  const ROW_DEFS = [
    { key: 'full', color: 'var(--c-full)', set: ['er', 'ee', 'sf', 'ir', 'ben', 'vat'], base: 'cost' },
    { key: 'work', color: 'var(--c-work)', set: ['er', 'ee', 'sf', 'ir', 'ben'], base: 'cost' },
    { key: 'employee', color: 'var(--c-emp)', set: ['ee', 'ir', 'ben'], base: 'G' },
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
      paToggle: () => `<h4>${t('comp.ben')}</h4><p>${t('tip.paToggle')}</p>${sources('child', 'house', 'refund', 'gmi')}`,
      rent: () => `<h4>${t('rentLevel')}</h4><p>${t('tip.rent', eur(rentFor((s.household === 'joint' ? 2 : 1) + s.children, s.rent)), s.rent === 'none')}</p>${sources('house', 'refund')}`,
      ben: r => {
        const b = r && r.b, on = b && b.on;
        return `<h4>${t('comp.ben')}</h4><p>${t('tip.ben')}</p>${on ? `<table>
          ${row(t('tip.benIncome'), on.F)}
          ${['child', 'house', 'gmi'].filter(k => on[k] > .5).map(k => row('+ ' + t('ben.' + k), 12 * on[k])).join('')}
          ${on.refund ? row('+ ' + t('ben.refund'), on.refund) : ''}
          ${tot(t('tip.benHome'), on.total)}
          ${b.wo ? row('− ' + t('tip.benWithout'), -b.wo.total) + tot(t('tip.benYours'), b.ben) : ''}</table>` : ''}<p class="m">${t('tip.benM')}</p>${sources('child', 'childScale', 'house', 'refund', 'gmi')}`;
      },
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
    const ben = Math.abs(p.ben) > .5 ? [{ op: p.ben < 0 ? '+' : '−', k: 'ben', label: t('comp.ben'), v: Math.abs(p.ben), tax: p.ben }] : [];
    if (r.regime === 'freelance') return [
      { op: '', k: 'gross', label: t('f.basis.gross'), v: r.G },
      { op: '−', k: 'sf', label: t('comp.sf'), v: p.sf, tax: p.sf },
      { op: '=', k: 'profit', label: t('bd.profit'), v: r.u.profit, cls: 'sub' },
      { op: '', k: 'taxable', label: t(r.u.T > r.u.profit ? 'bd.deemed' : 'bd.taxableGr'), v: r.u.T, cls: 'sub' },
      { op: '−', k: 'ir', label: t('comp.ir'), v: p.ir, tax: p.ir },
      ...ben,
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
      ...ben,
      { op: '=', k: 'net', label: t('bd.net'), v: r.net, cls: 'tot' },
    ];
  }

  function zones(x) {
    const s = x.s, yr = x.months(), kids = s.children, fl = s.regime === 'freelance', br = scaleFor(kids, s.region);
    // Monthly pay or turnover that gives a taxable income of T.
    const cap = P.ceil * s.factor, at = T => (fl ? T + SELF_YEAR : T <= cap * (1 - P.ee) ? T / (1 - P.ee) : T + P.ee * cap) / yr;
    const env = x.env(), run = m => compute(m * yr, s, env);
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
    if (s.pa) list.push(...benefitZones(x, run));
    return list;
  }

  // One zone per income limit the household passes as your pay rises.
  function benefitZones(x, run) {
    const s = x.s, kids = s.children, on = m => run(m).b.on, first = on(.01), out = [], two = s.household === 'joint' && s.partnerGross > 0;
    const past = F => first.F > F ? null : x.firstMonthly(m => on(m).F > F);
    // The pay where you are back at the net pay you had just before the limit.
    const back = m => { const kept = run(m - .1).net; let v = m; while (v < 3 * m && run(v += 5).net < kept); return x.fmtM(v, 10) + x.perUnit(); };
    const push = (k, F, ...args) => { const m = past(F); if (m > 1) out.push({ k, kind: 'cliff', band: [m, m], args: [eur(F), two, back(m), ...args] }); };
    if (first.gmi) { const end = x.firstMonthly(m => !on(m).gmi); out.push({ k: 'topup', kind: 'trap', band: [0, end], args: [pct(P.gmi.counted, 0), kids > 0, s.regime === 'freelance'] }); }
    const { bands } = P.child, share = kids + Math.max(0, kids - 2), limits = bands.map(b => b[0] * first.scale);
    const drop = i => (bands[i][1] - (bands[i + 1] ? bands[i + 1][1] : 0)) * share;
    const same = kids ? limits.indexOf(first.houseLimit) : -1;
    if (first.house) push('house', first.houseLimit, eur(first.house), same < 0 ? null : eur(drop(same)));
    if (kids) limits.forEach((F, i) => { if (!(first.house && i === same)) push('child' + (i + 1), F, eur(bands[i][1] * share), eur(bands[i][1] * share - drop(i))); });
    if (first.refund) push('refund', first.refundLimit, eur(first.refund));
    return out;
  }

  // Social benefits a month on 1 January 2027, for the compare page and the map: see `social` in add_country.md.
  const SOCIAL = {
    minIncome: { name: 'Ελάχιστο Εγγυημένο Εισόδημα (guaranteed minimum income)', single: P.gmi.first, couple: 324, couple2: 432, housing: 'separate', housingSingle: 70, from: '2026-11', src: ['https://taxrevenue.gr/elaxisto-engyimeno-eisodima-dekemvrios-2026/', 'https://opeka.gr/stegasi/epidoma-stegasis/', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'] },
    unemployment: { name: 'τακτική επιδότηση ανεργίας', rate: 37, base: 'flat', rateLater: null, laterFrom: null, min: 282.5, max: 565, atMedian: 565, months: 12, needMonths: 8, needWithin: 24, from: '2026-04', src: ['https://www.dypa.gov.gr/anergia-kai-paroxes-asfalishs-misthwtwn', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en', 'https://www.epiruspost.gr/neo-epidoma-anergias-2027-oi-allages-se-po/'] },
    child: { name: 'επίδομα παιδιού (A21)', one: 28, two: 84, tested: true, until: 18, from: '2026-01', src: ['https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'] },
    leave: { motherWeeks: 25.7, motherPay: 87, fatherWeeks: 2.8, fatherPay: 100, sharedWeeks: 47.6, sharedPay: 61, from: '2026-04', src: ['https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en', 'https://www.taxheaven.gr/circulars/54615/19794-14-07-2026'], fatherReserved: 11.5 },
    sick: { pay: 95, waitDays: 0, employerWeeks: 4.3, maxWeeks: 103, from: '2026-01', src: ['https://www.kepea.gr/katavoli-epidomatos-astheneias-apo-ton-oikeio-asfalistiko-forea-me-parallili-ypochreosi-tou-ergodoti-gia-pliromi-tou-misthoy', 'https://www.taxheaven.gr/circulars/51852/egkyklios-e-efka-1-2026', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'] },
    pension: { ageMen: 67, ageWomen: 67, floor: 418.95, minFull: null, from: '2026-01', src: ['https://www.powergame.gr/ikonomia/1255823/opeka-poio-epidoma-afxanetai-sta-418-evro/', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en', 'https://www.odigostoupoliti.eu/ethniki-syntaksi-meta-tin-afksisi-apo-1-ianouariou-2027/', 'https://www.alfavita.gr/oikonomia/573933_horis-ensima-sta-67-poso-anebainei-epidoma-toy-opeka-2027'] },
    health: { kind: 'insurance' },
    // No recent official source confirms these.
    unsure: ['pension.floor', 'child.one'],
  };

  return {
    social: SOCIAL,
    benParts: r => { const f = b => b && { ...b, refund: b.refund / 12 }; return { ben: r.b && r.b.on && [f(r.b.on), f(r.b.wo), 12, { child: t('ben.child'), house: t('ben.house'), gmi: t('ben.gmi'), refund: t('ben.refund') }] }; },
    GAPS: ['next', 'flClass', 'flYears', 'flClients', 'flCosts', 'polPay', 'mpAllow', 'polEfka', 'spouses', 'phase', 'benClaim', 'benYear', 'benRent', 'benGmi', 'benOut', 'wages', 'netCheck', 'notIncl'],
    P, SRC, REF_WAGES, POLITICIANS, ROW_DEFS, COMP_KEYS, COMP_COLORS, BASE_TIP,
    currency: 'EUR', nextStep: 100,
    regions: AGES, sizes: [], rents: RENTS, minRoles: MIN_ROLES, factors: [14, 12], factorDigits: 0, vatStandard: 24,
    benefits: ['ben'],
    features: { pa: true },
    communes: false,
    local: null,
    state: { salary: 1500, factor: 14, minRole: 'min', commune: '', region: 'none', local: 0, vatRate: 24, size: 'all', pa: true, rent: 'mid' },
    urlFields: { age: ['region', 'str', AGES], months: ['factor', 'num', [14, 12]], role: ['minRole', 'str', MIN_ROLES], benefits: ['pa', 'bool'], rent: ['rent', 'str', RENTS] },
    minSalary: role => GOV[role],
    env: s => ({ partner: person(Math.max(0, Number(s.partnerGross) || 0), s.factor, s.children, 'none') }),
    compute,
    own: (p, plain, env) => ({ net: compute(p.lo, plain, env).net, allow: 0 }),
    segLabels: { ben: 'benLost' }, recvLabels: { ben: 'benReceived' },
    polNote: () => 'polNote.stat',
    polTipNote: p => 'polTipNote.' + p.key,
    polSrc: p => t('src.pol.' + p.key),
    polNoteLink: 'govPay',
    refKeys: ['er', 'ee', 'ir', 'kids', 'young', 'red', 'ben', 'vat', 'freelance', 'minister', 'notIncl'],
    tips, breakdown, zones,
    freelance: { kinds: ['ep'], src: { ep: ['self', 'deemed'] } },
  };
};
