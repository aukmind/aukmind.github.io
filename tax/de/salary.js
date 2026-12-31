// German salary rules for 2026, as assessed for the year (Veranlagung). Loaded by ../index.html?country=de.
window.TAX_COUNTRY = ({ t, eur, eur2, num, pct, int, vr, esc, link, sources }) => {
  const INF = Infinity;
  const REGIONS = ['other', 'bybw', 'sn'];
  const MIN_ROLES = ['pst', 'minister', 'chancellor'];
  // Four of the seven Mietenstufen: I, III, V and VII.
  const RENTS = ['low', 'mid', 'high', 'top'];

  const P = {
    gfb: 12348, wk: 1230, sa: 36,
    bbg: { rv: 101400, kv: 69750 },
    // Employee and employer halves; KV includes half the average Zusatzbeitrag of 2.9%.
    rate: { rv: .093, av: .013, kv: .073 + .0145, pv: .018 },
    pv: { childless: .006, perKid: .0025, snShift: .005 },
    u3: .0015,
    vorsorgeCap: 1900, vorsorgeCapSelf: 2800, kvDeductible: .96,
    // Voluntary member without sick pay: whole rate, on at least a third of the 3,955 € Bezugsgröße.
    self: { kv: .14 + .029, pv: .036, min: 3955 / 3 },
    kfb: 3414 + 1464, kg: 259,
    entl: 4260, entlMore: 240,
    soli: { free: 20350, rate: .055, cap: .119 },
    kist: { bybw: .08, other: .09, sn: .09 },
    mini: 603, midi: 2000, F: .6619,
    miniEr: { kv: .13, rv: .15, tax: .02 }, miniEe: .036,
    // Grundsicherung: standard rates (children aged 6 to 13), single-parent extra, and the part of each earner's pay that doesn't count.
    gs: { single: 563, partner: 506, child: 390, lone: [0, .12, .36, .36, .48, .6], instant: 25, keep: [[100, 1], [520, .2], [1000, .3]], keepLast: .1, keepTo: 1200, keepToKids: 1500 },
    // The parents' part of the rent, by number of children.
    kiz: { max: 297, taper: .45, min: { single: 600, couple: 900 }, share: { single: [1, .77, .63, .53, .46, .40, .36, .33, .30, .27, .25], couple: [1, .83, .71, .62, .55, .50, .45, .41, .38, .35, .33] } },
    // Wohngeld by household size: rent limits for 1 to 5 people then per extra one, and the formula's values for 1 to 12.
    wg: {
      rent: { low: [361, 437, 521, 608, 694, 82], mid: [456, 551, 657, 766, 875, 106], high: [562, 680, 809, 946, 1080, 129], top: [677, 820, 975, 1139, 1302, 163] },
      climate: [19.2, 24.8, 29.6, 34.4, 39.2, 4.8], heat: [110.4, 142.6, 170.2, 197.8, 225.4, 27.6],
      a: [.04, .03, .02, .01, 0, -.01, -.02, -.03, -.04, -.06, -.09, -.12],
      b: [4.797e-4, 3.571e-4, 2.917e-4, 2.163e-4, 1.907e-4, 1.722e-4, 1.592e-4, 1.583e-4, 1.376e-4, 1.249e-4, 1.141e-4, 1.107e-4],
      c: [4.08e-5, 3.04e-5, 2.45e-5, 1.76e-5, 1.72e-5, 1.66e-5, 1.65e-5, 1.65e-5, 1.66e-5, 1.66e-5, 1.96e-5, 2.21e-5],
      minY: [396, 679, 906, 1132, 1358, 1585, 1811, 2037, 2264, 2490, 2717, 2943],
      factor: 1.15, cut: .1, lone: 1320, floor: 10,
    },
    // Reference table: zvE zones, with the marginal rate each zone starts at.
    brackets: [[12348, 0], [17799, .14], [69878, .24], [277825, .42], [INF, .45]],
  };
  const MIN_WAGE = 13.90 * 40 * 52 / 12;

  // Monthly gross, full-time: minimum wage at 40 h/week, Destatis median and mean for 2025 incl. bonuses.
  const REF_WAGES = [
    { key: 'min', m: MIN_WAGE, year: 2026, color: '--w-min' },
    { key: 'med', m: 54066 / 12, year: 2025, color: '--w-med' },
    { key: 'avg', m: 64441 / 12, year: 2025, color: '--w-avg' },
  ];

  // MP pay: the July 2026 rise was cancelled, so the year is 12 × 11,833.47.
  const MP = 11833.47 * 12;
  // B11: 16,567 until April, then the 2.8% advance from May 2026.
  const B11 = 16567 * 4 + 17031 * 8;
  const AMT = { chancellor: B11 * 5 / 3, minister: B11 * 4 / 3, pst: B11 * 4 / 3 * .75 };
  const GOV = Object.fromEntries(Object.entries(AMT).map(([k, v]) => [k, Math.round(v + MP / 2)]));
  const DOC_BMING = 'https://www.gesetze-im-internet.de/bming/__11.html';
  const DOC_MP = 'https://www.gesetze-im-internet.de/anpvfabwg_2026/__1.html';
  const POLITICIANS = [
    { kind: 'stat', key: 'chancellor', icon: '⭐', regime: 'chancellor', lo: GOV.chancellor, hi: GOV.chancellor, url: DOC_BMING },
    { kind: 'stat', key: 'minister', icon: '💼', regime: 'minister', lo: GOV.minister, hi: GOV.minister, url: DOC_BMING },
    { kind: 'stat', key: 'pst', icon: '📎', regime: 'pst', lo: GOV.pst, hi: GOV.pst, url: 'https://www.gesetze-im-internet.de/parlstg_1974/__5.html' },
    { kind: 'stat', key: 'mp', icon: '🏛️', regime: 'mp', lo: MP, hi: MP, url: DOC_MP },
    { kind: 'gov', name: 'Joachim Nagel', role: 'bbk', lo: 440434.68 + 76693.78, hi: 522241.42, url: 'https://publikationen.bundesbank.de/caas/v1/media/953698/referenceDoc/cb63a201c4724df32f1485bb26e43ad9' },
    { kind: 'corp', name: 'Evelyn Palla', role: 'db', lo: 1170000, hi: 1170000, url: 'https://live.deutsche-boerse.com/nachrichten/Bahnvorstaende-bekamen-fuer-2025-rund-173-Millionen-Euro-b2c2da65-21f9-4385-93b6-6f6a40ed727d' },
    { kind: 'corp', name: 'Stefan Wintels', role: 'kfw', lo: 910700, hi: 932200, url: 'https://www.kfw.de/PDF/Download-Center/Finanzpublikationen/PDF-Dokumente-Berichte-etc/3_Finanzberichte/KfW-Finanzbericht-2025-2.pdf' },
  ];

  const SRC = {
    tariff: 'https://www.gesetze-im-internet.de/estg/__32a.html',
    wk: 'https://www.gesetze-im-internet.de/estg/__9a.html',
    vorsorge: 'https://www.gesetze-im-internet.de/estg/__10.html',
    kfb: 'https://www.gesetze-im-internet.de/estg/__32.html',
    kg: 'https://www.gesetze-im-internet.de/estg/__66.html',
    entl: 'https://www.gesetze-im-internet.de/estg/__24b.html',
    soli: 'https://www.gesetze-im-internet.de/solzg_1995/__3.html',
    kist: 'https://www.ekd.de/kirchensteuer.htm',
    sv: 'https://www.krankenkassen.de/gesetzliche-krankenkassen/system-gesetzliche-krankenversicherung/sozialversicherung-rechengroessen-beitragsbemessungsgrenze-versicherungspflichtgrenze/rechengroessen-2026/',
    pv: 'https://sozialversicherung-kompetent.de/pflegeversicherung/versicherungsrecht/1636-beitragssatz-pflegeversicherung-2026.html',
    u3: 'https://www.tk.de/firmenkunden/fachthemen/fachthema-beitraege/insolvenzgeldumlage-2047584',
    self: 'https://www.bundesgesundheitsministerium.de/beitraege.html',
    selfMin: 'https://www.gesetze-im-internet.de/sgb_5/__240.html',
    trade: 'https://www.gesetze-im-internet.de/estg/__18.html',
    midi: 'https://lohn-info.de/uebergangsbereich_gleitzone_2026.html',
    mini: 'https://www.minijob-zentrale.de/',
    mw: 'https://www.bmas.de/DE/Arbeit/Arbeitsrecht/Mindestlohn/mindestlohn.html',
    destatis: 'https://www.destatis.de/DE/Presse/Pressemitteilungen/2026/04/PD26_113_621.html',
    vat: 'https://www.gesetze-im-internet.de/ustg_1980/__12.html',
    bming: DOC_BMING,
    mpPay: DOC_MP,
    gs: 'https://www.gesetze-im-internet.de/sgb_2/__11b.html',
    gsRates: 'https://www.gesetze-im-internet.de/sgb_12/anlage.html',
    kiz: 'https://www.gesetze-im-internet.de/bkgg_1996/__6a.html',
    kizGuide: 'https://www.arbeitsagentur.de/datei/fw-bkgg_ba023130.pdf',
    wg: 'https://www.gesetze-im-internet.de/wogg/__19.html',
    wgRent: 'https://www.gesetze-im-internet.de/wogg/anlage_1.html',
    besold: 'https://correctiv.org/faktencheck/hintergrund/2026/05/12/was-hinter-dem-vorwurf-zu-merz-gehaltserhoehung-steckt/',
  };

  // §32a tariff on a single zvE, rounded down as the law does.
  function tariff(zve) {
    const x = Math.floor(Math.max(0, zve));
    let v;
    if (x <= 12348) v = 0;
    else if (x <= 17799) { const y = (x - 12348) / 1e4; v = (914.51 * y + 1400) * y; }
    else if (x <= 69878) { const z = (x - 17799) / 1e4; v = (173.10 * z + 2397) * z + 1034.87; }
    else if (x <= 277825) v = .42 * x - 11135.63;
    else v = .45 * x - 19470.38;
    return Math.floor(v);
  }
  const tariffFor = (zve, joint) => joint ? 2 * tariff(zve / 2) : tariff(zve);

  const pvEeRate = (region, kids) => P.rate.pv + (region === 'sn' ? P.pv.snShift : 0)
    + (kids === 0 ? P.pv.childless : 0) - P.pv.perKid * Math.max(0, Math.min(kids, 5) - 1);
  const pvErRate = region => P.rate.pv - (region === 'sn' ? P.pv.snShift : 0);

  // One employee's contributions for the year, assuming the same pay every month.
  function employee(G, region, kids) {
    const m = G / 12;
    const capRv = Math.min(G, P.bbg.rv), capKv = Math.min(G, P.bbg.kv);
    const pvEe = pvEeRate(region, kids), pvEr = pvErRate(region);
    if (G <= 0) return { G, regime: 'none', rv: 0, av: 0, kv: 0, pv: 0, ee: 0, er: { sv: 0, u3: 0, mini: 0, tax: 0 }, inc: 0, vors: 0 };
    if (m <= P.mini) {
      const rv = P.miniEe * G;
      const er = { sv: (P.miniEr.kv + P.miniEr.rv) * G, u3: P.u3 * G, mini: 0, tax: P.miniEr.tax * G };
      return { G, regime: 'mini', rv, av: 0, kv: 0, pv: 0, ee: rv, er, inc: 0, vors: 0 };
    }
    let rv, av, kv, pv, erSv;
    if (m <= P.midi) {
      // Übergangsbereich: contributions on a reduced base, the employee's share rising from zero.
      const span = P.midi - P.mini;
      const be = (P.F * P.mini + (P.midi / span - P.mini / span * P.F) * (m - P.mini)) * 12;
      const beAn = P.midi / span * (m - P.mini) * 12;
      rv = P.rate.rv * beAn; av = P.rate.av * beAn; kv = P.rate.kv * beAn;
      pv = (P.rate.pv + (region === 'sn' ? P.pv.snShift : 0)) * beAn
        + ((kids === 0 ? P.pv.childless : 0) - P.pv.perKid * Math.max(0, Math.min(kids, 5) - 1)) * be;
      const total = 2 * (P.rate.rv + P.rate.av + P.rate.kv + P.rate.pv) * be;
      const eeBase = (P.rate.rv + P.rate.av + P.rate.kv + P.rate.pv + (region === 'sn' ? P.pv.snShift : 0)) * beAn;
      erSv = total - eeBase;
      const out = { G, regime: 'midi', be, beAn, rv, av, kv, pv, ee: rv + av + kv + pv, er: { sv: erSv, u3: P.u3 * G, mini: 0, tax: 0 } };
      return withDeductions(out);
    }
    rv = P.rate.rv * capRv; av = P.rate.av * capRv; kv = P.rate.kv * capKv; pv = pvEe * capKv;
    erSv = (P.rate.rv + P.rate.av) * capRv + (P.rate.kv + pvEr) * capKv;
    return withDeductions({ G, regime: 'std', rv, av, kv, pv, ee: rv + av + kv + pv, er: { sv: erSv, u3: P.u3 * capRv, mini: 0, tax: 0 } });
  }
  // Einkünfte and deductible Vorsorgeaufwendungen (§10): pension in full, basic health and care in full, unemployment only under the 1,900 cap.
  function withDeductions(u) {
    const basic = u.kv * P.kvDeductible + u.pv;
    return { ...u, wk: Math.min(u.G, P.wk), inc: Math.max(0, u.G - P.wk), basic, cap: P.vorsorgeCap, vors: deductible([{ ...u, basic, cap: P.vorsorgeCap }]) };
  }
  // A couple shares one cap, the sum of both.
  function deductible(people) {
    const sum = k => people.reduce((a, u) => a + (u[k] || 0), 0);
    const cap = people.reduce((a, u) => a + (u.cap ?? P.vorsorgeCap), 0);
    return sum('rv') + Math.max(sum('basic'), Math.min(cap, sum('basic') + sum('av')));
  }

  // Freiberufler: no trade tax, no compulsory pension, health and care paid in full by the insured.
  function freelancer(G, kids) {
    const base = Math.min(Math.max(G, P.self.min * 12), P.bbg.kv);
    const pvRate = P.self.pv + (kids === 0 ? P.pv.childless : 0) - P.pv.perKid * Math.max(0, Math.min(kids, 5) - 1);
    // A turnover too small to pay the minimum goes entirely to it.
    const k = Math.min(1, G / ((P.self.kv + pvRate) * base));
    const kv = P.self.kv * base * k, pv = pvRate * base * k, basic = kv + pv;
    return { G, regime: 'freelance', m: G / 12, base, pvRate, rv: 0, av: 0, kv, pv, ee: 0, sf: basic, wk: 0, inc: G, basic, cap: P.vorsorgeCapSelf, vors: basic, er: { sv: 0, u3: 0, mini: 0, tax: 0 } };
  }

  // Household income tax with the Günstigerprüfung between Kindergeld and the child allowances.
  function assess(people, joint, kids) {
    const n = people.length;
    const inc = people.reduce((a, u) => a + u.inc, 0);
    const anyIncome = people.some(u => u.inc > 0);
    const sa = anyIncome ? P.sa * (joint ? 2 : 1) : 0;
    const vors = deductible(people.filter(u => u.regime !== 'mini'));
    const entl = !joint && kids > 0 ? P.entl + P.entlMore * (kids - 1) : 0;
    const base = Math.max(0, inc - sa - vors - entl);
    // A single parent keeps half the allowance; the other half belongs to the other parent.
    const kfb = kids * P.kfb * (joint ? 2 : 1);
    const kgCount = kids * P.kg * 12 * (joint ? 1 : .5);
    const e0 = tariffFor(base, joint), e1 = tariffFor(Math.max(0, base - kfb), joint);
    // The comparison is made child by child, so only some of them may get the allowance.
    const per = kids ? kfb / kids : 0, kg1 = kids ? kgCount / kids : 0, taxFor = n => tariffFor(Math.max(0, base - n * per), joint);
    let used = 0;
    while (used < kids && taxFor(used) - taxFor(used + 1) > kg1) used++;
    const est = taxFor(used) + used * kg1;
    const sb = e1;
    const free = P.soli.free * (joint ? 2 : 1);
    const soli = sb > free ? Math.min(P.soli.rate * sb, P.soli.cap * (sb - free)) : 0;
    return { n, inc, sa, vors, entl, base, kids, used, kfbUsed: used * per, kgUsed: used * kg1, kfb, e0, e1: used ? taxFor(used) : e1, est, sb, soli };
  }

  // Monthly pay an earner keeps before Grundsicherung and Kinderzuschlag count it (SGB II §11b).
  function keptPay(m, kids) {
    const g = P.gs;
    let v = 0, lo = 0;
    for (const [hi, k] of [...g.keep, [kids ? g.keepToKids : g.keepTo, g.keepLast]]) { v += k * Math.max(0, Math.min(m, hi) - lo); lo = hi; }
    return v;
  }
  const bySize = (list, n) => list[Math.min(n, 5) - 1] + Math.max(0, n - 5) * list[5];

  // Monthly Grundsicherung, or Kinderzuschlag and Wohngeld when those two are enough to live on. No savings.
  function benefits(people, tax, couple, kids, rent) {
    const g = P.gs, z = P.kiz, w = P.wg, n = (couple ? 2 : 1) + kids, i = Math.min(n, 12) - 1, who = couple ? 'couple' : 'single';
    const pay = people.reduce((a, u) => a + u.G, 0) / 12;
    const max = bySize(w.rent[rent], n) + bySize(w.climate, n), heat = bySize(w.heat, n), warm = max + heat;
    const parents = couple ? 2 * g.partner : g.single * (1 + g.lone[Math.min(kids, 5)]);
    const need = parents + kids * g.child + warm;
    const parentNeed = parents + z.share[who][Math.min(kids, 10)] * warm;
    const counted = Math.max(0, people.reduce((a, u) => a + u.G / 12 - (u.ee + (u.sf || 0)) / 12 - keptPay(u.G / 12, kids), 0) - tax / 12);
    // 10% off each for income tax, health and care, and pension contributions.
    const income = people.reduce((a, u) => a + Math.max(0, u.G - (u.regime === 'freelance' ? 0 : P.wk)) * (1 - w.cut * ((tax > 0 && u.inc > 0) + (u.kv > 0) + (u.rv > 0))), 0);
    const y = Math.max(w.minY[i], (income - (!couple && kids ? w.lone : 0)) / 12);
    let wg = w.factor * (warm - (w.a[i] + w.b[i] * warm + w.c[i] * y) * y);
    if (wg < w.floor) wg = 0;
    const kizMax = kids * z.max;
    const kiz = pay >= z.min[who] ? Math.max(0, kizMax - z.taper * Math.max(0, counted - parentNeed)) : 0;
    const gap = need - counted - kids * P.kg;
    const needy = gap > wg + kiz;
    const gs = needy ? gap + kids * g.instant : 0;
    return { needy, gs, kiz: needy ? 0 : kiz, wg: needy ? 0 : wg, total: needy ? gs : kiz + wg, need, parentNeed, counted, warm, y };
  }

  // As for France and the UK, help for a household without any pay isn't counted as something your job takes away.
  function benefitShare(u, s, env, tax) {
    if (!s.pa || s.regime === 'minister') return { ben: 0, benDet: null, benWo: null };
    const couple = s.household === 'joint', pu = couple ? env.partner : null, paid = pu && pu.G > 0;
    const due = (h) => h.est + h.soli + tax.kRate * h.sb;
    const benDet = benefits(paid ? [u, pu] : [u], due(tax.hh), couple, s.children, s.rent);
    const benWo = paid ? benefits([pu], due(tax.wo), couple, s.children, s.rent) : { total: 0, gs: 0, kiz: 0, wg: 0 };
    return { ben: 12 * (benDet.total - benWo.total), benDet, benWo };
  }

  // Your share = the household with your pay − the household without it.
  function incomeTaxes(u, s, env) {
    const joint = s.household === 'joint', kids = s.children, pu = joint ? env.partner : null;
    const hh = assess(pu ? [u, pu] : [u], joint, kids);
    const wo = joint ? assess([{ inc: 0 }, pu], joint, kids) : null;
    const kRate = s.cadre ? P.kist[s.region] : 0;
    const ir = hh.est - (wo ? wo.est : 0);
    const soli = hh.soli - (wo ? wo.soli : 0);
    const kist = kRate * (hh.sb - (wo ? wo.sb : 0));
    return { hh, wo, ir, soli, kist, kRate };
  }

  // Ministers and MPs pay no social contributions: income tax, Soli and church tax only.
  function ministerPerson(G, role) {
    const diaet = role === 'mp' ? Math.min(G, MP) : Math.min(G, MP / 2);
    const amt = Math.max(0, G - diaet);
    const wk = Math.min(amt, P.wk);
    return { G, regime: 'minister', role, amt, diaet, rv: 0, av: 0, kv: 0, pv: 0, ee: 0, wk, inc: amt - wk + diaet, vors: 0, er: { sv: 0, u3: 0, mini: 0, tax: 0 } };
  }

  function finish(G, u, s, env, extra) {
    const tax = incomeTaxes(u, s, env);
    const er = u.er.sv + u.er.u3 + u.er.mini + u.er.tax, sf = u.sf || 0;
    Object.assign(tax, benefitShare(u, s, env, tax));
    const net = G - u.ee - sf - tax.ir - tax.soli - tax.kist + tax.ben;
    const vatShare = s.vatRate / (100 + s.vatRate);
    const vat = s.vat ? Math.max(0, net) * vatShare : 0;
    return { G, cost: G + er, net, u, tax, vatShare, ...extra,
      parts: { er, sf, ee: u.ee, ir: tax.ir, soli: tax.soli, kist: tax.kist, ben: -tax.ben, vat } };
  }

  function computeMinister(G, s, env, role = s.minRole) {
    return finish(G, ministerPerson(G, role), { ...s, regime: 'minister' }, env, { regime: 'minister' });
  }

  function compute(G, s, env) {
    if (s.regime === 'minister') return computeMinister(G, s, env);
    if (s.regime === 'freelance') return finish(G, freelancer(G, s.children), s, env, { regime: 'freelance' });
    const u = employee(G, s.region, s.children);
    u.m = G / s.factor;
    return finish(G, u, s, env, {});
  }

  const COMP_KEYS = ['er', 'sf', 'ee', 'ir', 'soli', 'kist', 'ben', 'vat'];
  const COMP_COLORS = { er: 'var(--k-er)', sf: 'var(--k-ee)', ee: 'var(--k-ee)', ir: 'var(--k-ir)', soli: 'var(--k-csg)', kist: 'var(--k-com)', ben: 'var(--k-pa)', vat: 'var(--k-vat)' };
  const ROW_DEFS = [
    { key: 'full', color: 'var(--c-full)', set: ['er', 'sf', 'ee', 'ir', 'soli', 'kist', 'ben', 'vat'], base: 'cost' },
    { key: 'work', color: 'var(--c-work)', set: ['er', 'sf', 'ee', 'ir', 'soli', 'kist', 'ben'], base: 'cost' },
    { key: 'employee', color: 'var(--c-emp)', set: ['ee', 'ir', 'soli', 'kist', 'ben'], base: 'G' },
  ];
  const BASE_TIP = { cost: 'cost', G: 'gross' };

  function tips(x) {
    const s = x.s;
    const row = (label, v) => `<tr><td>${label}</td><td>${eur(v)}</td></tr>`;
    const tot = (label, v) => `<tr class="t"><td>${label}</td><td>${eur(v)}</td></tr>`;
    const regimeNote = r => r && r.u.regime === 'mini' ? `<p class="m">${t('tip.miniNote', eur(P.mini))}</p>`
      : r && r.u.regime === 'midi' ? `<p class="m">${t('tip.midiNote', eur(P.mini), eur(P.midi))}</p>` : '';
    const assessTable = (h, label) => `${label ? `<tr><td colspan="2"><b>${label}</b></td></tr>` : ''}
      ${row(t('tip.incomes'), h.inc)}
      ${h.sa ? row('− ' + t('bd.sa'), -h.sa) : ''}
      ${row('− ' + t('bd.vorsorge'), -h.vors)}
      ${h.entl ? row('− ' + t('bd.entl'), -h.entl) : ''}
      ${tot(t('bd.zve'), h.base)}
      ${h.kfb ? row(t('tip.e0'), h.e0) : ''}
      ${h.kfb ? row(t('tip.e1', eur(h.used ? h.kfbUsed : h.kfb)), h.e1) : ''}
      ${h.used ? row('+ ' + t('tip.kgBack'), h.kgUsed) : ''}
      ${tot(t('tip.est'), h.est)}`;
    const ministerTips = {
      gross: r => `<h4>${t('bd.minGross')}</h4><p>${t('tip.minGross')}</p>${r ? `<table>
        ${r.u.amt > 0 ? row(t('tip.amtGehalt'), r.u.amt) : ''}${row(t(r.u.role === 'mp' ? 'tip.mpPay' : 'tip.halfMp'), r.u.diaet)}${tot(t('total'), r.G)}</table>` : ''}${sources('bming', 'besold', 'mpPay')}`,
      cost: () => `<h4>${t('bd.stateCost')}</h4><p>${t('tip.stateCost')}</p>`,
      er: () => `<h4>${t('comp.er')}</h4><p>${t('tip.minEr')}</p>`,
      ee: () => `<h4>${t('comp.ee')}</h4><p>${t('tip.minEe')}</p>`,
      wk: r => `<h4>${t('bd.wk')}</h4><p>${t('tip.minWk')}</p>${r ? `<p>${eur(r.u.wk)}</p>` : ''}`,
    };
    const tipBuilders = {
      ministerRules: () => `<h4>${t('ministerOn')}</h4><p>${t('tip.ministerRules')}</p>${sources('bming', 'besold', 'mpPay')}`,
      factor12: () => `<h4>${t('tip.monthsPaid', 12)}</h4><p>${t('tip.f12')}</p>`,
      factor13: () => `<h4>${t('tip.monthsPaid', 13)}</h4><p>${t('tip.f13')}</p>`,
      joint: () => `<h4>${t('tip.jointH')}</h4><p>${t('tip.joint')}</p>${sources('tariff', 'kfb')}`,
      reg: () => `<h4>${t('region')}</h4><p>${t('tip.reg')}</p>${sources('pv', 'kist')}`,
      cadre: () => `<h4>${t('comp.kist')}</h4><p>${t('tip.cadre')}</p>${sources('kist')}`,
      paToggle: () => `<h4>${t('comp.ben')}</h4><p>${t('tip.paToggle')}</p>${sources('gs', 'kiz', 'wg')}`,
      rent: () => `<h4>${t('rentLevel')}</h4><p>${t('tip.rent', eur(benefits([], 0, s.household === 'joint', s.children, s.rent).warm))}</p>${sources('wgRent')}`,
      ben: r => {
        const d = r && r.tax.benDet, o = d && r.tax.benWo;
        return `<h4>${t('comp.ben')}</h4><p>${t('tip.ben')}</p>${d ? `<table>
          ${row(t('tip.benNeed'), d.need)}${row(t('tip.benCounted'), d.counted)}
          ${['gs', 'kiz', 'wg'].filter(k => d[k] > .5).map(k => row('+ ' + t('ben.' + k), d[k])).join('')}
          ${tot(t('tip.benMonth'), d.total)}
          ${o.total ? row('− ' + t('tip.irWithout'), -o.total) : ''}
          ${tot(t('tip.benYear'), -r.parts.ben)}</table>` : ''}<p class="m">${t('tip.benM')}</p>${sources('gs', 'gsRates', 'kiz', 'kizGuide', 'wg', 'wgRent')}`;
      },
      gross: r => `<h4>${t('bd.gross')}</h4><p>${r ? t('tip.grossCalc', eur2(r.u.m), s.factor, eur(r.G)) : ''} ${t('tip.gross')}</p>`,
      cost: r => {
        if (!r) return `<h4>${t('tip.costH')}</h4><p>${t('tip.costShort')}</p>`;
        return `<h4>${t('bd.cost')}</h4><table>${row(t('bd.gross'), r.G)}${row(t('comp.er'), r.parts.er)}${tot(t('tip.costH'), r.cost)}</table><p class="m">${t('tip.costM')}</p>`;
      },
      er: r => {
        const e = r && r.u.er;
        return `<h4>${t('comp.er')}</h4><p>${t('tip.er')}</p>${e ? `<table>
          ${row(t(r.u.regime === 'mini' ? 'bd.miniSv' : 'bd.erSv'), e.sv)}
          ${e.tax ? row(t('bd.miniTax'), e.tax) : ''}
          ${row(t('bd.u3'), e.u3)}
          ${tot(`${t('total')} ${pct(r.parts.er / r.G, 2)}`, r.parts.er)}</table>` : ''}${regimeNote(r)}${sources('sv', 'u3', 'mini', 'midi')}`;
      },
      u3: () => `<h4>${t('bd.u3')}</h4><p>${t('tip.u3')}</p>${sources('u3')}`,
      miniTax: () => `<h4>${t('bd.miniTax')}</h4><p>${t('tip.miniTax')}</p>${sources('mini')}`,
      ee: r => `<h4>${t('comp.ee')}</h4><p>${t('tip.ee')}</p>${r ? `<table>
          ${row(t('bd.rv'), r.u.rv)}${r.u.av ? row(t('bd.av'), r.u.av) : ''}${r.u.kv ? row(t('bd.kv'), r.u.kv) : ''}${r.u.pv ? row(t('bd.pv'), r.u.pv) : ''}
          ${tot(t('youPay'), r.u.ee)}</table>` : ''}${regimeNote(r)}${sources('sv', 'pv', 'midi')}`,
      rv: () => `<h4>${t('bd.rv')}</h4><p>${t('tip.rv', eur(P.bbg.rv))}</p>${sources('sv')}`,
      av: () => `<h4>${t('bd.av')}</h4><p>${t('tip.av', eur(P.bbg.rv))}</p>${sources('sv')}`,
      kv: () => `<h4>${t('bd.kv')}</h4><p>${t('tip.kv', eur(P.bbg.kv))}</p>${sources('sv')}`,
      pv: () => `<h4>${t('bd.pv')}</h4><p>${t('tip.pv', pct(pvEeRate(s.region, s.children), 2))}</p>${sources('pv')}`,
      wk: r => `<h4>${t('bd.wk')}</h4><p>${t('tip.wk')}</p>${r ? `<p>${eur(r.u.wk)}</p>` : ''}${sources('wk')}`,
      vorsorge: r => `<h4>${t('bd.vorsorge')}</h4><p>${t('tip.vorsorge')}</p>${r && r.u.vors ? `<table>
          ${row(t('bd.rv'), r.u.rv)}${row(t('tip.basic'), r.u.basic)}
          ${r.u.vors - r.u.rv - r.u.basic > .5 ? row(t('tip.avPart'), r.u.vors - r.u.rv - r.u.basic) : ''}
          ${tot(t('total'), r.u.vors)}</table>` : ''}${sources('vorsorge')}`,
      zve: r => `<h4>${t('bd.zve')}</h4><p>${t('tip.zve')}</p>${r ? `<table>${assessTable(r.tax.hh)}</table>` : ''}`,
      ir: r => {
        if (!r) return `<h4>${t('comp.ir')}</h4><p>${t('tip.irShort')}</p>${sources('tariff', 'kfb')}`;
        const d = r.tax;
        return `<h4>${t('comp.ir')}</h4><p class="m">${t(d.wo ? 'tip.irJoint' : 'tip.irSingle')}</p><table>
          ${assessTable(d.hh, d.wo ? t('tip.irHousehold') : '')}
          ${d.wo ? `${row('− ' + t('tip.irWithout'), -d.wo.est)}${tot(t('tip.irYours'), r.parts.ir)}` : ''}
          </table>${s.children ? `<p class="m">${t('tip.guenstiger', eur(P.kg), d.hh.used, d.hh.kids)}</p>` : ''}${sources('tariff', 'kfb', 'kg', 'entl')}`;
      },
      soli: r => `<h4>${t('comp.soli')}</h4><p>${t('tip.soli', eur(P.soli.free), eur(2 * P.soli.free))}</p>${r ? `<table>
          ${row(t('tip.soliBase'), r.tax.hh.sb)}${tot(t('tip.soliHh'), r.tax.hh.soli)}
          ${r.tax.wo ? `${row('− ' + t('tip.irWithout'), -r.tax.wo.soli)}${tot(t('tip.irYours'), r.parts.soli)}` : ''}</table>` : ''}${sources('soli')}`,
      kist: r => `<h4>${t('comp.kist')}</h4><p>${t('tip.kist')}</p>${r && r.tax.kRate ? `<p>${pct(r.tax.kRate, 0)} × ${eur(r.tax.hh.sb - (r.tax.wo ? r.tax.wo.sb : 0))} = ${eur(r.parts.kist)}</p>` : `<p>${t('tip.kistOff')}</p>`}${sources('kist')}`,
      vat: r => `<h4>${t('tip.vatH')}</h4>
        <p>${t('tip.vat1', vr(s.vatRate) + '%', eur(100), eur(100 + s.vatRate, 2), eur(s.vatRate, 2))}</p>
        <p>${t('tip.vat2', vr(s.vatRate), vr(100 + s.vatRate), pct(x.vatShare(), 2))}</p>
        ${r ? `<p>${t('tip.vat3', eur(r.net), pct(x.vatShare(), 2), eur(r.parts.vat))}</p>` : ''}
        <p class="m">${t('tip.vatM')}</p>${sources('vat')}`,
      net: r => `<h4>${t('bd.net')}</h4><p>${t('tip.net', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('yourNetPay')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? t('tip.yoursCalc', eur(r.net - r.parts.vat), pct((r.net - r.parts.vat) / r.cost)) : ''}</p>`,
    };
    const basisTip = () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`;
    const freelanceTips = {
      cost: basisTip, gross: basisTip,
      reg: () => `<h4>${t('region')}</h4><p>${t('tip.regSelf')}</p>${sources('kist')}`,
      cadre: () => `<h4>${t('comp.kist')}</h4><p>${t('tip.cadreSelf')}</p>${sources('kist')}`,
      sf: r => `<h4>${t('comp.sf')}</h4><p>${t('tip.sf', eur(P.self.min * 12), eur(P.bbg.kv))}</p>${r ? `<table>
          ${row(t('tip.sfBase'), r.u.base)}${row(t('bd.kv'), r.u.kv)}${row(t('bd.pv'), r.u.pv)}${tot(t('youPay'), r.parts.sf)}</table>` : ''}${sources('self', 'selfMin', 'pv')}`,
      kv: r => `<h4>${t('bd.kv')}</h4><p>${t('tip.kvSelf', pct(P.self.kv, 1))}</p>${r ? `<p>${pct(P.self.kv, 1)} × ${eur(r.u.base)} = ${eur(r.u.kv)}</p>` : ''}${sources('self')}`,
      pv: r => `<h4>${t('bd.pv')}</h4><p>${t('tip.pvSelf')}</p>${r ? `<p>${pct(r.u.pvRate, 2)} × ${eur(r.u.base)} = ${eur(r.u.pv)}</p>` : ''}${sources('pv')}`,
      vorsorge: r => `<h4>${t('bd.vorsorge')}</h4><p>${t('tip.vorsorgeSelf')}</p>${r ? `<p>${eur(r.u.vors)}</p>` : ''}${sources('vorsorge')}`,
      zve: r => `<h4>${t('bd.zve')}</h4><p>${t('tip.zveSelf')}</p>${r ? `<table>${assessTable(r.tax.hh)}</table>` : ''}`,
      net: r => `<h4>${t('f.yourNetSalary')}</h4><p>${t('tip.netSelf', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
      yours: r => `<h4>${t('tip.yoursH')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.netSelf', '')}${r ? ` <b>${eur(r.net - r.parts.vat)}</b> (${pct((r.net - r.parts.vat) / r.cost)})` : ''}</p>`,
    };
    return { tipBuilders, ministerTips, freelanceTips };
  }

  function breakdown(r, x) {
    const p = r.parts, u = r.u, min = r.regime === 'minister', fl = r.regime === 'freelance';
    const L = [];
    if (fl) L.push(
      { op: '', k: 'gross', label: t('f.basis.gross'), v: r.G },
      { op: '−', k: 'kv', label: t('bd.kv'), v: u.kv, tax: u.kv },
      { op: '−', k: 'pv', label: t('bd.pv'), v: u.pv, tax: u.pv },
    );
    else L.push({ op: '', k: 'gross', label: t(min ? 'bd.minGross' : 'bd.gross'), v: r.G });
    if (!min && !fl) {
      L.push({ op: '+', k: 'er', label: t(u.regime === 'mini' ? 'bd.miniSv' : 'bd.erSv'), v: u.er.sv, tax: u.er.sv, cls: 'sub' });
      if (u.er.tax) L.push({ op: '+', k: 'miniTax', label: t('bd.miniTax'), v: u.er.tax, tax: u.er.tax, cls: 'sub' });
      L.push({ op: '+', k: 'u3', label: t('bd.u3'), v: u.er.u3, tax: u.er.u3, cls: 'sub' });
    }
    if (!fl) L.push(
      { op: '=', k: 'cost', label: t(min ? 'bd.stateCost' : 'bd.cost'), v: r.cost, cls: 'tot' },
      { op: '', k: 'gross', label: t(min ? 'bd.minGross' : 'bd.gross'), v: r.G },
    );
    if (!min && !fl) {
      L.push({ op: '−', k: 'rv', label: t('bd.rv'), v: u.rv, tax: u.rv });
      if (u.av) L.push({ op: '−', k: 'av', label: t('bd.av'), v: u.av, tax: u.av });
      if (u.kv) L.push({ op: '−', k: 'kv', label: t('bd.kv'), v: u.kv, tax: u.kv });
      if (u.pv) L.push({ op: '−', k: 'pv', label: t('bd.pv'), v: u.pv, tax: u.pv });
    }
    if (u.regime !== 'mini') {
      if (!fl) L.push({ op: '', k: 'wk', label: t('bd.wk'), v: u.wk, cls: 'sub' });
      if (u.vors) L.push({ op: '', k: 'vorsorge', label: t('bd.vorsorge'), v: u.vors, cls: 'sub' });
      L.push({ op: '=', k: 'zve', label: t(r.tax.wo ? 'bd.zveHh' : 'bd.zve'), v: r.tax.hh.base, cls: 'sub' });
    }
    L.push({ op: '−', k: 'ir', label: t('comp.ir'), v: p.ir, tax: p.ir });
    if (p.soli > .5) L.push({ op: '−', k: 'soli', label: t('comp.soli'), v: p.soli, tax: p.soli });
    if (p.kist > .5) L.push({ op: '−', k: 'kist', label: t('comp.kist'), v: p.kist, tax: p.kist });
    if (Math.abs(p.ben) > .5) L.push({ op: p.ben < 0 ? '+' : '−', k: 'ben', label: t('comp.ben'), v: Math.abs(p.ben), tax: p.ben });
    L.push({ op: '=', k: 'net', label: t(fl ? 'f.yourNetSalary' : 'bd.net'), v: r.net, cls: 'tot' });
    return L;
  }

  function zones(x) {
    const s = x.s, env = x.env(), months = x.months(), k = 12 / months, fl = s.regime === 'freelance', joint = s.household === 'joint', n = joint ? 2 : 1;
    const at = m => compute(m * months, s, env), hh = m => at(m).tax.hh;
    // Null when the partner's income is past the threshold already.
    const from = test => test(hh(.01)) ? null : x.firstMonthly(m => test(hh(m)));
    const [free, , p42, p45] = P.brackets.map(b => b[0]);
    const start = from(h => h.base > free * n), taxed = h => (h.base - h.kfbUsed) / n, top = from(h => taxed(h) > p42), rich = from(h => taxed(h) > p45);
    const soli = from(h => h.sb > P.soli.free * n), soliEnd = soli && x.firstMonthly(m => hh(m).sb >= P.soli.free * n * P.soli.cap / (P.soli.cap - P.soli.rate));
    const mini = P.mini * k, midi = P.midi * k, kv = P.bbg.kv / months, rv = P.bbg.rv / months, floor = P.self.min * k;
    const rate = r => vr(Math.round(r * 1e4) / 100) + '%';
    const keptMini = at(mini).net, loss = (keptMini - at(mini + .01).net) / months;
    const both = fl && start && Math.abs(start - floor) < 50;
    const taxArgs = [eur(free * n), rate(P.brackets[1][1]), rate(P.brackets[3][1]), top ? x.fmtM(top, 50) + x.perUnit() : '', joint];
    const ben = m => at(m).tax.benDet, kids = s.children;
    let topup = null, fade = null;
    if (s.pa) {
      const paidOut = x.firstMonthly(m => !ben(m).needy), over = x.firstMonthly(m => ben(m).total <= 0 && hh(m).base > free * n);
      const shrink = kids ? x.firstMonthly(m => ben(m).counted > ben(m).parentNeed) : 0;
      if (ben(1).needy && paidOut > 300) topup = [P.gs.keep[0][0] * k, paidOut];
      const from = Math.max(shrink, paidOut, .01);
      if (over > from + 50 && (ben(from + 1).total > 0 || (start && ben(start + 5).total > 0))) fade = [from, over];
    }
    // Grundsicherung absorbs whatever starts below its end. Wohngeld jumps up where tax starts.
    const hidden = m => topup && m <= topup[1], taxWg = fade && start && !hidden(start) && ben(start + 5).wg - ben(start - 1).wg;
    const kizEnd = fade && kids ? x.firstMonthly(m => ben(m).counted >= ben(m).parentNeed + kids * P.kiz.max / P.kiz.taper) : null;
    // The page rounds z.from to 600, so the exact minijob limit goes in the args.
    return [
      topup && { k: 'topup', kind: 'trap', band: topup, args: [kids] },
      fade && { k: 'fade', kind: 'trap', band: fade, args: [kids, eur(kids * P.kiz.max), rate(P.kiz.taper), s.partnerGross > 0 && joint, kizEnd > fade[0] && kizEnd < fade[1] - 50 ? x.fmtM(kizEnd, 50) + x.perUnit() : ''] },
      !fl && loss > 1 && { k: 'mini', kind: 'cliff', band: [mini, mini], args: [eur(loss), x.fmtM(x.firstMonthly(m => at(m).net >= keptMini, mini + .01), 10), eur(mini)] },
      taxWg > 1 && { k: 'taxWg', kind: 'relief', band: [start, start], args: [eur(taxWg), rate(P.wg.cut)] },
      !fl && !hidden(midi) && { k: 'midi', kind: 'trap', band: [mini + .01, midi], args: [rate(P.miniEe), eur(mini)] },
      fl && !both && !hidden(floor) && { k: 'floor', kind: 'step', band: [floor, floor], args: [eur(at(floor).parts.sf / 12), rate(P.self.kv + at(floor).u.pvRate)] },
      both && !hidden(floor) && { k: 'floorTax', kind: 'step', band: [Math.min(start, floor), Math.max(start, floor)], args: [eur(at(floor).parts.sf / 12), rate(P.self.kv + at(floor).u.pvRate), ...taxArgs] },
      start && !both && !hidden(start) && !(taxWg > 1) && { k: 'taxStart', kind: 'step', band: [start, start], args: taxArgs },
      { k: 'kv', kind: 'relief', band: [kv, kv], args: [eur(P.bbg.kv), fl] },
      soli && { k: 'soli', kind: 'trap', band: [soli, soliEnd], args: [eur(P.soli.free * n), rate(P.soli.cap), rate(P.soli.rate), joint] },
      !fl && { k: 'rv', kind: 'relief', band: [rv, rv], args: [eur(P.bbg.rv)] },
      rich && { k: 'rich', kind: 'step', band: [rich, rich], args: [eur(p45 * n), rate(P.brackets[3][1]), rate(P.brackets[4][1]), joint] },
    ];
  }

  // Social benefits a month on 1 January 2027, for the compare page and the map: see `social` in add_country.md.
  const SOCIAL = {
    minIncome: { name: 'Grundsicherungsgeld', single: P.gs.single, couple: 1012, couple2: 1809, housing: 'separate', housingSingle: 449, from: '2027-01', src: ['https://www.gesetze-im-internet.de/sgb_12/anlage.html', 'https://www.gesetze-im-internet.de/sgb_2/__19.html', 'https://www.gesetze-im-internet.de/sgb_2/__72.html', 'https://www.berlin.de/jobcenter-mitte/geld/weitere-leistungen/bdu_uebersicht_richtwerte.pdf', 'https://www.bundesregierung.de/breg-de/aktuelles/nullrunde-buergergeld-2383676'] },
    unemployment: { name: 'Arbeitslosengeld', rate: 60, base: 'net', rateLater: null, laterFrom: null, min: null, max: 2900, atMedian: 1747, months: 12, needMonths: 12, needWithin: 30, from: '2027-01', src: ['https://www.arbeitsagentur.de/arbeitslos-arbeit-finden/arbeitslosengeld/finanzielle-hilfen/arbeitslosengeld-anspruch-hoehe-dauer', 'https://www.finanz.de/news/artikel-10553/', 'https://www.gesetze-im-internet.de/estg/__32a.html', 'https://www.finanz.de/news/alg-hoechstbetrag-2027-erhoehung-10951/'] },
    child: { name: 'Kindergeld', one: P.kg, two: 2 * P.kg, tested: false, until: 18, from: '2027-01', src: ['https://www.gesetze-im-internet.de/estg/__66.html', 'https://www.echo24.de/welt/kindergeld-2027-im-januar-gibt-es-nur-259-euro-statt-267-euro-wann-das-geld-nachkommen-soll-zr-94650468.html'] },
    leave: { motherWeeks: 14, motherPay: 64, fatherWeeks: 0, fatherPay: 0, sharedWeeks: 52, sharedPay: 40, from: '2026-01', src: ['https://www.gesetze-im-internet.de/muschg_2018/__3.html', 'https://www.gesetze-im-internet.de/muschg_2018/__20.html', 'https://www.gesetze-im-internet.de/beeg/__2.html', 'https://www.gesetze-im-internet.de/beeg/__4.html'], fatherReserved: 9 },
    sick: { pay: 100, waitDays: 0, employerWeeks: 6, maxWeeks: 78, from: '2026-01', src: ['https://www.gesetze-im-internet.de/entgfg/__3.html', 'https://www.gesetze-im-internet.de/sgb_5/__47.html', 'https://www.gesetze-im-internet.de/sgb_5/__48.html'] },
    pension: { ageMen: 66.33, ageWomen: 66.33, floor: P.gs.single, minFull: null, from: '2027-01', src: ['https://www.gesetze-im-internet.de/sgb_6/__235.html', 'https://www.gesetze-im-internet.de/sgb_12/anlage.html', 'https://www.berlin.de/jobcenter-mitte/geld/weitere-leistungen/bdu_uebersicht_richtwerte.pdf'] },
    health: { kind: 'insurance' },
    // No recent official source confirms these.
    unsure: ['unemployment.max', 'unemployment.atMedian'],
  };

  return {
    social: SOCIAL,
    P, SRC, REF_WAGES, POLITICIANS, ROW_DEFS, COMP_KEYS, COMP_COLORS, BASE_TIP,
    regions: REGIONS, sizes: [], rents: RENTS, minRoles: MIN_ROLES, factors: [12, 13], factorDigits: 0, vatStandard: 19,
    benefits: ['ben'],
    features: { cadre: true, pa: true },
    communes: false,
    local: null,
    state: { salary: 4000, factor: 12, minRole: 'minister', cadre: false, pa: true, commune: '', region: 'other', local: 0, vatRate: 19, size: '', rent: 'mid' },
    urlFields: {
      church: ['cadre', 'bool'], region: ['region', 'str', REGIONS], benefits: ['pa', 'bool'], rent: ['rent', 'str', RENTS], role: ['minRole', 'str', MIN_ROLES], months: ['factor', 'num', [12, 13]],
    },
    minSalary: role => GOV[role],
    env: s => ({ partner: employee(Math.max(0, Number(s.partnerGross) || 0), s.region, s.children) }),
    compute,
    own: (p, plain, env) => ({ net: computeMinister(p.lo, plain, env, p.regime).net, allow: 0 }),
    segLabels: { ben: 'benLost' }, recvLabels: { ben: 'benReceived' },
    polNote: p => p.regime === 'mp' ? 'polNote.mp' : 'polNote.minister',
    polTipNote: p => 'polTipNote.' + p.role,
    polSrc: p => t('src.pol.' + (p.role || p.key)),
    polNoteLink: 'bming',
    refKeys: ['er', 'ee', 'midi', 'freelance', 'ir', 'kids', 'ben', 'soli', 'vat', 'minister', 'notIncl'],
    benParts: r => ({ ben: r.tax && r.tax.benDet && [r.tax.benDet, r.tax.benWo, 12, { gs: t('ben.gs'), kiz: t('ben.kiz'), wg: t('ben.wg') }] }),
    GAPS: ['b11', 'govPay', 'polInsurance', 'nagel', 'palla', 'payroll', 'zusatz', 'kindergeld', 'singleParent', 'pvKids', 'benSimple', 'benRent', 'benTax', 'benOut', 'evenPay', 'church', 'minijob', 'flHealth', 'flPension', 'flTrade', 'next', 'notIncl'],
    tips, breakdown, zones,
    freelance: { kinds: ['frei'], src: { frei: ['self', 'selfMin', 'trade', 'tariff'] } },
  };
};
