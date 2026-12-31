// Icelandic salary rules for income year 2026. Loaded by ../index.html?country=is.
window.TAX_COUNTRY = ({ t, eur, eur2, num, pct, int, vr, esc, link, sources }) => {
  const MIN_ROLES = ['minister', 'pm'];

  const P = {
    pen: .04, erPen: .115, rehab: .001,
    tg: { general: .049, unemp: .0135, wage: .0005, market: .0005 },
    pf: 869898,
    b1: 5977470, b2: 16781397, r: [.1655, .2305, .3135],
    avgUts: 14.94,
    // Per-head fees charged at assessment, ages 16 to 69, above the tax-free limit.
    fees: { utv: 22200, fra: 14614, lo: 2762458 },
    // Barnabætur for a child aged 7 or more; couples get the joint amount, split in two.
    fam: { single: 514500, couple: 345000, under7: 130000, loSingle: 5844000, loCouple: 11688000, rate: .04 },
    // Húsnæðisbætur a year, by number of people at home (6 or more: last value).
    hb: { base: [609504, 810641, 944732, 1023967, 1109298, 1194628], lo: [6365773, 8466478, 9866948, 10694499, 11585707, 12476915], rate: .11, share: .75 },
    // Reiknað endurgjald: lowest 2026 monthly reference for a specialist (group A).
    refPay: 1199000,
    brackets: [[5977470, .1655], [16781397, .2305], [Infinity, .3135]],
  };
  const TG = Object.values(P.tg).reduce((a, b) => a + b, 0);
  // Tryggingagjald is also due on the 11.5% pension share.
  const ER = { pen: P.erPen, rehab: P.rehab, tg: TG * (1 + P.erPen) };
  const PER = 1 + ER.pen + ER.rehab + ER.tg;

  // Statistics Iceland, total monthly earnings of full-time employees, 2025.
  const REF_WAGES = [
    { key: 'med', m: 948000, year: 2025, color: '--w-med' },
    { key: 'avg', m: 1058000, year: 2025, color: '--w-avg' },
  ];

  // Monthly pay from 1 July 2026. MP and minister are published. The other two are estimates: legal base of 2019 × 1.3257 (to 2023), + 66,000 in 2024, + 5.6% in 2025, + 3.5% in 2026, which gives both published amounts.
  const upd = base => Math.round((base * 1.3257 + 66000) * 1.056 * 1.035);
  const GOV = { pm: upd(2021825) * 12, minister: 2718270 * 12, mp: 1667683 * 12, cb: upd(1936202) * 12 };
  const DOC_CB = 'https://www.althingi.is/lagas/nuna/2019092.html';
  const DOC_MP = 'https://www.althingi.is/thingmenn/starfskjor-althingismanna/thingfararkaup-laun-thingmanna/';
  const DOC_MIN = 'https://www.althingi.is/altext/158/s/0552.html';
  const DOC_PM = 'https://www.althingi.is/lagas/nuna/2011115.html';
  const DOC_2026 = 'https://www.stjornarradid.is/efst-a-baugi/frettir/stok-frett/2026-04-22-Rikisstjornin-leggur-til-breytingu-a-logum-um-laun-kjorinna-fulltrua-og-embaettismanna';
  const POLITICIANS = [
    { kind: 'stat', key: 'pm', icon: '⭐', lo: GOV.pm, hi: GOV.pm, url: DOC_PM },
    { kind: 'stat', key: 'minister', icon: '💼', lo: GOV.minister, hi: GOV.minister, url: DOC_MIN },
    { kind: 'stat', key: 'mp', icon: '🏛️', lo: GOV.mp, hi: GOV.mp, url: DOC_MP },
    { kind: 'gov', name: 'Ásgeir Jónsson', role: 'cb', lo: GOV.cb, hi: GOV.cb, url: DOC_CB },
  ];

  const SRC = {
    brackets: 'https://www.skatturinn.is/einstaklingar/stadgreidsla/skattthrep/2026/skattthrep-i-stadgreidslu-2026',
    withholding: 'https://www.skatturinn.is/einstaklingar/stadgreidsla/stadgreidsla/2026/stadgreidsla-2026',
    utsvar: 'https://www.samband.is/tekjustofnar',
    pwc: 'https://taxsummaries.pwc.com/iceland/individual/other-taxes',
    utv: 'https://island.is/skattframtal-og-alagning-einstaklinga/utvarpsgjald',
    fra: 'https://island.is/skattframtal-og-alagning-einstaklinga/gjald-i-framkvaemdasjod-aldradra',
    bb: 'https://island.is/barnabaetur/fjarhaedir-barnabota',
    hb: 'https://island.is/umsokn-um-husnaedisbaetur',
    hbPay: 'https://island.is/adstod/hms/husnaedisbaetur-og-leigumal/hvad-telst-til-skattskyldra-tekna-og-hvernig-hafa-thaer-ahrif-a-utreikning-husnaedisbota',
    hbLimits: 'https://island.is/reglugerdir/nr/1200-2016',
    vat: 'https://taxsummaries.pwc.com/iceland/corporate/other-taxes',
    wages: 'https://px.hagstofa.is/pxen/pxweb/en/Samfelag/Samfelag__launogtekjur__1_laun__1_laun/VIN02004.px',
    minPay: DOC_2026,
    mpPay: DOC_MP, ministerPay: DOC_MIN, pmPay: DOC_PM, cbPay: DOC_CB,
    changes: 'https://www.stjornarradid.is/efst-a-baugi/frettir/stok-frett/2025-12-23-Skattabreytingar-a-arinu-2026',
    tgBase: 'https://leidbeiningar.rsk.is/frodi/?cat=1662&id=23480&k=7',
    rehab: 'https://www.althingi.is/lagas/nuna/2012060.html',
    endur: 'https://www.skatturinn.is/atvinnurekstur/stadgreidsla-og-reiknad-endurgjald/reiknad-endurgjald/2026',
    flPens: 'https://www.lifeyrismal.is/is/spurt-og-svarad/sjalfstaett-starfandi',
    next: 'https://www.stjornarradid.is/efst-a-baugi/frettir/stok-frett/2026-12-23-breytingar-a-stadgreidslu-um-aramotin/',
  };

  const pos = v => Math.max(0, v);

  function employeeSide(G) {
    const pen = P.pen * pos(G);
    return { G, m: 0, pen, taxable: pos(G) - pen };
  }

  // Sole trader: pays themselves the reference pay (or all the turnover can carry); the rest is profit, with income tax only.
  function freelanceSide(G) {
    const pay = Math.min(P.refPay * 12, pos(G) / PER), pen = P.pen * pay;
    const own = P.erPen * pay, rehab = P.rehab * pay, tg = ER.tg * pay;
    const profit = pos(G - pay - own - rehab - tg);
    return { G, m: G / 12, pay, pen, own, rehab, tg, profit, taxable: pay - pen + profit };
  }

  function stateTax(y) {
    return P.r[0] * Math.min(y, P.b1) + P.r[1] * pos(Math.min(y, P.b2) - P.b1) + P.r[2] * pos(y - P.b2);
  }

  // The credit goes against state tax first, then útsvar. extra = the spouse's unused credit.
  function personTax(u, s, extra = 0) {
    const gross = stateTax(u.taxable), utsGross = s.local / 100 * u.taxable;
    const credit = P.pf + extra;
    const cS = Math.min(credit, gross), cU = Math.min(credit - cS, utsGross);
    const fees = u.taxable > P.fees.lo ? P.fees.utv + P.fees.fra : 0;
    return { gross, utsGross, credit, cS, cU, state: gross - cS, uts: utsGross - cU, fees, unused: credit - cS - cU };
  }

  function incomeTaxes(u, s, env) {
    const own = personTax(u, s);
    if (s.household !== 'joint') return { ...own, own, joint: null };
    const pu = env.partner, pOwn = personTax(pu, s);
    const me = personTax(u, s, pOwn.unused);
    const pWith = personTax(pu, s, own.unused);
    const zero = personTax(employeeSide(0), s);
    const pWithout = personTax(pu, s, zero.unused);
    const diff = k => me[k] + pWith[k] - zero[k] - pWithout[k];
    return { ...me, state: diff('state'), uts: diff('uts'), own: me, joint: true };
  }

  const counts = s => s.pa && s.regime !== 'minister';

  // Child benefit lost to your pay. Couples are tested on joint income, so your share = loss with your pay − loss without it.
  function famLoss(u, s, env) {
    const n = s.children, f = P.fam;
    if (!n || !counts(s)) return { total: 0, benefit: 0, cut: 0 };
    if (s.household !== 'joint') {
      const benefit = n * f.single;
      const cut = Math.min(benefit, f.rate * pos(u.taxable - f.loSingle));
      return { total: cut, benefit, cut };
    }
    const benefit = n * f.couple, p = env.partner.taxable;
    const loss = y => Math.min(benefit, f.rate * pos(y + p - f.loCouple));
    return { total: loss(u.taxable) - loss(0), benefit, cut: loss(u.taxable) };
  }

  // Housing benefit counts taxable income, so pay after the 4% pension. Not counted as lost when nobody else at home has pay.
  function housing(u, s, env) {
    if (!counts(s) || !s.tenant) return { total: 0, now: 0, wo: 0, lo: 0, base: 0 };
    const h = P.hb, couple = s.household === 'joint', i = Math.min((couple ? 2 : 1) + s.children, h.base.length) - 1;
    const p = couple ? env.partner.taxable : 0, due = y => pos(h.base[i] - h.rate * pos(y - h.lo[i]));
    const now = due(u.taxable + p), wo = p > 0 ? due(p) : 0;
    return { total: wo - now, now, wo, lo: h.lo[i], base: h.base[i], end: h.lo[i] + h.base[i] / h.rate };
  }

  function compute(G, s, env) {
    const fl = s.regime === 'freelance', u = fl ? freelanceSide(G) : employeeSide(G);
    if (!fl) u.m = s.regime === 'minister' ? G / 12 : G / s.factor;
    const tax = incomeTaxes(u, s, env), fam = famLoss(u, s, env), hb = housing(u, s, env);
    const g = fl ? 0 : pos(G), erPen = ER.pen * g, rehab = ER.rehab * g, tg = ER.tg * g, er = erPen + rehab + tg;
    const sp = fl ? u.pen + u.own + u.rehab : 0, sf = fl ? u.tg : 0, ee = fl ? 0 : u.pen;
    const cost = G + er;
    const net = G - ee - sp - sf - tax.state - tax.uts - tax.fees - fam.total - hb.total;
    const vatShare = s.vatRate / (100 + s.vatRate);
    const vat = s.vat ? pos(net) * vatShare : 0;
    return {
      G, cost, net, u, tax, fam, hb, erPen, rehab, tg, vatShare, regime: fl || s.regime === 'minister' ? s.regime : undefined,
      parts: { er, sp, sf, ee, stat: tax.state, kom: tax.uts, fees: tax.fees, fam: fam.total, hb: hb.total, vat },
    };
  }

  const own = (p, plain, env) => ({ net: compute(p.lo, plain, env).net, allow: 0 });

  const COMP_KEYS = ['er', 'sp', 'sf', 'ee', 'stat', 'kom', 'fees', 'fam', 'hb', 'vat'];
  const COMP_COLORS = { er: 'var(--k-er)', sp: 'var(--k-ee)', sf: 'var(--k-er)', ee: 'var(--k-ee)', stat: 'var(--k-fed)', kom: 'var(--k-com)', fees: 'var(--k-csg)', fam: 'var(--k-pa)', hb: 'var(--k-reg)', vat: 'var(--k-vat)' };
  const ROW_DEFS = [
    { key: 'full', color: 'var(--c-full)', set: ['er', 'sp', 'sf', 'ee', 'stat', 'kom', 'fees', 'fam', 'hb', 'vat'], base: 'cost' },
    { key: 'work', color: 'var(--c-work)', set: ['er', 'sp', 'sf', 'ee', 'stat', 'kom', 'fees', 'fam', 'hb'], base: 'cost' },
    { key: 'employee', color: 'var(--c-emp)', set: ['ee', 'stat', 'kom', 'fees', 'fam', 'hb'], base: 'G' },
  ];
  const BASE_TIP = { cost: 'cost', G: 'gross' };

  function tips(x) {
    const s = x.s, env = () => x.env().partner;
    const ministerTips = {
      gross: () => `<h4>${t('bd.minGross')}</h4><p>${t('tip.minGross', eur(GOV.pm / 12), eur(GOV.minister / 12), eur(GOV.mp / 12))}</p>${sources('minPay', 'mpPay', 'ministerPay', 'pmPay')}`,
    };
    const tipBuilders = {
      ministerRules: () => `<h4>${t('ministerOn')}</h4><p>${t('tip.ministerRules')}</p>${sources('minPay', 'mpPay', 'ministerPay', 'pmPay')}`,
      factor12: () => `<h4>${t('tip.monthsPaid', 12)}</h4><p>${t('tip.f12')}</p>`,
      joint: () => `<h4>${t('tip.jointH')}</h4><p>${t('tip.joint', eur(P.pf))}</p>${sources('withholding', 'changes')}`,
      komRule: () => `<h4>${t('comp.kom')}</h4><p>${t('tip.komRule', num(x.localRange()[0], 2) + '%', num(x.localRange()[1], 2) + '%', num(P.avgUts, 2) + '%')}</p>${sources('utsvar')}`,
      gross: r => `<h4>${t('bd.gross')}</h4><p>${r ? t('tip.grossCalc', eur(r.u.m), num(s.factor, 0), eur(r.G)) : ''} ${t('tip.gross')}</p>`,
      cost: r => {
        if (!r) return `<h4>${t('tip.costH')}</h4><p>${t('tip.costShort')}</p>`;
        return `<h4>${t('bd.cost')}</h4><table>
          <tr><td>${t('bd.gross')}</td><td>${eur(r.G)}</td></tr>
          <tr><td>${t('comp.er')}</td><td>${eur(r.parts.er)}</td></tr>
          <tr class="t"><td>${t('tip.costH')}</td><td>${eur(r.cost)}</td></tr></table>
          <p class="m">${t('tip.costM')}</p>`;
      },
      er: r => `<h4>${t('comp.er')}</h4><p>${t('tip.er')}</p>${r ? `<table>
          <tr><td>${t('er.pen')} (${vr(P.erPen * 100)}%)</td><td>${eur(r.erPen)}</td></tr>
          <tr><td>${t('er.tg')} (${pct(TG, 2)} × ${eur(r.G + r.erPen)})</td><td>${eur(r.tg)}</td></tr>
          <tr><td>${t('er.rehab')} (${pct(P.rehab, 2)})</td><td>${eur(r.rehab)}</td></tr>
          <tr class="t"><td>${t('total')}</td><td>${eur(r.parts.er)}</td></tr></table>` : ''}
          <p class="m">${t('tip.erM')}</p>${sources('changes', 'tgBase', 'rehab')}`,
      ee: r => `<h4>${t('comp.ee')}</h4><p>${t('tip.ee')}</p>${r ? `<p>4% × ${eur(r.G)} = <b>${eur(r.parts.ee)}</b></p>` : ''}${sources('pwc')}`,
      taxable: r => `<h4>${t('bd.taxable')}</h4><p>${t('tip.taxable', r ? ` = <b>${eur(r.u.taxable)}</b>` : '')}</p>`,
      stat: r => {
        if (!r) return `<h4>${t('comp.stat')}</h4><p>${t('tip.statShort')}</p>${sources('brackets')}`;
        const o = r.tax.own, y = r.u.taxable;
        const row = (label, base, rr) => base > 0 ? `<tr><td>${label}: ${pct(rr, 2)} × ${eur(base)}</td><td>${eur(rr * base)}</td></tr>` : '';
        return `<h4>${t('comp.stat')}</h4><p class="m">${t('tip.statM', eur(P.b1), eur(P.b2))}</p><table>
          ${row(t('tax.b1'), Math.min(y, P.b1), P.r[0])}
          ${row(t('tax.b2'), pos(Math.min(y, P.b2) - P.b1), P.r[1])}
          ${row(t('tax.b3'), pos(y - P.b2), P.r[2])}
          <tr><td>− ${t('bd.credit')}</td><td>${eur(o.cS)}</td></tr>
          <tr class="t"><td>${t('total')}</td><td>${eur(o.state)}</td></tr>
          ${r.tax.joint ? `<tr class="t"><td>${t('tip.yourShare')}</td><td>${eur(r.parts.stat)}</td></tr>` : ''}</table>
          ${r.tax.joint ? `<p class="m">${t('tip.jointCalc')}</p>` : ''}${sources('brackets', 'withholding')}`;
      },
      kom: r => {
        const c = x.commune(), o = r && r.tax.own;
        return `<h4>${t('comp.kom')}</h4><p>${t('tip.kom', c && esc(c.name), num(s.local, 2) + '%')}</p>
          ${o ? `<table><tr><td>${num(s.local, 2)}% × ${eur(r.u.taxable)}</td><td>${eur(o.utsGross)}</td></tr>
            <tr><td>− ${t('tip.creditLeft')}</td><td>${eur(o.cU)}</td></tr>
            <tr class="t"><td>${t('total')}</td><td>${eur(o.uts)}</td></tr>
            ${r.tax.joint ? `<tr class="t"><td>${t('tip.yourShare')}</td><td>${eur(r.parts.kom)}</td></tr>` : ''}</table>` : ''}
          ${r && r.tax.joint ? `<p class="m">${t('tip.jointCalc')}</p>` : ''}${sources('utsvar')}`;
      },
      credit: r => `<h4>${t('bd.credit')}</h4><p>${t('tip.credit', eur(P.pf), eur(P.pf / 12))}</p>${r ? `<p><b>${eur(r.tax.own.cS + r.tax.own.cU)}</b>${t('aYear')}</p>` : ''}${sources('withholding')}`,
      fees: r => `<h4>${t('comp.fees')}</h4><p>${t('tip.fees', eur(P.fees.utv), eur(P.fees.fra), eur(P.fees.lo))}</p>${r ? `<p><b>${eur(r.parts.fees)}</b>${t('aYear')}</p>` : ''}${sources('changes', 'utv', 'fra')}`,
      fam: r => {
        const f = r && r.fam;
        return `<h4>${t('comp.fam')}</h4><p>${t('tip.fam', eur(P.fam.single), eur(P.fam.loSingle), eur(P.fam.couple), eur(P.fam.loCouple))}</p>
          ${f && f.benefit ? `<table><tr><td>${t('tip.famBenefit')}</td><td>${eur(f.benefit)}</td></tr>
            <tr><td>− ${t('tip.famCut')}</td><td>${eur(f.cut)}</td></tr>
            ${r.tax.joint ? `<tr class="t"><td>${t('tip.yourShare')}</td><td>${eur(f.total)}</td></tr>` : ''}</table>` : ''}${sources('bb')}`;
      },
      paToggle: () => `<h4>${t('includePa')}</h4><p>${t('tip.paToggle')}</p>${sources('bb', 'hb')}`,
      tenant: () => `<h4>${t('opt.tenant')}</h4><p>${t('tip.tenant')}</p>${sources('hb', 'hbPay')}`,
      hb: r => {
        const h = r && r.hb, couple = s.household === 'joint', row = (label, v, c = '') => `<tr${c}><td>${label}</td><td>${eur(v)}</td></tr>`;
        return `<h4>${t('comp.hb')}</h4><p>${t('tip.hb')}</p>${h && h.base ? `<table>
          ${row(t('tip.hbBase'), h.base)}
          ${row(`− ${pct(P.hb.rate, 0)} × (${eur(r.u.taxable + (couple ? env().taxable : 0))} − ${eur(h.lo)})`, h.now - h.base)}
          ${row(t('tip.hbNow'), h.now, ' class="t"')}
          ${h.wo ? `${row('− ' + t('tip.hbWithout'), -h.wo)}${row(t('tip.yourShare'), -h.total, ' class="t"')}` : ''}</table>` : ''}<p class="m">${t('tip.hbM', h && h.base ? eur(h.base / P.hb.share / 12) : '')}</p>${sources('hb', 'hbPay', 'hbLimits')}`;
      },
      vat: r => `<h4>${t('tip.vatH')}</h4>
        <p>${t('tip.vat1', vr(s.vatRate) + '%', eur(100), eur(100 + s.vatRate, 2), eur(s.vatRate, 2))}</p>
        <p>${t('tip.vat2', vr(s.vatRate), vr(100 + s.vatRate), pct(x.vatShare(), 2))}</p>
        ${r ? `<p>${t('tip.vat3', eur(r.net), pct(x.vatShare(), 2), eur(r.parts.vat))}</p>` : ''}
        <p class="m">${t('tip.vatM')}</p>${sources('vat')}`,
      net: r => `<h4>${t('bd.net')}</h4><p>${t('tip.net', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('yourNetPay')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? t('tip.yoursCalc', eur(r.net - r.parts.vat), pct((r.net - r.parts.vat) / r.cost)) : ''}</p>`,
    };
    const line = (label, v, c = '') => `<tr${c}><td>${label}</td><td>${eur(v)}</td></tr>`, tot = (label, v) => line(label, v, ' class="t"');
    const freelanceTips = {
      cost: () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`,
      gross: () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`,
      komRule: () => `<h4>${t('comp.kom')}</h4><p>${t('f.tip.komRule', num(x.localRange()[0], 2) + '%', num(x.localRange()[1], 2) + '%', num(P.avgUts, 2) + '%')}</p>${sources('utsvar')}`,
      endur: r => `<h4>${t('bd.endur')}</h4><p>${t('f.tip.endur', eur(P.refPay))}</p>${r ? `<p><b>${eur(r.u.pay)}</b>${t('aYear')}</p>` : ''}${sources('endur')}`,
      sp: r => `<h4>${t('comp.sp')}</h4><p>${t('f.tip.sp')}</p>${r ? `<table>${line(t('bd.endur'), r.u.pay)}${line(`4% + 11.5%`, r.u.pen + r.u.own)}${line(`${t('er.rehab')} (${pct(P.rehab, 2)})`, r.u.rehab)}${tot(t('total'), r.parts.sp)}</table>` : ''}${sources('flPens', 'rehab')}`,
      sf: r => `<h4>${t('comp.sf')}</h4><p>${t('f.tip.sf')}</p>${r ? `<table>${line(t('tip.sfBase'), r.u.pay + r.u.own)}${tot(`${pct(TG, 2)} × ${eur(r.u.pay + r.u.own)}`, r.parts.sf)}</table>` : ''}${sources('changes', 'tgBase')}`,
      profit: r => `<h4>${t('bd.profit')}</h4><p>${t('f.tip.profit')}</p>${r ? `<p><b>${eur(r.u.profit)}</b>${t('aYear')}</p>` : ''}${sources('endur')}`,
      taxable: r => `<h4>${t('bd.taxable')}</h4><p>${t('f.tip.taxable')}</p>${r ? `<table>${line(t('bd.endur'), r.u.pay)}${line('− 4%', r.u.pen)}${line('+ ' + t('bd.profit'), r.u.profit)}${tot(t('bd.taxable'), r.u.taxable)}</table>` : ''}`,
      net: r => `<h4>${t('f.yourNetSalary')}</h4><p>${t('f.tip.net')}${r ? ` <b>${eur(r.net)}</b>${t('aYear')}` : ''}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('f.yourNetPay')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? t('tip.yoursCalc', eur(r.net - r.parts.vat), pct((r.net - r.parts.vat) / r.cost)) : ''}</p>`,
    };
    return { tipBuilders, ministerTips, freelanceTips };
  }

  function breakdown(r, x) {
    const s = x.s, p = r.parts, u = r.u, c = x.commune(), min = r.regime === 'minister', o = r.tax.own;
    const L = r.regime === 'freelance' ? [
      { op: '', k: 'gross', label: t('f.basis.gross'), v: r.G },
      { op: '', k: 'endur', label: t('bd.endur'), v: u.pay, cls: 'sub' },
      { op: '−', k: 'sp', label: t('comp.sp'), v: p.sp, tax: p.sp },
      { op: '−', k: 'sf', label: t('comp.sf'), v: p.sf, tax: p.sf },
      ...(u.profit > .5 ? [{ op: '', k: 'profit', label: t('bd.profit'), v: u.profit, cls: 'sub' }] : []),
    ] : [
      { op: '', k: 'gross', label: t(min ? 'bd.minGross' : 'bd.gross'), v: r.G },
      { op: '+', k: 'er', label: t('comp.er'), v: p.er, tax: p.er, cls: 'sub' },
      { op: '=', k: 'cost', label: t(min ? 'bd.stateCost' : 'bd.cost'), v: r.cost, cls: 'tot' },
      { op: '', k: 'gross', label: t(min ? 'bd.minGross' : 'bd.gross'), v: r.G },
      { op: '−', k: 'ee', label: t('comp.ee'), v: p.ee, tax: p.ee },
    ];
    L.push(
      { op: '=', k: 'taxable', label: t('bd.taxable'), v: u.taxable, cls: 'sub' },
      { op: '', k: 'stat', label: t('bd.stateGross'), v: o.gross, cls: 'sub' },
      { op: '', k: 'kom', label: `${t('bd.utsGross')} (${num(s.local, 2)}%${c ? ', ' + c.name : ''})`, v: o.utsGross, cls: 'sub' },
      { op: '', k: 'credit', label: t('bd.credit'), v: o.cS + o.cU, cls: 'sub' },
      { op: '−', k: 'stat', label: t('comp.stat'), v: p.stat, tax: p.stat },
      { op: '−', k: 'kom', label: t('comp.kom'), v: p.kom, tax: p.kom },
    );
    if (p.fees > 0) L.push({ op: '−', k: 'fees', label: t('comp.fees'), v: p.fees, tax: p.fees });
    if (p.fam > .5 || p.fam < -.5) L.push({ op: '−', k: 'fam', label: t('comp.fam'), v: p.fam, tax: p.fam });
    if (Math.abs(p.hb) > .5) L.push({ op: p.hb < 0 ? '+' : '−', k: 'hb', label: t('comp.hb'), v: Math.abs(p.hb), tax: p.hb });
    L.push({ op: '=', k: 'net', label: t(r.regime === 'freelance' ? 'f.yourNetSalary' : 'bd.net'), v: r.net, cls: 'tot' });
    return L;
  }

  function zones(x) {
    const s = x.s, env = x.env(), fl = s.regime === 'freelance', k = x.months(), couple = s.household === 'joint', near = 30000;
    // Monthly pay (or turnover) at which the yearly taxable income reaches y.
    const at = y => {
      const pay = y / (1 - P.pen), ref = P.refPay * 12;
      return (fl ? (pay <= ref ? pay * PER : ref * PER + y - ref * (1 - P.pen)) : pay) / k;
    };
    const start = x.firstMonthly(m => { const p = compute(m * k, s, env).parts; return p.stat + p.kom > 1; }) || 0;
    const fee = at(P.fees.lo), fees = eur(P.fees.utv + P.fees.fra), pf = eur(couple && s.partnerGross <= 0 ? 2 * P.pf : P.pf), both = Math.abs(start - fee) < near;
    const n = s.children, f = P.fam, partner = couple ? env.partner.taxable : 0;
    const lo = (couple ? f.loCouple : f.loSingle), end = lo + n * (couple ? f.couple : f.single) / f.rate - partner, from = pos(lo - partner);
    const h = housing(employeeSide(0), s, env), hFrom = pos(h.lo - partner), hEnd = h.end - partner;
    return [
      h.base > 0 && hEnd > 0 && { k: 'hb', kind: 'trap', band: [at(hFrom), at(hEnd)], args: [eur(h.lo), pct(P.hb.rate, 0), couple && partner > 0, hFrom === 0] },
      both ? { k: 'start', kind: 'cliff', band: [fee, fee], args: [pf, fees] } : { k: 'fees', kind: 'cliff', band: [fee, fee], args: [fees, eur(P.fees.lo)] },
      !both && start > near && { k: 'taxStart', kind: 'step', band: [start, start], args: [pf, couple] },
      { k: 'b2', kind: 'step', band: [at(P.b1), at(P.b1)], args: [eur(P.b1), pct(P.r[0], 2), pct(P.r[1], 2)] },
      { k: 'b3', kind: 'step', band: [at(P.b2), at(P.b2)], args: [eur(P.b2), pct(P.r[1], 2), pct(P.r[2], 2), pct(P.r[2] + s.local / 100, 2)] },
      counts(s) && n > 0 && end > from && { k: 'fam', kind: 'trap', band: [at(from), at(end)], args: [eur(lo), n, couple] },
      fl && { k: 'cap', kind: 'relief', band: [P.refPay * PER, P.refPay * PER], args: [eur(P.refPay)] },
    ];
  }

  // Social benefits a month on 1 January 2027, for the compare page and the map: see `social` in add_country.md.
  const SOCIAL = {
    minIncome: { name: 'fjárhagsaðstoð', single: 259951, couple: 415922, couple2: 415922, housing: 'separate', housingSingle: P.hb.base[0] / 12, from: '2026-01', src: ['https://reykjavik.is/fjarhagsadstod', 'https://reykjavik.is/fjarhagsadstod/spurt-og-svarad', 'https://island.is/umsokn-um-husnaedisbaetur/upphaed', 'https://reykjavik.is/thjonusta/serstakur-husnaedisstudningur'] },
    unemployment: { name: 'atvinnuleysisbætur', rate: 70, base: 'gross', rateLater: 40, laterFrom: 4, min: 383870, max: 605159, atMedian: 605159, months: 24, needMonths: 7, needWithin: 12, from: '2026-09', src: ['https://island.is/atvinnuleysisbaetur/upphaedir-og-utreikningur', 'https://island.is/atvinnuleysisbaetur/rettur-til-atvinnuleysisbota', 'https://island.is/s/vinnumalastofnun/frett/lagabreytingar-fra-1-juli-2026', 'https://island.is/s/vinnumalastofnun/frett/breytingar-a-loegum-um-atvinnuleysistryggingar-nyjar-avinnslureglur'] },
    child: { name: 'barnabætur', one: 42667, two: 74500, tested: true, until: 18, from: '2027-01', src: ['https://island.is/barnabaetur/fjarhaedir-barnabota', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'] },
    leave: { motherWeeks: 2, motherPay: 80, fatherWeeks: 0, fatherPay: 0, sharedWeeks: 50, sharedPay: 80, from: '2026-01', src: ['https://island.is/faedingarorlof', 'https://island.is/umsokn-um-faedingarorlof/upphaedir-og-utreikningur', 'https://island.is/umsokn-um-faedingarorlof/timabil-faedingarorlofs', 'https://island.is/umsokn-um-faedingarorlof/rettur-til-faedingarorlofs', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'], fatherReserved: 20 },
    sick: { pay: 100, waitDays: 0, employerWeeks: 4.3, maxWeeks: 52, from: '2026-01', src: ['https://vinnurettur.asi.is/vinnurettarvefur/vinnurettur/icelandic-labour-law/sickness-and-accidents/', 'https://island.is/reglugerdir/nr/1025-2008', 'https://island.is/reglugerdir/nr/1526-2025', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'] },
    pension: { ageMen: 67, ageWomen: 67, floor: 490034, minFull: null, from: '2027-01', src: ['https://island.is/s/tryggingastofnun/frett/greidsluaaetlanir-2027-birtar-og-greitt-a-nyarsdag', 'https://island.is/umsokn-um-ellilifeyri/fjarhaedir', 'https://island.is/reglugerdir/nr/1491-2025', 'https://island.is/ellilifeyrir', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'] },
    health: { kind: 'tax' },
    // No recent official source confirms these.
    unsure: ['minIncome.couple2', 'pension.floor'],
  };

  return {
    social: SOCIAL,
    GAPS: ['hbTenant', 'hbPay', 'local', 'care', 'loan', 'check', 'polPay', 'polYear', 'famYear', 'under7', 'pension', 'wages', 'flRef', 'flOut', 'next', 'notIncl'],
    P, SRC, REF_WAGES, POLITICIANS, ROW_DEFS, COMP_KEYS, COMP_COLORS, BASE_TIP,
    currency: 'ISK', nextStep: 15000,
    regions: [], sizes: [], minRoles: MIN_ROLES, factors: [12], factorDigits: 0, vatStandard: 24,
    features: { pa: true },
    benefits: ['fam', 'hb'],
    options: [{ key: 'tenant' }],
    state: { salary: 900000, factor: 12, minRole: 'minister', commune: '0000', region: '', local: 14.97, vatRate: 24, size: '', pa: true, tenant: true },
    urlFields: {
      benefits: ['pa', 'bool'], tenant: ['tenant', 'bool'],
      commune: ['commune', 'str'], uts: ['local', 'num'], role: ['minRole', 'str', MIN_ROLES],
    },
    local: { label: 'komLabel', tip: 'komRule', digits: 2, step: .01, range: list => list.length ? [Math.min(...list.map(c => c.rate)), Math.max(...list.map(c => c.rate))] : [12.44, 14.97], notDue: () => false, hideInMinister: false },
    parseCommunes: list => list.map(([name, rate, region, code]) => ({ name, rate, region: '', sub: region, id: code })),
    communeLabel: c => c.name,
    communeTag: c => `${num(c.rate, 2)}%`,
    communeHint: c => t('komHint', num(c.rate, 2) + '%', c.sub),
    minSalary: role => GOV[role],
    env: s => ({ partner: employeeSide(pos(Number(s.partnerGross) || 0)) }),
    compute, own,
    segLabels: { hb: 'hbLost' }, recvLabels: { hb: 'hbReceived' },
    polNote: () => 'polNote.stat',
    polTipNote: p => 'polTipNote.' + (p.role || p.key),
    polSrc: p => t({ cb: 'src.cbPay', pm: 'src.pmPay', minister: 'src.ministerPay', mp: 'src.mpPay' }[p.role || p.key]),
    polNoteLink: 'minPay',
    refKeys: ['er', 'taxable', 'levels', 'credit', 'couple', 'fam', 'hb', 'fl', 'vat', 'minister', 'notIncl'],
    tips, breakdown, zones,
    freelance: { kinds: ['sole'], src: { sole: ['endur', 'flPens', 'tgBase'] } },
  };
};
