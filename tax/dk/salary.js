// Danish salary rules for income year 2026. Loaded by ../index.html?country=dk.
window.TAX_COUNTRY = ({ t, eur, eur2, num, pct, int, vr, esc, link, sources }) => {
  const MIN_ROLES = ['minister', 'fin', 'pm'];
  const RENTS = ['low', 'mid', 'high'];

  const P = {
    am: .08,
    // ATP for 117+ hours a month, private sector; the other employer funds are per full-time employee.
    atp: { ee: 99 * 12, er: 198 * 12 },
    er: { aub: 705.25 * 4, barsel: 550 * 4, fin: 82 * 4, ferie: 5 * 4, aes: 457 },
    // Barsel.dk, owed by a self-employed person whose profit is above the maximum parental benefit for a year.
    barsel: { fee: 2200, above: 264420 },
    pf: 54100,
    bund: .1201,
    mellem: { at: 641200, r: .075 },
    top: { at: 777900, r: .075 },
    toptop: { at: 2592700, r: .05 },
    loft: .4457,
    besk: { pct: .1275, max: 63300 },
    beskSingle: { pct: .115, max: 50600 },
    job: { pct: .045, lo: 235200, max: 3100 },
    kirkeAvg: .87,
    // State tax on personal income after AM-bidrag, for the reference table.
    brackets: [[54100, 0], [641200, .1201], [777900, .1951], [2592700, .2701], [Infinity, .3201]],
    // Børne- og ungeydelse for a child aged 7-14, and the grøn check for parents.
    fam: { child: 13368, lo: 961100, rate: .02, green: 240, greenKids: 2, greenLo: 498200, greenRate: .075 },
    // Boligsikring, yearly: rent limit (+5% per child, 4 at most), then 60% of the rent minus 18% of income above a limit.
    boli: { cap: 96200, capKid: .05, share: .6, taper: .18, lo: 171500, loKid: 45200, own: 28900, max: 50760, maxBig: 1.25, noKids: .15, min: 3720 },
    // Yearly rent per m² of non-profit homes: cheapest regions, whole country, capital region. The law counts 65 m² + 20 per extra person.
    rent: { low: 852, mid: 960, high: 1059, area: 65, more: 20 },
    // Økonomisk friplads: the share of the daycare price parents pay. Monthly prices: kindergarten at 4, after-school at 8 and 10.
    care: { lo: 218100, kid: 7000, lone: 76317, first: .05, step: 4836, price: [2300, 1850, 909], sibling: .5 },
    // Kontanthjælp, monthly, higher rate, and the cap on rent help for couples who get it.
    ka: { base: 13060, parent: 2909, loneParent: 1712, single: 1141, keep: 2700, taper: .65, cap: 22041, rentCap: 379 },
  };
  const INF = Infinity;
  const ER_FIXED = Object.values(P.er).reduce((a, b) => a + b, 0) + P.atp.er;

  // DST standardised monthly earnings 2025 (53,916 and 48,700) minus pension contributions, about 12.5%.
  const REF_WAGES = [
    { key: 'med', m: 42610, year: 2025, color: '--w-med' },
    { key: 'avg', m: 47180, year: 2025, color: '--w-avg' },
  ];

  // Ministers on the pre-2026 scheme, rates from 1 April 2026. Old-scheme MPs get a tax-free 73 304 kr. on top.
  const GOV = {
    pm: 2030628.77, fin: 1786953.32, minister: 1624503.02,
    allow: 73304,
    mp: 1624503.02 - 793827.65, mpNew: 1140700,
  };
  const DOC_MIN = 'https://medst.dk/media/vava2onb/faktaark-om-vederlag-eftervederlag-og-pension-for-ministre.pdf';
  const DOC_MP = 'https://www.ft.dk/da/medlemmer/medlemmernes-vilkaar';
  const POLITICIANS = [
    { kind: 'stat', key: 'pm', icon: '⭐', regime: 'pm', lo: GOV.pm, hi: GOV.pm, url: DOC_MIN },
    { kind: 'stat', key: 'fin', icon: '💰', regime: 'fin', lo: GOV.fin, hi: GOV.fin, url: DOC_MIN },
    { kind: 'stat', key: 'minister', icon: '💼', regime: 'minister', lo: GOV.minister, hi: GOV.minister, url: DOC_MIN },
    { kind: 'stat', key: 'mp', icon: '🏛️', regime: 'mp', lo: GOV.mp, hi: GOV.mp, url: DOC_MP },
    { kind: 'stat', key: 'mpNew', icon: '🆕', regime: 'mpNew', lo: GOV.mpNew, hi: GOV.mpNew, url: DOC_MP },
    // Salary without and with the employer's pension contribution, 2025 annual report.
    { kind: 'gov', name: 'Christian Kettel Thomsen', role: 'nb', lo: 4287000, hi: 5121000, url: 'https://www.nationalbanken.dk/media/eiybyol3/aarsrapport-2025-final-24-03-2026.pdf' },
    { kind: 'corp', name: 'Flemming Jensen', role: 'dsb', lo: 6944000, hi: 7994000, url: 'https://www.dsb.dk/globalassets/arsrapport/2025/vederlagsrapport-2025.pdf' },
    // CEO from 1 Feb 2025: fixed salary and total awarded, scaled from 11 months to a year.
    { kind: 'corp', name: 'Rasmus Errboe', role: 'orsted', lo: 13500000, hi: 20008000, url: 'https://cdn.orsted.com/-/media/annual-2025/remuneration-report-2025.pdf' },
  ];

  const SRC = {
    skatRates: 'https://skat.dk/hjaelp/bundskat-mellemskat-topskat-og-toptopskat',
    rsm: 'https://www.rsm.global/denmark/sites/default/files/media/ePublikationer/Satser%20og%20bel%C3%B8bsgr%C3%A6nser%2020252026%20-%20RSM%20-%20NET_0.pdf',
    themis: 'https://themis.dk/synopsis/docs/Oversigt_over_beloebsgraenser_2026_.html',
    besk: 'https://skat.dk/en-us/individuals/deductions-and-allowances/deductions-and-allowances-when-working/employment-and-job-allowances?oid=2245165',
    pskat: 'https://www.statistikbanken.dk/PSKAT',
    atp: 'https://www.borger.dk/pension-og-efterloen/atp-livslang-pension-oversigt/atp-bidraget/atp-satser-for-privat-virksomhed',
    sb: 'https://virk.dk/vejledning/samlet-betaling/sb-arbejdsgiver/sb-tidligere-satser/',
    aes: 'https://virk.dk/assets/6feKOXUjVtAaPklFxxBz9C/aes_bidragssatser_2026.pdf',
    bu: 'https://borger.dk/familie-og-boern/Familieydelser-oversigt/Boerne-ungeydelse',
    green: 'https://skat.dk/borger/fradrag/groen-check',
    vat: 'https://skat.dk/erhverv/moms',
    wages: 'https://www.dst.dk/nyt/54629',
    couple: 'https://skat.dk/borger/aarsopgoerelse-forskudsopgoerelse-og-indkomst/forskudsopgoerelse/aegteskab-skilsmisse-og-skat',
    noShare: 'https://tax.dk/skat/mellemskat.htm',
    own: 'https://skat.dk/erhverv/egen-virksomhed/skat-af-egen-virksomhed',
    barsel: 'https://virk.dk/vejledning/barsel-dk/bdk-selvstaendig',
    minPay: DOC_MIN,
    mpPay: DOC_MP,
    nb: 'https://www.nationalbanken.dk/media/eiybyol3/aarsrapport-2025-final-24-03-2026.pdf',
    dsb: 'https://www.dsb.dk/globalassets/arsrapport/2025/vederlagsrapport-2025.pdf',
    orsted: 'https://cdn.orsted.com/-/media/annual-2025/remuneration-report-2025.pdf',
    boli: 'https://www.retsinformation.dk/eli/lta/2025/995',
    boliRates: 'https://www.retsinformation.dk/eli/retsinfo/2025/10077',
    rents: 'https://www.lbf.dk/media/fplnqrwm/huslejestatistik-2026.pdf',
    friplads: 'https://www.retsinformation.dk/eli/lta/2025/1145',
    fripladsKk: 'https://www.kk.dk/borger/dagtilbud-og-skole/priser-og-tilskud/soeg-oekonomisk-fripladstilskud',
    ka: 'https://danskelove.dk/aktivloven/31',
    kaRates: 'https://www.retsinformation.dk/api/pdf/254520',
  };

  let KIRKE = {};
  const kirkeOf = s => s.cadre ? (KIRKE[s.commune] ?? P.kirkeAvg) : 0;
  const pos = v => Math.max(0, v);

  // Gross → AM-bidrag → personal income → taxable income. noAtp: politicians, who pay no ATP on their pay.
  function employeeSide(G, s, noAtp) {
    const atp = G > 0 && !noAtp ? P.atp.ee : 0;
    const amBase = pos(G - atp);
    const am = P.am * amBase;
    const pi = amBase - am;
    const besk = Math.min(P.besk.max, P.besk.pct * amBase);
    const single = s.household !== 'joint' && s.children > 0 ? Math.min(P.beskSingle.max, P.beskSingle.pct * amBase) : 0;
    const job = Math.min(P.job.max, P.job.pct * pos(amBase - P.job.lo));
    return { G, m: 0, atp, amBase, am, pi, besk, single, job, taxable: pi - besk - single - job };
  }

  // One person's income taxes; extraK/extraB is the personfradrag the spouse couldn't use.
  function personTax(u, s, extraK = 0, extraB = 0) {
    const kom = s.local / 100, kir = kirkeOf(s) / 100;
    const pfK = P.pf + extraK, pfB = P.pf + extraB;
    const baseK = pos(u.taxable - pfK);
    const mellemCut = pos(kom + P.bund + P.mellem.r - P.loft);
    const mellemRate = P.mellem.r - mellemCut;
    const kommune = kom * baseK, kirke = kir * baseK;
    const bund = P.bund * pos(u.pi - pfB);
    const mellem = mellemRate * pos(u.pi - P.mellem.at);
    const top = P.top.r * pos(u.pi - P.top.at);
    const toptop = P.toptop.r * pos(u.pi - P.toptop.at);
    return {
      kommune, kirke, bund, mellem, top, toptop, mellemRate, mellemCut,
      state: bund + mellem + top + toptop,
      unusedK: pos(pfK - u.taxable), unusedB: pos(pfB - u.pi),
    };
  }

  // Couples share only the personfradrag: your share of tax = household with your pay − household without it.
  function incomeTaxes(u, s, env) {
    const own = personTax(u, s);
    if (s.household !== 'joint') return { ...own, own, joint: null };
    const pu = env.partner, pOwn = personTax(pu, s);
    const me = personTax(u, s, pOwn.unusedK, pOwn.unusedB);
    const pWith = personTax(pu, s, own.unusedK, own.unusedB);
    const zero = personTax(employeeSide(0, s), s);
    const pWithout = personTax(pu, s, zero.unusedK, zero.unusedB);
    const diff = k => me[k] + pWith[k] - zero[k] - pWithout[k];
    return { ...me, kommune: diff('kommune'), kirke: diff('kirke'), state: diff('state'), own: me, joint: { pWith, pWithout } };
  }

  // Child benefit and the parents' grøn check you lose to your own income (each parent's half is cut on their own pay).
  function famLoss(u, s) {
    const n = s.children;
    if (!n) return { bu: 0, green: 0, total: 0, benefit: 0, greenMax: 0 };
    const share = s.household === 'joint' ? .5 : 1, f = P.fam;
    const benefit = share * n * f.child, greenMax = share * Math.min(n, f.greenKids) * f.green;
    const bu = Math.min(benefit, f.rate * pos(u.pi - f.lo));
    const green = Math.min(greenMax, f.greenRate * pos(u.pi - f.greenLo));
    return { bu, green, total: bu + green, benefit, greenMax };
  }

  const rentOf = (s, n) => {
    const r = P.rent, b = P.boli, area = r.area + r.more * (n - 1);
    return { rent: r[s.rent] * area, cap: b.cap * (1 + b.capKid * Math.min(s.children, 4)) };
  };

  function rentHelp(income, s, adults) {
    const b = P.boli, kids = s.children, { rent, cap } = rentOf(s, adults + kids), R = Math.min(rent, cap);
    const lo = b.lo + b.loKid * Math.min(3, pos(kids - 1));
    const v = Math.min(b.share * R - b.taper * pos(income - lo), R - b.own, b.max * (kids > 3 ? b.maxBig : 1), kids ? INF : b.noKids * R);
    return v < b.min ? 0 : v;
  }

  const carePrice = kids => 12 * P.care.price[0] * (kids > 0) + 12 * P.care.sibling * Array.from({ length: pos(kids - 1) }, (_, i) => P.care.price[Math.min(i + 1, 2)]).reduce((a, b) => a + b, 0);
  const careFrom = (s, adults) => P.care.lo + P.care.kid * pos(s.children - 1) + (adults < 2 ? P.care.lone : 0);
  function careHelp(income, s, adults) {
    if (!s.care || !s.children) return 0;
    const over = income - careFrom(s, adults);
    return carePrice(s.children) * (1 - (over <= 0 ? 0 : Math.min(1, P.care.first + over / P.care.step / 100)));
  }

  function householdTax(people, s) {
    const own = people.map(u => personTax(u, s));
    const total = r => r.kommune + r.kirke + r.state;
    return people.length < 2 ? total(own[0]) : total(personTax(people[0], s, own[1].unusedK, own[1].unusedB)) + total(personTax(people[1], s, own[0].unusedK, own[0].unusedB));
  }

  // Yearly help for a household. Kontanthjælp is taxed and counts as income for the two others.
  function helpFor(people, s) {
    const k = P.ka, n = people.length, pay = people.reduce((a, u) => a + u.pi, 0);
    let ka = 0, kaTax = 0;
    if (s.welfare && s.regime !== 'freelance') {
      const full = n * (k.base + (s.children ? k.parent : 0)) + (n > 1 ? 0 : s.children ? k.loneParent : k.single);
      ka = pos(12 * full - k.taper * people.reduce((a, u) => a + pos(u.pi - 12 * k.keep), 0));
      if (pay > 0) ka = pos(ka - pos(ka + pay - 12 * n * k.cap));
      if (ka > 0) kaTax = householdTax(people.map(u => ({ ...u, pi: u.pi + ka / n, taxable: u.taxable + ka / n })), s) - householdTax(people, s);
    }
    let boli = rentHelp(pay + ka, s, n);
    if (n > 1 && ka > 0) boli = Math.min(boli, 12 * n * k.rentCap);
    const care = careHelp(pay + ka, s, n);
    return { ka, kaTax, boli, care, total: ka - kaTax + boli + care };
  }

  // As in the other countries, help for a household without any pay isn't counted as something your job takes away.
  function benefits(u, s, env) {
    if (!s.pa) return { v: 0 };
    const pu = s.household === 'joint' ? env.partner : null;
    const now = helpFor(pu ? [u, pu] : [u], s);
    const wo = pu && pu.G > 0 ? helpFor([employeeSide(0, s), pu], s) : null, without = wo ? wo.total : 0;
    return { v: now.total - without, now, wo, without };
  }

  function finish(G, u, tax, fam, s, er, allow, regime, ben = { v: 0 }) {
    const cost = G + er + allow;
    const net = G - u.atp - u.am - tax.kommune - tax.kirke - tax.state - fam.total + allow + ben.v;
    const vatShare = s.vatRate / (100 + s.vatRate);
    const vat = s.vat ? pos(net) * vatShare : 0;
    return {
      G, cost, net, u, tax, fam, ben, allow, vatShare, regime,
      parts: { er, sf: 0, ee: u.atp, am: u.am, kom: tax.kommune, kirke: tax.kirke, stat: tax.state, fam: fam.total, ben: -ben.v, vat },
    };
  }

  // Ministers: AM-bidrag and income tax as on a salary, no ATP, plus the tax-free expense allowance.
  function computeMinister(G, s, env) {
    const u = employeeSide(G, s, true);
    u.m = G / 12;
    return finish(G, u, incomeTaxes(u, s, env), famLoss(u, s), s, 0, G > 0 ? GOV.allow : 0, 'minister');
  }

  // Sole trader: the whole profit is personal income, like a salary but without ATP or employer charges.
  function computeFreelance(G, s, env) {
    const barsel = G > P.barsel.above ? P.barsel.fee : 0;
    const u = employeeSide(G - barsel, s, true);
    u.m = G / 12;
    const r = finish(G - barsel, u, incomeTaxes(u, s, env), famLoss(u, s), s, 0, 0, 'freelance', benefits(u, s, env));
    return { ...r, G, cost: G, parts: { ...r.parts, sf: barsel } };
  }

  function compute(G, s, env) {
    if (s.regime === 'freelance') return computeFreelance(G, s, env);
    if (s.regime === 'minister') return computeMinister(G, s, env);
    const u = employeeSide(G, s);
    u.m = G / s.factor;
    return finish(G, u, incomeTaxes(u, s, env), famLoss(u, s), s, G > 0 ? ER_FIXED : 0, 0, undefined, benefits(u, s, env));
  }

  function own(p, plain, env) {
    if (p.regime === 'mp' || p.regime === 'mpNew') {
      const allow = p.regime === 'mp' ? GOV.allow : 0;
      const u = employeeSide(p.lo, plain, true);
      const r = finish(p.lo, u, incomeTaxes(u, plain, env), famLoss(u, plain), plain, 0, allow);
      return { net: r.net, allow };
    }
    return { net: computeMinister(p.lo, plain, env).net, allow: GOV.allow };
  }

  const COMP_KEYS = ['er', 'sf', 'ee', 'am', 'stat', 'kom', 'kirke', 'fam', 'ben', 'vat'];
  const COMP_COLORS = { er: 'var(--k-er)', sf: 'var(--k-ee)', ee: 'var(--k-ee)', am: 'var(--k-csg)', stat: 'var(--k-fed)', kom: 'var(--k-com)', kirke: 'var(--k-reg)', fam: 'var(--k-vm)', ben: 'var(--k-pa)', vat: 'var(--k-vat)' };
  const ROW_DEFS = [
    { key: 'full', color: 'var(--c-full)', set: ['er', 'sf', 'ee', 'am', 'stat', 'kom', 'kirke', 'fam', 'ben', 'vat'], base: 'cost' },
    { key: 'work', color: 'var(--c-work)', set: ['er', 'sf', 'ee', 'am', 'stat', 'kom', 'kirke', 'fam', 'ben'], base: 'cost' },
    { key: 'employee', color: 'var(--c-emp)', set: ['ee', 'am', 'stat', 'kom', 'kirke', 'fam', 'ben'], base: 'G' },
  ];
  const BASE_TIP = { cost: 'cost', G: 'gross' };

  function tips(x) {
    const s = x.s;
    const rate = r => pct(r, r * 1000 % 1 ? 2 : 1);
    const ministerTips = {
      gross: r => `<h4>${t('bd.minGross')}</h4><p>${t('tip.minGross', eur(GOV.pm), eur(GOV.fin), eur(GOV.minister))}</p>${sources('minPay')}`,
      allow: r => `<h4>${t('bd.allow')}</h4><p>${t('tip.allow', eur(GOV.allow))}</p>${r ? `<p><b>${eur(r.allow)}</b>${t('aYear')}</p>` : ''}${sources('minPay')}`,
      cost: () => `<h4>${t('bd.stateCost')}</h4><p>${t('tip.stateCost')}</p>`,
      er: () => `<h4>${t('comp.er')}</h4><p>${t('tip.minEr')}</p>${sources('minPay')}`,
      ee: () => `<h4>${t('comp.ee')}</h4><p>${t('tip.minEe')}</p>`,
    };
    const tipBuilders = {
      ministerRules: () => `<h4>${t('ministerOn')}</h4><p>${t('tip.ministerRules')}</p>${sources('minPay', 'mpPay')}`,
      factor12: () => `<h4>${t('tip.monthsPaid', 12)}</h4><p>${t('tip.f12')}</p>`,
      'factor12.12': () => `<h4>${t('tip.monthsPaid', num(12.12, 2))}</h4><p>${t('tip.f1212')}</p>`,
      joint: () => `<h4>${t('tip.jointH')}</h4><p>${t('tip.joint', eur(P.pf))}</p><p class="m">${t('tip.jointCalc')}</p>${sources('couple', 'noShare')}`,
      cadre: () => `<h4>${t('cadre')}</h4><p>${t('tip.church', num(P.kirkeAvg, 2) + '%')}</p>${sources('pskat')}`,
      paToggle: () => `<h4>${t('comp.ben')}</h4><p>${t('tip.paToggle')}</p>${sources('boli', 'boliRates')}`,
      rent: () => {
        const { rent, cap } = rentOf(s, (s.household === 'joint' ? 2 : 1) + s.children);
        return `<h4>${t('rentLevel')}</h4><p>${t('tip.rent', eur(rent / 12), rent > cap && eur(cap / 12))}</p>${sources('rents', 'boliRates')}`;
      },
      welfare: () => `<h4>${t('opt.welfare')}</h4><p>${t('tip.welfare', eur(P.ka.keep), pct(P.ka.taper, 0))}</p>${sources('ka', 'kaRates')}`,
      care: () => `<h4>${t('opt.care')}</h4><p>${t('tip.care', eur(carePrice(s.children) / 12))}</p>${sources('friplads', 'fripladsKk')}`,
      ben: r => {
        const b = r && r.ben, d = b && b.now, row = (k, v) => Math.abs(v) > .5 ? `<tr><td>${t(k)}</td><td>${eur(v / 12)}</td></tr>` : '';
        return `<h4>${t('comp.ben')}</h4><p>${t('tip.ben')}</p>${d ? `<table>
          ${row('ben.ka', d.ka)}${row('ben.kaTax', -d.kaTax)}${row('ben.boli', d.boli)}${row('ben.care', d.care)}
          <tr class="t"><td>${t('tip.benMonth')}</td><td>${eur(d.total / 12)}</td></tr>
          ${b.without ? row('tip.benWithout', -b.without) : ''}
          <tr class="t"><td>${t('tip.benYear')}</td><td>${eur(b.v)}</td></tr></table>` : ''}<p class="m">${t('tip.benM')}</p>${sources('boli', 'boliRates', 'friplads', 'ka', 'kaRates')}`;
      },
      komRule: () => `<h4>${t('comp.kom')}</h4><p>${t('tip.komRule', num(x.localRange()[0], 2) + '%', num(x.localRange()[1], 2) + '%')}</p>${sources('pskat')}`,
      gross: r => `<h4>${t('bd.gross')}</h4><p>${r ? t('tip.grossCalc', eur2(r.u.m), num(s.factor, 2), eur(r.G)) : ''} ${t('tip.gross')}</p>`,
      cost: r => {
        if (!r) return `<h4>${t('tip.costH')}</h4><p>${t('tip.costShort')}</p>`;
        return `<h4>${t('bd.cost')}</h4><table>
          <tr><td>${t('bd.gross')}</td><td>${eur(r.G)}</td></tr>
          <tr><td>${t('comp.er')}</td><td>${eur(r.parts.er)}</td></tr>
          <tr class="t"><td>${t('tip.costH')}</td><td>${eur(r.cost)}</td></tr></table>
          <p class="m">${t('tip.costM')}</p>`;
      },
      er: r => `<h4>${t('comp.er')}</h4><p>${t('tip.er')}</p><table>
          <tr><td>${t('er.atp')}</td><td>${eur(P.atp.er)}</td></tr>
          <tr><td>${t('er.aub')}</td><td>${eur(P.er.aub)}</td></tr>
          <tr><td>${t('er.barsel')}</td><td>${eur(P.er.barsel)}</td></tr>
          <tr><td>${t('er.aes')}</td><td>${eur(P.er.aes)}</td></tr>
          <tr><td>${t('er.fin')}</td><td>${eur(P.er.fin + P.er.ferie)}</td></tr>
          <tr class="t"><td>${t('total')}${r && r.G > 0 ? ` (${pct(r.parts.er / r.G, 2)})` : ''}</td><td>${eur(ER_FIXED)}</td></tr></table>
          <p class="m">${t('tip.erM')}</p>${sources('atp', 'sb', 'aes')}`,
      ee: r => `<h4>${t('comp.ee')}</h4><p>${t('tip.ee', eur(P.atp.ee / 12), eur(P.atp.er / 12))}</p>${sources('atp')}`,
      am: r => `<h4>${t('comp.am')}</h4><p>${t('tip.am')}</p>${r ? `<p>8% × ${eur(r.u.amBase)} = <b>${eur(r.parts.am)}</b></p>` : ''}${sources('rsm')}`,
      pi: r => `<h4>${t('bd.pi')}</h4><p>${t('tip.pi', r ? ` = <b>${eur(r.u.pi)}</b>` : '')}</p>`,
      besk: r => `<h4>${t('bd.besk')}</h4><p>${t('tip.besk', eur(P.besk.max), eur(P.job.lo), eur(P.job.max), eur(P.beskSingle.max))}</p>
        ${r ? `<table><tr><td>${t('bd.beskOnly')}</td><td>${eur(r.u.besk)}</td></tr>
          ${r.u.single > 0 ? `<tr><td>${t('bd.beskSingle')}</td><td>${eur(r.u.single)}</td></tr>` : ''}
          <tr><td>${t('bd.job')}</td><td>${eur(r.u.job)}</td></tr></table>` : ''}${sources('besk', 'rsm')}`,
      taxable: r => `<h4>${t('bd.taxable')}</h4><p>${t('tip.taxable', r ? ` = <b>${eur(r.u.taxable)}</b>` : '')}</p>`,
      kom: r => {
        const c = x.commune();
        return `<h4>${t('comp.kom')}</h4><p>${t('tip.kom', c && esc(c.name), num(s.local, 2) + '%', eur(P.pf))}</p>
          ${r && !r.tax.joint ? `<p>${num(s.local, 2)}% × (${eur(r.u.taxable)} − ${eur(P.pf)}) = <b>${eur(r.parts.kom)}</b></p>` : ''}
          ${r && r.tax.joint ? `<p class="m">${t('tip.jointCalc')}</p>` : ''}${sources('pskat')}`;
      },
      kirke: r => `<h4>${t('comp.kirke')}</h4><p>${t('tip.church', num(kirkeOf({ ...s, cadre: true }), 2) + '%')}</p>
          ${r && s.cadre ? `<p><b>${eur(r.parts.kirke)}</b>${t('aYear')}</p>` : ''}${sources('pskat')}`,
      stat: r => {
        if (!r) return `<h4>${t('comp.stat')}</h4><p>${t('tip.statShort')}</p>${sources('skatRates', 'rsm')}`;
        const o = r.tax.own, u = r.u;
        const row = (label, base, rr, v) => v > 0 ? `<tr><td>${label}: ${rate(rr)} × ${eur(base)}</td><td>${eur(v)}</td></tr>` : '';
        return `<h4>${t('comp.stat')}</h4><p class="m">${t('tip.statM', eur(P.mellem.at), eur(P.top.at), eur(P.toptop.at))}</p><table>
          ${row(t('tax.bund'), pos(u.pi - P.pf), P.bund, o.bund)}
          ${row(t('tax.mellem'), pos(u.pi - P.mellem.at), o.mellemRate, o.mellem)}
          ${row(t('tax.top'), pos(u.pi - P.top.at), P.top.r, o.top)}
          ${row(t('tax.toptop'), pos(u.pi - P.toptop.at), P.toptop.r, o.toptop)}
          <tr class="t"><td>${t('total')}</td><td>${eur(o.state)}</td></tr>
          ${r.tax.joint ? `<tr class="t"><td>${t('tip.yourShare')}</td><td>${eur(r.parts.stat)}</td></tr>` : ''}</table>
          ${o.mellemCut > 0 ? `<p class="m">${t('tip.loft', pct(P.loft, 2), rate(o.mellemRate))}</p>` : ''}
          ${r.tax.joint ? `<p class="m">${t('tip.jointCalc')}</p>` : ''}${sources('skatRates', 'rsm')}`;
      },
      fam: r => {
        const f = r && r.fam;
        return `<h4>${t('comp.fam')}</h4><p>${t('tip.fam', eur(P.fam.child), eur(P.fam.lo), eur(P.fam.green), eur(P.fam.greenLo))}</p>
          ${f && f.benefit ? `<table><tr><td>${t('tip.famBenefit')}</td><td>${eur(f.benefit)}</td></tr>
            <tr><td>− ${t('tip.famCut')}</td><td>${eur(f.bu)}</td></tr>
            <tr><td>${t('tip.famGreen')}</td><td>${eur(f.greenMax)}</td></tr>
            <tr><td>− ${t('tip.famCut')}</td><td>${eur(f.green)}</td></tr></table>` : ''}${sources('bu', 'green')}`;
      },
      vat: r => `<h4>${t('tip.vatH')}</h4>
        <p>${t('tip.vat1', vr(s.vatRate) + '%', eur(100), eur(100 + s.vatRate, 2), eur(s.vatRate, 2))}</p>
        <p>${t('tip.vat2', vr(s.vatRate), vr(100 + s.vatRate), pct(x.vatShare(), 2))}</p>
        ${r ? `<p>${t('tip.vat3', eur(r.net), pct(x.vatShare(), 2), eur(r.parts.vat))}</p>` : ''}
        <p class="m">${t('tip.vatM')}</p>${sources('vat')}`,
      net: r => `<h4>${t('bd.net')}</h4><p>${t('tip.net', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('yourNetPay')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? t('tip.yoursCalc', eur(r.net - r.parts.vat), pct((r.net - r.parts.vat) / r.cost)) : ''}</p>`,
    };
    const freelanceTips = {
      cost: () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`,
      gross: () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`,
      sf: r => `<h4>${t('comp.sf')}</h4><p>${t('tip.sf', eur(P.barsel.fee), eur(P.barsel.above))}</p>${r ? `<p><b>${eur(r.parts.sf)}</b>${t('aYear')}</p>` : ''}${sources('barsel')}`,
      am: r => `<h4>${t('comp.am')}</h4><p>${t('f.tip.am')}</p>${r ? `<p>8% × ${eur(r.u.amBase)} = <b>${eur(r.parts.am)}</b></p>` : ''}${sources('own')}`,
      pi: r => `<h4>${t('f.bd.pi')}</h4><p>${t('f.tip.pi', r ? ` = <b>${eur(r.u.pi)}</b>` : '')}</p>`,
      besk: r => `${tipBuilders.besk(r)}<p class="m">${t('f.tip.besk')}</p>`,
      net: r => `<h4>${t('f.yourNetSalary')}</h4><p>${t('f.tip.net', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('f.yourNetPay')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? ` <b>${eur(r.net - r.parts.vat)}</b> (${pct((r.net - r.parts.vat) / r.cost)})` : ''}</p>`,
    };
    return { tipBuilders, ministerTips, freelanceTips };
  }

  function breakdown(r, x) {
    const s = x.s, p = r.parts, u = r.u, c = x.commune(), min = r.regime === 'minister', fl = r.regime === 'freelance';
    const L = [{ op: '', k: 'gross', label: t(fl ? 'f.basis.gross' : min ? 'bd.minGross' : 'bd.gross'), v: r.G }];
    if (fl) { if (p.sf > 0) L.push({ op: '−', k: 'sf', label: t('comp.sf'), v: p.sf, tax: p.sf }); }
    else if (min) L.push({ op: '+', k: 'allow', label: t('bd.allow'), v: r.allow, cls: 'sub' });
    else L.push({ op: '+', k: 'er', label: t('comp.er'), v: p.er, tax: p.er, cls: 'sub' });
    if (!fl) L.push(
      { op: '=', k: 'cost', label: t(min ? 'bd.stateCost' : 'bd.cost'), v: r.cost, cls: 'tot' },
      { op: '', k: 'gross', label: t(min ? 'bd.minGross' : 'bd.gross'), v: r.G },
    );
    if (p.ee > 0) L.push({ op: '−', k: 'ee', label: t('comp.ee'), v: p.ee, tax: p.ee });
    L.push(
      { op: '−', k: 'am', label: t('comp.am'), v: p.am, tax: p.am },
      { op: '=', k: 'pi', label: t(fl ? 'f.bd.pi' : 'bd.pi'), v: u.pi, cls: 'tot' },
      { op: '−', k: 'besk', label: t('bd.beskAll'), v: u.besk + u.single + u.job, cls: 'sub' },
      { op: '=', k: 'taxable', label: t('bd.taxable'), v: u.taxable, cls: 'sub' },
      { op: '', k: 'pi', label: t(fl ? 'f.bd.pi' : 'bd.pi'), v: u.pi },
      { op: '−', k: 'stat', label: t('comp.stat'), v: p.stat, tax: p.stat },
      { op: '−', k: 'kom', label: `${t('comp.kom')} (${num(s.local, 2)}%${c ? ', ' + c.name : ''})`, v: p.kom, tax: p.kom },
    );
    if (p.kirke > 0) L.push({ op: '−', k: 'kirke', label: `${t('comp.kirke')} (${num(kirkeOf(s), 2)}%)`, v: p.kirke, tax: p.kirke });
    if (p.fam > .5) L.push({ op: '−', k: 'fam', label: t('comp.fam'), v: p.fam, tax: p.fam });
    if (Math.abs(p.ben) > .5) L.push({ op: p.ben < 0 ? '+' : '−', k: 'ben', label: t('comp.ben'), v: Math.abs(p.ben), tax: p.ben });
    if (min) L.push({ op: '+', k: 'allow', label: t('bd.allow'), v: r.allow, cls: 'sub' });
    L.push({ op: '=', k: 'net', label: t(fl ? 'f.yourNetSalary' : 'bd.net'), v: r.net, cls: 'tot' });
    return L;
  }

  // Every legal limit is on income after AM-bidrag (pi) or on the pay AM-bidrag is taken from (amBase).
  function zones(x) {
    const s = x.s, fl = s.regime === 'freelance', noAtp = fl || s.regime === 'minister', joint = s.household === 'joint', f = P.fam;
    const amAt = v => (v + (noAtp ? 0 : P.atp.ee) + (fl && v > P.barsel.above ? P.barsel.fee : 0)) / x.months();
    const piAt = v => amAt(v / (1 - P.am));
    const at = (k, m, args) => ({ k, kind: 'step', band: [m, m], args });
    const lone = !joint && s.children > 0;
    const loft = Math.max(0, s.local / 100 + P.bund + P.mellem.r - P.loft);

    // The personfradrag pool of a couple, less what the partner already uses.
    const pu = joint ? x.env().partner : null, pool = joint ? 2 * P.pf : P.pf;
    const freeB = pool - (pu ? pu.pi : 0), freeK = pool - (pu ? pu.taxable : 0);
    const ded = P.besk.pct + (lone ? P.beskSingle.pct : 0);

    const { benefit, greenMax } = famLoss({ pi: 0 }, s);
    const help = m => compute(m * x.months(), s, x.env()).ben.now, on = s.pa && s.regime !== 'minister', kids = s.children;
    const topup = on && help(1).ka > 0 ? x.firstMonthly(m => help(m).ka <= 0) : 0, past = Math.max(1, topup + 1);
    const boli = on ? help(past).boli : 0, care = on ? help(past).care : 0;
    const fade = boli > 0 && [x.firstMonthly(m => help(m).boli < boli - 12, past), x.firstMonthly(m => help(m).boli <= 0, past)];
    const fee = care > 0 && [x.firstMonthly(m => help(m).care < care - 12, past), x.firstMonthly(m => help(m).care <= 0, past)];
    const two = joint && pu.G > 0;
    return [
      topup && { k: 'topup', kind: 'trap', band: [piAt(12 * P.ka.keep), topup], args: [eur(P.ka.keep), pct(P.ka.taper, 0), joint, kids] },
      fade && { k: 'fade', kind: 'trap', band: fade, args: [eur(boli / 12), pct(P.boli.taper, 0), eur(P.boli.min / 12), kids, two] },
      fee && { k: 'care', kind: 'trap', band: fee, args: [eur(care / 12), two] },
      freeB > 0 && freeK > 0 && { k: 'taxStart', kind: 'step', band: [piAt(freeB), amAt(freeK / (1 - P.am - ded))], args: [eur(P.pf), joint, fl] },
      fl && { k: 'barsel', kind: 'cliff', band: [P.barsel.above / 12, P.barsel.above / 12], args: [eur(P.barsel.fee), eur(P.barsel.above)] },
      lone && at('beskSingle', amAt(P.beskSingle.max / P.beskSingle.pct), [pct(P.beskSingle.pct), eur(P.beskSingle.max)]),
      at('beskMax', amAt(P.besk.max / P.besk.pct), [pct(P.besk.pct, 2), eur(P.besk.max)]),
      // Below this size the green check is too small to see on a raise of one step.
      greenMax >= .018 * 12 * 1000 && { k: 'green', kind: 'trap', band: [piAt(f.greenLo), piAt(f.greenLo + greenMax / f.greenRate)], args: [eur(greenMax), pct(f.greenRate), eur(f.greenLo)] },
      at('mellem', piAt(P.mellem.at), [eur(P.mellem.at), pct(P.mellem.r), loft > 0 && pct(P.mellem.r - loft, 2), pct(P.loft, 2)]),
      at('top', piAt(P.top.at), [eur(P.top.at), pct(P.top.r)]),
      benefit > 0 && { k: 'child', kind: 'trap', band: [piAt(f.lo), piAt(f.lo + benefit / f.rate)], args: [eur(benefit), pct(f.rate, 0), eur(f.lo), joint] },
      at('toptop', piAt(P.toptop.at), [eur(P.toptop.at), pct(P.toptop.r, 0)]),
    ].filter(z => z && (z.k === 'topup' || z.band[1] > topup));
  }

  // Social benefits a month on 1 January 2027, for the compare page and the map: see `social` in add_country.md.
  const SOCIAL = {
    minIncome: { name: 'kontanthjælp', single: 14507, couple: 26682, couple2: 32626, housing: 'separate', housingSingle: 1216, from: '2027-01', src: ['https://www.borger.dk/arbejde-dagpenge-ferie/Dagpenge-kontanthjaelp-og-sygedagpenge/Kontanthjaelp/kontanthjaelp', 'https://minberegner.dk/boligstoette', 'https://danskelove.dk/aktivloven/16', 'https://danskelove.dk/aktivloven/17', 'https://danskelove.dk/aktivloven/18', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'] },
    unemployment: { name: 'dagpenge', rate: 90, base: 'gross', rateLater: null, laterFrom: null, min: null, max: 26761, atMedian: 26761, months: 24, needMonths: 12, needWithin: 36, from: '2027-01', src: ['https://www.a-kasser.dk/materiale/dagpenge/satser-2027.pdf', 'https://a-kasser.dk/dagpengeret/', 'https://www.ase.dk/faa-svar/dagpenge/optjening', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'] },
    child: { name: 'børne- og ungeydelse', one: 1444, two: 2580, tested: true, until: 18, from: '2027-01', src: ['https://www.borger.dk/familie-og-boern/Familieydelser-oversigt/Boerne-ungeydelse'] },
    leave: { motherWeeks: 14, motherPay: 53, fatherWeeks: 2, fatherPay: 53, sharedWeeks: 36, sharedPay: 53, from: '2027-01', src: ['https://www.danskindustri.dk/vi-radgiver-dig/personale/nyhedsarkiver---personaleforhold/nyheder-personalejura/2026/12/satser-for-sygedagpenge-g-dage-m.m.-2027', 'https://www.borger.dk/familie-og-boern/barsel-oversigt/barsel-loenmodtagere-ny-orlovsmodel', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'], fatherReserved: 11 },
    sick: { pay: 53, waitDays: 0, employerWeeks: 4, maxWeeks: 26, from: '2027-01', src: ['https://www.danskindustri.dk/vi-radgiver-dig/personale/nyhedsarkiver---personaleforhold/nyheder-personalejura/2026/12/satser-for-sygedagpenge-g-dage-m.m.-2027', 'https://www.borger.dk/arbejde-dagpenge-ferie/dagpenge-kontanthjaelp-og-sygedagpenge/sygedagpenge/sygedagpenge-hvis-du-er-loenmodtager', 'https://danskelove.dk/sygedagpengeloven/24', 'https://danskelove.dk/funktion%C3%A6rloven/5'] },
    pension: { ageMen: 67, ageWomen: 67, floor: 16672, minFull: null, from: '2027-01', src: ['https://www.borger.dk/pension-og-efterloen/Folkepension-oversigt/Folkepension-aeldrecheck', 'https://www.borger.dk/pension-og-efterloen/Folkepension-oversigt/naar-du-er-paa-folkepension', 'https://www.borger.dk/pension-og-efterloen/folkepension-oversigt/foer-du-gaar-paa-folkepension', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'] },
    health: { kind: 'tax' },
    // No recent official source confirms these.
    unsure: [],
  };

  return {
    social: SOCIAL,
    P, SRC, REF_WAGES, POLITICIANS,
    benParts: r => { const f = d => d && { ...d, ka: d.ka - d.kaTax }; return { ben: r.ben && r.ben.now && [f(r.ben.now), f(r.ben.wo), 1, { ka: t('ben.ka'), boli: t('ben.boli'), care: t('ben.care') }] }; },
    GAPS: ['y2027', 'flBarsel', 'flVso', 'flCover', 'polAm', 'mpOld', 'minNew', 'nbSplit', 'orsted', 'wages', 'childAge', 'benWho', 'benRent', 'benCare', 'benKa', 'benOut', 'senior', 'erFunds', 'noCheck', 'notIncl'],
    ROW_DEFS, COMP_KEYS, COMP_COLORS, BASE_TIP,
    currency: 'DKK', nextStep: 1000,
    regions: [], sizes: [], minRoles: MIN_ROLES, factors: [12, 12.12], factorDigits: 2, vatStandard: 25,
    features: { cadre: true, pa: true },
    benefits: ['ben', 'fam'], rents: RENTS,
    options: [{ key: 'care', show: s => s.children > 0 }, { key: 'welfare', show: s => s.regime !== 'freelance' }],
    state: { salary: 45000, factor: 12, minRole: 'minister', cadre: false, pa: true, rent: 'mid', care: false, welfare: false, commune: '101', region: '', local: 23.39, vatRate: 25, size: '' },
    urlFields: {
      months: ['factor', 'num', [12, 12.12]], church: ['cadre', 'bool'], benefits: ['pa', 'bool'], rent: ['rent', 'str', RENTS], care: ['care', 'bool'], welfare: ['welfare', 'bool'],
      commune: ['commune', 'str'], kom: ['local', 'num'], role: ['minRole', 'str', MIN_ROLES],
    },
    local: { label: 'komLabel', tip: 'komRule', digits: 2, step: .01, range: list => list.length ? [Math.min(...list.map(c => c.rate)), Math.max(...list.map(c => c.rate))] : [22, 27], notDue: () => false, hideInMinister: false },
    parseCommunes: list => {
      KIRKE = Object.fromEntries(list.map(([, , kirke, code]) => [code, kirke]));
      return list.map(([name, rate, kirke, code]) => ({ name, rate, kirke, region: '', sub: '', id: code }));
    },
    communeLabel: c => c.name,
    communeTag: c => `${num(c.rate, 2)}%`,
    communeHint: c => t('komHint', num(c.rate, 2) + '%', num(c.kirke, 2) + '%'),
    minSalary: role => Math.round(GOV[role]),
    env: s => ({ partner: employeeSide(pos(s.partnerGross || 0), s) }),
    compute, own,
    segLabels: { ben: 'benLost' }, recvLabels: { ben: 'benReceived' },
    polNote: p => 'polNote.' + p.regime,
    polTipNote: p => 'polTipNote.' + p.role,
    polSrc: p => t('src.' + (p.role || (p.regime.startsWith('mp') ? 'mpPay' : 'minPay'))),
    polNoteLink: 'minPay',
    refKeys: ['er', 'am', 'taxable', 'levels', 'couple', 'fam', 'vat', 'minister', 'free', 'ben', 'notIncl'],
    tips, breakdown, zones,
    freelance: { kinds: ['enk'], src: { enk: ['own', 'barsel'] } },
  };
};
