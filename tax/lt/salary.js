// Lithuanian salary rules for income year 2026. Loaded by ../index.html?country=lt.
window.TAX_COUNTRY = ({ t, eur, eur2, num, pct, int, vr, esc, link, sources }) => {
  const INF = Infinity;
  const PILLARS = ['none', 'p3'];
  const RENTS = ['none', 'low', 'high'];
  const CONTRACTS = ['open', 'fixed'];
  const MIN_ROLES = ['mp', 'min', 'pm', 'pres'];

  const MMA = 1153;
  const VDU = 2312.15;
  // State supported income, the base of most benefits.
  const VRP = 233;
  const P = {
    npdMax: 747, npdTaper: .49,
    vsd: .1252, psd: .0698, p2: .03,
    // VSD and the employer's share stop at 60 VDU a year; PSD doesn't.
    cap: 60 * VDU,
    er: { open: .0177, fixed: .0249 },
    brackets: [[36 * VDU, .20], [60 * VDU, .25], [INF, .32]],
    // Certificate activity: flat 30% costs, contributions on 90% of profit up to 43 VDU, tax credit fading between the two limits.
    fl: { costs: .30, base: .90, cap: 43 * VDU, credit: .15, from: 20000, to: 42500, fade: 2 / 300000 },
    // Extra child benefit per child a month; income limit per person; part of the pay that isn't counted.
    fam: { extra: 1.03 * 74, limit: 2 * VRP, skip: { single: .35, joint: .25 } },
    // Social benefit: income limit per person and the share of the gap paid for the 1st, 2nd and next people.
    social: { limit: 1.1 * VRP, share: [1, .9, .7] },
    // Rent help per month outside and inside the big cities: yearly limit on counted income (1, 2 or 3 people, then per person), assumed rent for 1 to 4 people then per extra one.
    rent: {
      share: .7, limit: { low: [51 * VRP, 106 * VRP, 31 * VRP], high: [62 * VRP, 122 * VRP, 35 * VRP] },
      rent: { low: [300, 360, 420, 480, 50], high: [450, 525, 600, 700, 75] },
    },
  };

  const REF_WAGES = [
    { key: 'min', m: MMA, year: 2026, color: '--w-min' },
    { key: 'med', m: 1934, year: 2025, color: '--w-med' },
    { key: 'avg', m: 2628, year: 2026, color: '--w-avg' },
  ];

  // Base amount × the coefficient set by the Law on the Remuneration of State Politicians.
  const BASE = 1798;
  const MONTHLY = { pres: 5.8, pm: 4.9, min: 4.3, mp: 3.5 };
  const GOV = Object.fromEntries(Object.entries(MONTHLY).map(([k, c]) => [k, Math.round(c * BASE) * 12]));
  const DOC_PAY = 'https://e-seimas.lrs.lt/rs/legalact/TAD/b68715e2010311eebc0bd16e3a4d3b97/';
  const POLITICIANS = [
    { kind: 'stat', key: 'pres', icon: '⭐', lo: GOV.pres, hi: GOV.pres, url: 'https://e-seimas.lrs.lt/rs/actualedition/TAIS.5913/zxfBNXBpiF/' },
    { kind: 'stat', key: 'pm', icon: '🏛️', lo: GOV.pm, hi: GOV.pm, url: DOC_PAY },
    { kind: 'stat', key: 'min', icon: '💼', lo: GOV.min, hi: GOV.min, url: DOC_PAY },
    { kind: 'stat', key: 'mp', icon: '📎', lo: GOV.mp, hi: GOV.mp, url: DOC_PAY },
  ];

  const DOC_VMI = 'https://www.vmi.lt/evmi/documents/20142/391071/Mokes%C4%8Di%C5%B3+%C4%AFstatymo+pakeitimai+nuo+2026-01-01.pdf';
  const SRC = {
    gpm: DOC_VMI,
    npd: 'https://www.infolex.lt/ta/114178',
    rates: 'https://www.vmi.lt/evmi/documents/20142/391008/Nuolatini%C5%B3+Lietuvos+gyventoj%C5%B3+pajam%C5%B3+apmokestinimo+tvarka+nuo+2026-01-01.pdf',
    cap: 'https://www.infolex.lt/ta/54250',
    mma: 'https://lrv.lt/media/viesa/saugykla/2025/10/jp41Tb9CdJQ.pdf',
    fam: 'https://e-seimas.lrs.lt/rs/actualedition/TAIS.5981/eeWvoOXijo/',
    famTest: 'https://e-seimas.lrs.lt/rs/actualedition/TAIS.215633/lWWnobcJkh/',
    rentLaw: 'https://e-seimas.lrs.lt/rs/actualedition/620cd9e0584311e49df480952cc07606/avmvpTxSSX/',
    wages: 'https://www.lrt.lt/en/news-in-english/19/3033152/lithuania-s-average-wage-rises-10-1-year-on-year',
    median: 'https://www.lrt.lt/en/news-in-english/19/2849256/average-monthly-wage-in-lithuania-rises-to-eur1-514-sodra',
    vat: DOC_VMI,
    pay: DOC_PAY,
    next: 'https://www.lrt.lt/naujienos/verslas/4/3152283/2027-metu-biudzetas-kiek-i-rankas-gaus-pensininkas-mokytojas-prezidentas',
  };

  // Yearly NPD for even monthly pay: 12 × (747 − 0.49 × (monthly pay − MMA)).
  const npd = G => Math.max(0, Math.min(12 * P.npdMax, 12 * P.npdMax - P.npdTaper * (G - 12 * MMA)));

  function gpmTax(base) {
    let lo = 0, tax = 0;
    for (const [hi, r] of P.brackets) {
      if (base > lo) tax += (Math.min(base, hi) - lo) * r;
      lo = hi;
    }
    return tax;
  }

  function employee(G) {
    const capped = Math.min(G, P.cap), allowance = Math.min(G, npd(G)), base = G - allowance;
    const vsd = P.vsd * capped, psd = P.psd * G, gpm = gpmTax(base);
    return { capped, allowance, base, vsd, psd, gpm, counted: G - vsd - psd - gpm };
  }

  // Extra child benefit for 1 or 2 children, paid while counted income per person is under the limit. From 3 children it doesn't depend on pay.
  function extraFor(counted, joint, kids) {
    if (kids < 1 || kids > 2) return 0;
    const f = P.fam, perHead = counted * (1 - f.skip[joint ? 'joint' : 'single']) / (kids + (joint ? 2 : 1)) / 12;
    return perHead < f.limit ? 12 * f.extra * kids : 0;
  }

  // Couple: what your pay takes away. Alone: what you receive.
  function family(counted, s, env) {
    if (!s.pa || s.regime === 'minister') return { paid: 0, without: 0, part: 0, joint: false, kids: 0 };
    const joint = s.household === 'joint', kids = Number(s.children) || 0, other = joint ? env.partner.counted : 0;
    const paid = extraFor(counted + other, joint, kids), without = joint ? extraFor(other, true, kids) : 0;
    return { paid, without, part: without - paid, joint, kids };
  }

  // Monthly social benefit and rent help for a household with this yearly income after tax.
  function benefits(net, s, able = true) {
    const joint = s.household === 'joint', kids = Number(s.children) || 0, n = kids + (joint ? 2 : 1), q = P.social, h = P.rent;
    const skip = !kids ? .2 : P.fam.skip[joint ? 'joint' : 'single'] + (kids > 2 ? .05 : 0);
    const counted = net * (1 - skip), perHead = counted / n / 12;
    const weight = q.share[0] + (n > 1 ? q.share[1] : 0) + Math.max(0, n - 2) * q.share[2];
    const social = able ? Math.max(0, q.limit - perHead) * weight : 0;
    let rent = 0, limit = 0, help = 0;
    if (h.limit[s.rent]) {
      const list = h.rent[s.rent], [one, few, each] = h.limit[s.rent];
      rent = list[Math.min(n, 4) - 1] + Math.max(0, n - 4) * list[4];
      limit = n === 1 ? one : n < 4 ? few : each * n;
      if (counted <= limit && net / 12 >= rent) help = Math.min(h.share * rent, VRP * (n === 1 ? 1 : 1 + .2 * n));
    }
    return { n, skip, counted, perHead, taken: (1 - skip) * weight / n, social, rent, limit, help, total: social + help };
  }

  // Help for a household without any pay isn't counted as something your job takes away. A freelancer has to earn the minimum wage to get the social benefit.
  function benefitShare(net, s, env, able) {
    if (!s.pa || s.regime === 'minister') return { ben: 0, det: null, wo: null };
    const other = s.household === 'joint' ? env.partner.counted : 0;
    const det = benefits(net + other, s, able), wo = other > 0 ? benefits(other, s) : null;
    return { ben: 12 * (det.total - (wo ? wo.total : 0)), det, wo };
  }

  function computeFreelance(G, s, env) {
    const f = P.fl, costs = f.costs * G, profit = G - costs;
    const capped = Math.min(f.base * profit, f.cap), vsd = P.vsd * capped;
    const psdMin = P.psd * 12 * MMA, psd = Math.max(P.psd * capped, psdMin);
    const sf = Math.min(G, vsd + psd), p2 = s.region === 'p3' ? Math.min(G - sf, P.p2 * capped) : 0;
    const full = gpmTax(profit), share = profit > f.to ? 0 : f.credit - f.fade * Math.max(0, profit - f.from);
    const credit = profit * share, gpm = Math.min(G - sf - p2, full - credit);
    const own = Math.max(0, profit - sf - gpm), fam = family(own, s, env), help = benefitShare(own, s, env, profit >= 12 * MMA);
    const net = G - sf - p2 - gpm - fam.part + help.ben, vatShare = s.vatRate / (100 + s.vatRate);
    return { G, cost: G, net, vatShare, er: 0, regime: 'freelance', fam, help,
      u: { m: G / 12, costs, profit, base: profit, capped, vsd, psd, psdMin, p2, full, credit, gpm },
      parts: { er: 0, sf, ee: 0, p2, ir: gpm, fam: fam.part, ben: -help.ben, vat: s.vat ? Math.max(0, net) * vatShare : 0 } };
  }

  function compute(G, s, env) {
    if (s.regime === 'freelance') return computeFreelance(G, s, env);
    const u = employee(G), { capped, vsd, psd, gpm } = u;
    const p2 = s.region === 'p3' ? P.p2 * capped : 0;
    const erRate = P.er[s.size] || P.er.open;
    // Under the minimum wage the employer pays every contribution on the missing part.
    const gap = Math.max(0, 12 * MMA - G), floor = gap * (erRate + P.vsd + P.psd);
    const er = erRate * capped + floor;
    const fam = family(u.counted, s, env), help = benefitShare(u.counted, s, env);
    Object.assign(u, { m: G / s.factor, p2, erRate, gap, floor });
    const net = G - vsd - psd - p2 - gpm - fam.part + help.ben;
    const vatShare = s.vatRate / (100 + s.vatRate);
    const vat = s.vat ? Math.max(0, net) * vatShare : 0;
    return { G, cost: G + er, net, u, er, vatShare, fam, help,
      parts: { er, sf: 0, ee: vsd + psd, p2, ir: gpm, fam: fam.part, ben: -help.ben, vat } };
  }

  const COMP_KEYS = ['er', 'sf', 'ee', 'p2', 'ir', 'fam', 'ben', 'vat'];
  const COMP_COLORS = { er: 'var(--k-er)', sf: 'var(--k-ee)', ee: 'var(--k-ee)', p2: 'var(--k-com)', ir: 'var(--k-ir)', fam: 'var(--k-reg)', ben: 'var(--k-pa)', vat: 'var(--k-vat)' };
  const ROW_DEFS = [
    { key: 'full', color: 'var(--c-full)', set: ['er', 'sf', 'ee', 'p2', 'ir', 'fam', 'ben', 'vat'], base: 'cost' },
    { key: 'work', color: 'var(--c-work)', set: ['er', 'sf', 'ee', 'p2', 'ir', 'fam', 'ben'], base: 'cost' },
    { key: 'employee', color: 'var(--c-emp)', set: ['ee', 'p2', 'ir', 'fam', 'ben'], base: 'G' },
  ];
  const BASE_TIP = { cost: 'cost', G: 'gross' };

  function tips(x) {
    const s = x.s;
    const row = (label, v) => `<tr><td>${label}</td><td>${eur(v)}</td></tr>`;
    const tot = (label, v) => `<tr class="t"><td>${label}</td><td>${eur(v)}</td></tr>`;
    const tipBuilders = {
      ministerRules: () => `<h4>${t('ministerOn')}</h4><p>${t('tip.ministerRules')}</p>${sources('pay')}`,
      factor12: () => `<h4>${t('tip.monthsPaid', 12)}</h4><p>${t('tip.f12')}</p>`,
      joint: () => `<h4>${t('tip.jointH')}</h4><p>${t('tip.joint')}</p>${sources('fam')}`,
      reg: () => `<h4>${t('region')}</h4><p>${t('tip.reg')}</p>${sources('gpm')}`,
      size: () => `<h4>${t('employerSize')}</h4><p>${t('tip.size')}</p>${sources('rates')}`,
      gross: r => `<h4>${t('bd.gross')}</h4><p>${r ? t('tip.grossCalc', eur(r.u.m), s.factor, eur(r.G)) : ''} ${t('tip.gross')}</p>`,
      cost: r => {
        if (!r) return `<h4>${t('tip.costH')}</h4><p>${t('tip.costShort')}</p>`;
        return `<h4>${t('bd.cost')}</h4><table>${row(t('bd.gross'), r.G)}${row(t('comp.er'), r.parts.er)}${tot(t('tip.costH'), r.cost)}</table><p class="m">${t('tip.costM')}</p>`;
      },
      er: r => `<h4>${t('comp.er')}</h4><p>${t('tip.er')}</p>${r ? `<table>${row(`${pct(r.u.erRate, 2)} × ${eur(r.u.capped)}`, r.u.erRate * r.u.capped)}${r.u.floor > .5 ? row(t('tip.erFloor', pct(r.u.erRate + P.vsd + P.psd, 2), eur(r.u.gap)), r.u.floor) : ''}${tot(t('comp.er'), r.er)}</table>` : ''}${sources('rates', 'cap')}`,
      ee: r => `<h4>${t('comp.ee')}</h4><p>${t('tip.ee', eur(P.cap))}</p>${r ? `<table>
        ${row(`${pct(P.vsd, 2)} × ${eur(r.u.capped)}`, r.u.vsd)}
        ${row(`${pct(P.psd, 2)} × ${eur(r.G)}`, r.u.psd)}
        ${tot(t('comp.ee'), r.parts.ee)}</table>` : ''}${sources('rates', 'cap')}`,
      p2: r => `<h4>${t('comp.p2')}</h4><p>${t('tip.p2')}</p>${r && r.u.p2 ? `<table>${tot(`${pct(P.p2, 0)} × ${eur(r.u.capped)}`, r.u.p2)}</table>` : ''}${sources('rates')}`,
      fam: r => `<h4>${t('comp.fam')}</h4><p>${t('tip.fam', eur2(P.fam.extra), eur(P.fam.limit), pct(P.fam.skip[s.household === 'joint' ? 'joint' : 'single'], 0))}</p>${r && r.fam.kids ? `<table>${r.fam.joint ? row(t('tip.famWithout'), r.fam.without) : ''}${tot(t('tip.famWith'), r.fam.paid)}</table>` : ''}${sources('fam', 'famTest')}`,
      paToggle: () => `<h4>${t('includePa')}</h4><p>${t('tip.paToggle')}</p>${sources('famTest', 'fam', 'rentLaw')}`,
      rent: () => {
        const b = benefits(0, s);
        return `<h4>${t('rentLevel')}</h4><p>${t('tip.rent', b.rent ? eur(b.rent) : '', eur(b.limit / (1 - b.skip) / 12))}</p>${sources('rentLaw')}`;
      },
      ben: r => {
        const d = r && r.help.det, o = d && r.help.wo;
        return `<h4>${t('comp.ben')}</h4><p>${t('tip.ben', eur2(P.social.limit))}</p>${d ? `<table>
          ${row(t('tip.benPerHead', pct(d.skip, 0)), d.perHead)}
          ${row(t('ben.social'), d.social)}${d.rent ? row(t('ben.rent'), d.help) : ''}
          ${tot(t('tip.benMonth'), d.total)}
          ${o && o.total ? row('− ' + t('tip.benWithout'), -o.total) : ''}
          ${tot(t('tip.benYear'), -r.parts.ben)}</table>` : ''}<p class="m">${t('tip.benM')}</p>${sources('famTest', 'rentLaw')}`;
      },
      npd: r => `<h4>${t('bd.npd')}</h4><p>${t('tip.npd', eur(P.npdMax), eur(MMA))}</p>${r ? `<p>−${eur(r.u.allowance)}</p>` : ''}${sources('npd')}`,
      taxable: r => `<h4>${t('bd.taxable')}</h4><p>${t('tip.taxable', r ? ` = <b>${eur(r.u.base)}</b>` : '')}</p>`,
      ir: r => {
        if (!r) return `<h4>${t('comp.ir')}</h4><p>${t('tip.ir', eur(P.brackets[0][0]), eur(P.brackets[1][0]))}</p>${sources('gpm')}`;
        let lo = 0;
        const lines = P.brackets.map(([hi, rate]) => {
          const part = Math.max(0, Math.min(r.u.base, hi) - lo);
          const out = part > 0 ? row(`${pct(rate, 0)} × ${eur(part)}`, part * rate) : '';
          lo = hi;
          return out;
        }).join('');
        return `<h4>${t('comp.ir')}</h4><p>${t('tip.ir', eur(P.brackets[0][0]), eur(P.brackets[1][0]))}</p><table>${lines}${tot(t('comp.ir'), r.u.gpm)}</table>${sources('gpm')}`;
      },
      vat: r => `<h4>${t('tip.vatH')}</h4>
        <p>${t('tip.vat1', vr(s.vatRate) + '%', eur(1000), eur(1000 + s.vatRate * 10), eur(s.vatRate * 10))}</p>
        <p>${t('tip.vat2', vr(s.vatRate), vr(100 + s.vatRate), pct(x.vatShare(), 2))}</p>
        ${r ? `<p>${t('tip.vat3', eur(r.net), pct(x.vatShare(), 2), eur(r.parts.vat))}</p>` : ''}
        <p class="m">${t('tip.vatM')}</p>${sources('vat')}`,
      net: r => `<h4>${t('bd.net')}</h4><p>${t('tip.net', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('yourNetPay')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? t('tip.yoursCalc', eur(r.net - r.parts.vat), pct((r.net - r.parts.vat) / r.cost)) : ''}</p>`,
    };
    const F = P.fl;
    const freelanceTips = {
      cost: () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`,
      gross: () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`,
      reg: () => `<h4>${t('region')}</h4><p>${t('tip.regFl')}</p>${sources('rates')}`,
      sf: r => `<h4>${t('comp.sf')}</h4><p>${t('tip.sf', eur(F.cap), eur2(P.psd * MMA))}</p>${r ? `<table>
        ${row(t('tip.sfBase'), r.u.capped)}
        ${row(`${pct(P.vsd, 2)} × ${eur(r.u.capped)}`, r.u.vsd)}
        ${row(P.psd * r.u.capped < r.u.psdMin ? t('tip.psdMin') : `${pct(P.psd, 2)} × ${eur(r.u.capped)}`, r.u.psd)}
        ${tot(t('comp.sf'), r.parts.sf)}</table>` : ''}${sources('rates', 'cap')}`,
      p2: r => `<h4>${t('comp.p2')}</h4><p>${t('tip.p2Fl')}</p>${r && r.u.p2 ? `<table>${tot(`${pct(P.p2, 0)} × ${eur(r.u.capped)}`, r.u.p2)}</table>` : ''}${sources('rates')}`,
      costs: r => `<h4>${t('bd.costs')}</h4><p>${t('tip.costs')}</p>${r ? `<table>${tot(`${pct(F.costs, 0)} × ${eur(r.G)}`, r.u.costs)}</table>` : ''}${sources('npd')}`,
      taxable: r => `<h4>${t('bd.profit')}</h4><p>${t('tip.profit')}${r ? ` <b>${eur(r.u.profit)}</b>` : ''}</p>`,
      ir: r => `<h4>${t('comp.ir')}</h4><p>${t('tip.irFl', eur(F.from), eur(F.to), eur(P.brackets[0][0]), eur(P.brackets[1][0]))}</p>${r ? `<table>${row(t('tip.irFull'), r.u.full)}${r.u.credit > .5 ? row(t('tip.irCredit'), -r.u.credit) : ''}${tot(t('comp.ir'), r.u.gpm)}</table>` : ''}${sources('gpm', 'npd')}`,
      net: r => `<h4>${t('f.yourNetSalary')}</h4><p>${t('tip.netFl', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
      yours: r => `<h4>${t('tip.yoursH')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? ` <b>${eur(r.net - r.parts.vat)}</b> (${pct((r.net - r.parts.vat) / r.cost)})` : ''}</p>`,
    };
    return { tipBuilders, ministerTips: {}, freelanceTips };
  }

  function breakdown(r) {
    const p = r.parts;
    const fam = Math.abs(p.fam) > .5 ? [{ op: p.fam < 0 ? '+' : '−', k: 'fam', label: t(p.fam < 0 ? 'famReceived' : 'famLost'), v: Math.abs(p.fam), tax: p.fam }] : [];
    if (Math.abs(p.ben) > .5) fam.push({ op: p.ben < 0 ? '+' : '−', k: 'ben', label: t(p.ben < 0 ? 'benReceived' : 'benLost'), v: Math.abs(p.ben), tax: p.ben });
    if (r.regime === 'freelance') return [
      { op: '', k: 'gross', label: t('f.basis.gross'), v: r.G },
      { op: '−', k: 'sf', label: t('comp.sf'), v: p.sf, tax: p.sf },
      ...(p.p2 > 0 ? [{ op: '−', k: 'p2', label: t('comp.p2'), v: p.p2, tax: p.p2 }] : []),
      { op: '', k: 'costs', label: t('bd.costs'), v: r.u.costs, cls: 'sub' },
      { op: '', k: 'taxable', label: t('bd.profit'), v: r.u.profit, cls: 'sub' },
      { op: '−', k: 'ir', label: t('comp.ir'), v: p.ir, tax: p.ir },
      ...fam,
      { op: '=', k: 'net', label: t('f.yourNetSalary'), v: r.net, cls: 'tot' },
    ];
    const L = [
      { op: '', k: 'gross', label: t('bd.gross'), v: r.G },
      { op: '+', k: 'er', label: t('comp.er'), v: p.er, tax: p.er, cls: 'sub' },
      { op: '=', k: 'cost', label: t('bd.cost'), v: r.cost, cls: 'tot' },
      { op: '', k: 'gross', label: t('bd.gross'), v: r.G },
      { op: '−', k: 'ee', label: t('comp.ee'), v: p.ee, tax: p.ee },
    ];
    if (p.p2 > 0) L.push({ op: '−', k: 'p2', label: t('comp.p2'), v: p.p2, tax: p.p2 });
    if (r.u.allowance > 0) L.push({ op: '', k: 'npd', label: t('bd.npd'), v: r.u.allowance, cls: 'sub' });
    L.push(
      { op: '', k: 'taxable', label: t('bd.taxable'), v: r.u.base, cls: 'sub' },
      { op: '−', k: 'ir', label: t('comp.ir'), v: p.ir, tax: p.ir },
      ...fam,
      { op: '=', k: 'net', label: t('bd.net'), v: r.net, cls: 'tot' },
    );
    return L;
  }

  function zones(x) {
    const s = x.s, k = 1 / x.months(), env = x.env(), F = P.fl, B = P.brackets, p3 = s.region === 'p3';
    const list = [], add = (key, kind, a, b, ...args) => list.push({ k: key, kind, band: [a * k, b * k], args });
    const rate = i => pct(B[i][1], 0);
    if (s.regime === 'freelance') {
      const keep = 1 - F.costs;
      add('psdMin', 'step', 12 * MMA / F.base / keep, 12 * MMA / F.base / keep, eur2(P.psd * MMA), pct(P.psd, 2));
      // Measured without children, whose benefit can stop inside this zone.
      const taken = G => G - compute(G, { ...s, children: 0, pa: false }, env).net, end = F.to / keep;
      add('credit', 'trap', F.from / keep, F.to / keep, eur(F.from), eur(F.to), pct(B[0][1] - F.credit, 0), rate(0), pct((taken(end) - taken(end - 12)) / 12, 0));
      add('rate25', 'step', B[0][0] / keep, B[0][0] / keep, eur(B[0][0]), rate(0), rate(1), true);
      add('flCap', 'relief', F.cap / F.base / keep, F.cap / F.base / keep, eur(F.cap), pct(P.vsd + P.psd, 1), p3);
      add('rate32', 'step', B[1][0] / keep, B[1][0] / keep, eur(B[1][0]), rate(1), rate(2));
    } else {
      add('taxStart', 'step', 12 * P.npdMax, 12 * P.npdMax, eur(P.npdMax), rate(0));
      add('npd', 'trap', 12 * MMA, 12 * (MMA + P.npdMax / P.npdTaper), eur(P.npdMax), eur(MMA), int(P.npdTaper * 100), pct(P.er[s.size] + P.vsd + P.psd, 2));
      add('rate25', 'step', B[0][0], B[0][0], eur(B[0][0]), rate(0), rate(1), false);
      add('cap', 'relief', P.cap, P.cap, eur(P.cap), rate(1), rate(2), pct(P.vsd, 2), p3);
    }
    const joint = s.household === 'joint', kids = Number(s.children) || 0;
    const had = kids && compute(1, s, env).fam.paid;
    if (had) {
      const at = x.firstMonthly(m => !compute(m / k, s, env).fam.paid);
      if (at) list.push({ k: 'fam', kind: 'cliff', band: [at, at], args: [eur2(P.fam.extra), kids, eur(P.fam.limit), kids + (joint ? 2 : 1), eur(P.fam.extra * kids)] });
    }
    if (s.pa) {
      const got = m => compute(m / k, s, env).help.det, two = s.household === 'joint' && s.partnerGross > 0;
      const end = x.firstMonthly(m => got(m).perHead >= P.social.limit), floor = s.regime === 'freelance' ? 12 * MMA / (1 - F.costs) * k : 0;
      if (end > Math.max(floor, 150)) list.push({ k: 'social', kind: 'trap', band: [floor || .01, end], args: [eur2(P.social.limit), got(1).n, eur(100 * got(1).taken), kids, two] });
      // The gain is inside the next 100 € raise, so these two zones start 100 € earlier.
      if (floor && got(floor + 1).social > 1) list.push({ k: 'socialStart', kind: 'relief', band: [floor - 100, floor], args: [eur(MMA), eur(got(floor + 1).social)] });
      const b = got(1), stop = b.rent && x.firstMonthly(m => got(m).counted > b.limit);
      if (stop > 1) {
        const from = x.firstMonthly(m => got(m).help > 0 || m > stop);
        if (from > 1 && from < stop) list.push({ k: 'rentStart', kind: 'relief', band: [Math.max(.01, from - 100), from], args: [eur(b.rent), eur(got(from + 1).help)] });
        list.push({ k: 'rentEnd', kind: 'cliff', band: [stop, stop], args: [eur(got(stop - 1).help), eur(b.limit), pct(b.skip, 0), two] });
      }
    }
    return list;
  }

  // Social benefits a month on 1 January 2027, for the compare page and the map: see `social` in add_country.md.
  const SOCIAL = {
    minIncome: { name: 'socialinė pašalpa', single: 343, couple: 512.05, couple2: 889.35, housing: 'separate', housingSingle: null, from: '2027-01', src: ['https://regionuzinios.lt/nuo-2027-m-sausio-dides-vaiko-pinigai-salpos-pensijos-ir-kitos-ismokos-bsi-kils-iki-78-euru/', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'] },
    unemployment: { name: 'nedarbo išmoka', rate: 55, base: 'gross', rateLater: 45, laterFrom: 4, min: 390, max: 1765.51, atMedian: 1057.05, months: 9, needMonths: 12, needWithin: 24, from: '2027-01', src: ['https://madeinvilnius.lt/verslas/vilniaus-rinka/nuo-sausio-1-osios-dideja-sodros-ismoku-ribos-kas-gales-gauti-daugiau-pinigu/', 'https://www.lrt.lt/naujienos/verslas/4/2977094/nuo-liepos-naujos-sodros-ismoku-ribos-ir-svarbios-nedarbo-ismoku-naujoves', 'https://www.lrt.lt/naujienos/verslas/4/2956107/lrt-trumpai-nuo-liepos-svarbus-nedarbo-ismoku-pokyciai', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'] },
    child: { name: 'vaiko pinigai (išmoka vaikui)', one: 136.5, two: 273, tested: false, until: 18, from: '2027-01', src: ['https://regionuzinios.lt/nuo-2027-m-sausio-dides-vaiko-pinigai-salpos-pensijos-ir-kitos-ismokos-bsi-kils-iki-78-euru/', 'https://www.lrt.lt/naujienos/verslas/4/3152283/2027-metu-biudzetas-kiek-i-rankas-gaus-pensininkas-mokytojas-prezidentas', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'] },
    leave: { motherWeeks: 18, motherPay: 78, fatherWeeks: 4.3, fatherPay: 78, sharedWeeks: 70, sharedPay: 64, from: '2026-01', src: ['https://www.cleiss.fr/docs/regimes/regime_lituanie.html', 'https://www.lrt.lt/naujienos/verslas/4/2977094/nuo-liepos-naujos-sodros-ismoku-ribos-ir-svarbios-nedarbo-ismoku-naujoves', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'], fatherReserved: 13 },
    sick: { pay: 62, waitDays: 0, employerWeeks: 0.3, maxWeeks: 17.4, from: '2027-01', src: ['https://madeinvilnius.lt/verslas/vilniaus-rinka/nuo-sausio-1-osios-dideja-sodros-ismoku-ribos-kas-gales-gauti-daugiau-pinigu/', 'https://www.cleiss.fr/docs/regimes/regime_lituanie.html', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'] },
    pension: { ageMen: 65, ageWomen: 65, floor: 275, minFull: 488, from: '2027-01', src: ['https://sodra.lt/naujienos/mazu-pensiju-priemokos-ka-svarbu-zinoti', 'https://regionuzinios.lt/nuo-2027-m-sausio-dides-vaiko-pinigai-salpos-pensijos-ir-kitos-ismokos-bsi-kils-iki-78-euru/', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'] },
    health: { kind: 'insurance' },
    // No recent official source confirms these.
    unsure: ['pension.floor', 'pension.minFull'],
  };

  return {
    social: SOCIAL,
    benParts: r => ({ ben: r.help && r.help.det && [r.help.det, r.help.wo, 12, { social: t('benName.social'), help: t('benName.rent') }] }),
    GAPS: ['benSimple', 'benRent', 'benHeat', 'next', 'flCosts', 'flOther', 'flStart', 'floor', 'fam', 'accident', 'wages', 'polPay', 'notIncl'],
    P, SRC, REF_WAGES, POLITICIANS, ROW_DEFS, COMP_KEYS, COMP_COLORS, BASE_TIP,
    currency: 'EUR', nextStep: 100,
    regions: PILLARS, sizes: CONTRACTS, minRoles: MIN_ROLES, factors: [12], factorDigits: 0, vatStandard: 21,
    benefits: ['ben', 'fam'], rents: RENTS,
    features: { pa: true },
    communes: false,
    local: null,
    state: { salary: 2000, factor: 12, minRole: 'pm', commune: '', region: 'none', local: 0, vatRate: 21, size: 'open', pa: true, rent: 'none' },
    urlFields: { pillar: ['region', 'str', PILLARS], contract: ['size', 'str', CONTRACTS], benefits: ['pa', 'bool'], rent: ['rent', 'str', RENTS], role: ['minRole', 'str', MIN_ROLES] },
    minSalary: role => GOV[role],
    env: s => ({ partner: employee(Math.max(0, Number(s.partnerGross) || 0)) }),
    compute,
    own: (p, plain, env) => ({ net: compute(p.lo, plain, env).net, allow: 0 }),
    segLabels: { fam: 'famLost', ben: 'benLost' }, recvLabels: { fam: 'famReceived', ben: 'benReceived' },
    polNote: () => 'polNote.stat',
    polTipNote: p => 'polTipNote.' + p.key,
    polSrc: () => t('src.pay'),
    polNoteLink: 'pay',
    refKeys: ['er', 'ee', 'ir', 'npd', 'p2', 'fam', 'fl', 'vat', 'minister', 'ben', 'notIncl'],
    tips, breakdown, zones,
    freelance: { kinds: ['iv'], src: { iv: ['rates', 'gpm'] } },
  };
};
