// Swedish salary rules for income year 2026. Loaded by ../index.html?country=se.
window.TAX_COUNTRY = ({ t, eur, eur2, num, pct, int, vr, esc, link, sources }) => {
  const MIN_ROLES = ['minister', 'pm'];
  // The shell's employer-size row is used for the worker's age: it changes both employer fees and personal tax.
  const AGES = ['std', 'youth', 'senior'];
  const RENTS = ['low', 'mid', 'high'];
  const PBB = 59200, IBB = 83400, INF = Infinity;

  const P = {
    pbb: PBB,
    state: { at: 643000, r: .20 },
    pf: { r: .07, min: .423 * PBB, cap: 8.07 * IBB },
    ps: { r: .01, max: 1184 },
    fi: { lo: 40000, r: .0075, max: 1500 },
    er: { std: .3142, youth: .2081, youthCap: 25000, youthMonths: 9, senior: .1021 },
    // Own contributions of a sole trader: standard deduction before tax, then a 7.5% cut on the profit.
    ega: { std: .2897, senior: .1021, off: { std: .25, senior: .10 }, cut: .075, cutFrom: 40000, cutMax: 15000 },
    // National averages, used when the rate is set by hand rather than from a municipality.
    begrAvg: .26, kyrkaAvg: 1.06,
    bb: { child: 1250, extra: [0, 0, 150, 730, 1740, 2990] },
    // Bostadsbidrag for families, monthly. The part of the rent that counts and the amount for children, by number of children (3 or more alike).
    bo: { from: 1400, to: [6800, 7900, 8600], half: .5, kids: [1500, 2000, 2650], taper: .2, lo: { single: 12500, couple: 6250 }, min: 100 },
    // Försäkringskassan's average housing cost for 0, 1 and 2 children, then per extra child: small towns, Gothenburg, Stockholm.
    rent: { low: [6650, 8375, 10525, 2150], mid: [8150, 9525, 11775, 2250], high: [8975, 10625, 13625, 3000] },
    // Riksnorm, monthly: children aged 7 to 10; a 4-year-old eats lunch at preschool. Shared costs by household size.
    fs: { single: 3940, couple: 7100, kid: 3820, small: 2720, shared: [1280, 1410, 1790, 2030, 2330, 2640, 2830], more: 190 },
    // Fee ceiling since July 2026: preschool for the youngest, after-school care for the next two.
    care: { free: 10000, cap: 61560, rate: [.03, .01, .01] },
    brackets: [[643000, 0], [Infinity, .20]],
  };

  // SCB wage structure statistics 2025, full-time equivalent, whole economy. Sweden has no statutory minimum wage.
  const REF_WAGES = [
    { key: 'med', m: 38300, year: 2025, color: '--w-med' },
    { key: 'avg', m: 42900, year: 2025, color: '--w-avg' },
  ];

  // Monthly fees from 1 July 2026 (ministers) and 1 January 2026 (MPs), × 12.
  const GOV = { pm: 211000 * 12, minister: 166500 * 12, mp: 81400 * 12 };
  const DOC_MIN = 'https://www.regeringen.se/regeringskansliet/arvoden-och-ersattningar/';
  const DOC_MP = 'https://riksdagen.se/sv/sa-funkar-riksdagen/ledamoternas-arvoden-och-villkor/ledamoternas-arvoden/';
  const POLITICIANS = [
    { kind: 'stat', key: 'pm', icon: '⭐', regime: 'pm', lo: GOV.pm, hi: GOV.pm, url: DOC_MIN },
    { kind: 'stat', key: 'speaker', icon: '🔔', regime: 'mp', lo: GOV.pm, hi: GOV.pm, url: DOC_MP },
    { kind: 'stat', key: 'minister', icon: '💼', regime: 'minister', lo: GOV.minister, hi: GOV.minister, url: DOC_MIN },
    { kind: 'stat', key: 'mp', icon: '🏛️', regime: 'mp', lo: GOV.mp, hi: GOV.mp, url: DOC_MP },
    { kind: 'gov', name: 'Erik Thedéen', role: 'rb', lo: 3600000, hi: 3600000, url: 'https://www.riksbank.se/globalassets/media/rapporter/arsredovisning/svenska/arsredovisning-for-sveriges-riksbank-2025.pdf' },
    { kind: 'corp', name: 'Mikael Inglander', role: 'sbab', lo: 6642000, hi: 8603000, url: 'https://www.sbab.se/download/18.521ef89919cdfb3fcbc4ca/1773906586742/Ers%C3%A4ttningsrapport%202025.pdf' },
    { kind: 'corp', name: 'Erik Brandsma', role: 'sveaskog', lo: 5323000, hi: 7030000, url: 'https://www.sveaskog.se/globalassets/om-sveaskog/bolagsstyrning/ny-ersattningsrapport-2025.pdf' },
  ];

  const SRC = {
    skv433: 'https://skatteverket.se/download/18.1522bf3f19aea8075ba55c/1765284655603/teknisk-beskrivning-skv-433-2026-utgava-36.pdf',
    skvRates: 'https://www.skatteverket.se/privat/skatter/beloppochprocent/2026.4.1522bf3f19aea8075ba89.html',
    skvData: 'https://skatteverket.entryscape.net/rowstore/dataset/c67b320b-ffee-4876-b073-dd9236cd2a99',
    scb: 'https://www.scb.se/hitta-statistik/statistik-efter-amne/offentlig-ekonomi/finanser-for-den-kommunala-sektorn/kommunalskatterna/pong/statistiknyhet/kommunalskatterna-2026/',
    agFees: 'https://www.livsmedelsforetagen.se/app/uploads/2026/02/cirkular-avgifter-och-premier-for-ar-2026.pdf',
    youth: 'https://skatteverket.se/omoss/pressochmedia/nyheter/2026/nyheter/lagrearbetsgivaravgifterforungdomar.5.70685bee19c85dd5dd02b10.html',
    bb: 'https://www.forsakringskassan.se/privatperson/e-tjanster-blanketter-och-informationsmaterial/aktuella-belopp',
    skvPct: 'https://skatteverket.se/download/18.1522bf3f19aea8075ba3285/1767885159120/belopp-och-procentsatser-for-inkomstaret-2026.pdf',
    ega: 'https://skatteverket.se/foretag/drivaforetag/foretagsformer/enskildnaringsverksamhet/egenavgifter.4.361dc8c15312eff6fd1f678.html',
    foodVat: 'https://www.riksdagen.se/en/news/articles/2026/feb/25/temporarily-reduced-vat-on-food_cmsd274f5ec-c794-4c1f-8eaf-7811a27dfcb5en/',
    vat: 'https://www.skatteverket.se/foretag/moms/saljavarorochtjanster/momssatspavarorochtjanster.4.58d555751259e4d66168000409.html',
    wages: 'https://www.ekonomifakta.se/sakomraden/arbetsmarknad/loner/medianlon-och-genomsnittslon-i-sverige_1210924.html',
    minPay: DOC_MIN,
    mpPay: DOC_MP,
    rb: 'https://www.riksbank.se/globalassets/media/rapporter/arsredovisning/svenska/arsredovisning-for-sveriges-riksbank-2025.pdf',
    sbab: 'https://www.sbab.se/download/18.521ef89919cdfb3fcbc4ca/1773906586742/Ers%C3%A4ttningsrapport%202025.pdf',
    sveaskog: 'https://www.sveaskog.se/globalassets/om-sveaskog/bolagsstyrning/ny-ersattningsrapport-2025.pdf',
    bo: 'https://www.forsakringskassan.se/privatperson/familj-och-barn/bostadsbidrag-for-barnfamiljer/ansok-om-bostadsbidrag-for-barnfamiljer',
    boLaw: 'https://data.riksdagen.se/dokument/sfs-2010-110.html',
    rents: 'https://www.forsakringskassan.se/download/18.52e39cb919a5da2058ee5/1763649706557/genomsnittlig-och-hogsta-godtagbara-boendekostnad-avseende-ar-2026.pdf',
    norm: 'https://svenskforfattningssamling.se/sites/default/files/sfs/2025-11/SFS2025-1046.pdf',
    care: 'https://svenskforfattningssamling.se/sites/default/files/sfs/2026-01/SFS2026-3.pdf',
  };

  const pos = v => Math.max(0, v);
  let FEES = {};
  // The fees arrive after the first render: reading this makes the page compute again.
  const loaded = Vue.ref(0);
  const feesOf = s => (loaded.value, FEES[s.commune]) || { begr: P.begrAvg, kyrka: P.kyrkaAvg };

  // Grundavdrag on fastställd förvärvsinkomst; the tax office rounds it up to the next 100 kr, smoothed out here.
  function grund(f) {
    const b = PBB;
    if (f <= .99 * b) return .423 * b;
    if (f <= 2.72 * b) return .423 * b + .2 * (f - .99 * b);
    if (f <= 3.11 * b) return .77 * b;
    if (f <= 7.88 * b) return .77 * b - .1 * (f - 3.11 * b);
    return .293 * b;
  }
  // Extra grundavdrag for those 66 or older on 1 January.
  function forhojt(f) {
    const b = PBB;
    if (f <= .91 * b) return .687 * b;
    if (f <= 1.11 * b) return .885 * b - .2 * f;
    if (f <= 1.965 * b) return .6 * b + .057 * f;
    if (f <= 2.72 * b) return .333 * b + .1949 * f;
    if (f <= 3.11 * b) return .3949 * f - .212 * b;
    if (f <= 3.24 * b) return .4949 * f - .523 * b;
    if (f <= 5 * b) return .356 * f - .073 * b;
    if (f <= 7.88 * b) return .017 * b + .338 * f;
    if (f <= 8.08 * b) return .703 * b + .251 * f;
    if (f <= 11.16 * b) return 2.732 * b;
    if (f <= 12.84 * b) return 9.651 * b - .62 * f;
    return 1.691 * b;
  }
  // Jobbskatteavdrag, before the cap at what's left of the municipal tax.
  function jsa(f, ga, ki, senior) {
    const b = PBB;
    if (senior) return f <= 1.75 * b ? .22 * f : f <= 5.24 * b ? .2635 * b + .07 * f : .6293 * b;
    const base = f <= .91 * b ? f : f <= 3.24 * b ? .91 * b + .3874 * (f - .91 * b) : f <= 8.08 * b ? 1.813 * b + .251 * (f - 3.24 * b) : 3.027 * b;
    return pos(base - ga) * ki;
  }

  function employeeSide(G, age = 'std') {
    const f = pos(G), senior = age === 'senior';
    const gaOrd = grund(f);
    const ga = Math.min(f, gaOrd + (senior ? forhojt(f) : 0));
    const fee = f >= P.pf.min ? P.pf.r * Math.min(f, P.pf.cap) : 0;
    return { G, m: 0, f, gaOrd, ga, T: f - ga, fee, senior };
  }

  function incomeTaxes(u, s) {
    const ki = s.local / 100, fees = feesOf(s);
    const kommunal = ki * u.T, state = P.state.r * pos(u.T - P.state.at);
    const pfCredit = Math.min(u.fee, kommunal + state);
    const komLeft = pos(kommunal - pfCredit);
    const jsaFull = jsa(u.f, u.gaOrd, ki, u.senior);
    const jsaUsed = Math.min(jsaFull, komLeft);
    const fiFull = u.T <= P.fi.lo ? 0 : Math.min(P.fi.max, P.fi.r * (u.T - P.fi.lo));
    const fiUsed = Math.min(fiFull, komLeft - jsaUsed);
    const begr = fees.begr / 100 * u.T, kyrka = s.cadre ? fees.kyrka / 100 * u.T : 0;
    const ps = Math.min(P.ps.max, P.ps.r * u.T);
    return {
      ki, kommunal, state, pfCredit, jsaFull, jsaUsed, fiFull, fiUsed, begr, kyrka, ps, fees,
      kom: komLeft - jsaUsed - fiUsed, stat: state - pos(pfCredit - kommunal),
    };
  }

  // Barnbidrag doesn't depend on pay; a couple shares it half and half.
  function childBenefit(s) {
    const n = s.pa ? s.children : 0;
    if (!n) return { month: 0, share: 0, v: 0 };
    const extra = n <= 5 ? P.bb.extra[n] : P.bb.extra[5] + (n - 5) * P.bb.child;
    const month = n * P.bb.child + extra, share = s.household === 'joint' ? .5 : 1;
    return { month, share, v: 12 * month * share };
  }

  const rentOf = s => { const r = P.rent[s.rent], n = s.children; return n > 2 ? r[2] + (n - 2) * r[3] : r[n]; };
  const careFee = (pay, kids) => P.care.rate.slice(0, kids).reduce((a, r) => a + r, 0) * pos(Math.min(pay, P.care.cap) - P.care.free);
  const canWelfare = s => s.regime !== 'freelance' && s.size !== 'senior';

  // Monthly help for a household; each person is { pay, net } a month.
  function helpFor(people, s) {
    const n = s.children, k = Math.min(n, 3) - 1, couple = people.length > 1, b = P.bo, w = P.fs, rent = rentOf(s);
    const pay = people.reduce((a, p) => a + p.pay, 0), net = people.reduce((a, p) => a + p.net, 0);
    let bo = n ? b.half * pos(Math.min(rent, b.to[k]) - b.from) + b.kids[k] - b.taper * people.reduce((a, p) => a + pos(p.pay - b.lo[couple ? 'couple' : 'single']), 0) : 0;
    if (bo < b.min) bo = 0;
    const paidCare = s.care && n > 0, fee = paidCare ? careFee(pay, n) : 0, care = paidCare ? careFee(INF, n) - fee : 0;
    const size = people.length + n;
    const need = w[couple ? 'couple' : 'single'] + n * w.kid - (paidCare ? w.kid - w.small : 0) + w.shared[Math.min(size, 7) - 1] + pos(size - 7) * w.more + rent + fee;
    const fs = s.welfare && canWelfare(s) ? pos(need - net - childBenefit(s).month - bo) : 0;
    return { bo, care, fs, need, fee, total: bo + care + fs };
  }

  // As in the other countries, help for a household without any pay isn't counted as something your job takes away.
  function benefits(me, s, env) {
    if (!s.pa || s.regime === 'minister') return { v: 0 };
    const pu = s.household === 'joint' ? env.partner : null;
    const now = helpFor(pu ? [me, pu] : [me], s);
    const wo = pu && pu.pay > 0 ? helpFor([{ pay: 0, net: 0 }, pu], s) : null, without = wo ? wo.total : 0;
    return { v: 12 * (now.total - without), now, wo, without };
  }

  function employerFees(G, age) {
    const e = P.er;
    if (age === 'senior') return { er: e.senior * G, youthCut: 0 };
    const youthCut = age === 'youth' ? e.youthMonths / 12 * (e.std - e.youth) * Math.min(G, 12 * e.youthCap) : 0;
    return { er: e.std * G - youthCut, youthCut };
  }

  const seniorKey = s => s.size === 'senior' ? 'senior' : 'std';
  const vatOf = (net, s) => s.vat ? pos(net) * s.vatRate / (100 + s.vatRate) : 0;

  // Enskild firma: tax and contributions are both worked out on the profit after the standard deduction.
  function computeFreelance(G, s, env) {
    const e = P.ega, k = seniorKey(s), off = e.off[k] * G, profit = G - off;
    const cut = k === 'std' && profit > e.cutFrom ? Math.min(e.cutMax, e.cut * profit) : 0;
    const ega = e[k] * profit - cut;
    const u = { ...employeeSide(profit, s.size), G, m: G / 12, off, profit, cut, ega };
    const tax = incomeTaxes(u, s), bb = childBenefit(s);
    const own = G - ega - u.fee - tax.kom - tax.stat - tax.begr - tax.ps - tax.kyrka;
    const ben = benefits({ pay: profit / 12, net: own / 12 }, s, env), net = own + bb.v + ben.v;
    return {
      G, cost: G, net, u, tax, bb, ben, youthCut: 0, age: s.size, vatShare: s.vatRate / (100 + s.vatRate), regime: 'freelance',
      parts: { er: 0, ega, pf: u.fee, kom: tax.kom, stat: tax.stat, fee: tax.begr + tax.ps, kyrka: tax.kyrka, bb: -bb.v, ben: -ben.v, vat: vatOf(net, s) },
    };
  }

  // The partner is an employee of standard age.
  function partnerOf(s) {
    const G = pos(Number(s.partnerGross) || 0), u = employeeSide(G), tax = incomeTaxes(u, s);
    return { pay: G / 12, net: (G - u.fee - tax.kom - tax.stat - tax.begr - tax.ps - tax.kyrka) / 12 };
  }

  function compute(G, s, env) {
    if (s.regime === 'freelance') return computeFreelance(G, s, env);
    const min = s.regime === 'minister', age = min ? 'std' : s.size;
    const u = employeeSide(G, age);
    u.m = G / (min ? 12 : s.factor);
    const tax = incomeTaxes(u, s), bb = childBenefit(s);
    const { er, youthCut } = G > 0 ? employerFees(G, age) : { er: 0, youthCut: 0 };
    const cost = G + er;
    const own = G - u.fee - tax.kom - tax.stat - tax.begr - tax.ps - tax.kyrka;
    const ben = benefits({ pay: G / 12, net: own / 12 }, s, env), net = own + bb.v + ben.v;
    const vatShare = s.vatRate / (100 + s.vatRate);
    return {
      G, cost, net, u, tax, bb, ben, youthCut, age, vatShare, regime: min ? 'minister' : undefined,
      parts: { er, ega: 0, pf: u.fee, kom: tax.kom, stat: tax.stat, fee: tax.begr + tax.ps, kyrka: tax.kyrka, bb: -bb.v, ben: -ben.v, vat: vatOf(net, s) },
    };
  }

  const COMP_KEYS = ['er', 'ega', 'pf', 'kom', 'stat', 'fee', 'kyrka', 'bb', 'ben', 'vat'];
  const COMP_COLORS = { er: 'var(--k-er)', ega: 'var(--k-er)', pf: 'var(--k-ee)', kom: 'var(--k-com)', stat: 'var(--k-fed)', fee: 'var(--k-csg)', kyrka: 'var(--k-reg)', bb: 'var(--k-vm)', ben: 'var(--k-pa)', vat: 'var(--k-vat)' };
  const ROW_DEFS = [
    { key: 'full', color: 'var(--c-full)', set: COMP_KEYS, base: 'cost' },
    { key: 'work', color: 'var(--c-work)', set: COMP_KEYS.filter(k => k !== 'vat'), base: 'cost' },
    { key: 'employee', color: 'var(--c-emp)', set: ['pf', 'kom', 'stat', 'fee', 'kyrka', 'bb', 'ben'], base: 'G' },
  ];
  const BASE_TIP = { cost: 'cost', G: 'gross' };

  function tips(x) {
    const s = x.s;
    const rate = r => pct(r, Math.round(r * 1e4) % 100 ? 2 : 0);
    const ministerTips = {
      gross: () => `<h4>${t('bd.minGross')}</h4><p>${t('tip.minGross', eur(GOV.pm / 12), eur(GOV.minister / 12))}</p>${sources('minPay')}`,
      cost: () => `<h4>${t('bd.stateCost')}</h4><p>${t('tip.stateCost')}</p>`,
    };
    const ageTip = () => `<h4>${t('employerSize')}</h4><p>${t('tip.size')}</p>${sources('skvPct', 'youth', 'skv433')}`;
    const tipBuilders = {
      ministerRules: () => `<h4>${t('ministerOn')}</h4><p>${t('tip.ministerRules')}</p>${sources('minPay', 'mpPay')}`,
      factor12: () => `<h4>${t('tip.monthsPaid', 12)}</h4><p>${t('tip.f12')}</p>`,
      'factor12.11': () => `<h4>${t('tip.monthsPaid', num(12.11, 2))}</h4><p>${t('tip.f1211')}</p>`,
      joint: () => `<h4>${t('tip.jointH')}</h4><p>${t('tip.joint')}</p>`,
      cadre: () => `<h4>${t('cadre')}</h4><p>${t('tip.church', num(feesOf({ ...s }).kyrka, 2) + '%')}</p>${sources('skvData')}`,
      paToggle: () => `<h4>${t('includePa')}</h4><p>${t('tip.paToggle')}</p><p class="m">${t('tip.bbToggle')}</p>${sources('bo', 'norm', 'bb')}`,
      rent: () => `<h4>${t('rentLevel')}</h4><p>${t('tip.rent', eur(rentOf(s)))}</p>${sources('rents')}`,
      welfare: () => `<h4>${t('opt.welfare')}</h4><p>${t('tip.welfare')}</p>${sources('norm')}`,
      care: () => `<h4>${t('opt.care')}</h4><p>${t('tip.care', eur(careFee(INF, s.children)), eur(P.care.cap))}</p>${sources('care')}`,
      ben: r => {
        const b = r && r.ben, d = b && b.now, line = (k, v) => Math.abs(v) > .5 ? `<tr><td>${t(k)}</td><td>${eur(v)}</td></tr>` : '';
        return `<h4>${t('comp.ben')}</h4><p>${t('tip.ben')}</p>${d ? `<table>
          ${line('ben.bo', d.bo)}${line('ben.care', d.care)}${line('ben.fs', d.fs)}
          <tr class="t"><td>${t('tip.benMonth')}</td><td>${eur(d.total)}</td></tr>
          ${line('tip.benWithout', -b.without)}
          <tr class="t"><td>${t('tip.benYear')}</td><td>${eur(b.v)}</td></tr></table>` : ''}<p class="m">${t('tip.benM')}</p>${sources('bo', 'boLaw', 'rents', 'norm', 'care')}`;
      },
      komRule: () => `<h4>${t('comp.kom')}</h4><p>${t('tip.komRule', num(x.localRange()[0], 2) + '%', num(x.localRange()[1], 2) + '%')}</p>${sources('skvData', 'scb')}`,
      size: ageTip,
      gross: r => `<h4>${t('bd.gross')}</h4><p>${r ? t('tip.grossCalc', eur2(r.u.m), num(s.factor, s.factor % 1 ? 2 : 0), eur(r.G)) : ''} ${t('tip.gross')}</p>`,
      cost: r => {
        if (!r) return `<h4>${t('tip.costH')}</h4><p>${t('tip.costShort')}</p>`;
        return `<h4>${t('bd.cost')}</h4><table>
          <tr><td>${t('bd.gross')}</td><td>${eur(r.G)}</td></tr>
          <tr><td>${t('comp.er')}</td><td>${eur(r.parts.er)}</td></tr>
          <tr class="t"><td>${t('tip.costH')}</td><td>${eur(r.cost)}</td></tr></table>
          <p class="m">${t('tip.costM')}</p>`;
      },
      er: r => {
        const age = r ? r.age : s.size;
        const head = age === 'senior' ? t('tip.erSenior') : t('tip.er');
        return `<h4>${t('comp.er')}</h4><p>${head}</p>
          ${r && r.G > 0 ? `<table>
            <tr><td>${pct(age === 'senior' ? P.er.senior : P.er.std, 2)} × ${eur(r.G)}</td><td>${eur(r.parts.er + r.youthCut)}</td></tr>
            ${r.youthCut > 0 ? `<tr><td>− ${t('tip.youthCut')}</td><td>−${eur(r.youthCut)}</td></tr>` : ''}
            <tr class="t"><td>${t('total')} ${pct(r.parts.er / r.G, 2)}</td><td>${eur(r.parts.er)}</td></tr></table>` : ''}
          <p class="m">${t('tip.erM')}</p>${sources('skvPct', 'agFees', 'youth')}`;
      },
      pf: r => `<h4>${t('comp.pf')}</h4><p>${t('tip.pf', eur(P.pf.min), eur(P.pf.cap))}</p>
          ${r ? `<table><tr><td>7% × ${eur(Math.min(r.u.f, P.pf.cap))}</td><td>${eur(r.u.fee)}</td></tr>
            <tr><td>${t('tip.pfCredit')}</td><td>−${eur(r.tax.pfCredit)}</td></tr></table>` : ''}${sources('skv433')}`,
      ga: r => `<h4>${t('bd.ga')}</h4><p>${t('tip.ga', eur(.423 * PBB), eur(.77 * PBB), eur(.293 * PBB))}</p>
          ${r && r.u.senior ? `<p>${t('tip.gaSenior')}</p>` : ''}
          ${r ? `<p><b>${eur(r.u.ga)}</b></p>` : ''}${sources('skv433')}`,
      taxable: r => `<h4>${t('bd.taxable')}</h4><p>${t('tip.taxable', r ? ` = <b>${eur(r.u.T)}</b>` : '')}</p>`,
      kom: r => {
        const c = x.commune();
        if (!r) return `<h4>${t('comp.kom')}</h4><p>${t('tip.komShort')}</p>${sources('skvData', 'skv433')}`;
        const tx = r.tax;
        return `<h4>${t('comp.kom')}</h4><p>${t('tip.kom', c && esc(c.name), num(s.local, 2) + '%')}</p><table>
          <tr><td>${num(s.local, 2)}% × ${eur(r.u.T)}</td><td>${eur(tx.kommunal)}</td></tr>
          ${tx.pfCredit > 0 ? `<tr><td>− ${t('tip.pfCredit')}</td><td>−${eur(Math.min(tx.pfCredit, tx.kommunal))}</td></tr>` : ''}
          ${tx.jsaUsed > 0 ? `<tr><td>− ${t('bd.jsa')}${tx.jsaUsed < tx.jsaFull - .5 ? ` (${t('tip.capped', eur(tx.jsaFull))})` : ''}</td><td>−${eur(tx.jsaUsed)}</td></tr>` : ''}
          ${tx.fiUsed > 0 ? `<tr><td>− ${t('bd.fi')}</td><td>−${eur(tx.fiUsed)}</td></tr>` : ''}
          <tr class="t"><td>${t('youPay')}</td><td>${eur(r.parts.kom)}</td></tr></table>${sources('skvData', 'skv433')}`;
      },
      jsa: r => `<h4>${t('bd.jsa')}</h4><p>${t(r && r.u.senior ? 'tip.jsaSenior' : 'tip.jsa')}</p>${r ? `<p><b>${eur(r.tax.jsaUsed)}</b>${t('aYear')}</p>` : ''}${sources('skv433')}`,
      fi: r => `<h4>${t('bd.fi')}</h4><p>${t('tip.fi')}</p>${r ? `<p><b>${eur(r.tax.fiUsed)}</b>${t('aYear')}</p>` : ''}${sources('skv433')}`,
      stat: r => `<h4>${t('comp.stat')}</h4><p>${t('tip.stat', eur(P.state.at))}</p>
          ${r && r.parts.stat > 0 ? `<p>20% × (${eur(r.u.T)} − ${eur(P.state.at)}) = <b>${eur(r.parts.stat)}</b></p>` : ''}${sources('skv433')}`,
      fee: r => {
        const f = feesOf(s);
        return `<h4>${t('comp.fee')}</h4><p>${t('tip.fee', num(f.begr, 3) + '%', eur(P.ps.max))}</p>
          ${r ? `<table><tr><td>${t('tip.begr')} ${num(f.begr, 3)}%</td><td>${eur(r.tax.begr)}</td></tr>
            <tr><td>${t('tip.ps')}</td><td>${eur(r.tax.ps)}</td></tr>
            <tr class="t"><td>${t('total')}</td><td>${eur(r.parts.fee)}</td></tr></table>` : ''}${sources('skvData', 'skv433')}`;
      },
      kyrka: r => `<h4>${t('comp.kyrka')}</h4><p>${t('tip.church', num(feesOf(s).kyrka, 2) + '%')}</p>
          ${r && s.cadre ? `<p><b>${eur(r.parts.kyrka)}</b>${t('aYear')}</p>` : ''}${sources('skvData')}`,
      bb: r => `<h4>${t('comp.bb')}</h4><p>${t('tip.bb', eur(P.bb.child))}</p>
          ${r && r.bb.month ? `<p>${eur(r.bb.month)}${t('aMonth')} × 12${r.bb.share < 1 ? ' × ½' : ''} = <b>${eur(r.bb.v)}</b></p>` : ''}${sources('bb')}`,
      vat: r => `<h4>${t('tip.vatH')}</h4>
        <p>${t('tip.vat1', vr(s.vatRate) + '%', eur(100), eur(100 + s.vatRate, 2), eur(s.vatRate, 2))}</p>
        <p>${t('tip.vat2', vr(s.vatRate), vr(100 + s.vatRate), pct(x.vatShare(), 2))}</p>
        ${r ? `<p>${t('tip.vat3', eur(r.net), pct(x.vatShare(), 2), eur(r.parts.vat))}</p>` : ''}
        <p class="m">${t('tip.vatM')}</p>${sources('vat', 'foodVat')}`,
      net: r => `<h4>${t('bd.net')}</h4><p>${t('tip.net', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('yourNetPay')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? t('tip.yoursCalc', eur(r.net - r.parts.vat), pct((r.net - r.parts.vat) / r.cost)) : ''}</p>`,
    };
    const k = seniorKey(s), e = P.ega;
    const row = (label, v, cls = '') => `<tr${cls}><td>${label}</td><td>${eur(v)}</td></tr>`;
    const turnover = () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`;
    const freelanceTips = {
      cost: turnover,
      gross: turnover,
      size: () => `<h4>${t('employerSize')}</h4><p>${t('tip.flSize')}</p>${sources('ega', 'skv433')}`,
      off: r => `<h4>${t('bd.off')}</h4><p>${t('tip.off', pct(e.off[k], 0))}</p>
          ${r ? `<p>${t('tip.offNext', eur(r.u.off), eur(r.u.ega), eur(r.u.off - r.u.ega))}</p>` : ''}${sources('ega')}`,
      profit: r => `<h4>${t('bd.profit')}</h4><p>${t('tip.profit')}</p>${r ? `<p><b>${eur(r.u.profit)}</b></p>` : ''}${sources('ega')}`,
      ega: r => `<h4>${t('comp.ega')}</h4><p>${t(k === 'senior' ? 'tip.egaSenior' : 'tip.ega')}</p>
          ${r ? `<table>${row(`${pct(e[k], 2)} × ${eur(r.u.profit)}`, r.u.ega + r.u.cut)}
            ${r.u.cut > 0 ? row(`− ${t('tip.egaCut')}`, -r.u.cut) : ''}${row(t('total'), r.u.ega, ' class="t"')}</table>` : ''}${sources('ega', 'skvPct')}`,
      pf: r => `<h4>${t('comp.pf')}</h4><p>${t('tip.flPf', eur(P.pf.min), eur(P.pf.cap))}</p>
          ${r ? `<table>${row(`7% × ${eur(Math.min(r.u.f, P.pf.cap))}`, r.u.fee)}${row(t('tip.pfCredit'), -r.tax.pfCredit)}</table>` : ''}${sources('skv433')}`,
      taxable: r => `<h4>${t('bd.taxable')}</h4><p>${t('tip.flTaxable', r ? ` = <b>${eur(r.u.T)}</b>` : '')}</p>`,
      jsa: r => `<h4>${t('bd.jsa')}</h4><p>${t(k === 'senior' ? 'tip.jsaSenior' : 'tip.flJsa')}</p>${r ? `<p><b>${eur(r.tax.jsaUsed)}</b>${t('aYear')}</p>` : ''}${sources('skv433')}`,
      net: r => `<h4>${t('f.yourNetSalary')}</h4><p>${t('tip.flNet', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
      yours: r => `<h4>${t('tip.yoursH')}</h4><p>${t(s.vat ? 'tip.flYoursVat' : 'tip.flYours')}${r ? ` <b>${eur(r.net - r.parts.vat)}</b> (${pct((r.net - r.parts.vat) / r.cost)})` : ''}</p>`,
    };
    return { tipBuilders, ministerTips, freelanceTips };
  }

  function breakdown(r, x) {
    const s = x.s, p = r.parts, u = r.u, tx = r.tax, c = x.commune(), min = r.regime === 'minister', fl = r.regime === 'freelance';
    const L = fl ? [
      { op: '', k: 'gross', label: t('f.basis.gross'), v: r.G },
      { op: '−', k: 'off', label: t('bd.off'), v: u.off, cls: 'sub' },
      { op: '=', k: 'profit', label: t('bd.profit'), v: u.profit, cls: 'sub' },
      { op: '−', k: 'ga', label: t('bd.ga'), v: u.ga, cls: 'sub' },
      { op: '=', k: 'taxable', label: t('bd.taxable'), v: u.T, cls: 'sub' },
      { op: '', k: 'gross', label: t('f.basis.gross'), v: r.G },
      { op: '−', k: 'ega', label: t('comp.ega'), v: p.ega, tax: p.ega },
    ] : [
      { op: '', k: 'gross', label: t(min ? 'bd.minGross' : 'bd.gross'), v: r.G },
      { op: '+', k: 'er', label: t('comp.er'), v: p.er, tax: p.er, cls: 'sub' },
      { op: '=', k: 'cost', label: t(min ? 'bd.stateCost' : 'bd.cost'), v: r.cost, cls: 'tot' },
      { op: '', k: 'gross', label: t(min ? 'bd.minGross' : 'bd.gross'), v: r.G },
      { op: '−', k: 'ga', label: t('bd.ga'), v: u.ga, cls: 'sub' },
      { op: '=', k: 'taxable', label: t('bd.taxable'), v: u.T, cls: 'sub' },
      { op: '', k: 'gross', label: t(min ? 'bd.minGross' : 'bd.gross'), v: r.G },
    ];
    if (p.pf > 0) L.push({ op: '−', k: 'pf', label: t('comp.pf'), v: p.pf, tax: p.pf });
    L.push({ op: '−', k: 'kom', label: `${t('bd.komGross')} (${num(s.local, 2)}%${c ? ', ' + c.name : ''})`, v: tx.kommunal, tax: tx.kommunal });
    if (tx.pfCredit > 0) L.push({ op: '+', k: 'pf', label: t('tip.pfCredit'), v: tx.pfCredit, tax: -tx.pfCredit, cls: 'sub' });
    if (tx.jsaUsed > 0) L.push({ op: '+', k: 'jsa', label: t('bd.jsa'), v: tx.jsaUsed, tax: -tx.jsaUsed, cls: 'sub' });
    if (tx.fiUsed > 0) L.push({ op: '+', k: 'fi', label: t('bd.fi'), v: tx.fiUsed, tax: -tx.fiUsed, cls: 'sub' });
    if (tx.state > 0) L.push({ op: '−', k: 'stat', label: t('comp.stat'), v: tx.state, tax: tx.state });
    L.push({ op: '−', k: 'fee', label: t('comp.fee'), v: p.fee, tax: p.fee });
    if (p.kyrka > 0) L.push({ op: '−', k: 'kyrka', label: `${t('comp.kyrka')} (${num(feesOf(s).kyrka, 2)}%)`, v: p.kyrka, tax: p.kyrka });
    if (r.bb.v > 0) L.push({ op: '+', k: 'bb', label: t('comp.bb'), v: r.bb.v, tax: p.bb });
    if (Math.abs(p.ben) > .5) L.push({ op: p.ben < 0 ? '+' : '−', k: 'ben', label: t('comp.ben'), v: Math.abs(p.ben), tax: p.ben });
    L.push({ op: '=', k: 'net', label: t(fl ? 'f.yourNetSalary' : 'bd.net'), v: r.net, cls: 'tot' });
    return L;
  }

  // The basic deduction cancels out against the earned income credit, so the curve follows the credit's own thresholds.
  function zones(x) {
    const s = x.s, fl = s.regime === 'freelance', age = s.regime === 'minister' ? 'std' : s.size, senior = age === 'senior';
    const keep = fl ? 1 - P.ega.off[seniorKey(s)] : 1, ki = s.local / 100, m = v => v / keep / x.months(), at = v => [m(v), m(v)];
    const first = test => x.firstMonthly(mm => test(compute(mm * x.months(), s, x.env())), 0, 1e6) || 0;
    const covered = first(r => r.u.fee > 0 && r.tax.pfCredit >= r.u.fee - .5), taxed = first(r => r.parts.kom > .5);
    const month = v => x.fmtM(v, 100) + x.perUnit(), slow = 3.24 * PBB, flat = 8.08 * PBB, shrink = [11.16 * PBB, 12.84 * PBB];
    const slopes = [.3874, .251].map(v => pct(v * ki, 1));
    const cutFull = P.ega.cutMax / P.ega.cut;
    const help = mm => compute(mm * x.months(), s, x.env()).ben.now, on = s.pa && s.regime !== 'minister', kids = s.children;
    const topup = on && help(1).fs > 0 ? x.firstMonthly(mm => help(mm).fs <= 0) : 0, past = Math.max(1, topup + 1);
    const bo = on ? help(past).bo : 0, care = on ? help(past).care : 0, joint = s.household === 'joint', two = joint && s.partnerGross > 0;
    const fade = bo > 0 && [x.firstMonthly(mm => help(mm).bo < bo - 1, past), x.firstMonthly(mm => help(mm).bo <= 0, past)];
    const fee = care > 1 && [x.firstMonthly(mm => help(mm).care < care - 1, past), x.firstMonthly(mm => help(mm).care < 1, past)];
    return [
      topup && { k: 'topup', kind: 'trap', band: [1, topup], args: [bo > 0] },
      fade && { k: 'fade', kind: 'trap', band: fade, args: [eur(bo), pct(P.bo.taper, 0), eur(P.bo.lo[joint ? 'couple' : 'single']), joint, two] },
      fee && { k: 'care', kind: 'trap', band: fee, args: [pct(P.care.rate.slice(0, kids).reduce((a, r) => a + r, 0), 0), eur(P.care.cap), two, eur(P.care.free)] },
      { k: 'pension', kind: 'cliff', band: at(P.pf.min), args: [eur(P.pf.r * P.pf.min), eur(P.pf.min), month(covered), fl] },
      fl && !senior && { k: 'cutStart', kind: 'relief', band: [m(P.ega.cutFrom) - 1000, m(P.ega.cutFrom)], args: [eur(P.ega.cutFrom), eur(P.ega.cut * P.ega.cutFrom)] },
      { k: senior ? 'taxStartSenior' : 'taxStart', kind: 'step', band: [taxed, taxed], args: [num(s.local, 2) + '%', fl] },
      !senior && !fl && { k: 'creditSlow', kind: 'step', band: at(slow), args: slopes },
      !senior && fl && { k: 'cutMax', kind: 'step', band: [m(slow), m(cutFull)], args: [...slopes, eur(P.ega.cutMax)] },
      age === 'youth' && !fl && { k: 'youthCap', kind: 'step', band: at(12 * P.er.youthCap), args: [eur(P.er.youthCap), pct(P.er.youth, 2), pct(P.er.std, 2)] },
      !senior && { k: 'creditMax', kind: 'step', band: at(flat), args: [eur(flat), slopes[1], fl] },
      senior && { k: 'seniorMax', kind: 'step', band: at(flat), args: [eur(flat), fl] },
      !senior && { k: 'state', kind: 'step', band: at(P.state.at + .293 * PBB), args: [eur(P.state.at)] },
      senior && { k: 'seniorFade', kind: 'step', band: at(shrink[0]), args: [month(m(shrink[1])), eur(P.state.at)] },
    ].filter(z => z && (z.k === 'topup' || z.band[1] > topup));
  }

  // Social benefits a month on 1 January 2027, for the compare page and the map: see `social` in add_country.md.
  const SOCIAL = {
    minIncome: { name: 'försörjningsstöd', single: 5170, couple: 9260, couple2: 15730, housing: 'separate', housingSingle: 9250, from: '2027-01', src: ['https://socialstyrelsen.se/globalassets/sharepoint-dokument/dokument-webb/ovrigt/riksnormen-for-forsorjningsstod-2027.pdf', 'https://www.forsakringskassan.se/download/18.368b99071a1b96c16ec528/1795188958324/genomsnittlig-och-hogsta-godtagbara-boendekostnad-avseende-ar-2027.pdf', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'] },
    unemployment: { name: 'arbetslöshetsersättning (a-kassa)', rate: 80, base: 'gross', rateLater: 70, laterFrom: 5, min: null, max: 27200, atMedian: 27200, months: 14, needMonths: 4, needWithin: 12, from: '2025-10', src: ['https://www.akademikernasakassa.se/en/benefits/new-law-on-october-1-2025/how-days-and-benefit-levels-are-calculated', 'https://www.lo.se/media/lmmd0mbq/sa_funkar_den_nya_a-kassan.pdf'] },
    child: { name: 'barnbidrag', one: P.bb.child, two: 2650, tested: false, until: 16, from: '2027-01', src: ['https://www.forsakringskassan.se/privatperson/e-tjanster-blanketter-och-informationsmaterial/aktuella-belopp'] },
    leave: { motherWeeks: 0, motherPay: 0, fatherWeeks: 2, fatherPay: 75, sharedWeeks: 69, sharedPay: 66, from: '2027-01', src: ['https://www.forsakringskassan.se/privatperson/foralder/foraldrapenning', 'https://www.forsakringskassan.se/privatperson/e-tjanster-blanketter-och-informationsmaterial/aktuella-belopp', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'], fatherReserved: 14.9 },
    sick: { pay: 75, waitDays: 1, employerWeeks: 2, maxWeeks: null, from: '2027-01', src: ['https://www.forsakringskassan.se/privatperson/e-tjanster-blanketter-och-informationsmaterial/aktuella-belopp', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en', 'https://www.forsakringskassan.se/download/18.59f869491a22ee3dc7d18a/1796711441625/privatekonomi-vid-langvarig-sjukfranvaro-korta-analyser-2026-7.pdf'] },
    pension: { ageMen: 67, ageWomen: 67, floor: 12069, minFull: null, from: '2027-01', src: ['https://www.forsakringskassan.se/privatperson/e-tjanster-blanketter-och-informationsmaterial/aktuella-belopp', 'https://www.pensionsmyndigheten.se/content/dam/pensionsmyndigheten/blanketter---broschyrer---faktablad/broschyrer-och-faktablad/faktablad/2025/PM-7615-Garantipension-26-01.pdf', 'https://www.pensionsmyndigheten.se/ga-i-pension/planera-din-pension/hojd-pensionsalder', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'] },
    health: { kind: 'tax' },
    // No recent official source confirms these.
    unsure: [],
  };

  return {
    social: SOCIAL,
    P, SRC, REF_WAGES, POLITICIANS,
    benParts: r => ({ ben: r.ben && r.ben.now && [r.ben.now, r.ben.wo, 12, { bo: t('ben.bo'), care: t('ben.care'), fs: t('ben.fs') }] }),
    GAPS: ['next', 'schablon', 'flLeft', 'creditOrder', 'rounding', 'youth', 'age', 'church', 'vatFood', 'bb', 'benWho', 'benRent', 'benWelfare', 'benCare', 'benYouth', 'benYear', 'benOut', 'wages', 'minYear', 'minFees', 'corpPay', 'notIncl'], ROW_DEFS, COMP_KEYS, COMP_COLORS, BASE_TIP,
    currency: 'SEK', nextStep: 1000,
    regions: [], sizes: AGES, minRoles: MIN_ROLES, factors: [12, 12.11], factorDigits: 2, vatStandard: 25,
    features: { cadre: true, pa: true },
    benefits: ['ben'], rents: RENTS,
    options: [{ key: 'welfare', show: canWelfare }, { key: 'care', show: s => s.children > 0 }],
    state: { salary: 38300, factor: 12, minRole: 'minister', cadre: false, pa: true, rent: 'mid', welfare: true, care: false, commune: '0180', region: '', local: 30.55, vatRate: 25, size: 'std' },
    urlFields: {
      months: ['factor', 'num', [12, 12.11]], church: ['cadre', 'bool'], bb: ['pa', 'bool'], rent: ['rent', 'str', RENTS], welfare: ['welfare', 'bool'], care: ['care', 'bool'],
      commune: ['commune', 'str'], kom: ['local', 'num'], age: ['size', 'str', AGES], role: ['minRole', 'str', MIN_ROLES],
    },
    local: { label: 'komLabel', tip: 'komRule', digits: 2, step: .01, range: list => list.length ? [Math.min(...list.map(c => c.rate)), Math.max(...list.map(c => c.rate))] : [28.93, 35.65], notDue: () => false, hideInMinister: false },
    parseCommunes: list => {
      FEES = Object.fromEntries(list.map(([, , begr, kyrka, code]) => [code, { begr, kyrka }]));
      loaded.value++;
      return list.map(([name, rate, begr, kyrka, code, lan]) => ({ name, rate, begr, kyrka, region: '', sub: lan, id: code }));
    },
    communeLabel: c => c.name,
    communeTag: c => `${num(c.rate, 2)}%`,
    communeHint: c => t('komHint', num(c.rate, 2) + '%', num(c.begr, 3) + '%', num(c.kyrka, 2) + '%'),
    minSalary: role => GOV[role],
    env: s => ({ partner: partnerOf(s) }),
    compute,
    own: (p, plain, env) => ({ net: compute(p.lo, { ...plain, regime: 'minister' }, env).net, allow: 0 }),
    segLabels: { ben: 'benLost' }, recvLabels: { bb: 'bbReceived', ben: 'benReceived' },
    polNote: p => 'polNote.' + p.regime,
    polTipNote: p => 'polTipNote.' + (p.role || p.key),
    polSrc: p => t('src.' + (p.role || (p.regime === 'mp' ? 'mpPay' : 'minPay'))),
    polNoteLink: 'minPay',
    refKeys: ['er', 'fl', 'taxable', 'credits', 'fees', 'bb', 'vat', 'minister', 'ben', 'notIncl'],
    tips, breakdown, zones,
    freelance: { kinds: ['firma'], keepSizes: true, src: { firma: ['ega', 'skvPct'] } },
  };
};
