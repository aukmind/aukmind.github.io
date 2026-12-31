// Austrian salary rules for 2026, as assessed for the year (Arbeitnehmerveranlagung). Loaded by ../index.html?country=at.
window.TAX_COUNTRY = ({ t, eur, eur2, num, pct, int, vr, esc, link, sources }) => {
  const INF = Infinity;
  const REGIONS = ['b', 'k', 'noe', 'ooe', 's', 'st', 't', 'v', 'w'];
  const RENTS = ['low', 'mid', 'high'];
  const MIN_ROLES = ['ss', 'minister', 'vice', 'chancellor'];

  const P = {
    wk: 132,
    vab: 496, zus: 804, zusLo: 19761, zusHi: 30259,
    avab: [612, 828, 273], avabLimit: 7411,
    fb: 2000.16, kmb: 700, svr: .55,
    sz: { free: 620, freigrenze: 2615, phase: [2490, .3], bands: [[25000, .06], [50000, .27], [83333, .3575]] },
    hbgl: 6930, hbglSz: 13860, gfg: 551.10,
    ee: { kv: .0387, pv: .1025, av: .0295, ak: .005, wf: .005 },
    er: { kv: .0378, pv: .1255, av: .0295, uv: .011, wf: .005, iesg: .001 },
    // Employee unemployment insurance on low monthly pay (§2a AMPFG); the employer keeps paying 2.95%.
    avSteps: [[2225, 0], [2427, .01], [2630, .02]],
    // Politicians: health at the civil servants' rates (B-KUVG §22); pension by birth year (BBezG §12), here someone born in 1970.
    pol: { ee: { kv: .041, pv: .1108 }, er: { kv: .03535, pv: .228 - .1108 } },
    // Self-employed (GSVG): health + pension are added back to the base, severance fund and accident insurance are not.
    svs: { pv: .185, kv: .068, sv: .0153, uv: 12.95 * 12, min: 551.10 * 12, max: 8085 * 12 },
    fl: { gew: [.15, 63000, 420000], kons: [.06, 25200, 420000], klein: [.20, 11000, 55000] },
    gfb: [.15, 33000],
    bv: .0153, db: .037, ks: .03,
    dz: { b: .0040, k: .0037, noe: .0033, ooe: .0031, s: .0035, st: .0034, t: .0039, v: .0033, w: .0036 },
    // Kinderzuschlag: the amount paid in 2026, and the limit for 2026 income.
    kz: { month: 61.6, limit: 27317.90 },
    // Gross rent per m² with running costs (the middle one is the 2026 average), of which running costs; heating and power on top.
    home: { rent: { low: 7.5, mid: 10.5, high: 14 }, run: 2.8, energy: 1.7, vat: .1 },
    // Social assistance per Land, as shares of `base` a month. `kid`: per child, by number of children.
    // `house`: share meant for housing, share it can reach, whether the children's part counts, and the ceiling by number of people.
    soc: {
      base: 1229.89, couple: .7,
      b: { kid: [.23], lone: [0], house: [.4, .4, false] },
      k: { kid: [.21], lone: [.12, .09, .06, .03], house: [.25, .25, true], avg: true },
      noe: { kid: [.25, .2, .15, .125, .12], lone: [.12, .09, .06, .03], house: [.4, .4, false], avg: true },
      ooe: { kid: [.25, .2, .15, .125, .12], lone: [.12, .09, .06, .03], house: [.4, .4, true], avg: true },
      s: { kid: [.25], lone: [.12, .09, .06, .03], house: [.4, .7, true, [660, 780, 960, 1080, 1200, 1320]], free: 221.38 },
      st: { base: 1168.40, kid: [.25, .2, .15, .125, .12], lone: [.09, .06, .03], house: [.4, .55, false], avg: true },
      t: { kid: [.3, .25, .21, .17, .14, .12], lone: [.1, .075, .05, .03], house: [.4, .7, true, [825]], avg: true, loneFree: [.35, .35 * 1229.89] },
      // From the fourth child on, each child counts for less.
      v: { kid: [.32], more: [[3, .22], [6, .17]], lone: [.03], house: [.4, .7, true, [650, 800, 875, 960, 1100, 1240]], avg: true },
      w: { kid: [.27], lone: [0], house: [.25], rentCap: { single: [667.78, 776.06, 875.68, 975.30, 1074.92, 1174.54, 1274.16, 1373.78, 1473.41, 1562.15, 1648.85], couple: [899.31, 986.01, 1072.71, 1159.41, 1246.11, 1332.81, 1419.51, 1506.21, 1592.91, 1679.61, 1766.31] } },
    },
    // Rent help per Land. Lower Austria and Tyrol only have one for subsidised flats.
    aid: {
      b: { m2: [50, 70, 10, 100], rent: 6.15, perM2: 5, max: 250, min: 10, from: 1230, step: 36, big: .3, over: .2, perExtra: 73,
        table: [
          [3, 4, 6, 9, 14, 20, 28, 38, 50, 65, 82, 103, 126, 153, 183, 218],
          [0, 0, 3, 4, 6, 10, 15, 22, 30, 41, 55, 71, 90, 111, 137, 165, 198, 234],
          [0, 0, 0, 0, 2, 4, 6, 10, 16, 23, 33, 45, 59, 76, 96, 120, 147, 177, 211, 250],
          [0, 0, 0, 0, 0, 0, 2, 3, 6, 10, 16, 24, 35, 47, 63, 81, 103, 128, 156, 189, 225, 265],
          [0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 5, 10, 16, 25, 36, 50, 67, 86, 109, 136, 166, 200, 238, 281],
          [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 4, 9, 16, 26, 38, 52, 70, 91, 115, 143, 175, 211, 251, 296],
        ] },
      k: { m2: [50, 10], rent: 4, run: 2.5, max: 500, kid: 200, steps: [[1000, 0], [1200, .3], [1400, .4], [1600, .5], [1800, .6], [INF, .7]] },
      ooe: { m2: [45, 15], rent: 3.7, max: 300, min: 7, base: 580, weight: [2.44, 3.84, .8], plus: 100 },
      // Bearable share of income by number of people: [free up to, income where the steps get smaller].
      s: { m2: [55, 65, 80, 90, 10], min: 5, step: 45.9, rise: [.0075, .005], from: [[805.8, 3789.3], [943.5, 2825.4], [1035.3, 2320.5], [1127.1, 2182.8], [1081.2, 1953.3], [1035.3, 1907.4]], extra: .01, kid: .04, many: .01, lone: .03, top: .25 },
      st: { max: [196.91, 246.13, 265.82, 285.52, 295.36, 305.20, 315.04, 324.89], lim: [1308.39, 1680], weight: [.5, .5, .3], kidOff: [130, 175, 220], fb: 148, sibling: [0, 8.6, 21.1, 32.1, 38.9, 43.4, 63.1] },
      v: { m2: [50, 70, 10], rent: 11.5, min: 7, base: 1243, person: 260, step: 22, off: { lone: 5, many: 10, both: 15 }, top: .35 },
      // Standard rent for Vienna since April 2026, plus the 2 € for running costs raised by the same share.
      w: { m2: [60, 15, 10], rent: 6.74 + 2 * 6.74 / 6.67, min: 5, zero: [.75, .375, .27], steps: [.5, .7, .9], band: .225, floor: [1, 1.4, .27], over: .21 },
    },
    brackets: [[13539, 0], [21992, .2], [36458, .3], [70365, .4], [104859, .48], [1e6, .5], [INF, .55]],
  };

  // Monthly gross over 14 payments: Statistik Austria, full-year full-time employees, 2025. No statutory minimum wage.
  const REF_WAGES = [
    { key: 'med', m: 57791 / 14, year: 2025, color: '--w-med' },
    { key: 'avg', m: 68370 / 14, year: 2025, color: '--w-avg' },
  ];

  // Monthly pay, 14 times a year; 2026 is a second pay freeze for federal politicians.
  const MONTHLY = { president: 26701, chancellor: 23840, vice: 20979, minister: 19072, ss: 17165, nrp: 20025, mp: 10351 };
  const GOV = Object.fromEntries(Object.entries(MONTHLY).map(([k, v]) => [k, v * 14]));
  const DOC_BBEZG = 'https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10001475';
  const DOC_PAY = 'https://exxpress.at/politik/vom-kanzler-bis-zum-abgeordneten-so-viel-verdienen-politiker-2026/';
  const pol = (key, icon) => ({ kind: 'stat', key, icon, regime: key, lo: GOV[key], hi: GOV[key], url: key === 'ss' ? DOC_BBEZG : DOC_PAY });
  const POLITICIANS = [
    pol('president', '🏛️'), pol('chancellor', '⭐'), pol('vice', '🥈'), pol('nrp', '🔔'), pol('minister', '💼'), pol('ss', '📎'), pol('mp', '🗳️'),
  ];

  const ris = (land, nr) => `https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=${land}&Gesetzesnummer=${nr}`;
  // What each Land calls its social assistance and its rent help.
  const NAMES = {
    b: ['Sozialunterstützung', 'Wohnbeihilfe'], k: ['Sozialhilfe', 'Wohnbeihilfe'], noe: ['Sozialhilfe', ''], ooe: ['Sozialhilfe', 'Wohnbeihilfe'], s: ['Sozialunterstützung', 'Wohnbeihilfe'],
    st: ['Sozialunterstützung', 'Wohnunterstützung'], t: ['Mindestsicherung', ''], v: ['Sozialhilfe', 'Wohnbeihilfe'], w: ['Mindestsicherung', 'Wohnbeihilfe'],
  };
  const landSrc = region => { const L = region[0].toUpperCase() + region.slice(1); return ['soc' + L, 'aid' + L].filter(k => SRC[k]); };
  const SRC = {
    tariff: 'https://www.wko.at/steuern/einkommen-koerperschaftsteuer-2026',
    estg33: 'https://www.ris.bka.gv.at/NormDokument.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10004570&Paragraf=33',
    sz: 'https://www.wko.at/lohnverrechnung/sonstige-bezuege-steuerliche-behandlung',
    sv: 'https://www.wko.at/entlohnung/beitragswesen-dienstnehmer-2026',
    fb: 'https://www.bmf.gv.at/themen/steuern/arbeitnehmerveranlagung/steuertarif-steuerabsetzbetraege/familienbonusplus-faq.html',
    kmb: 'https://www.oesterreich.gv.at/lexicon/K/Seite.992745.html',
    stat: 'https://www.statistik.at/statistiken/bevoelkerung-und-soziales/einkommen-und-soziale-lage/jaehrliche-personeneinkommen',
    sz41: 'https://www.ris.bka.gv.at/NormDokument.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10004570&Paragraf=41',
    svs: 'https://www.wko.at/entlohnung/beitragswesen-selbstaendige-2026',
    svsBase: 'https://www.wko.at/sozialversicherung/gewerbliche-sozialversicherungsbeitraege-ausmass',
    flat17: 'https://www.ris.bka.gv.at/NormDokument.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10004570&Paragraf=17',
    gfb10: 'https://www.ris.bka.gv.at/NormDokument.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10004570&Paragraf=10',
    advice: 'https://www.vwgh.gv.at/rechtsprechung/aktuelle_entscheidungen/2017/ro_2014130028.pdf',
    klein: 'https://www.usp.gv.at/themen/steuern-finanzen/steuerliche-gewinnermittlung/weitere-informationen-zur-steuerlichen-gewinnermittlung/pauschalierung-weitere-infos/kleinunternehmerpauschalierung.html',
    polPension: 'https://www.ris.bka.gv.at/NormDokument.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10001475&Paragraf=12',
    polHealth: 'https://www.ris.bka.gv.at/NormDokument.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10008215&Paragraf=22',
    vat: 'https://www.ris.bka.gv.at/NormDokument.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10004873&Paragraf=10',
    kz: 'https://www.ris.bka.gv.at/NormDokument.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10004570&Paragraf=104',
    rents: 'https://www.statistik.at/fileadmin/announcement/2026/09/20260908Wohnen2026Q2.pdf',
    socB: ris('LrBgld', 20001464), socK: ris('LrK', 20000380), socNoe: ris('LrNO', 20001274), socOoe: ris('LrOO', 20001049), socS: ris('LrSbg', 20001585),
    socSt: ris('LrStmk', 20001656), socT: ris('LrT', 20000455), socV: ris('LrVbg', 20001618), socW: ris('LrW', 20000740),
    aidB: 'https://www.burgenland.at/fileadmin/user_upload/Downloads/Sozial-_und_Klimafonds/Richtlinie_fuer_die_Gewaehrung_von_Wohnbeihilfen.pdf',
    aidK: ris('LrK', 20000951), aidOoe: 'https://www.land-oberoesterreich.gv.at/wohnbeihilfe.htm', aidS: 'https://www.salzburg.gv.at/hilfe-wbh',
    aidSt: ris('LrStmk', 20001326), aidV: 'https://vorarlberg.at/wohnbeihilfe', aidW: ris('LrW', 20000697),
    bbezg: DOC_BBEZG,
    polPay: DOC_PAY,
    freeze: 'https://orf.at/stories/3413369/',
  };

  function tariff(E) {
    let tax = 0, lo = 0;
    for (const [hi, r] of P.brackets) {
      if (E > lo) tax += (Math.min(E, hi) - lo) * r;
      lo = hi;
    }
    return tax;
  }
  const avRate = m => { for (const [hi, r] of P.avSteps) if (m <= hi) return r; return P.ee.av; };
  const zuschlag = E => E <= P.zusLo ? P.zus : E >= P.zusHi ? 0 : P.zus * (P.zusHi - E) / (P.zusHi - P.zusLo);
  const avabFor = kids => kids <= 0 ? 0 : kids === 1 ? P.avab[0] : P.avab[1] + P.avab[2] * (kids - 2);

  // Fixed-rate tax on the 13th and 14th month, after their own contributions. The yearly assessment phases it in (§41(4) EStG).
  function szTaxOf(gross, net) {
    if (gross <= P.sz.freigrenze) return { tax: 0, excess: 0 };
    let tax = 0, lo = P.sz.free;
    for (const [hi, r] of P.sz.bands) {
      if (net > lo) tax += (Math.min(net, hi) - lo) * r;
      lo = hi;
    }
    tax = Math.min(tax, P.sz.phase[1] * Math.max(0, net - P.sz.phase[0]));
    return { tax, excess: Math.max(0, net - P.sz.bands[P.sz.bands.length - 1][0]) };
  }

  // One person's pay for the year: contributions, the fixed-rate tax on the special payments, and Einkommen for the tariff.
  // Politicians pay health and pension insurance only.
  function person(G, f, region, isPol) {
    G = Math.max(0, G);
    const R = G * 12 / f, SZ = G - R, m = R / 12, nSz = f - 12;
    const gering = !isPol && G > 0 && m <= P.gfg;
    const e = isPol ? P.pol.ee : P.ee, r = isPol ? P.pol.er : P.er;
    const avM = avRate(m), avS = nSz ? avRate(SZ / nSz) : 0;
    const baseR = gering ? 0 : Math.min(m, P.hbgl) * 12, baseS = gering ? 0 : Math.min(SZ, P.hbglSz);
    const eeRateR = isPol ? e.kv + e.pv : e.kv + e.pv + avM + e.ak + e.wf;
    const eeRateS = isPol ? e.kv + e.pv : e.kv + e.pv + avS;
    const erRateR = isPol ? r.kv + r.pv : r.kv + r.pv + r.av + r.uv + r.wf + r.iesg;
    const erRateS = isPol ? erRateR : erRateR - r.wf;
    const eeR = baseR * eeRateR, eeS = baseS * eeRateS;
    const erSv = gering ? r.uv * G : baseR * erRateR + baseS * erRateS;
    const bv = isPol ? 0 : P.bv * G;
    const db = isPol ? 0 : P.db * G, dz = isPol ? 0 : (P.dz[region] || 0) * G, ks = isPol ? 0 : P.ks * G;
    let szTax = 0, excess = 0;
    const szNet = SZ - eeS;
    if (SZ > 0) ({ tax: szTax, excess } = szTaxOf(SZ, szNet));
    const wk = Math.min(P.wk, Math.max(0, R - eeR));
    const E = Math.max(0, R - eeR - wk) + excess;
    return { G, f, m, R, SZ, gering, isPol, avM, eeR, eeS, ee: eeR + eeS, erSv, bv, db, dz, ks, pay: db + dz + ks,
      erTot: erSv + bv, szNet, szTax, excess, wk, E, worker: G > 0, wage: G > 0 };
  }

  // Self-employed year in balance: the contributions paid are the final ones for this same income.
  function selfEmployed(G, kind) {
    G = Math.max(0, G);
    const c = P.svs, [rate, cap] = P.fl[kind] || P.fl.gew, flat = Math.min(rate * G, cap), added = c.pv + c.kv;
    let base = c.min, sf = 0, profit = 0, gfb = 0, E = 0;
    for (let i = 0; i < 12; i++) {
      sf = Math.min(G, (added + c.sv) * base + c.uv);
      profit = Math.max(0, G - flat - sf);
      gfb = P.gfb[0] * Math.min(profit, P.gfb[1]);
      E = profit - gfb;
      base = Math.min(c.max, Math.max(c.min, E + added * base));
    }
    return { G, m: G / 12, flat, flatRate: rate, base, sf, profit, gfb, E, eeR: 0, worker: G > 0, wage: false };
  }

  // Tariff tax after the Absetzbeträge for one person, with the negative tax and the Kindermehrbetrag.
  function itax(u, kids, fbShare, avab, kmbOn) {
    const T = tariff(u.E);
    const fb = Math.min(T, P.fb * kids * fbShare);
    const T1 = T - fb;
    const vab = u.wage ? P.vab : 0, zus = u.wage ? zuschlag(u.E) : 0;
    const T2 = T1 - avab - vab - zus;
    const refund = T2 < 0 ? Math.min(-T2, avab + (u.wage ? Math.min(P.svr * u.eeR, P.vab + zus) : 0)) : 0;
    const kmb = kmbOn && u.worker && T < P.kmb ? P.kmb * kids - T : 0;
    const tax = (T2 < 0 ? -refund : T2) - kmb;
    return { T, fb, T1, avab, vab, zus, T2, refund, kmb, tax };
  }

  // Austria taxes each person on their own; a couple only shares the child credits.
  function household(u, p, kids) {
    if (!p) {
      const a = itax(u, kids, 1, u.worker ? avabFor(kids) : 0, kids > 0);
      return { you: a, partner: null, total: a.tax, alone: true };
    }
    let best = null;
    for (const share of [1, .5, 0]) {
      let avU = 0, avP = 0;
      if (kids > 0) {
        if (u.worker && p.E <= P.avabLimit && u.E >= p.E) avU = avabFor(kids);
        else if (p.worker && u.E <= P.avabLimit && p.E > u.E) avP = avabFor(kids);
      }
      let a = itax(u, kids, share, avU, avU > 0), b = itax(p, kids, 1 - share, avP, avP > 0);
      // Without the single-earner credit, the Kindermehrbetrag needs both partners at work and under 700 € of tax, once per child.
      if (kids > 0 && !avU && !avP && u.worker && p.worker && a.T < P.kmb && b.T < P.kmb) {
        const ka = itax(u, kids, share, 0, true), kb = itax(p, kids, 1 - share, 0, true);
        if (ka.tax + b.tax <= a.tax + kb.tax) a = ka; else b = kb;
      }
      const total = a.tax + b.tax;
      if (!best || total < best.total - 1e-9) best = { you: a, partner: b, total, share };
    }
    return best;
  }

  function incomeTax(u, s, env) {
    const kids = s.children, joint = s.household === 'joint';
    const hh = household(u, joint ? env.partner : null, kids);
    const wo = joint ? household(person(0, 14, s.region, false), env.partner, kids) : null;
    return { hh, wo, ir: hh.total - (wo ? wo.total : 0) };
  }

  // Monthly take-home pay as the Länder count it, before family credits and the yearly refund:
  // without the 13th and 14th months, with them, and with them but before every tax credit.
  function takeHome(u) {
    if (!u.G) return { pay: 0, all: 0, raw: 0 };
    const T = tariff(u.E), ee = u.sf || 0;
    if (!u.wage) { const v = Math.max(0, (u.G - ee - T) / 12); return { pay: v, all: v, raw: v }; }
    const pay = (u.R - u.eeR - Math.max(0, T - P.vab)) / 12;
    return { pay, all: pay + (u.szNet - u.szTax) / 12, raw: (u.G - u.ee - u.szTax - T) / 12 };
  }
  const nth = (list, i) => list[Math.min(i, list.length - 1)];
  const sumOf = (n, f) => { let v = 0; for (let i = 0; i < n; i++) v += f(i); return v; };
  const areaOf = n => n === 1 ? 50 : 70 + 10 * (n - 2);
  const rentOf = (n, rent) => areaOf(n) * P.home.rent[rent];

  // What the household needs a month according to its Land.
  function needOf(region, couple, kids, rent) {
    const c = P.soc[region], base = c.base || P.soc.base, n = (couple ? 2 : 1) + kids;
    const adults = base * (couple ? 2 * P.soc.couple : 1);
    const lone = couple ? 0 : base * sumOf(kids, i => nth(c.lone, i));
    const children = base * sumOf(kids, i => c.more && i >= c.more[0][0] ? (i >= c.more[1][0] ? c.more[1][1] : c.more[0][1]) : nth(c.kid, kids - 1));
    const [share, reach, withKids, cap] = c.house, gross = rentOf(n, rent);
    if (c.rentCap) return adults + children + Math.max(0, Math.min(gross, nth(c.rentCap[couple ? 'couple' : 'single'], kids)) - share * (adults + children));
    const part = adults + (withKids ? children + (region === 'v' ? lone : 0) : 0);
    // Tyrol's own ceiling is for people living alone; elsewhere it depends on the number of people.
    const top = !cap || (cap.length === 1 && n > 1) ? INF : nth(cap, n - 1);
    return adults + children + lone - share * part + Math.min(gross + areaOf(n) * P.home.energy, reach * part, Math.max(top, share * part));
  }

  // Rent help a month in the Länder that pay it for any rented home.
  const RENT_HELP = {
    b(a, h) {
      const area = Math.min(a.m2[3], (h.couple ? a.m2[1] : a.m2[0]) + a.m2[2] * h.kids), row = Math.min(h.n, 6) - 1;
      const inc = h.all - a.perExtra * Math.max(0, h.n - 6), at = Math.floor((inc - a.from) / a.step), list = a.table[row];
      const own = (at < 0 ? 0 : at < list.length ? list[at] : a.over * inc) * (h.kids >= 3 ? 1 - a.big : 1);
      const v = Math.min(a.max, a.perM2 * area, Math.min(h.netRent, a.rent) * area - own);
      return v > a.min ? v : 0;
    },
    k(a, h) {
      const area = a.m2[0] + a.m2[1] * (h.n - 1), up = a.kid * h.kids;
      let own = 0, lo = 0;
      for (const [hi, r] of a.steps) { own += r * Math.max(0, Math.min(h.all, hi + up) - lo); lo = hi + up; }
      return Math.max(0, Math.min(a.max, (Math.min(h.netRent * (1 + P.home.vat), a.rent) + a.run) * area - own));
    },
    ooe(a, h) {
      const free = a.base * (h.n === 1 ? a.weight[0] : a.weight[1] + a.weight[2] * (h.n - 2)) + a.plus;
      const v = Math.min(a.max, a.rent * (a.m2[0] + a.m2[1] * (h.n - 1)) - Math.max(0, h.all - free));
      return v >= a.min ? v : 0;
    },
    s(a, h) {
      const [free, bend] = nth(a.from, h.n - 1), steps = v => Math.ceil(Math.max(0, v) / a.step - 1e-6);
      const area = h.kids ? (h.couple ? a.m2[3] + a.m2[4] * Math.max(0, h.kids - 2) : a.m2[2] + a.m2[4] * (h.kids - 1)) : a.m2[h.n - 1];
      const share = steps(Math.min(h.all, bend) - free) * a.rise[0] + steps(h.all - Math.max(bend, free)) * a.rise[1]
        - a.extra * Math.max(0, h.n - 6) - a.kid * h.kids - (h.kids >= 3 ? a.many : 0) - (h.kids && !h.couple ? a.lone : 0);
      const v = h.netRent * Math.min(area, h.area) - Math.min(a.top, Math.max(0, share)) * h.all;
      return v >= a.min ? v : 0;
    },
    st(a, h) {
      const child = h.kids ? a.fb + nth(a.sibling, h.kids - 1) : 0;
      const inc = h.raw + sumOf(h.kids, i => child - nth(a.kidOff, i));
      const eq = inc / (a.weight[0] + a.weight[1] * (h.couple ? 2 : 1) + a.weight[2] * h.kids);
      return nth(a.max, h.n - 1) * Math.max(0, Math.min(1, 1 - (eq - a.lim[0]) / (a.lim[1] - a.lim[0])));
    },
    v(a, h) {
      const many = h.kids >= 3, lone = h.kids > 0 && !h.couple, off = many && lone ? a.off.both : many ? a.off.many : lone ? a.off.lone : 0;
      const share = Math.max(1, Math.ceil((h.all - a.base - a.person * (h.n - 1)) / a.step) - off) / 100;
      if (share > a.top) return 0;
      const v = Math.min(h.gross, a.rent) * h.area - share * h.all;
      return v >= a.min ? v : 0;
    },
    w(a, h) {
      const B = P.soc.base, zero = B * (a.zero[0] + (h.n > 1 ? a.zero[1] : 0) + a.zero[2] * Math.max(0, h.n - 2));
      const cap = a.rent * (a.m2[0] + (h.n > 1 ? a.m2[1] : 0) + a.m2[2] * Math.max(0, h.n - 2)), band = Math.ceil(a.band * B);
      // Someone living mainly from self-employment needs no minimum income.
      const least = h.self ? 0 : B * ((h.couple ? a.floor[1] : a.floor[0]) + a.floor[2] * h.kids);
      if (h.pay < least || h.pay > zero + a.over * B + cap) return 0;
      let left = Math.max(0, h.pay - zero), own = 0;
      for (const r of a.steps) { own += r * Math.min(left, band); left = Math.max(0, left - band); }
      const v = Math.min(h.gross * h.area, cap) - own - left;
      return v > a.min ? v : 0;
    },
  };

  // Monthly benefits of the Land for everyone in the home.
  function landBenefits(people, s) {
    const region = s.region, c = P.soc[region], couple = s.household === 'joint', kids = s.children, n = (couple ? 2 : 1) + kids;
    const inc = people.map(takeHome), sum = k => inc.reduce((a, x) => a + x[k], 0), gross = P.home.rent[s.rent];
    const free = inc.reduce((a, x) => a + (c.free ? Math.min(c.free, x.pay) : c.loneFree && kids && !couple ? Math.min(c.loneFree[0] * x.all, c.loneFree[1]) : 0), 0);
    const need = needOf(region, couple, kids, s.rent), counted = sum(c.avg ? 'all' : 'pay') - free;
    const h = { couple, kids, n, area: areaOf(n), gross, netRent: (gross - P.home.run) / (1 + P.home.vat), pay: sum('pay'), all: sum('all'), raw: sum('raw'), self: !couple && people.some(u => u.G && !u.wage) };
    const gap = Math.max(0, need - counted), aid = P.aid[region] ? RENT_HELP[region](P.aid[region], h) : 0;
    // Burgenland and Styria pay no rent help to anyone who can get social assistance. Vienna pays one or the other; the rest take one off the other.
    const useGap = gap > 0 && (region === 'b' || region === 'st' || gap >= aid);
    return { need, counted, soc: useGap ? gap : 0, aid: useGap ? 0 : aid };
  }

  function kinderzuschlag(hh, you, partner, kids) {
    const who = hh.you.avab ? you : hh.partner && hh.partner.avab ? partner : null;
    return who && who.E + Math.max(0, (who.szNet || 0) - P.sz.free) <= P.kz.limit ? P.kz.month * kids : 0;
  }

  // Help for a home without any pay isn't counted as something your job takes away.
  function benefits(u, s, env, tax) {
    if (!s.pa || s.regime === 'minister') return { ben: 0 };
    const p = s.household === 'joint' ? env.partner : null, paid = p && p.G > 0;
    const make = (people, kz) => { const d = landBenefits(people, s); return { ...d, kz, total: d.soc + d.aid + kz }; };
    const none = { soc: 0, aid: 0, kz: 0, total: 0 };
    const benDet = u.G > 0 || paid ? make(p ? [u, p] : [u], kinderzuschlag(tax.hh, u, p, s.children)) : none;
    const benWo = paid ? make([p], kinderzuschlag(tax.wo, u, p, s.children)) : none;
    return { ben: 12 * (benDet.total - benWo.total), benDet, benWo };
  }

  function finish(G, u, s, env, extra) {
    const tax = incomeTax(u, s, env);
    Object.assign(tax, benefits(u, s, env, tax));
    const net = G - u.ee - u.szTax - tax.ir + tax.ben;
    const vatShare = s.vatRate / (100 + s.vatRate);
    const vat = s.vat ? Math.max(0, net) * vatShare : 0;
    return { G, cost: G + u.erTot + u.pay, net, u, tax, vatShare, ...extra,
      parts: { er: u.erTot, pay: u.pay, sf: 0, ee: u.ee, ir: tax.ir, sz: u.szTax, ben: -tax.ben, vat } };
  }

  function computeMinister(G, s, env, role = s.minRole) {
    return finish(G, person(G, 14, s.region, true), { ...s, regime: 'minister' }, env, { regime: 'minister', role });
  }

  function computeFreelance(G, s, env) {
    const u = selfEmployed(G, s.fl), tax = incomeTax(u, s, env);
    Object.assign(tax, benefits(u, s, env, tax));
    const net = G - u.sf - tax.ir + tax.ben;
    const vatShare = s.vatRate / (100 + s.vatRate);
    return { G, cost: G, net, u, tax, vatShare, regime: 'freelance',
      parts: { er: 0, pay: 0, sf: u.sf, ee: 0, ir: tax.ir, sz: 0, ben: -tax.ben, vat: s.vat ? Math.max(0, net) * vatShare : 0 } };
  }

  function compute(G, s, env) {
    if (s.regime === 'freelance') return computeFreelance(G, s, env);
    if (s.regime === 'minister') return computeMinister(G, s, env);
    return finish(G, person(G, s.factor, s.region, false), s, env, {});
  }

  const COMP_KEYS = ['er', 'pay', 'sf', 'ee', 'ir', 'sz', 'ben', 'vat'];
  const COMP_COLORS = { er: 'var(--k-er)', pay: 'var(--k-vm)', sf: 'var(--k-ee)', ee: 'var(--k-ee)', ir: 'var(--k-ir)', sz: 'var(--k-csg)', ben: 'var(--k-pa)', vat: 'var(--k-vat)' };
  const ROW_DEFS = [
    { key: 'full', color: 'var(--c-full)', set: ['er', 'pay', 'sf', 'ee', 'ir', 'sz', 'ben', 'vat'], base: 'cost' },
    { key: 'work', color: 'var(--c-work)', set: ['er', 'pay', 'sf', 'ee', 'ir', 'sz', 'ben'], base: 'cost' },
    { key: 'employee', color: 'var(--c-emp)', set: ['ee', 'ir', 'sz', 'ben'], base: 'G' },
  ];
  const BASE_TIP = { cost: 'cost', G: 'gross' };

  function tips(x) {
    const s = x.s;
    const row = (label, v) => `<tr><td>${label}</td><td>${eur(v)}</td></tr>`;
    const tot = (label, v) => `<tr class="t"><td>${label}</td><td>${eur(v)}</td></tr>`;
    const geringNote = r => r && r.u.gering ? `<p class="m">${t('tip.geringNote', eur2(P.gfg))}</p>` : '';
    const steps = a => `${row(t('tip.tarif'), a.T)}
      ${a.fb ? row('− ' + t('bd.fb'), -a.fb) : ''}
      ${a.avab ? row('− ' + t('bd.avab'), -a.avab) : ''}
      ${a.vab ? row('− ' + t('bd.vab'), -a.vab) : ''}
      ${a.zus > .5 ? row('− ' + t('bd.zus'), -a.zus) : ''}
      ${a.T2 < 0 ? row(t('tip.capped'), -a.refund) : ''}
      ${a.kmb ? row('− ' + t('bd.kmb'), -a.kmb) : ''}
      ${tot(t('tip.after'), a.tax)}`;
    const ministerTips = {
      gross: r => `<h4>${t('bd.minGross')}</h4><p>${t('tip.minGross')}</p>${r ? `<p>${t('tip.minGrossCalc', eur(r.G / 14), eur(r.G))}</p>` : ''}${sources('bbezg', 'polPay')}`,
      cost: () => `<h4>${t('bd.stateCost')}</h4><p>${t('tip.stateCost')}</p>`,
      er: () => `<h4>${t('comp.er')}</h4><p>${t('tip.minEr')}</p>${sources('polHealth', 'polPension')}`,
      pay: () => `<h4>${t('comp.pay')}</h4><p>${t('tip.minPay')}</p>`,
      ee: r => `<h4>${t('comp.ee')}</h4><p>${t('tip.minEe')}</p>${r ? `<table>${row(t('bd.eeReg'), r.u.eeR)}${row(t('bd.eeSz'), r.u.eeS)}${tot(t('youPay'), r.u.ee)}</table>` : ''}${sources('polHealth', 'polPension')}`,
    };
    const tipBuilders = {
      ministerRules: () => `<h4>${t('ministerOn')}</h4><p>${t('tip.ministerRules')}</p>${sources('bbezg', 'polPay', 'freeze')}`,
      factor14: () => `<h4>${t('tip.monthsPaid', 14)}</h4><p>${t('tip.f14')}</p>${sources('sz')}`,
      factor12: () => `<h4>${t('tip.monthsPaid', 12)}</h4><p>${t('tip.f12')}</p>`,
      joint: () => `<h4>${t('tip.jointH')}</h4><p>${t('tip.joint')}</p>${sources('estg33', 'fb')}`,
      reg: () => `<h4>${t('region')}</h4><p>${t('tip.reg')}</p><p>${t(P.aid[s.region] ? 'tip.regBen' : 'tip.regNoAid', ...NAMES[s.region])}</p>${sources('sv', ...landSrc(s.region))}`,
      paToggle: () => `<h4>${t('comp.ben')}</h4><p>${t('tip.paToggle')}</p>${sources(...landSrc(s.region), 'kz')}`,
      rent: () => {
        const n = (s.household === 'joint' ? 2 : 1) + s.children;
        return `<h4>${t('rentLevel')}</h4><p>${t('tip.rent', eur(rentOf(n, s.rent)), areaOf(n), ...RENTS.map(k => eur2(P.home.rent[k])))}</p>${sources('rents')}`;
      },
      ben: r => {
        const d = r && r.tax.benDet, o = d && r.tax.benWo, [soc, aid] = NAMES[s.region];
        return `<h4>${t('comp.ben')}</h4><p>${t(aid ? 'tip.ben' : 'tip.benOne', soc, aid)} ${t('tip.benKz', eur2(P.kz.month), eur(P.kz.limit))}</p>${d && d.need ? `<table>
          ${row(t('tip.benNeed'), d.need)}${row(t('tip.benCounted'), d.counted)}
          ${[[soc, d.soc], [aid, d.aid], ['Kinderzuschlag', d.kz]].filter(x => x[1] > .5).map(x => row('+ ' + x[0], x[1])).join('')}
          ${tot(t('tip.benMonth'), d.total)}
          ${o.total ? row('− ' + t('tip.benWithout'), -o.total) : ''}
          ${tot(t('tip.benYear'), -r.parts.ben)}</table>` : ''}<p class="m">${t('tip.benM')}</p>${sources(...landSrc(s.region), 'kz')}`;
      },
      gross: r => `<h4>${t('bd.gross')}</h4><p>${r ? t('tip.grossCalc', eur2(r.u.m), s.factor, eur(r.G)) : ''} ${t('tip.gross')}</p>`,
      cost: r => {
        if (!r) return `<h4>${t('tip.costH')}</h4><p>${t('tip.costShort')}</p>`;
        return `<h4>${t('bd.cost')}</h4><table>${row(t('bd.gross'), r.G)}${row(t('comp.er'), r.parts.er)}${row(t('comp.pay'), r.parts.pay)}${tot(t('tip.costH'), r.cost)}</table><p class="m">${t('tip.costM')}</p>`;
      },
      er: r => `<h4>${t('comp.er')}</h4><p>${t('tip.er')}</p>${r && r.G ? `<table>
          ${row(t(r.u.gering ? 'bd.uvOnly' : 'bd.erSv'), r.u.erSv)}${r.u.bv ? row(t('bd.bv'), r.u.bv) : ''}
          ${tot(`${t('total')} ${pct(r.parts.er / r.G, 2)}`, r.parts.er)}</table>` : ''}${geringNote(r)}${sources('sv')}`,
      erSv: () => `<h4>${t('bd.erSv')}</h4><p>${t('tip.erSv', eur(P.hbgl), eur(P.hbglSz))}</p>${sources('sv')}`,
      bv: () => `<h4>${t('bd.bv')}</h4><p>${t('tip.bv')}</p>${sources('sv')}`,
      pay: r => `<h4>${t('comp.pay')}</h4><p>${t('tip.pay', pct(P.dz[s.region], 2))}</p>${r && r.G ? `<table>
          ${row(t('bd.db'), r.u.db)}${row(t('bd.dz'), r.u.dz)}${row(t('bd.ks'), r.u.ks)}
          ${tot(`${t('total')} ${pct(r.parts.pay / r.G, 2)}`, r.parts.pay)}</table>` : ''}${sources('sv')}`,
      ee: r => `<h4>${t('comp.ee')}</h4><p>${t('tip.ee')}</p>${r && r.G ? `<table>
          ${row(t('bd.eeReg'), r.u.eeR)}${r.u.SZ ? row(t('bd.eeSz'), r.u.eeS) : ''}
          ${tot(t('youPay'), r.u.ee)}</table><p class="m">${t('tip.avNow', pct(r.u.avM, 2))}</p>` : ''}${geringNote(r)}${sources('sv')}`,
      eeReg: () => `<h4>${t('bd.eeReg')}</h4><p>${t('tip.eeReg', eur(P.hbgl))}</p>${sources('sv')}`,
      eeSz: () => `<h4>${t('bd.eeSz')}</h4><p>${t('tip.eeSz', eur(P.hbglSz))}</p>${sources('sv')}`,
      wk: () => `<h4>${t('bd.wk')}</h4><p>${t('tip.wk')}</p>`,
      einkommen: r => `<h4>${t('bd.einkommen')}</h4><p>${t('tip.einkommen')}</p>${r ? `<table>
          ${row(t('tip.regPay'), r.u.R)}${row('− ' + t('bd.eeReg'), -r.u.eeR)}${row('− ' + t('bd.wk'), -r.u.wk)}
          ${r.u.excess ? row('+ ' + t('tip.excess'), r.u.excess) : ''}${tot(t('bd.einkommen'), r.u.E)}</table>` : ''}`,
      ir: r => {
        if (!r) return `<h4>${t('comp.ir')}</h4><p>${t('tip.irShort')}</p>${sources('tariff', 'estg33')}`;
        const d = r.tax;
        return `<h4>${t('comp.ir')}</h4><p class="m">${t(d.wo ? 'tip.irJoint' : 'tip.irSingle')}</p><table>
          ${d.wo ? `<tr><td colspan="2"><b>${t('tip.you')}</b></td></tr>` : ''}${steps(d.hh.you)}
          ${d.wo ? `<tr><td colspan="2"><b>${t('tip.partner')}</b></td></tr>${steps(d.hh.partner)}
            ${tot(t('tip.irHousehold'), d.hh.total)}${row('− ' + t('tip.irWithout'), -d.wo.total)}${tot(t('tip.irYours'), r.parts.ir)}` : ''}
          </table>${s.children ? `<p class="m">${t('tip.kidsNote', eur(P.fb))}</p>` : ''}${sources('tariff', 'estg33', 'fb', 'kmb')}`;
      },
      tarif: () => `<h4>${t('tip.tarif')}</h4><p>${t('tip.irShort')}</p>${sources('tariff')}`,
      fb: () => `<h4>${t('bd.fb')}</h4><p>${t('tip.fb', eur(P.fb))}</p>${sources('fb')}`,
      avab: () => `<h4>${t('bd.avab')}</h4><p>${t('tip.avab', eur(P.avab[0]), eur(P.avab[1]), eur(P.avab[2]), eur(P.avabLimit))}</p>${sources('estg33')}`,
      vab: () => `<h4>${t('bd.vab')}</h4><p>${t('tip.vab', eur(P.vab))}</p>${sources('estg33')}`,
      zus: () => `<h4>${t('bd.zus')}</h4><p>${t('tip.zus', eur(P.zus), eur(P.zusLo), eur(P.zusHi))}</p>${sources('estg33')}`,
      refund: () => `<h4>${t('bd.refund')}</h4><p>${t('tip.refund', eur(P.vab), eur(P.zus))}</p>${sources('estg33')}`,
      kmb: () => `<h4>${t('bd.kmb')}</h4><p>${t('tip.kmb', eur(P.kmb))}</p>${sources('kmb')}`,
      sz: r => `<h4>${t('comp.sz')}</h4><p>${t('tip.sz', eur(P.sz.free), eur(P.sz.freigrenze), eur(P.sz.phase[0]))}</p>${r && r.u.SZ ? `<table>
          ${row(t('tip.szGross'), r.u.SZ)}${row('− ' + t('bd.eeSz'), -r.u.eeS)}${tot(t('tip.szNet'), r.u.szNet)}
          ${tot(`${t('comp.sz')} ${r.u.szNet > 0 ? pct(r.u.szTax / r.u.szNet, 2) : ''}`, r.u.szTax)}</table>` : ''}${sources('sz', 'sz41')}`,
      vat: r => `<h4>${t('tip.vatH')}</h4>
        <p>${t('tip.vat1', vr(s.vatRate) + '%', eur(100), eur(100 + s.vatRate, 2), eur(s.vatRate, 2))}</p>
        <p>${t('tip.vat2', vr(s.vatRate), vr(100 + s.vatRate), pct(x.vatShare(), 2))}</p>
        ${r ? `<p>${t('tip.vat3', eur(r.net), pct(x.vatShare(), 2), eur(r.parts.vat))}</p>` : ''}
        <p class="m">${t('tip.vatM')}</p>${sources('vat')}`,
      net: r => `<h4>${t('bd.net')}</h4><p>${t('tip.net', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('yourNetPay')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? t('tip.yoursCalc', eur(r.net - r.parts.vat), pct((r.net - r.parts.vat) / r.cost)) : ''}</p>`,
    };
    const freelanceTips = {
      gross: () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`,
      cost: () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`,
      sf: r => {
        const c = P.svs;
        return `<h4>${t('comp.sf')}</h4><p>${t('tip.sf', eur(c.min), eur(c.max))}</p>${r ? `<table>${row(t('tip.sfBase'), r.u.base)}
          ${row(t('tip.sfPv', pct(c.pv, 1)), c.pv * r.u.base)}${row(t('tip.sfKv', pct(c.kv, 1)), c.kv * r.u.base)}
          ${row(t('tip.sfSv', pct(c.sv, 2)), c.sv * r.u.base)}${row(t('tip.sfUv', eur2(c.uv / 12)), c.uv)}${tot(t('youPay'), r.u.sf)}</table>` : ''}${sources('svs', 'svsBase')}`;
      },
      flat: r => `<h4>${t('bd.flat')}</h4><p>${t('flTip.' + s.fl)}</p>${r ? `<table>${tot(`${pct(r.u.flatRate, 0)} × ${eur(r.G)}`, r.u.flat)}</table>` : ''}${sources(...(s.fl === 'klein' ? ['klein', 'flat17'] : ['flat17']))}`,
      gfb: r => `<h4>${t('bd.gfb')}</h4><p>${t('tip.gfb', pct(P.gfb[0], 0), eur(P.gfb[1]), eur(P.gfb[0] * P.gfb[1]))}</p>${r ? `<table>${row(t('tip.profit'), r.u.profit)}${tot(t('bd.gfb'), r.u.gfb)}</table>` : ''}${sources('gfb10')}`,
      einkommen: r => `<h4>${t('bd.einkommen')}</h4><p>${t('tip.einkommenFl')}</p>${r ? `<table>${row(t('f.basis.gross'), r.G)}${row('− ' + t('comp.sf'), -r.u.sf)}${row('− ' + t('bd.flat'), -r.u.flat)}${row('− ' + t('bd.gfb'), -r.u.gfb)}${tot(t('bd.einkommen'), r.u.E)}</table>` : ''}`,
      refund: () => `<h4>${t('bd.refund')}</h4><p>${t('tip.refundFl')}</p>${sources('estg33')}`,
      net: r => `<h4>${t('f.yourNetSalary')}</h4><p>${t('tip.netFl', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('f.yourNetPay')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.netFl', '')}${r ? ` <b>${eur(r.net - r.parts.vat)}</b> (${pct((r.net - r.parts.vat) / r.cost)})` : ''}</p>`,
    };
    return { tipBuilders, ministerTips, freelanceTips };
  }

  function breakdown(r, x) {
    const p = r.parts, u = r.u, min = r.regime === 'minister', fl = r.regime === 'freelance';
    const gross = { op: '', k: 'gross', label: t(fl ? 'f.basis.gross' : min ? 'bd.minGross' : 'bd.gross'), v: r.G };
    const L = [gross];
    if (fl) {
      L.push({ op: '−', k: 'sf', label: t('comp.sf'), v: u.sf, tax: u.sf });
      L.push({ op: '', k: 'flat', label: t('bd.flat'), v: u.flat, cls: 'sub' }, { op: '', k: 'gfb', label: t('bd.gfb'), v: u.gfb, cls: 'sub' });
    } else {
      if (u.erSv) L.push({ op: '+', k: 'erSv', label: t(u.gering ? 'bd.uvOnly' : 'bd.erSv'), v: u.erSv, tax: u.erSv, cls: 'sub' });
      if (u.bv) L.push({ op: '+', k: 'bv', label: t('bd.bv'), v: u.bv, tax: u.bv, cls: 'sub' });
      if (u.pay) L.push({ op: '+', k: 'pay', label: t('comp.pay'), v: u.pay, tax: u.pay, cls: 'sub' });
      L.push({ op: '=', k: 'cost', label: t(min ? 'bd.stateCost' : 'bd.cost'), v: r.cost, cls: 'tot' }, { ...gross });
      if (u.eeR) L.push({ op: '−', k: 'eeReg', label: t('bd.eeReg'), v: u.eeR, tax: u.eeR });
      if (u.eeS) L.push({ op: '−', k: 'eeSz', label: t('bd.eeSz'), v: u.eeS, tax: u.eeS });
      if (u.szTax) L.push({ op: '−', k: 'sz', label: t('comp.sz'), v: u.szTax, tax: u.szTax });
      L.push({ op: '', k: 'wk', label: t('bd.wk'), v: u.wk, cls: 'sub' });
    }
    L.push({ op: '=', k: 'einkommen', label: t('bd.einkommen'), v: u.E, cls: 'sub' });
    const a = r.tax.hh.you;
    if (!r.tax.wo) {
      L.push({ op: '', k: 'tarif', label: t('tip.tarif'), v: a.T, cls: 'sub' });
      if (a.fb) L.push({ op: '−', k: 'fb', label: t('bd.fb'), v: -a.fb, cls: 'sub' });
      if (a.avab) L.push({ op: '−', k: 'avab', label: t('bd.avab'), v: -a.avab, cls: 'sub' });
      if (a.vab) L.push({ op: '−', k: 'vab', label: t('bd.vab'), v: -a.vab, cls: 'sub' });
      if (a.zus > .5) L.push({ op: '−', k: 'zus', label: t('bd.zus'), v: -a.zus, cls: 'sub' });
      if (a.T2 < 0) L.push({ op: '', k: 'refund', label: t('bd.refund'), v: -a.refund, cls: 'sub' });
      if (a.kmb) L.push({ op: '', k: 'kmb', label: t('bd.kmb'), v: -a.kmb, cls: 'sub' });
    }
    L.push({ op: '−', k: 'ir', label: t(p.ir < 0 ? 'irNeg' : r.tax.wo ? 'bd.irYours' : 'comp.ir'), v: p.ir, tax: p.ir });
    if (Math.abs(p.ben) > .5) L.push({ op: p.ben < 0 ? '+' : '−', k: 'ben', label: t('comp.ben'), v: Math.abs(p.ben), tax: p.ben });
    L.push({ op: '=', k: 'net', label: t(fl ? 'f.yourNetSalary' : 'bd.net'), v: r.net, cls: 'tot' });
    return L;
  }

  function zones(x) {
    const s = x.s, env = x.env(), months = x.months(), fl = s.regime === 'freelance', B = P.brackets.map(b => b[0]);
    const kids = s.children, joint = s.household === 'joint', two = joint && s.partnerGross > 0, list = [], max = fl ? P.fl[s.fl][2] / 12 : INF;
    const at = m => compute(m * months, s, env);
    const where = test => x.firstMonthly(m => test(at(m)), 0, 40000);
    const inc = e => where(r => r.u.E > e);
    const add = (k, kind, a, b, ...args) => { if (a != null && b != null && a < max) list.push({ k, kind, band: [a, Math.min(b, max)], args }); };
    // A cliff counts only if it is really there: the yearly tax jumps by more than 100 €.
    const cliff = (k, m, ...args) => {
      if (m == null) return;
      const lost = r => r.parts.ir - 12 * ((r.tax.benDet ? r.tax.benDet.kz : 0) - (r.tax.benWo ? r.tax.benWo.kz : 0));
      const drop = lost(at(m + .01)) - lost(at(m - .01));
      if (drop > 100) add(k, 'cliff', m, m, eur(drop), ...args);
    };
    const start = where(r => r.tax.hh.you.T1 > .01);

    let covered = 0;
    if (s.pa) {
      const [soc, aid] = NAMES[s.region], ben = m => at(m).tax.benDet, land = m => ben(m).soc + ben(m).aid;
      if (ben(1).soc > 0) {
        covered = where(r => !(r.tax.benDet.soc > 0));
        const c = P.soc[s.region], share = c.loneFree && kids && !joint ? pct(c.loneFree[0], 0) : '';
        add('topup', 'trap', 100, covered, soc, c.free ? eur2(c.free) : '', share, share ? eur(c.loneFree[1]) : '', !fl && !c.avg && s.factor > 12, two);
      }
      const jump = covered ? land(covered + .01) - land(covered - .01) : 0;
      if (jump > 25) add('swap', 'relief', covered, covered, soc, aid, eur(jump));
      const most = ben(covered + 1).aid, gone = where(r => !(r.tax.benDet.soc > 0) && !(r.tax.benDet.aid > 0));
      const from = most > 0 ? Math.max(covered, .01, where(r => !(r.tax.benDet.soc > 0) && r.tax.benDet.aid < most - 1)) : 0;
      if (most > 0 && gone > from + 50) add('aid', 'trap', from, gone, aid, eur(most), ['b', 'k', 's', 'w'].includes(s.region), two);
      const kzEnd = where(r => !(r.tax.benDet.kz > 0));
      if (kids && ben(1).kz > 0 && kzEnd && !(joint && s.partnerGross > 0)) add('kz', 'cliff', kzEnd, kzEnd, eur(12 * P.kz.month * kids), eur(P.kz.limit));
    }

    if (fl) {
      const base = where(r => r.u.base > P.svs.min + .01);
      add('svsMin', 'step', base, base, eur(P.svs.min), eur(P.svs.min * (P.svs.pv + P.svs.kv + P.svs.sv) + P.svs.uv));
    } else {
      add('side', 'cliff', P.gfg, P.gfg, pct(P.ee.kv + P.ee.pv + P.ee.ak + P.ee.wf, 2), pct(P.er.uv, 1), covered > P.gfg);
    }
    if (joint && kids) cliff('partner', inc(P.avabLimit), eur(P.avabLimit));
    // The child top-up shrinks euro for euro with the tax before credits, then what is left goes at once.
    const fade = inc(B[0]), over = where(r => r.tax.hh.you.T >= P.kmb), topUp = m => { const h = at(m).tax.hh; return h.you.kmb + (h.partner ? h.partner.kmb : 0); };
    const top = kids > 0 && fade != null && topUp(fade - .01) > topUp(over + .01) + 1;
    if (top) add('kmb', 'trap', fade, over, eur(P.kmb), eur(P.kmb * kids), kids > 1 ? eur(P.kmb * (kids - 1)) : '');
    const b30 = inc(B[1]), b40 = inc(B[2]), b48 = inc(B[3]);
    // When tax starts among the unemployment insurance spikes, the 'zus' text says so instead.
    const hidden = !fl && start > P.avSteps[0][0] - 50 && start < P.avSteps[2][0] + 50;
    if (!hidden) add('taxStart', 'step', start, start, eur(B[0]), start != null && kids > 0 && at(start).tax.hh.you.fb > 1, fl);
    if (fl) {
      if (start != null && b30 != null && b30 > start + 1) add('b30', 'step', b30, b30, eur(B[1]));
      const gfb = where(r => r.u.profit >= P.gfb[1]);
      add('gfb', 'step', gfb, gfb, eur(P.gfb[1]), eur(P.gfb[0] * P.gfb[1]));
    } else {
      if (s.factor > 12 && !top) add('szStart', 'trap', where(r => r.u.SZ > P.sz.freigrenze && r.u.szNet > P.sz.phase[0]), where(r => r.u.szNet > (P.sz.phase[0] * P.sz.phase[1] - P.sz.free * P.sz.bands[0][1]) / (P.sz.phase[1] - P.sz.bands[0][1])), eur(P.sz.phase[0]));
      add('zus', 'trap', inc(P.zusLo), inc(P.zusHi), eur(P.zus), eur(P.zusLo), eur(P.zusHi), start < b30, hidden ? x.fmtM(start, 10) + x.perUnit() : '');
      add('av', 'trap', P.avSteps[0][0], P.avSteps[2][0], P.avSteps.map(a => eur(a[0])));
    }
    if (start < b40 - 50) add('b40', 'step', b40, b40, eur(B[2]));
    if (fl) add('svsMax', 'relief', ...Array(2).fill(where(r => r.u.base > P.svs.max - .01)), eur(P.svs.max));
    else add('cap', 'relief', P.hbgl, P.hbgl, eur(P.hbgl), s.factor > 12);
    if (start < b48) add('b48', 'step', b48, b48, eur(B[3]), eur(B[4]));
    if (!fl && s.factor > 12) { const m = where(r => r.u.szNet > P.sz.bands[0][0]); add('sz27', 'step', m, m, eur(P.sz.bands[0][0]), eur(P.sz.bands[1][0])); }
    if (!s.pa) return list;
    // A benefit that makes up for a loss can leave nothing to see at a threshold.
    const rate = m => { const a = at(Math.max(1, m)), b = at(Math.max(1, m) + 100); return 1 - (b.net - a.net) / (b.cost - a.cost); };
    const seen = ([a, b]) => {
      const before = rate(a - 150), after = rate(b + 15), inside = Array.from({ length: 21 }, (_, i) => rate(a + (b - a) * i / 20));
      return Math.max(...inside.map(v => Math.max(Math.abs(v - before), Math.abs(v - after))), Math.abs(after - before)) >= .025;
    };
    return list.filter(z => !['svsMin', 'taxStart', 'av', 'b30', 'b40', 'szStart'].includes(z.k) || seen(z.band));
  }

  // Social benefits a month on 1 January 2027, for the compare page and the map: see `social` in add_country.md.
  const SOCIAL = {
    minIncome: { name: 'Wiener Mindestsicherung', single: 1270.48, couple: 1778.68, couple2: 2464.74, housing: 'separate', housingSingle: 360.47, from: '2027-01', src: ['https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=LrW&Gesetzesnummer=20000740', 'https://www.ris.bka.gv.at/Dokumente/LgblAuth/LGBLA_WI_20251219_72/LGBLA_WI_20251219_72.pdf', 'https://ogd.ris.bka.gv.at/Dokumente/LgblAuth/LGBLA_WI_20261210_54/LGBLA_WI_20261210_54.html'] },
    unemployment: { name: 'Arbeitslosengeld', rate: 55, base: 'net', rateLater: null, laterFrom: null, min: null, max: 2338, atMedian: 1729, months: 7, needMonths: 12, needWithin: 24, from: '2027-01', src: ['https://www.ams.at/arbeitsuchende/arbeitslos-was-tun/geld-vom-ams/arbeitslosengeld', 'https://www.ams.at/arbeitsuchende/arbeitslos-was-tun/massgebliche-werte', 'https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10008407', 'https://wien.arbeiterkammer.at/beratung/arbeitundrecht/arbeitslosigkeit/Arbeitslosengeld.html', 'https://ogd.ris.bka.gv.at/Dokumente/Bundesnormen/NOR40283048/NOR40283048.html', 'https://ogd.ris.bka.gv.at/Dokumente/BgblAuth/BGBLA_2026_II_260/BGBLA_2026_II_260.html'] },
    child: { name: 'Familienbeihilfe + Kinderabsetzbetrag', one: 218.9, two: 455, tested: false, until: 18, from: '2027-01', src: ['https://www.bundeskanzleramt.gv.at/agenda/familie/familienbeihilfe/basisinformation-zur-familienbeihilfe/familienbeihilfenbetraege.html'] },
    leave: { motherWeeks: 16, motherPay: 69, fatherWeeks: 4, fatherPay: 35, sharedWeeks: 53, sharedPay: 51, from: '2027-01', src: ['https://www.oegk.at/wochengeld', 'https://www.oesterreich.gv.at/de/themen/familie_und_partnerschaft/finanzielle-unterstuetzungen/Seite.080623', 'https://www.bundeskanzleramt.gv.at/agenda/familie/kinderbetreuungsgeld/basisinformationen-kinderbetreuungsgeld/einkommensabhaengiges-kinderbetreuungsgeld.html'], fatherReserved: 13 },
    sick: { pay: 100, waitDays: 0, employerWeeks: 8, maxWeeks: 52, from: '2026-01', src: ['https://wien.arbeiterkammer.at/beratung/arbeitundrecht/krankheitundpflege/krankheit/Geld_bei_Krankheit.html', 'https://www.oegk.at/krankengeld', 'https://www.usp.gv.at/gesundheit-sicherheit/krankenstand/entgeltfortzahlung.html'] },
    pension: { ageMen: 65, ageWomen: 61.5, floor: 1270.48, minFull: 1750.93, from: '2027-01', src: ['https://www.sozialministerium.gv.at/Themen/Soziales/Sozialversicherung/Pensionsversicherung/Pensionsarten/Alterspension.html', 'https://www.sozialministerium.gv.at/Themen/Soziales/Sozialversicherung/Pensionsversicherung/Ausgleichszulage-und-Pensionsbonus.html', 'https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=LrW&Gesetzesnummer=20000740', 'https://ogd.ris.bka.gv.at/Dokumente/BgblAuth/BGBLA_2026_II_386/BGBLA_2026_II_386.html'] },
    health: { kind: 'insurance' },
    // No recent official source confirms these.
    unsure: ['unemployment.max', 'unemployment.atMedian'],
  };

  return {
    social: SOCIAL,
    P, SRC, REF_WAGES, POLITICIANS, ROW_DEFS, COMP_KEYS, COMP_COLORS, BASE_TIP,
    regions: REGIONS, sizes: [], minRoles: MIN_ROLES, factors: [14, 12], factorDigits: 0, vatStandard: 20,
    features: { pa: true }, benefits: ['ben'], rents: RENTS,
    communes: false,
    local: null,
    currency: 'EUR', nextStep: 100,
    state: { salary: 3500, factor: 14, minRole: 'minister', commune: '', region: 'w', local: 0, vatRate: 20, size: '', pa: true, rent: 'mid' },
    urlFields: { state: ['region', 'str', REGIONS], role: ['minRole', 'str', MIN_ROLES], months: ['factor', 'num', [14, 12]], benefits: ['pa', 'bool'], rent: ['rent', 'str', RENTS] },
    minSalary: role => GOV[role],
    env: s => ({ partner: person(Math.max(0, Number(s.partnerGross) || 0), 14, s.region, false) }),
    compute,
    own: (p, plain, env) => ({ net: computeMinister(p.lo, plain, env, p.regime).net, allow: 0 }),
    segLabels: { ben: 'benLost' }, recvLabels: { ir: 'irNeg', ben: 'benReceived' },
    polNote: () => 'polNote.pol',
    polTipNote: p => 'polNote.pol',
    polSrc: p => t('src.pol.' + p.key),
    polNoteLink: 'bbezg',
    refKeys: ['er', 'ee', 'sz', 'ir', 'kids', 'vat', 'minister', 'fl', 'ben', 'notIncl'],
    tips, breakdown, zones,
    freelance: { kinds: ['gew', 'kons', 'klein'], noCommune: ['gew', 'kons', 'klein'], max: Object.fromEntries(Object.entries(P.fl).map(([k, v]) => [k, v[2]])),
      src: { gew: ['flat17', 'svs'], kons: ['flat17', 'advice'], klein: ['klein', 'svs'] } },
    benParts: (r, s) => ({ ben: r.tax && r.tax.benDet && [r.tax.benDet, r.tax.benWo, 12, { soc: NAMES[s.region][0], ...(NAMES[s.region][1] ? { aid: NAMES[s.region][1] } : {}), kz: 'Kinderzuschlag' }] }),
    GAPS: ['flSvs', 'flFlat', 'flSmall', 'assessment', 'kidsAge', 'household', 'benSimple', 'benRent', 'benLand', 'benPay', 'benStart', 'benWien', 'benSalzburg', 'benVbg', 'benKz', 'benOut', 'sz', 'gering', 'refWages', 'polPay', 'polSv', 'next', 'notIncl'],
  };
};
