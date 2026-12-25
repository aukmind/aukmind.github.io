// Liechtenstein salary rules for income year 2026. Loaded by ../index.html?country=li.
window.TAX_COUNTRY = ({ t, eur, eur2, num, pct, int, vr, esc, link, sources }) => {
  const MIN_ROLES = ['minister', 'deputy', 'pm'];

  // Landessteuer, SteG Art. 19: rate × x − d above each threshold (a single, b single parent, c married).
  const TARIFF = {
    a: [[15855, .01, 159], [21140, .03, 581], [42280, .04, 1004], [73990, .05, 1744], [105700, .06, 2801], [137410, .065, 3488], [169120, .07, 4334], [211400, .08, 6448]],
    b: [[23783, .01, 238], [31710, .03, 872], [63420, .04, 1506], [110985, .05, 2616], [158550, .06, 4202], [206115, .065, 5232], [253680, .07, 6501], [317100, .08, 9672]],
    c: [[31710, .01, 317], [42280, .03, 1163], [84560, .04, 2008], [147980, .05, 3488], [211400, .06, 5602], [274820, .065, 6976], [338240, .07, 8667], [422800, .08, 12895]],
  };

  const P = {
    ee: { ahv: .04025, iv: .00675, fak: .002 },
    er: { ahv: .04225, iv: .00675, fak: .019, vk: .00585 },
    alv: .005, alvCap: 126000,
    bpvg: { entry: 14700, cap: 88200, rate: .08 },
    kk: 180.5 * 12,
    // Self-employed: AHVG Art. 41, IVG Art. 27, FZEG Art. 46, admin AHVG Art. 49bis. Below 3,000 a year the minimum is due.
    self: { ahv: .0825, iv: .0135, fak: .021, vk: .00585, minBase: 3000 },
    // SteV Art. 18: flat costs without proof, only up to this yearly turnover.
    flat: { max: 10000, rate: .2 },
    // Wegleitung: 700 per child up to 16 can be claimed without proof.
    prof: 1600, ins: { single: 3700, married: 7400, kid: 700 }, kid: 12700,
    // SteV Art. 8: monthly gross up to which the whole income is tax-free; children assumed aged 6 to 11.
    exMin: { a: 2100, b: 2600, c: 3200, kid: 450 },
    kz: { child: 310, many: 360, single: 120 },
    brackets: [[15855, 0], [21140, .01], [42280, .03], [73990, .04], [105700, .05], [137410, .06], [169120, .065], [211400, .07], [Infinity, .08]],
  };
  const EE = P.ee.ahv + P.ee.iv + P.ee.fak, ER = P.er.ahv + P.er.iv + P.er.fak + P.er.vk;
  const SELF = P.self.ahv + P.self.iv + P.self.fak + P.self.vk;

  // Statistikportal, Lohnstatistik 2024: full-time median, a twelfth of the 13th salary included. No statutory minimum wage.
  const REF_WAGES = [{ key: 'med', m: 7401, year: 2024, color: '--w-med' }];

  // BesG Art. 34: share of the top fixed salary of class 20, pay table in force since 1 January 2025, rounded to CHF 10.
  const TOP20 = 271560;
  const GOV = { pm: Math.round(1.23 * TOP20 / 10) * 10, deputy: Math.round(1.16 * TOP20 / 10) * 10, minister: Math.round(1.085 * TOP20 / 10) * 10, secretary: Math.round(1.015 * TOP20 / 10) * 10 };
  const DOC_GOV = 'https://www.gesetze.li/konso/1991006000';
  const POLITICIANS = [
    { kind: 'stat', key: 'pm', icon: '⭐', regime: 'minister', lo: GOV.pm, hi: GOV.pm, url: DOC_GOV },
    { kind: 'stat', key: 'deputy', icon: '🎖️', regime: 'minister', lo: GOV.deputy, hi: GOV.deputy, url: DOC_GOV },
    { kind: 'stat', key: 'minister', icon: '💼', regime: 'minister', lo: GOV.minister, hi: GOV.minister, url: DOC_GOV },
    { kind: 'stat', key: 'secretary', icon: '📜', regime: 'minister', lo: GOV.secretary, hi: GOV.secretary, url: DOC_GOV },
  ];

  const SRC = {
    steg: 'https://www.gesetze.li/konso/2010340000',
    stev: 'https://www.gesetze.li/konso/2010437000',
    ahv: 'https://www.ahv.li/fileadmin/user_upload/Dokumente/Online-Schalter/MB/AHV-IV-FAK-MB-1-01-2026--AHV-IV-FAK-ALV-Beitraege.pdf',
    self: 'https://www.gesetze.li/konso/1952029000',
    lohn: 'https://www.llv.li/serviceportal2/amtsstellen/stabstelle-regierungskanzlei/bua_64_staatsbeitrag-okp_2027_ag.pdf',
    guide: 'https://www.llv.li/servicekonto/steuerverwaltung/steuererklaerung-2025-fuer-natuerliche-personen-wegleitung.pdf',
    bpvg: 'https://www.gesetze.li/konso/1988012000',
    fak: 'https://www.gesetze.li/konso/1986028000',
    gem: 'https://www.balzers.li/Portal/UserFiles/files/Service/GR-Protokolle/GR-Protokolle_2026/hw_GRPR_61_2026.pdf',
    vat: 'https://www.estv.admin.ch/estv/de/home/mehrwertsteuer/mwst-steuersaetze.html',
    wages: 'https://www.statistikportal.li/de/themen/arbeit-und-erwerb/loehne',
    govPay: DOC_GOV,
    payTable: 'https://www.llv.li/serviceportal2/amtsstellen/amt-fuer-personal-und-organisation/flyer/lohntabelle.pdf',
  };

  const pos = v => Math.max(0, v);
  const tariffOf = s => s.household === 'joint' ? 'c' : s.children > 0 ? 'b' : 'a';

  function landTax(x, tf) {
    let v = 0;
    for (const [from, r, d] of TARIFF[tf]) if (x > from) v = r * x - d;
    return pos(v);
  }
  const marginal = (x, tf) => { let r = 0; for (const [from, rr] of TARIFF[tf]) if (x > from) r = rr; return r; };

  // One earner's contributions. The pension plan (BPVG) insures the whole AHV wage once it reaches the entry threshold.
  function social(G) {
    const alv = P.alv * Math.min(G, P.alvCap);
    const ahvEe = EE * G, ahvEr = ER * G;
    const bpvg = G >= P.bpvg.entry ? P.bpvg.rate / 2 * Math.min(G, P.bpvg.cap) : 0;
    return { G, inc: G, prof: Math.min(G, P.prof), ahvEe, ahvEr, alv, ee: ahvEe + alv, er: ahvEr + alv, bpvg, bpvgEr: bpvg, kk: G > 0 ? P.kk : 0 };
  }

  function selfSocial(G) {
    const flat = G <= P.flat.max ? P.flat.rate * G : 0, inc = G - flat;
    const base = Math.max(inc, P.self.minBase), sf = Math.min(G, SELF * base);
    return { G, inc, prof: flat, base, sf, ee: sf, er: 0, bpvg: 0, bpvgEr: 0, kk: 0, m: G / 12 };
  }

  // Taxable income and tax of one household. ers: the earners' social() or selfSocial() results.
  function household(ers, s) {
    const tf = tariffOf(s), kids = s.children, married = tf === 'c';
    const gross = ers.reduce((a, e) => a + e.G, 0);
    const prof = ers.reduce((a, e) => a + e.prof, 0);
    const contrib = ers.reduce((a, e) => a + e.ee + e.bpvg, 0);
    const ins = (married ? P.ins.married : P.ins.single) + kids * P.ins.kid;
    const kidDed = kids * P.kid;
    const ti = pos(gross - prof - contrib - ins - kidDed);
    const exLimit = 12 * (P.exMin[tf] + kids * P.exMin.kid);
    const income = ers.reduce((a, e) => a + e.inc, 0), exempt = income <= exLimit;
    const land = exempt ? 0 : landTax(ti, tf);
    const gem = land * s.local / 100;
    return { tf, gross, income, prof, contrib, ins, kidDed, ti, exLimit, exempt, land, gem, total: land + gem };
  }

  // Your share = the household with your pay minus the household without it.
  function incomeTaxes(u, s, env) {
    const p = s.household === 'joint' ? env.partner : null;
    const w = household(p ? [u, p] : [u], s);
    const wo = household(p ? [p] : [], s);
    return { w, wo, land: w.land - wo.land, gem: w.gem - wo.gem, total: w.total - wo.total };
  }

  // Kinderzulage does not depend on pay; a couple counts half of it here.
  function childAllowance(s) {
    const n = s.pa ? s.children : 0;
    if (!n) return { month: 0, share: 0, v: 0 };
    const month = n * (n >= 3 ? P.kz.many : P.kz.child) + (s.household === 'joint' ? 0 : n * P.kz.single);
    const share = s.household === 'joint' ? .5 : 1;
    return { month, share, v: 12 * month * share };
  }

  function computeFreelance(G, s, env) {
    const u = selfSocial(G), tax = incomeTaxes(u, s, env || { partner: social(0) }), kz = childAllowance(s);
    const net = G - u.sf - tax.total + kz.v;
    const vat = s.vat ? pos(net) * s.vatRate / (100 + s.vatRate) : 0;
    return {
      G, cost: G, net, u, tax, kz, regime: 'freelance',
      parts: { er: 0, bpvgEr: 0, sf: u.sf, ee: 0, bpvg: 0, land: tax.land, gem: tax.gem, kz: -kz.v, vat },
    };
  }

  function compute(G, s, env) {
    if (s.regime === 'freelance') return computeFreelance(G, s, env);
    const min = s.regime === 'minister';
    const u = social(G);
    u.m = G / (min ? 12 : s.factor);
    const tax = incomeTaxes(u, s, env || { partner: social(0) }), kz = childAllowance(s);
    const cost = G + u.er + u.bpvgEr + u.kk;
    const net = G - u.ee - u.bpvg - tax.total + kz.v + u.kk;
    const vat = s.vat ? pos(net) * s.vatRate / (100 + s.vatRate) : 0;
    return {
      G, cost, net, u, tax, kz, regime: min ? 'minister' : undefined,
      parts: { er: u.er, bpvgEr: u.bpvgEr, sf: 0, ee: u.ee, bpvg: u.bpvg, land: tax.land, gem: tax.gem, kz: -kz.v, vat },
    };
  }

  const COMP_KEYS = ['er', 'bpvgEr', 'sf', 'ee', 'bpvg', 'land', 'gem', 'kz', 'vat'];
  const COMP_COLORS = {
    er: 'var(--k-er)', bpvgEr: 'var(--k-vm)', sf: 'var(--k-ee)', ee: 'var(--k-ee)', bpvg: 'var(--k-vm)', land: 'var(--k-fed)', gem: 'var(--k-com)', kz: 'var(--k-pa)', vat: 'var(--k-vat)',
  };
  const ROW_DEFS = [
    { key: 'full', color: 'var(--c-full)', set: COMP_KEYS, base: 'cost' },
    { key: 'work', color: 'var(--c-work)', set: COMP_KEYS.filter(k => k !== 'vat'), base: 'cost' },
    { key: 'employee', color: 'var(--c-emp)', set: ['ee', 'bpvg', 'land', 'gem', 'kz'], base: 'G' },
  ];
  const BASE_TIP = { cost: 'cost', G: 'gross' };

  const rate = r => pct(r, [0, 1, 2, 3].find(d => Math.abs(Math.round(r * 100 * 10 ** d) - r * 100 * 10 ** d) < 1e-6) ?? 3);
  const mul = s => 1 + s.local / 100;

  function tips(x) {
    const s = x.s;
    const ministerTips = {
      gross: () => `<h4>${t('bd.minGross')}</h4><p>${t('tip.minGross', eur(GOV.pm), eur(GOV.deputy), eur(GOV.minister))}</p>${sources('govPay')}`,
      cost: () => `<h4>${t('bd.stateCost')}</h4><p>${t('tip.stateCost')}</p>`,
    };
    const tipBuilders = {
      ministerRules: () => `<h4>${t('ministerOn')}</h4><p>${t('tip.ministerRules', eur(TOP20))}</p>${sources('govPay', 'payTable')}`,
      factor12: () => `<h4>${t('tip.monthsPaid', 12)}</h4><p>${t('tip.f12')}</p>`,
      factor13: () => `<h4>${t('tip.monthsPaid', 13)}</h4><p>${t('tip.f13')}</p>`,
      joint: () => `<h4>${t('tip.jointH')}</h4><p>${t('tip.joint')}</p>${sources('steg')}`,
      paToggle: () => `<h4>${t('comp.kz')}</h4><p>${t('tip.kzToggle')}</p>${sources('fak')}`,
      localRule: () => `<h4>${t('comp.gem')}</h4><p>${t('tip.localRule')}</p>${sources('steg', 'gem')}`,
      gross: r => `<h4>${t('bd.gross')}</h4><p>${r ? t('tip.grossCalc', eur2(r.u.m), num(s.factor, 0), eur(r.G)) : ''} ${t('tip.gross')}</p>`,
      cost: r => {
        if (!r) return `<h4>${t('tip.costH')}</h4><p>${t('tip.costShort')}</p>`;
        return `<h4>${t('bd.cost')}</h4><table>
          <tr><td>${t('bd.gross')}</td><td>${eur(r.G)}</td></tr>
          <tr><td>${t('comp.er')}</td><td>${eur(r.parts.er)}</td></tr>
          <tr><td>${t('comp.bpvgEr')}</td><td>${eur(r.parts.bpvgEr)}</td></tr>
          <tr><td>${t('bd.kk')}</td><td>${eur(r.u.kk)}</td></tr>
          <tr class="t"><td>${t('tip.costH')}</td><td>${eur(r.cost)}</td></tr></table>`;
      },
      er: r => `<h4>${t('comp.er')}</h4><p>${t('tip.er', eur(P.alvCap))}</p>
        ${r && r.G > 0 ? `<table>
          <tr><td>${rate(ER)} × ${eur(r.G)}</td><td>${eur(r.u.ahvEr)}</td></tr>
          <tr><td>ALV ${rate(P.alv)} × ${eur(Math.min(r.G, P.alvCap))}</td><td>${eur(r.u.alv)}</td></tr>
          <tr class="t"><td>${t('total')}</td><td>${eur(r.parts.er)}</td></tr></table>` : ''}${sources('ahv')}`,
      ee: r => `<h4>${t('comp.ee')}</h4><p>${t('tip.ee', eur(P.alvCap))}</p>
        ${r && r.G > 0 ? `<table>
          <tr><td>${rate(EE)} × ${eur(r.G)}</td><td>${eur(r.u.ahvEe)}</td></tr>
          <tr><td>ALV ${rate(P.alv)} × ${eur(Math.min(r.G, P.alvCap))}</td><td>${eur(r.u.alv)}</td></tr>
          <tr class="t"><td>${t('total')}</td><td>${eur(r.parts.ee)}</td></tr></table>` : ''}${sources('ahv')}`,
      bpvg: r => `<h4>${t('comp.bpvg')}</h4><p>${t('tip.bpvg', eur(P.bpvg.entry), eur(P.bpvg.cap))}</p>
        ${r && r.u.bpvg > 0 ? `<p>4% × ${eur(Math.min(r.G, P.bpvg.cap))} = <b>${eur(r.u.bpvg)}</b></p>` : ''}${sources('bpvg')}`,
      bpvgEr: r => `<h4>${t('comp.bpvgEr')}</h4><p>${t('tip.bpvgEr')}</p>
        ${r && r.u.bpvgEr > 0 ? `<p>4% × ${eur(Math.min(r.G, P.bpvg.cap))} = <b>${eur(r.u.bpvgEr)}</b></p>` : ''}${sources('bpvg')}`,
      kk: () => `<h4>${t('bd.kk')}</h4><p>${t('tip.kk', eur2(180.5), eur(P.kk))}</p>${sources('lohn')}`,
      prof: () => `<h4>${t('bd.prof')}</h4><p>${t('tip.prof', eur(P.prof))}</p>${sources('steg', 'stev')}`,
      contrib: () => `<h4>${t('bd.contrib')}</h4><p>${t('tip.contrib')}</p>${sources('steg')}`,
      ins: () => `<h4>${t('bd.ins')}</h4><p>${t('tip.ins', eur(P.ins.single), eur(P.ins.married), eur(P.ins.kid))}</p>${sources('steg', 'guide')}`,
      kids: () => `<h4>${t('bd.kids')}</h4><p>${t('tip.kids', eur(P.kid))}</p>${sources('steg')}`,
      taxable: r => `<h4>${t('bd.taxable')}</h4><p>${t('tip.taxable')}</p>${r ? `<p><b>${eur(r.tax.w.ti)}</b></p>` : ''}`,
      exempt: r => `<h4>${t('bd.exempt')}</h4><p>${t('tip.exempt', eur(P.exMin.a), eur(P.exMin.b), eur(P.exMin.c), eur(P.exMin.kid))}</p>${r ? `<p>${t('tip.exemptCalc', eur(r.tax.w.income), eur(r.tax.w.exLimit))}</p>` : ''}${sources('stev')}`,
      land: r => {
        const tf = r ? r.tax.w.tf : tariffOf(s);
        return `<h4>${t('comp.land')}</h4><p>${t('tip.land.' + tf)}</p>
          ${r && r.tax.w.land > 0 ? `<p>${t('tip.landCalc', eur(r.tax.w.ti), rate(marginal(r.tax.w.ti, tf)), eur(r.tax.w.land))}</p>` : ''}
          ${r && s.household === 'joint' ? `<p>${t('tip.share', eur(r.parts.land))}</p>` : ''}${sources('steg')}`;
      },
      gem: r => {
        const c = x.commune();
        return `<h4>${t('comp.gem')}</h4><p>${t('tip.gem', c ? esc(c.name) : '', num(s.local, 0) + '%')}</p>
          ${r && r.tax.w.gem > 0 ? `<p>${num(s.local, 0)}% × ${eur(r.tax.w.land)} = <b>${eur(r.tax.w.gem)}</b></p>` : ''}
          ${r && s.household === 'joint' ? `<p>${t('tip.share', eur(r.parts.gem))}</p>` : ''}${sources('steg', 'gem')}`;
      },
      kz: r => `<h4>${t('comp.kz')}</h4><p>${t('tip.kz', eur(P.kz.child), eur(P.kz.many), eur(P.kz.single))}</p>
        ${r && r.kz.month ? `<p>${eur(r.kz.month)}${t('aMonth')} × 12${r.kz.share < 1 ? ' × ½' : ''} = <b>${eur(r.kz.v)}</b></p>` : ''}${sources('fak')}`,
      vat: r => `<h4>${t('tip.vatH')}</h4>
        <p>${t('tip.vat1', vr(s.vatRate) + '%', eur(100), eur(100 + s.vatRate, 2), eur(s.vatRate, 2))}</p>
        <p>${t('tip.vat2', vr(s.vatRate), vr(100 + s.vatRate), pct(x.vatShare(), 2))}</p>
        ${r ? `<p>${t('tip.vat3', eur(r.net), pct(x.vatShare(), 2), eur(r.parts.vat))}</p>` : ''}
        <p class="m">${t('tip.vatM')}</p>${sources('vat')}`,
      net: r => `<h4>${t('bd.net')}</h4><p>${t('tip.net', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('yourNetPay')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? t('tip.yoursCalc', eur(r.net - r.parts.vat), pct((r.net - r.parts.vat) / r.cost)) : ''}</p>`,
    };
    const flat = pct(P.flat.rate, 0), top = eur(P.flat.max);
    const freelanceTips = {
      cost: () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`,
      gross: r => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}${r ? ` ${eur2(r.u.m)} × 12 = <b>${eur(r.G)}</b>` : ''}</p>`,
      sf: r => `<h4>${t('comp.sf')}</h4><p>${t('tip.sf', eur(P.self.minBase), eur(SELF * P.self.minBase))}</p>${r ? `<table>
        ${['ahv', 'iv', 'fak', 'vk'].map(k => `<tr><td>${t('self.' + k)} ${rate(P.self[k])}</td><td>${eur(P.self[k] * r.u.base)}</td></tr>`).join('')}
        <tr class="t"><td>${rate(SELF)} × ${eur(r.u.base)}</td><td>${eur(r.parts.sf)}</td></tr></table>` : ''}${sources('self', 'fak')}`,
      prof: () => `<h4>${t('f.bd.prof')}</h4><p>${t('f.tip.prof', flat, top)}</p>${sources('stev', 'guide')}`,
      contrib: () => `<h4>${t('f.bd.contrib')}</h4><p>${t('f.tip.contrib')}</p>${sources('steg', 'guide')}`,
      taxable: r => `<h4>${t('bd.taxable')}</h4><p>${t('f.tip.taxable')}</p>${r ? `<p><b>${eur(r.tax.w.ti)}</b></p>` : ''}${sources('steg')}`,
      exempt: r => `<h4>${t('bd.exempt')}</h4><p>${t('f.tip.exempt', eur(P.exMin.a), eur(P.exMin.b), eur(P.exMin.c), eur(P.exMin.kid))}</p>${r ? `<p>${t('f.tip.exemptCalc', eur(r.tax.w.income), eur(r.tax.w.exLimit))}</p>` : ''}${sources('stev')}`,
      net: r => `<h4>${t('f.yourNetSalary')}</h4><p>${t('f.tip.net', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('f.yourNetSalary')}</h4><p>${s.vat ? t('tip.yoursVat') : t('f.tip.yoursNoVat')}${r ? ` <b>${eur(r.net - r.parts.vat)}</b> (${pct((r.net - r.parts.vat) / r.cost)})` : ''}</p>`,
    };
    return { tipBuilders, ministerTips, freelanceTips };
  }

  function breakdown(r, x) {
    const s = x.s, p = r.parts, w = r.tax.w, c = x.commune(), min = r.regime === 'minister', fl = r.regime === 'freelance', joint = s.household === 'joint';
    const gross = t(fl ? 'f.basis.gross' : min ? 'bd.minGross' : 'bd.gross');
    const L = [{ op: '', k: 'gross', label: gross, v: r.G }];
    if (!fl) {
      L.push({ op: '+', k: 'er', label: t('comp.er'), v: p.er, tax: p.er, cls: 'sub' });
      if (p.bpvgEr > 0) L.push({ op: '+', k: 'bpvgEr', label: t('comp.bpvgEr'), v: p.bpvgEr, tax: p.bpvgEr, cls: 'sub' });
      if (r.u.kk > 0) L.push({ op: '+', k: 'kk', label: t('bd.kk'), v: r.u.kk, cls: 'sub' });
      L.push({ op: '=', k: 'cost', label: t(min ? 'bd.stateCost' : 'bd.cost'), v: r.cost, cls: 'tot' });
    }
    if (!fl || joint) L.push({ op: '', k: 'gross', label: joint ? t(fl ? 'f.bd.grossHh' : 'bd.grossHh') : gross, v: w.gross, cls: fl ? 'sub' : undefined });
    if (w.prof > 0) L.push({ op: '−', k: 'prof', label: t(fl && !joint ? 'f.bd.prof' : 'bd.prof'), v: w.prof, cls: 'sub' });
    L.push({ op: '−', k: 'contrib', label: t(fl && !joint ? 'f.bd.contrib' : 'bd.contrib'), v: w.contrib, cls: 'sub' });
    L.push({ op: '−', k: 'ins', label: t('bd.ins'), v: w.ins, cls: 'sub' });
    if (w.kidDed > 0) L.push({ op: '−', k: 'kids', label: t('bd.kids'), v: w.kidDed, cls: 'sub' });
    L.push({ op: '=', k: 'taxable', label: t(joint ? 'bd.taxableHh' : 'bd.taxable'), v: w.ti, cls: 'sub' });
    if (!fl) L.push({ op: '', k: 'gross', label: gross, v: r.G });
    if (fl) L.push({ op: '−', k: 'sf', label: t('comp.sf'), v: p.sf, tax: p.sf });
    else L.push({ op: '−', k: 'ee', label: t('comp.ee'), v: p.ee, tax: p.ee });
    if (p.bpvg > 0) L.push({ op: '−', k: 'bpvg', label: t('comp.bpvg'), v: p.bpvg, tax: p.bpvg });
    if (w.exempt && w.gross > 0) L.push({ op: '', k: 'exempt', label: t('bd.exempt'), v: 0, cls: 'sub' });
    L.push({ op: '−', k: 'land', label: t(joint ? 'bd.landShare' : 'comp.land'), v: p.land, tax: p.land });
    L.push({ op: '−', k: 'gem', label: `${t(joint ? 'bd.gemShare' : 'comp.gem')} (${num(s.local, 0)}%${c ? ', ' + c.name : ''})`, v: p.gem, tax: p.gem });
    if (r.kz.v > 0) L.push({ op: '+', k: 'kz', label: t('comp.kz'), v: r.kz.v, tax: p.kz });
    if (r.u.kk > 0) L.push({ op: '+', k: 'kk', label: t('bd.kk'), v: r.u.kk });
    L.push({ op: '=', k: 'net', label: t(fl ? 'f.yourNetSalary' : 'bd.net'), v: r.net, cls: 'tot' });
    return L;
  }

  function zones(x) {
    const s = x.s, env = x.env(), M = x.months(), fl = s.regime === 'freelance', T = TARIFF[tariffOf(s)], last = T[T.length - 1];
    const at = v => [v / M, v / M], run = m => compute(m * M, s, env);
    // Where the household's tax starts, and where the second rate takes over. A partner who already pays tax leaves no start to show.
    const idle = run(0).tax.wo.land > 0;
    const start = idle ? null : x.firstMonthly(m => run(m).tax.total > 0, 0, 50000);
    const second = start && x.firstMonthly(m => run(m).tax.w.ti > T[1][0], 0, 50000);
    const high = x.firstMonthly(m => run(m).tax.w.ti > last[0], 0, 200000);
    const w = start ? run(start).tax.w : null, lump = w && run(start).tax.total > 10 ? eur(run(start).tax.total) : '';
    return [
      ...(fl ? [
        { k: 'flat', kind: 'cliff', band: at(P.flat.max), args: [eur(P.flat.max), pct(P.flat.rate, 0)] },
      ] : [
        { k: 'bpvgIn', kind: 'cliff', band: at(P.bpvg.entry), args: [eur(P.bpvg.entry), eur(P.bpvg.rate / 2 * P.bpvg.entry)] },
        { k: 'bpvgMax', kind: 'relief', band: at(P.bpvg.cap), args: [eur(P.bpvg.cap), pct(P.bpvg.rate, 0)] },
      ]),
      start && { k: 'taxStart', kind: 'step', band: [start, Math.max(start, second)], args: [eur(T[0][0]), rate(T[0][1] * mul(s)), rate(T[1][1] * mul(s)), lump, w ? eur(w.exLimit) : ''] },
      high && { k: 'top', kind: 'step', band: [high, high], args: [eur(last[0]), rate(last[1]), rate(last[1] * mul(s)), s.household === 'joint'] },
    ];
  }

  return {
    GAPS: ['communes2026', 'noCheck', 'freelance', 'freelanceCover', 'spouse', 'kidAge', 'kzSplit', 'pension', 'healthEr', 'insDed', 'median', 'govPay', 'noLandtag', 'next', 'notIncl'],
    P, SRC, REF_WAGES, POLITICIANS, ROW_DEFS, COMP_KEYS, COMP_COLORS, BASE_TIP,
    currency: 'CHF', nextStep: 100,
    regions: [], sizes: [], minRoles: MIN_ROLES, factors: [12, 13], factorDigits: 0, vatStandard: 8.1,
    features: { pa: true },
    state: { salary: 7401, factor: 12, minRole: 'minister', pa: true, commune: 'vaduz', region: '', local: 150, vatRate: 8.1, size: '' },
    urlFields: {
      months: ['factor', 'num', [12, 13]], kz: ['pa', 'bool'],
      commune: ['commune', 'str'], surcharge: ['local', 'num'], role: ['minRole', 'str', MIN_ROLES],
    },
    local: { label: 'localLabel', tip: 'localRule', digits: 0, step: 5, range: () => [150, 250], notDue: () => false, hideInMinister: false },
    parseCommunes: list => list.map(([name, rate, region, id]) => ({ name, rate, region: '', sub: t('area.' + region), area: region, id })),
    communeLabel: c => c.name,
    communeTag: c => `${num(c.rate, 0)}%`,
    communeHint: c => t('communeHint', num(c.rate, 0) + '%', t('area.' + c.area)),
    minSalary: role => GOV[role],
    env: s => ({ partner: social(Math.max(0, s.partnerGross || 0)) }),
    compute,
    own: (p, plain, env) => ({ net: compute(p.lo, { ...plain, regime: 'minister' }, env).net, allow: 0 }),
    segLabels: {}, recvLabels: { kz: 'kzReceived' },
    polNote: p => 'polNote.' + p.regime,
    polTipNote: p => 'polTipNote.' + p.key,
    polSrc: () => t('src.govPay'),
    polNoteLink: 'govPay',
    refKeys: ['social', 'self', 'bpvg', 'tax', 'deductions', 'communes', 'family', 'vat', 'minister', 'notIncl'],
    tips, breakdown, zones,
    freelance: { kinds: ['sole'], src: { sole: ['self', 'steg'] } },
  };
};
