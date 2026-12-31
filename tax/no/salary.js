// Norwegian salary rules for income year 2026. Loaded by ../index.html?country=no.
window.TAX_COUNTRY = ({ t, eur, eur2, num, pct, int, vr, esc, link, sources }) => {
  const INF = Infinity;
  // Arbeidsgiveravgift zone of the employer; zone V is also where the Finnmark tax rules apply to residents.
  const ZONES = { z1: .141, z1a: .106, z2: .106, z3: .064, z4: .051, z4a: .079, z5: 0 };
  const REGIONS = Object.keys(ZONES);
  const MIN_ROLES = ['minister', 'pm'];
  // The four bostøtte groups: most towns, nine mid-size ones, five big cities, Oslo.
  const RENTS = ['low', 'mid', 'high', 'top'];

  const P = {
    general: .22, generalNorth: .185,
    pf: 114540,
    minst: { r: .46, max: 95700 },
    north: 45000,
    tryg: { r: .076, free: .108, lo: 99650, cap: .25 },
    brackets: [[226100, 0], [318300, .017], [725050, .04], [980100, .137], [1467200, .168], [INF, .178]],
    // Bostøtte, monthly, rates of June 2026: rent limit by household size, plus an amount for expensive towns.
    bo: { cover: .737, cap: [7686, 9481, 10498, 11515, 12532], extra: { low: 0, mid: 1060, high: 1590, top: 2332 }, own: 2215, steps: [[11455, .1644], [20440, .6356]], adult: .13, kid: .15, min: 63 },
    // Sosialhjelp, the state's guide rates per month. Children aged 6 to 10, or 4 when in kindergarten.
    sh: { single: 8300, couple: 13800, kid: 4150, small: 4050 },
    // Kindergarten: 11 months a year, 20 of 45 hours free under the income limit.
    care: { price: 1200 * 11 / 12, free: 20 / 45, below: 692465 },
  };

  const REF_WAGES = [
    { key: 'med', m: 55800, year: 2025, color: '--w-med' },
    { key: 'avg', m: 62070, year: 2025, color: '--w-avg' },
  ];

  // Yearly pay from 1 May 2026, set by the Storting.
  const GOV = { pm: 2234978, minister: 1815703, president: 2234978, mp: 1272209 };
  const DOC_PAY = 'https://www.stortinget.no/no/Stortinget-og-demokratiet/Representantene/Okonomiske-rettigheter/Lonnsutvikling/';
  const DOC_NBIM = 'https://www.nbim.no/contentassets/6db259ec684645ebbf171cacbe7cc7de/annual-report-2025.pdf';
  const POLITICIANS = [
    { kind: 'stat', key: 'pm', icon: '⭐', lo: GOV.pm, hi: GOV.pm, url: DOC_PAY },
    { kind: 'stat', key: 'president', icon: '🔔', lo: GOV.president, hi: GOV.president, url: DOC_PAY },
    { kind: 'stat', key: 'minister', icon: '💼', lo: GOV.minister, hi: GOV.minister, url: DOC_PAY },
    { kind: 'stat', key: 'mp', icon: '🏛️', lo: GOV.mp, hi: GOV.mp, url: DOC_PAY },
    // Salary paid in 2025 and the annual salary at 31 December 2025.
    { kind: 'gov', name: 'Nicolai Tangen', role: 'nbim', lo: 7172790, hi: 7606000, url: DOC_NBIM },
  ];

  const SRC = {
    general: 'https://www.skatteetaten.no/satser/alminnelig-inntekt/',
    pf: 'https://www.skatteetaten.no/satser/personfradrag/',
    minst: 'https://www.skatteetaten.no/satser/minstefradrag/',
    trinn: 'https://www.skatteetaten.no/satser/trinnskatt/',
    tryg: 'https://www.skatteetaten.no/satser/trygdeavgift/',
    self: 'https://www.skatteetaten.no/nn/bedrift-og-organisasjon/skatt-for-bedrift-og-organisasjon/skattemelding-for-naringsdrivande/fradrag/inntekt-formue-og-gjeld/personinntekt-i-enkeltpersonforetak/',
    aga: 'https://www.skatteetaten.no/satser/arbeidsgiveravgift/',
    north: 'https://www.skatteetaten.no/satser/finnmarksfradraget/',
    pwc: 'https://taxsummaries.pwc.com/norway/individual/other-taxes',
    ssb: 'https://www.ssb.no/en/arbeid-og-lonn/lonn-og-arbeidskraftkostnader/statistikk/lonn',
    pay: DOC_PAY,
    nbim: DOC_NBIM,
    bo: 'https://www.regjeringen.no/no/dokumenter/nou-2026-16/id3197323/',
    sh: 'https://www.stortinget.no/globalassets/pdf/dokumentserien/2025-2026/dok15-202526-0695-vedlegg.pdf',
    shNav: 'https://www.nav.no/okonomisk-sosialhjelp',
    care: 'https://www.udir.no/regelverk-og-tilsyn/barnehage/foreldrebetaling/',
  };

  const pos = v => Math.max(0, v);
  const north = s => s.region === 'z5';

  // A sole trader has a higher trygdeavgift rate and no minstefradrag; the rest is the same.
  function person(G, s, self) {
    const n = north(s), tr = self ? P.tryg.free : P.tryg.r;
    const minst = self ? 0 : Math.min(P.minst.max, P.minst.r * G);
    const ai = G - minst;
    const nd = n ? Math.min(P.north, pos(ai)) : 0;
    const base = pos(ai - nd - P.pf);
    const rate = n ? P.generalNorth : P.general;
    const general = rate * base;
    let trinn = 0, lo = 0;
    const steps = [];
    for (const [hi, r] of P.brackets) {
      const part = pos(Math.min(G, hi) - lo);
      if (part > 0 && r > 0) { trinn += part * r; steps.push({ lo, hi, r, part, v: part * r }); }
      lo = hi;
    }
    const tryg = G > P.tryg.lo ? Math.min(tr * G, P.tryg.cap * (G - P.tryg.lo)) : 0;
    return { G, minst, ai, nd, base, rate, general, trinn, steps, tryg, tr, capped: tryg < tr * G - .5 && tryg > 0 };
  }

  const sizeOf = s => (s.household === 'joint' ? 2 : 1) + s.children;
  const rentOf = s => P.bo.cap[Math.min(sizeOf(s), 5) - 1] + P.bo.extra[s.rent];
  const weightOf = s => 1 + (s.household === 'joint' ? P.bo.adult : 0) + P.bo.kid * s.children;
  const hasCare = s => s.children > 0 && !north(s);

  // Monthly help for a household whose rent is right at the bostøtte limit.
  function helpFor(pay, net, s) {
    const b = P.bo, w = P.sh, rent = rentOf(s), x = pay / weightOf(s);
    let bo = b.cover * pos(rent - b.own - b.steps.reduce((a, [at, r]) => a + r * pos(x - at), 0));
    if (bo < b.min) bo = 0;
    const paidCare = s.care && hasCare(s), care = paidCare && pay * 12 < P.care.below ? P.care.price * P.care.free : 0;
    const need = w[s.household === 'joint' ? 'couple' : 'single'] + s.children * w.kid - (paidCare ? w.kid - w.small : 0) + rent + (paidCare ? P.care.price - care : 0);
    const sh = s.welfare && s.regime !== 'freelance' ? pos(need - net - bo) : 0;
    return { bo, care, sh, need, total: bo + care + sh };
  }

  // As in the other countries, help for a household without any pay isn't counted as something your job takes away.
  function benefits(pay, net, s, env) {
    if (!s.pa || s.regime === 'minister') return { v: 0 };
    const pu = env.partner;
    const now = helpFor(pay + pu.pay, net + pu.net, s), wo = pu.pay > 0 ? helpFor(pu.pay, pu.net, s) : null, without = wo ? wo.total : 0;
    return { v: 12 * (now.total - without), now, wo, without };
  }

  function partnerOf(s) {
    const G = s.household === 'joint' ? pos(Number(s.partnerGross) || 0) : 0, u = person(G, s, false);
    return { pay: G / 12, net: (G - u.tryg - u.general - u.trinn) / 12 };
  }

  function compute(G, s, env) {
    const self = s.regime === 'freelance';
    const u = person(G, s, self);
    u.m = G / (self ? 12 : s.factor);
    const erRate = self ? 0 : ZONES[s.region] ?? ZONES.z1;
    const er = erRate * G;
    const own = G - u.tryg - u.general - u.trinn;
    const ben = benefits(G / 12, own / 12, s, env), net = own + ben.v;
    const vatShare = s.vatRate / (100 + s.vatRate);
    const vat = s.vat ? pos(net) * vatShare : 0;
    return { G, cost: G + er, net, u, ben, erRate, vatShare, regime: self ? 'freelance' : undefined,
      parts: { er, ee: self ? 0 : u.tryg, sf: self ? u.tryg : 0, ir: u.general, trinn: u.trinn, ben: -ben.v, vat } };
  }

  const COMP_KEYS = ['er', 'ee', 'sf', 'ir', 'trinn', 'ben', 'vat'];
  const COMP_COLORS = { er: 'var(--k-er)', ee: 'var(--k-ee)', sf: 'var(--k-ee)', ir: 'var(--k-ir)', trinn: 'var(--k-fed)', ben: 'var(--k-pa)', vat: 'var(--k-vat)' };
  const ROW_DEFS = [
    { key: 'full', color: 'var(--c-full)', set: ['er', 'ee', 'sf', 'ir', 'trinn', 'ben', 'vat'], base: 'cost' },
    { key: 'work', color: 'var(--c-work)', set: ['er', 'ee', 'sf', 'ir', 'trinn', 'ben'], base: 'cost' },
    { key: 'employee', color: 'var(--c-emp)', set: ['ee', 'ir', 'trinn', 'ben'], base: 'G' },
  ];
  const BASE_TIP = { cost: 'cost', G: 'gross' };
  const rate = r => pct(r, Math.round(r * 1e4) % 10 ? 2 : 1);

  function tips(x) {
    const s = x.s;
    const row = (label, v) => `<tr><td>${label}</td><td>${eur(v)}</td></tr>`;
    const tot = (label, v) => `<tr class="t"><td>${label}</td><td>${eur(v)}</td></tr>`;
    const tipBuilders = {
      ministerRules: () => `<h4>${t('ministerOn')}</h4><p>${t('tip.ministerRules')}</p>${sources('pay')}`,
      factor12: () => `<h4>${t('tip.monthsPaid', 12)}</h4><p>${t('tip.f12')}</p>`,
      joint: () => `<h4>${t('tip.jointH')}</h4><p>${t('tip.joint')}</p>`,
      reg: () => `<h4>${t('region')}</h4><p>${t('tip.reg', eur(850000))}</p>${sources('aga', 'north')}`,
      paToggle: () => `<h4>${t('comp.ben')}</h4><p>${t('tip.paToggle')}</p>${sources('bo')}`,
      rent: () => `<h4>${t('rentLevel')}</h4><p>${t('tip.rent', eur(rentOf(s)))}</p>${sources('bo')}`,
      welfare: () => `<h4>${t('opt.welfare')}</h4><p>${t('tip.welfare')}</p>${sources('sh', 'shNav')}`,
      care: () => `<h4>${t('opt.care')}</h4><p>${t('tip.care', eur(P.care.below), eur(P.care.price * P.care.free))}</p>${sources('care')}`,
      ben: r => {
        const b = r && r.ben, d = b && b.now, line = (k, v) => Math.abs(v) > .5 ? row(t(k), v) : '';
        return `<h4>${t('comp.ben')}</h4><p>${t('tip.ben')}</p>${d ? `<table>${line('ben.bo', d.bo)}${line('ben.care', d.care)}${line('ben.sh', d.sh)}${tot(t('tip.benMonth'), d.total)}${line('tip.benWithout', -b.without)}${tot(t('tip.benYear'), b.v)}</table>` : ''}<p class="m">${t('tip.benM')}</p>${sources('bo', 'sh', 'shNav', 'care')}`;
      },
      gross: r => `<h4>${t('bd.gross')}</h4><p>${r ? t('tip.grossCalc', eur(r.u.m), s.factor, eur(r.G)) : ''} ${t('tip.gross')}</p>`,
      cost: r => {
        if (!r) return `<h4>${t('tip.costH')}</h4><p>${t('tip.costShort')}</p>`;
        return `<h4>${t('bd.cost')}</h4><table>${row(t('bd.gross'), r.G)}${row(t('comp.er'), r.parts.er)}${tot(t('tip.costH'), r.cost)}</table><p class="m">${t('tip.costM')}</p>`;
      },
      er: r => `<h4>${t('comp.er')}</h4><p>${t('tip.er', t('region.' + s.region), rate(ZONES[s.region] ?? ZONES.z1))}</p>${r ? `<table>${tot(`${rate(r.erRate)} × ${eur(r.G)}`, r.parts.er)}</table>` : ''}<p class="m">${t('tip.erM')}</p>${sources('aga', 'pwc')}`,
      ee: r => `<h4>${t('comp.ee')}</h4><p>${t('tip.ee', eur(P.tryg.lo))}</p>${r && r.G > P.tryg.lo ? `<table>${r.u.capped ? tot(`25% × (${eur(r.G)} − ${eur(P.tryg.lo)})`, r.u.tryg) : tot(`${rate(P.tryg.r)} × ${eur(r.G)}`, r.u.tryg)}</table>` : ''}${sources('tryg')}`,
      minst: r => `<h4>${t('bd.minst')}</h4><p>${t('tip.minst', eur(P.minst.max))}</p>${r ? `<p>−${eur(r.u.minst)}</p>` : ''}${sources('minst')}`,
      north: r => `<h4>${t('bd.north')}</h4><p>${t('tip.north', eur(P.north))}</p>${r ? `<p>−${eur(r.u.nd)}</p>` : ''}${sources('north')}`,
      pf: () => `<h4>${t('bd.pf')}</h4><p>${t('tip.pf', eur(P.pf))}</p>${sources('pf')}`,
      taxable: r => `<h4>${t('bd.taxableNo')}</h4><p>${t('tip.taxable', r ? ` = <b>${eur(r.u.base)}</b>` : '')}</p>`,
      ir: r => `<h4>${t('comp.ir')}</h4><p>${t('tip.ir')}</p>${r ? `<table>${row(t('bd.taxableNo'), r.u.base)}${tot(`${rate(r.u.rate)} × ${eur(r.u.base)}`, r.u.general)}</table>` : ''}${sources('general')}`,
      trinn: r => {
        const body = r && r.u.steps.length ? `<table>${r.u.steps.map((st, i) => row(`${t('tax.step', i + 1)}: ${rate(st.r)} × ${eur(st.part)}`, st.v)).join('')}${tot(t('total'), r.u.trinn)}</table>` : '';
        return `<h4>${t('comp.trinn')}</h4><p>${t('tip.trinn', eur(P.brackets[0][0]))}</p>${body}${sources('trinn')}`;
      },
      vat: r => `<h4>${t('tip.vatH')}</h4>
        <p>${t('tip.vat1', vr(s.vatRate) + '%', eur(100), eur(100 + s.vatRate, 2), eur(s.vatRate, 2))}</p>
        <p>${t('tip.vat2', vr(s.vatRate), vr(100 + s.vatRate), pct(x.vatShare(), 2))}</p>
        ${r ? `<p>${t('tip.vat3', eur(r.net), pct(x.vatShare(), 2), eur(r.parts.vat))}</p>` : ''}
        <p class="m">${t('tip.vatM')}</p>${sources('pwc')}`,
      net: r => `<h4>${t('bd.net')}</h4><p>${t('tip.net', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('yourNetPay')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? t('tip.yoursCalc', eur(r.net - r.parts.vat), pct((r.net - r.parts.vat) / r.cost)) : ''}</p>`,
    };
    const freelanceTips = {
      cost: () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`,
      gross: () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`,
      reg: () => `<h4>${t('f.region')}</h4><p>${t('f.tip.reg', eur(P.north), rate(P.generalNorth), rate(P.general))}</p>${sources('north')}`,
      sf: r => `<h4>${t('comp.sf')}</h4><p>${t('tip.sf', eur(P.tryg.lo), rate(P.tryg.free), rate(P.tryg.r), pct(P.tryg.cap, 0))}</p>${r && r.G > P.tryg.lo ? `<table>${r.u.capped ? tot(`${pct(P.tryg.cap, 0)} × (${eur(r.G)} − ${eur(P.tryg.lo)})`, r.u.tryg) : tot(`${rate(P.tryg.free)} × ${eur(r.G)}`, r.u.tryg)}</table>` : ''}${sources('tryg', 'self')}`,
      taxable: r => `<h4>${t('bd.taxableNo')}</h4><p>${t('f.tip.taxable', r ? ` = <b>${eur(r.u.base)}</b>` : '')}</p>${sources('self')}`,
      trinn: r => {
        const body = r && r.u.steps.length ? `<table>${r.u.steps.map((st, i) => row(`${t('tax.step', i + 1)}: ${rate(st.r)} × ${eur(st.part)}`, st.v)).join('')}${tot(t('total'), r.u.trinn)}</table>` : '';
        return `<h4>${t('comp.trinn')}</h4><p>${t('f.tip.trinn', eur(P.brackets[0][0]))}</p>${body}${sources('trinn', 'self')}`;
      },
      net: r => `<h4>${t('f.yourNetSalary')}</h4><p>${t('f.tip.net', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('f.yourNetPay')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? ` <b>${eur(r.net - r.parts.vat)}</b> (${pct((r.net - r.parts.vat) / r.cost)})` : ''}</p>`,
    };
    return { tipBuilders, ministerTips: {}, freelanceTips };
  }

  function breakdown(r) {
    const p = r.parts, u = r.u, self = r.regime === 'freelance';
    const L = self ? [
      { op: '', k: 'gross', label: t('f.basis.gross'), v: r.G },
      { op: '−', k: 'sf', label: `${t('comp.sf')} (${rate(u.tr)})`, v: p.sf, tax: p.sf },
      { op: '−', k: 'trinn', label: t('comp.trinn'), v: p.trinn, tax: p.trinn },
    ] : [
      { op: '', k: 'gross', label: t('bd.gross'), v: r.G },
      { op: '+', k: 'er', label: `${t('comp.er')} (${rate(r.erRate)})`, v: p.er, tax: p.er, cls: 'sub' },
      { op: '=', k: 'cost', label: t('bd.cost'), v: r.cost, cls: 'tot' },
      { op: '', k: 'gross', label: t('bd.gross'), v: r.G },
      { op: '−', k: 'ee', label: t('comp.ee'), v: p.ee, tax: p.ee },
      { op: '−', k: 'trinn', label: t('comp.trinn'), v: p.trinn, tax: p.trinn },
      { op: '', k: 'minst', label: t('bd.minst'), v: u.minst, cls: 'sub' },
    ];
    if (u.nd > 0) L.push({ op: '', k: 'north', label: t('bd.north'), v: u.nd, cls: 'sub' });
    L.push(
      { op: '', k: 'pf', label: t('bd.pf'), v: P.pf, cls: 'sub' },
      { op: '', k: 'taxable', label: t('bd.taxableNo'), v: u.base, cls: 'sub' },
      { op: '−', k: 'ir', label: `${t('comp.ir')} (${rate(u.rate)})`, v: p.ir, tax: p.ir },
      ...(Math.abs(p.ben) > .5 ? [{ op: p.ben < 0 ? '+' : '−', k: 'ben', label: t('comp.ben'), v: Math.abs(p.ben), tax: p.ben }] : []),
      { op: '=', k: 'net', label: t(self ? 'f.yourNetSalary' : 'bd.net'), v: r.net, cls: 'tot' },
    );
    return L;
  }

  // The phase-in of trygdeavgift, the point where the deductions are used up, then the trinnskatt steps.
  function zones(x) {
    const s = x.s, self = s.regime === 'freelance', f = x.months();
    const tr = self ? P.tryg.free : P.tryg.r;
    const caught = P.tryg.cap * P.tryg.lo / (P.tryg.cap - tr);
    const taxAt = x.firstMonthly(m => person(m * f, s, self).base > 0);
    const step = (k, i) => ({ k, kind: 'step', band: [P.brackets[i][0] / f, P.brackets[i][0] / f],
      args: [rate(P.brackets[i][1]), rate(P.brackets[i + 1][1]), rate(P.brackets[5][1]), x.fmtM(P.brackets[4][0] / f, 100) + x.perUnit()] });
    const help = m => compute(m * f, s, x.env()).ben.now, on = s.pa && s.regime !== 'minister', w = weightOf(s), pay = x.env().partner.pay;
    const topup = on && help(1).sh > 0 ? x.firstMonthly(m => help(m).sh <= 0) : 0, past = Math.max(1, topup + 1);
    const bo = on ? help(past).bo : 0, end = bo > 0 && x.firstMonthly(m => help(m).bo <= 0, past);
    const [slow, fast] = P.bo.steps.map(b => b[0] * w - pay), cliff = P.care.below / 12 - pay;
    return [
      topup && { k: 'topup', kind: 'trap', band: [1, topup], args: [bo > 0] },
      end && slow > past && { k: 'fadeStart', kind: 'step', band: [slow, slow], args: [eur(bo), pay > 0] },
      end && { k: 'fade', kind: 'trap', band: [Math.max(fast, past), end], args: [eur(help(Math.max(fast, past)).bo), pay > 0] },
      on && s.care && hasCare(s) && cliff > past && { k: 'care', kind: 'cliff', band: [cliff, cliff], args: [eur(P.care.below), eur(P.care.price * P.care.free), pay > 0] },
      { k: 'tryg', kind: 'trap', band: [P.tryg.lo / f, caught / f], args: [pct(P.tryg.cap, 0), rate(tr), self] },
      { k: 'taxStart', kind: 'step', band: [taxAt, taxAt], args: [rate(north(s) ? P.generalNorth : P.general), self] },
      step('step2', 1), step('step3', 2), step('step4', 3),
    ].filter(z => z && (z.k === 'topup' || z.band[1] > topup));
  }

  // Social benefits a month on 1 January 2027, for the compare page and the map: see `social` in add_country.md.
  const SOCIAL = {
    minIncome: { name: 'økonomisk sosialhjelp', single: 9406, couple: 14760, couple2: 23294, housing: 'separate', housingSingle: 5751, from: '2026-01', src: ['https://www.oslo.kommune.no/bolig-og-sosiale-tjenester/sosiale-tjenester/okonomisk-sosialhjelp/', 'https://www.nav.no/okonomisk-sosialhjelp', 'https://www.regjeringen.no/contentassets/52a657991206416987d40d424e69450c/no/sved/vedl01.pdf', 'https://www.smartepenger.no/boligokonomi/1184-bostotte-boutgifter'] },
    unemployment: { name: 'dagpenger', rate: 62.4, base: 'gross', rateLater: null, laterFrom: null, min: null, max: 42603, atMedian: 34819, months: 24, needMonths: null, needWithin: 12, from: '2026-05', src: ['https://www.nav.no/dagpenger', 'https://www.nav.no/grunnbelopet', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'] },
    child: { name: 'barnetrygd', one: 2012, two: 4024, tested: false, until: 18, from: '2026-02', src: ['https://www.nav.no/barnetrygd'] },
    leave: { motherWeeks: 9, motherPay: 100, fatherWeeks: 0, fatherPay: 0, sharedWeeks: 40, sharedPay: 100, from: '2026-05', src: ['https://www.nav.no/foreldrepenger', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'], fatherReserved: 15 },
    sick: { pay: 100, waitDays: 0, employerWeeks: 2.3, maxWeeks: 52, from: '2026-05', src: ['https://www.nav.no/sykepenger', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'] },
    pension: { ageMen: 67, ageWomen: 67, floor: 22331, minFull: null, from: '2026-05', src: ['https://www.nav.no/minstepensjon', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'] },
    health: { kind: 'tax' },
    // No recent official source confirms these.
    unsure: ['minIncome.housingSingle'],
  };

  return {
    social: SOCIAL,
    benParts: r => ({ ben: r.ben && r.ben.now && [r.ben.now, r.ben.wo, 12, { bo: t('ben.bo'), care: t('ben.care'), sh: t('ben.sh') }] }),
    GAPS: ['noCheck', 'maxRate', 'zone1a', 'freelance', 'youth', 'next', 'benWho', 'benRent', 'benWelfare', 'benCare', 'benLone', 'benYear', 'benOut', 'polYear', 'nbim', 'wages', 'notIncl'],
    P, SRC, REF_WAGES, POLITICIANS, ROW_DEFS, COMP_KEYS, COMP_COLORS, BASE_TIP,
    currency: 'NOK', nextStep: 1000,
    regions: REGIONS, sizes: [], minRoles: MIN_ROLES, factors: [12], factorDigits: 0, vatStandard: 25,
    features: { pa: true },
    benefits: ['ben'], rents: RENTS,
    options: [{ key: 'welfare', show: s => s.regime !== 'freelance' }, { key: 'care', show: hasCare }],
    communes: false,
    local: null,
    state: { salary: 55000, factor: 12, minRole: 'minister', pa: true, rent: 'mid', welfare: false, care: false, commune: '', region: 'z1', local: 0, vatRate: 25, size: '' },
    urlFields: { zone: ['region', 'str', REGIONS], benefits: ['pa', 'bool'], rent: ['rent', 'str', RENTS], welfare: ['welfare', 'bool'], care: ['care', 'bool'], role: ['minRole', 'str', MIN_ROLES] },
    minSalary: role => GOV[role],
    env: s => ({ partner: partnerOf(s) }),
    compute,
    own: (p, plain, env) => ({ net: compute(p.lo, { ...plain, regime: 'minister' }, env).net, allow: 0 }),
    segLabels: { ben: 'benLost' }, recvLabels: { ben: 'benReceived' },
    polNote: () => 'polNote.stat',
    polTipNote: p => 'polTipNote.' + (p.role || p.key),
    polSrc: p => t('src.' + (p.role || 'pay')),
    polNoteLink: 'pay',
    refKeys: ['er', 'ee', 'ir', 'trinn', 'north', 'free', 'vat', 'minister', 'ben', 'notIncl'],
    tips, breakdown, zones,
    freelance: { kinds: ['enk'], src: { enk: ['self', 'tryg'] } },
  };
};
