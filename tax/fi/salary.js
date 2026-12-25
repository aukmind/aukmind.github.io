// Finnish salary rules for income year 2026. Loaded by ../index.html?country=fi.
window.TAX_COUNTRY = ({ t, eur, eur2, num, pct, int, vr, esc, link, sources }) => {
  const SIZES = ['small', 'big'];
  const MIN_ROLES = ['minister', 'pm'];

  const P = {
    brackets: [[22000, .1264], [32600, .19], [40100, .3025], [52100, .3325], [Infinity, .375]],
    // TVL 124 § 5: Åland kept its old municipal rates, so its residents get a lower state scale.
    bracketsAx: [[22000, 0], [32600, .0636], [40100, .1761], [52100, .2061], [Infinity, .2486]],
    ee: { pension: .073, unemp: .0089, day: .0088, dayMin: 17255 },
    er: { pension: .171, sick: .0191, unempSmall: .0031, unempBig: .0123, accident: .0051, life: .0006 },
    yel: { rate: .244, newCut: .22, lo: 9423.09, hi: 214000, day: .0111, dayLow: .0023 },
    entrepreneurDed: .05,
    earnedDed: 750,
    basic: { max: 4265, k: .18 },
    basicAx: { max: 3925, k: .084 },
    work: { rate: .18, max: 3430, child: 105, lo: 35000, hi: 50550, k: .02 },
    hc: .011,
    yle: { rate: .025, lo: 15150, max: 160 },
    media: { lo: 14000, fee: 128 },
    churchAvg: 1.38,
  };

  // Monthly gross, full-time, total earnings without the holiday bonus. No legal minimum wage.
  const REF_WAGES = [
    { key: 'med', m: 3739, year: 2025, color: '--w-med' },
    { key: 'avg', m: 4201, year: 2025, color: '--w-avg' },
  ];

  // Fees after the 5% government cut (until the end of the term), plus half the MP fee for a minister who is an MP.
  const MP = 7637, MP12 = 8393;
  const GOV = {
    minister: (11344.90 + MP / 2) * 12,
    pm: (14549.25 + MP12 / 2) * 12,
    mp: MP * 12,
    mpAllow: 986.81 * 12,
    speaker: 15315 * 12,
  };
  const DOC_GOV = 'https://duunitori.fi/tyoelama/paaministerin-palkka';
  const DOC_MP = 'https://www.verkkouutiset.fi/a/kansanedustajat-saavat-jopa-500-euron-palkankorotuksen/';
  const DOC_CUT = 'https://yle.fi/a/74-20183764';
  const DOC_CEO = 'https://yle.fi/a/74-20193503';
  const POLITICIANS = [
    { kind: 'stat', key: 'pm', icon: '⭐', regime: 'pm', lo: GOV.pm, hi: GOV.pm, url: DOC_GOV },
    { kind: 'stat', key: 'minister', icon: '💼', regime: 'minister', lo: GOV.minister, hi: GOV.minister, url: DOC_GOV },
    { kind: 'stat', key: 'mp', icon: '🏛️', regime: 'mp', lo: GOV.mp, hi: MP12 * 12, url: DOC_MP },
    { kind: 'gov', key: 'speaker', icon: '🔔', lo: GOV.speaker, hi: GOV.speaker, url: DOC_MP },
    { kind: 'corp', name: 'Markus Rauramo', role: 'fortum', lo: 1200000, hi: 1741200, url: 'https://www.fortum.com/fi/tietoa-meista/sijoittajille/hallinto-ja-johtaminen/palkitseminen' },
    { kind: 'corp', name: 'Antti Jääskeläinen', role: 'posti', note: 'taxdata', lo: 1100000, hi: 1100000, url: DOC_CEO },
    { kind: 'corp', name: 'Turkka Kuusisto', role: 'finnair', note: 'taxdata', lo: 980000, hi: 980000, url: DOC_CEO },
    { kind: 'corp', name: 'Elisa Markula', role: 'vr', note: 'taxdata', lo: 700000, hi: 700000, url: DOC_CEO },
    { kind: 'corp', name: 'Olli Sarekoski', role: 'veikkaus', note: 'taxdata', lo: 470000, hi: 470000, url: DOC_CEO },
    { kind: 'corp', name: 'Leena Laitinen', role: 'alko', note: 'taxdata', lo: 460000, hi: 460000, url: DOC_CEO },
  ];

  const SRC = {
    scale: 'https://www.veronmaksajat.fi/neuvot/henkiloverotus/tyo-elake-ja-etuudet/ansiotulojen-verot-ja-maksut/valtion-tulovero/',
    veroperusteet: 'https://www.vero.fi/syventavat-vero-ohjeet/ohje-hakusivu/49038/verotettavan-tulon-laskeminen-henkiloverotuksessa9/',
    deductions: 'https://www.veronmaksajat.fi/neuvot/henkiloverotus/tyo-elake-ja-etuudet/verovahennykset/2026/ansiotulosta-tehtavat-vahennykset-2026/',
    changes: 'https://www.veronmaksajat.fi/tutkimus-ja-tilastot/suomen-verot-ja-menot/veromuutokset/veromuutoksia-2026/',
    rates: 'https://www.vero.fi/syventavat-vero-ohjeet/paatokset/47465/kuntien-ja-seurakuntien-tuloveroprosentit-vuonna-2026/',
    kunnat: 'https://stat.fi/fi/luokitukset/kunta/',
    aland: 'https://www.vero.fi/syventavat-vero-ohjeet/ohje-hakusivu/48911/ahvenanmaan-verotus10/',
    yle: 'https://vero.fi/tietoa-verohallinnosta/uutishuone/esitys_ja_opetusmateriaali/ylevero/',
    social: 'https://www.elo.fi/-/media/files/vakuuttaminen-esitteet/sosiaalivakuutusmaksut_2026.pdf',
    etk: 'https://www.etk.fi/wp-content/uploads/2026/01/lakisaateiset-sosiaalivakuutusmaksut-suomessa-2026-suomi-1.pdf',
    check: 'https://www.veronmaksajat.fi/tutkimus-ja-tilastot/tuloverot/palkansaajan-veroprosentit/palkansaajan-veroprosentit-2026/',
    wages: 'https://stat.fi/fi/julkaisu/cmfze9wqm434w07ul7yg8y08r',
    yel: 'https://www.varma.fi/globalassets/tyonantaja/sosiaalivakuutusmaksut-ja-rajamaarat.pdf',
    sava: 'https://vero.fi/syventavat-vero-ohjeet/ohje-hakusivu/338472/vakuutetun-sairausvakuutusmaksu2/',
    entDed: 'https://vero.fi/en/businesses-and-corporations/taxes-and-charges/taxation-of-self-employed-individuals/deductions/deduction-for-entrepreneurs/',
    vat: 'https://vero.fi/yritykset-ja-yhteisot/verot-ja-maksut/arvonlisaverotus/arvonlisaveroprosentit/',
    govPay: DOC_GOV,
    govCut: DOC_CUT,
    mpPay: DOC_MP,
    ceoPay: DOC_CEO,
  };

  const progressive = (x, br) => {
    let tot = 0, lo = 0;
    for (const [hi, r] of br) { if (x > lo) tot += (Math.min(x, hi) - lo) * r; lo = hi; }
    return tot;
  };
  const bracketRows = (x, br) => {
    const rows = []; let lo = 0;
    for (const [hi, r] of br) { if (x > lo) rows.push({ from: lo, to: Math.min(x, hi), r, amt: (Math.min(x, hi) - lo) * r }); lo = hi; }
    return rows;
  };
  const basicDed = (net, b) => Math.min(net, Math.max(0, b.max - b.k * Math.max(0, net - b.max)));

  // Filled from communes.js: church rates and Åland membership by commune id. The ref makes the page recompute once they load.
  const COMMUNE = new Map();
  const loaded = Vue.ref(0);
  const place = s => {
    const c = loaded.value >= 0 && COMMUNE.get(s.commune);
    return { aland: c ? c.region === 'ax' : false, church: c ? c.church : P.churchAvg };
  };

  // Income taxes on earned income for one person. ee = their deductible contributions, fl = a freelancer's pension income and charge.
  function incomeTax(G, ee, s, fl) {
    const pl = place(s), aland = pl.aland;
    const earnedDed = fl ? P.entrepreneurDed * G : Math.min(P.earnedDed, G);
    const pure = G - earnedDed;
    const net = Math.max(0, pure - ee);
    const basic = basicDed(net, P.basic);
    const basicMuni = aland ? basicDed(net, P.basicAx) : basic;
    const stateBase = net - basic, muniBase = net - basicMuni;
    const stateGross = progressive(stateBase, aland ? P.bracketsAx : P.brackets);
    const muniGross = s.local / 100 * muniBase;
    const churchRate = s.cadre ? pl.church : 0;
    const churchGross = churchRate / 100 * muniBase;
    // SVL 18:14: with a YEL insurance, the health charge follows the pension income, without deducting the premium.
    const flNet = fl && fl.y > 0 ? fl.y - fl.day : 0;
    const hcBase = flNet ? flNet - basicDed(flNet, aland ? P.basicAx : P.basic) : muniBase;
    const hcGross = P.hc * hcBase;

    const kids = s.children || 0, sole = s.household !== 'joint' && kids > 0;
    const workMax = P.work.max + kids * P.work.child * (sole ? 2 : 1);
    const workFull = Math.min(P.work.rate * (fl ? pure : G), workMax);
    const workCut = P.work.k * Math.max(0, Math.min(pure, P.work.hi) - P.work.lo);
    const work = Math.max(0, workFull - workCut);
    // The credit goes against state tax first, then the other income taxes in proportion.
    const fromState = Math.min(stateGross, work);
    const others = muniGross + churchGross + hcGross;
    const fromOthers = Math.min(others, work - fromState);
    const share = others > 0 ? 1 - fromOthers / others : 1;

    const yleBase = fl && fl.y > 0 ? fl.y : pure;
    const yle = aland ? (yleBase > P.media.lo ? P.media.fee : 0) : Math.min(P.yle.max, Math.max(0, P.yle.rate * (yleBase - P.yle.lo)));
    return {
      G, earnedDed, pure, ee, net, basic, basicMuni, stateBase, muniBase, hcBase, aland, churchRate,
      stateGross, muniGross, churchGross, hcGross, workMax, workFull, workCut, work, fromState, fromOthers, unused: work - fromState - fromOthers,
      state: stateGross - fromState, muni: muniGross * share, church: churchGross * share, hc: hcGross * share, yle,
    };
  }

  function eeParts(G, minister) {
    const e = P.ee;
    return [
      { k: 'pension', rate: e.pension, base: G },
      { k: 'unemp', rate: minister ? 0 : e.unemp, base: G },
      { k: 'day', rate: G >= e.dayMin ? e.day : 0, base: G },
    ].filter(p => p.rate > 0 && p.base > 0).map(p => ({ ...p, v: p.rate * p.base }));
  }

  function erParts(G, s) {
    const e = P.er;
    return [
      { k: 'pension', rate: e.pension, base: G },
      { k: 'sick', rate: e.sick, base: G },
      { k: 'unemp', rate: s.size === 'big' ? e.unempBig : e.unempSmall, base: G },
      { k: 'accident', rate: e.accident, base: G },
      { k: 'life', rate: e.life, base: G },
    ].filter(p => p.base > 0).map(p => ({ ...p, v: p.rate * p.base }));
  }
  // Elected office: the State pays pension and sickness insurance, no unemployment or accident insurance.
  const erElected = G => [
    { k: 'pension', rate: P.er.pension, base: G, v: P.er.pension * G },
    { k: 'sick', rate: P.er.sick, base: G, v: P.er.sick * G },
  ];

  function finish(G, s, ees, ers, regime) {
    const ee = ees.reduce((tot, p) => tot + p.v, 0);
    const er = ers.reduce((tot, p) => tot + p.v, 0);
    const u = incomeTax(G, ee, s);
    const cost = G + er;
    const net = G - ee - u.state - u.muni - u.church - u.hc - u.yle;
    const vatShare = s.vatRate / (100 + s.vatRate);
    const vat = s.vat ? Math.max(0, net) * vatShare : 0;
    return {
      G, cost, net, u, ees, ers, vatShare, regime,
      parts: { er, yel: 0, day: 0, ee, state: u.state, muni: u.muni, church: u.church, hc: u.hc, yle: u.yle, vat },
    };
  }

  const computeMinister = (G, s) => finish(G, s, eeParts(G, true), erElected(G), 'minister');

  // Sole trader: the YEL pension income is set equal to turnover, within the legal limits. Below the minimum there is no YEL.
  function computeFreelance(G, s) {
    const e = P.yel, y = G < e.lo ? 0 : Math.min(G, e.hi);
    const yelRate = e.rate * (s.fl === 'new' ? 1 - e.newCut : 1), dayRate = y >= P.ee.dayMin ? e.day : e.dayLow;
    const yel = yelRate * y, day = dayRate * y;
    const u = incomeTax(G, yel + day, s, { y, day });
    const net = G - yel - day - u.state - u.muni - u.church - u.hc - u.yle;
    const vatShare = s.vatRate / (100 + s.vatRate);
    return {
      G, cost: G, net, u, y, yelRate, dayRate, vatShare, regime: 'freelance',
      parts: { er: 0, yel, day, ee: 0, state: u.state, muni: u.muni, church: u.church, hc: u.hc, yle: u.yle, vat: s.vat ? Math.max(0, net) * vatShare : 0 },
    };
  }

  function compute(G, s, env) {
    if (s.regime === 'freelance') return computeFreelance(G, s);
    if (s.regime === 'minister') return computeMinister(G, s);
    return finish(G, s, eeParts(G, false), erParts(G, s));
  }

  const COMP_KEYS = ['er', 'yel', 'day', 'ee', 'state', 'muni', 'church', 'hc', 'yle', 'vat'];
  const COMP_COLORS = { er: 'var(--k-er)', yel: 'var(--k-er)', day: 'var(--k-ee)', ee: 'var(--k-ee)', state: 'var(--k-fed)', muni: 'var(--k-com)', church: 'var(--k-vm)', hc: 'var(--k-csg)', yle: 'var(--k-pa)', vat: 'var(--k-vat)' };
  const ROW_DEFS = [
    { key: 'full', color: 'var(--c-full)', set: ['er', 'yel', 'day', 'ee', 'state', 'muni', 'church', 'hc', 'yle', 'vat'], base: 'cost' },
    { key: 'work', color: 'var(--c-work)', set: ['er', 'yel', 'day', 'ee', 'state', 'muni', 'church', 'hc', 'yle'], base: 'cost' },
    { key: 'employee', color: 'var(--c-emp)', set: ['ee', 'state', 'muni', 'church', 'hc', 'yle'], base: 'G' },
  ];
  const BASE_TIP = { cost: 'cost', G: 'gross' };

  function tips(x) {
    const s = x.s;
    const partRows = (list, label) => list.map(p => `<tr><td>${label(p.k)} ${pct(p.rate, 2)}</td><td>${eur(p.v)}</td></tr>`).join('');
    const placeHint = () => { const c = x.commune(); return c ? `${c.name}: ` : ''; };
    const ministerTips = {
      gross: r => `<h4>${t('bd.minGross')}</h4><p>${t('tip.minGross')}</p>${sources('govPay', 'govCut')}`,
      cost: () => `<h4>${t('bd.stateCost')}</h4><p>${t('tip.stateCost')}</p>`,
      er: r => `<h4>${t('bd.minEr')}</h4><p>${t('tip.minEr')}</p>${r ? `<table>${partRows(r.ers, k => t('er.' + k))}</table>` : ''}`,
      ee: r => `<h4>${t('bd.minEe')}</h4><p>${t('tip.minEe')}</p>${r ? `<table>${partRows(r.ees, k => t('ee.' + k))}</table>` : ''}`,
    };
    const tipBuilders = {
      ministerRules: () => `<h4>${t('ministerOn')}</h4><p>${t('tip.ministerRules')}</p>${sources('govPay', 'govCut', 'mpPay')}`,
      factor12: () => `<h4>${t('tip.monthsPaid', 12)}</h4><p>${t('tip.f12')}</p>`,
      'factor12.5': () => `<h4>${t('tip.monthsPaid', num(12.5, 1))}</h4><p>${t('tip.f125')}</p>${sources('check')}`,
      cadre: () => `<h4>${t('comp.church')}</h4><p>${t('tip.churchToggle', num(P.churchAvg, 2) + '%')}</p>${sources('rates')}`,
      joint: () => `<h4>${t('tip.jointH')}</h4><p>${t('tip.joint')}</p>${sources('deductions')}`,
      size: () => `<h4>${t('employerSize')}</h4><p>${t('tip.size')}</p>${sources('social')}`,
      muniRule: () => `<h4>${t('comp.muni')}</h4><p>${t('tip.muniRule', num(x.localRange()[0], 2) + '%', num(x.localRange()[1], 2) + '%')}</p>${sources('rates', 'kunnat', 'aland')}`,
      gross: r => `<h4>${t('bd.gross')}</h4><p>${r ? t('tip.grossCalc', eur2(r.G / s.factor), num(s.factor, 1), eur(r.G)) : ''} ${t('tip.gross')}</p>`,
      cost: r => {
        if (!r) return `<h4>${t('tip.costH')}</h4><p>${t('tip.costShort')}</p>`;
        return `<h4>${t('bd.cost')}</h4><table>
          <tr><td>${t('bd.gross')}</td><td>${eur(r.G)}</td></tr>
          <tr><td>${t('comp.er')}</td><td>${eur(r.parts.er)}</td></tr>
          <tr class="t"><td>${t('tip.costH')}</td><td>${eur(r.cost)}</td></tr></table>`;
      },
      er: r => {
        const list = r ? r.ers : erParts(1, s).map(p => ({ ...p, v: 0 }));
        return `<h4>${t('comp.er')}</h4><p>${t('tip.er')}</p>
          <table>${partRows(list, k => t('er.' + k))}
          ${r ? `<tr class="t"><td>${t('total')} ${pct(r.parts.er / r.G, 2)}</td><td>${eur(r.parts.er)}</td></tr>` : ''}</table>
          <p class="m">${t('tip.erM')}</p>${sources('social', 'etk')}`;
      },
      ee: r => `<h4>${t('comp.ee')}</h4><p>${t('tip.ee', eur(P.ee.dayMin))}</p>${r ? `<table>${partRows(r.ees, k => t('ee.' + k))}
          <tr class="t"><td>${t('youPay')}</td><td>${eur(r.parts.ee)}</td></tr></table>` : ''}${sources('social', 'veroperusteet')}`,
      netPay: r => `<h4>${t('bd.netPay')}</h4><p>${t('tip.netPay')}</p>`,
      deductions: r => `<h4>${t('bd.deductions')}</h4><p>${t('tip.deductions', eur(P.earnedDed), eur(P.basic.max))}</p>${r ? `<table>
          <tr><td>${t('bd.gross')}</td><td>${eur(r.G)}</td></tr>
          <tr><td>− ${t('tip.earnedDed')}</td><td>−${eur(r.u.earnedDed)}</td></tr>
          <tr><td>− ${t('comp.ee')}</td><td>−${eur(r.u.ee)}</td></tr>
          <tr class="t"><td>${t('tip.netIncome')}</td><td>${eur(r.u.net)}</td></tr>
          <tr><td>− ${t('tip.basic')}</td><td>−${eur(r.u.basic)}</td></tr>
          <tr class="t"><td>${t('bd.taxable')}</td><td>${eur(r.u.stateBase)}</td></tr>
          ${r.u.aland ? `<tr><td>${t('tip.muniBaseAx')}</td><td>${eur(r.u.muniBase)}</td></tr>` : ''}</table>` : ''}${sources('deductions')}`,
      taxable: r => tipBuilders.deductions(r),
      state: r => {
        if (!r) return `<h4>${t('comp.state')}</h4><p>${t('tip.stateShort')}</p>${sources('scale')}`;
        const u = r.u, rows = bracketRows(u.stateBase, u.aland ? P.bracketsAx : P.brackets).filter(b => b.r > 0)
          .map(b => `<tr><td>${eur(b.from)} – ${eur(b.to)} × ${pct(b.r, 2)}</td><td>${eur(b.amt)}</td></tr>`).join('');
        return `<h4>${t('comp.state')}</h4><p class="m">${t(u.aland ? 'tip.stateAx' : 'tip.stateM')}</p><table>
          <tr><td>${t('bd.taxable')}</td><td>${eur(u.stateBase)}</td></tr>${rows}
          <tr class="t"><td>${t('tip.stateBefore')}</td><td>${eur(u.stateGross)}</td></tr>
          <tr><td>− ${t('bd.work')}</td><td>−${eur(u.fromState)}</td></tr>
          <tr class="t"><td>${t('tip.yours')}</td><td>${eur(u.state)}</td></tr></table>${sources('scale', u.aland ? 'aland' : 'deductions')}`;
      },
      work: r => `<h4>${t('bd.work')}</h4><p>${t('tip.work', eur(P.work.max), eur(P.work.child), eur(P.work.lo), eur(P.work.hi))}</p>${r ? `<table>
          <tr><td>18% × ${eur(r.G)}, ${t('tip.workMax', eur(r.u.workMax))}</td><td>${eur(r.u.workFull)}</td></tr>
          ${r.u.workCut > 0 ? `<tr><td>− 2% × (${eur(Math.min(r.u.pure, P.work.hi))} − ${eur(P.work.lo)})</td><td>−${eur(r.u.workCut)}</td></tr>` : ''}
          <tr class="t"><td>${t('bd.work')}</td><td>${eur(r.u.work)}</td></tr>
          <tr><td>${t('tip.workState')}</td><td>${eur(r.u.fromState)}</td></tr>
          <tr><td>${t('tip.workOthers')}</td><td>${eur(r.u.fromOthers)}</td></tr>
          ${r.u.unused > .5 ? `<tr><td>${t('tip.workUnused')}</td><td>${eur(r.u.unused)}</td></tr>` : ''}</table>` : ''}${sources('deductions', 'changes')}`,
      muni: r => `<h4>${t('comp.muni')}</h4><p>${t('tip.muni')}</p>${r ? `<p>${placeHint()}${num(s.local, 2)}% × ${eur(r.u.muniBase)} = ${eur(r.u.muniGross)}${r.u.fromOthers > 0 ? `, ${t('tip.afterWork')} <b>${eur(r.parts.muni)}</b>` : ''}</p>` : ''}${sources('rates')}`,
      church: r => `<h4>${t('comp.church')}</h4><p>${t('tip.church')}</p>${r && r.u.churchRate ? `<p>${placeHint()}${num(r.u.churchRate, 2)}% × ${eur(r.u.muniBase)} = <b>${eur(r.parts.church)}</b></p>` : ''}${sources('rates')}`,
      hc: r => `<h4>${t('comp.hc')}</h4><p>${t('tip.hc')}</p>${r ? `<p>${pct(P.hc, 2)} × ${eur(r.u.muniBase)} = ${eur(r.u.hcGross)}${r.u.fromOthers > 0 ? `, ${t('tip.afterWork')} <b>${eur(r.parts.hc)}</b>` : ''}</p>` : ''}${sources('veroperusteet')}`,
      yle: r => `<h4>${t('comp.yle')}</h4><p>${t(r && r.u.aland ? 'tip.media' : 'tip.yle', eur(P.yle.lo), eur(P.yle.max), eur(P.media.fee), eur(P.media.lo))}</p>${sources('yle')}`,
      vat: r => `<h4>${t('tip.vatH')}</h4>
        <p>${t('tip.vat1', vr(s.vatRate) + '%', eur(100), eur(100 + s.vatRate, 2), eur(s.vatRate, 2))}</p>
        <p>${t('tip.vat2', vr(s.vatRate), vr(100 + s.vatRate), pct(x.vatShare(), 2))}</p>
        ${r ? `<p>${t('tip.vat3', eur(r.net), pct(x.vatShare(), 2), eur(r.parts.vat))}</p>` : ''}
        <p class="m">${t('tip.vatM')}</p>${sources('vat')}`,
      net: r => `<h4>${t('bd.net')}</h4><p>${t('tip.net', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('yourNetPay')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? t('tip.yoursCalc', eur(r.net - r.parts.vat), pct((r.net - r.parts.vat) / r.cost)) : ''}</p>`,
    };
    const plain = k => () => `<h4>${t('f.' + k)}</h4><p>${t('f.basisTip.gross')}</p>`;
    const calc = (label, v, cls) => `<tr${cls ? ' class="t"' : ''}><td>${label}</td><td>${eur(v)}</td></tr>`;
    const freelanceTips = {
      cost: plain('basis.gross'), gross: plain('basis.gross'),
      yel: r => `<h4>${t('comp.yel')}</h4><p>${t('tip.yel', eur(P.yel.lo), eur(P.yel.hi))}</p>${r ? `<table>${calc(t('tip.yelBase'), r.y)}${calc(`${pct(r.yelRate, 2)} × ${eur(r.y)}`, r.parts.yel, 1)}</table>` : ''}<p class="m">${t('tip.yelM')}</p>${sources('yel')}`,
      day: r => `<h4>${t('comp.day')}</h4><p>${t('tip.day', eur(P.ee.dayMin), pct(P.yel.day, 2), pct(P.yel.dayLow, 2))}</p>${r ? `<table>${calc(`${pct(r.dayRate, 2)} × ${eur(r.y)}`, r.parts.day, 1)}</table>` : ''}${sources('sava')}`,
      netPay: () => `<h4>${t('bd.flAfter')}</h4><p>${t('tip.flAfter')}</p>`,
      deductions: r => `<h4>${t('bd.flDeductions')}</h4><p>${t('tip.flDeductions', eur(P.basic.max))}</p>${r ? `<table>
          ${calc(t('f.basis.gross'), r.G)}${calc('− ' + t('tip.entDed'), -r.u.earnedDed)}${calc('− ' + t('comp.yel'), -r.parts.yel)}${calc('− ' + t('comp.day'), -r.parts.day)}
          ${calc(t('tip.netIncome'), r.u.net, 1)}${calc('− ' + t('tip.basic'), -r.u.basic)}${calc(t('bd.taxable'), r.u.stateBase, 1)}
          ${r.u.aland ? calc(t('tip.muniBaseAx'), r.u.muniBase) : ''}</table>` : ''}${sources('entDed', 'deductions')}`,
      taxable: r => freelanceTips.deductions(r),
      work: r => `<h4>${t('bd.work')}</h4><p>${t('tip.flWork', eur(P.work.max), eur(P.work.child), eur(P.work.lo), eur(P.work.hi))}</p>${r ? `<table>
          ${calc(`18% × ${eur(r.u.pure)}, ${t('tip.workMax', eur(r.u.workMax))}`, r.u.workFull)}${r.u.workCut > 0 ? calc(`− 2% × (${eur(Math.min(r.u.pure, P.work.hi))} − ${eur(P.work.lo)})`, -r.u.workCut) : ''}
          ${calc(t('bd.work'), r.u.work, 1)}${calc(t('tip.workState'), r.u.fromState)}${calc(t('tip.workOthers'), r.u.fromOthers)}
          ${r.u.unused > .5 ? calc(t('tip.workUnused'), r.u.unused) : ''}</table>` : ''}${sources('deductions')}`,
      hc: r => `<h4>${t('comp.hc')}</h4><p>${t('tip.flHc')}</p>${r ? `<p>${pct(P.hc, 2)} × ${eur(r.u.hcBase)} = ${eur(r.u.hcGross)}${r.u.fromOthers > 0 ? `, ${t('tip.afterWork')} <b>${eur(r.parts.hc)}</b>` : ''}</p>` : ''}${sources('sava')}`,
      yle: r => `<h4>${t('comp.yle')}</h4><p>${t(r && r.u.aland ? 'tip.media' : 'tip.yle', eur(P.yle.lo), eur(P.yle.max), eur(P.media.fee), eur(P.media.lo))} ${t('tip.flYle')}</p>${sources('yle')}`,
      net: r => `<h4>${t('f.yourNetSalary')}</h4><p>${t('tip.flNet')}${r ? ` <b>${eur(r.net)}</b>` : ''}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('f.yourNetPay')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? ` <b>${eur(r.net - r.parts.vat)}</b> (${pct((r.net - r.parts.vat) / r.cost)})` : ''}</p>`,
    };
    return { tipBuilders, ministerTips, freelanceTips };
  }

  function breakdown(r, x) {
    const p = r.parts, u = r.u, min = r.regime === 'minister', fl = r.regime === 'freelance', c = x.commune();
    const L = fl ? [
      { op: '', k: 'gross', label: t('f.basis.gross'), v: r.G },
      { op: '−', k: 'yel', label: `${t('comp.yel')} (${pct(r.yelRate, 2)})`, v: p.yel, tax: p.yel },
      { op: '−', k: 'day', label: t('comp.day'), v: p.day, tax: p.day },
      { op: '=', k: 'netPay', label: t('bd.flAfter'), v: r.G - p.yel - p.day, cls: 'tot' },
      { op: '−', k: 'deductions', label: t('bd.flDeductions'), v: u.earnedDed + u.basic, cls: 'sub' },
      { op: '=', k: 'taxable', label: t('bd.taxable'), v: u.stateBase, cls: 'sub' },
      { op: '', k: 'work', label: t('bd.workLine'), v: u.work, cls: 'sub' },
      { op: '−', k: 'state', label: t('comp.state'), v: p.state, tax: p.state },
      { op: '−', k: 'muni', label: `${t('comp.muni')} (${num(x.s.local, 2)}%${c ? ', ' + c.name : ''})`, v: p.muni, tax: p.muni },
    ] : [
      { op: '', k: 'gross', label: t(min ? 'bd.minGross' : 'bd.gross'), v: r.G },
      { op: '+', k: 'er', label: t(min ? 'bd.minEr' : 'comp.er'), v: p.er, tax: p.er, cls: 'sub' },
      { op: '=', k: 'cost', label: t(min ? 'bd.stateCost' : 'bd.cost'), v: r.cost, cls: 'tot' },
      { op: '', k: 'gross', label: t(min ? 'bd.minGross' : 'bd.gross'), v: r.G },
      { op: '−', k: 'ee', label: t(min ? 'bd.minEe' : 'comp.ee'), v: p.ee, tax: p.ee },
      { op: '=', k: 'netPay', label: t('bd.netPay'), v: r.G - p.ee, cls: 'tot' },
      { op: '−', k: 'deductions', label: t('bd.deductions'), v: u.earnedDed + u.basic, cls: 'sub' },
      { op: '=', k: 'taxable', label: t('bd.taxable'), v: u.stateBase, cls: 'sub' },
      { op: '', k: 'work', label: t('bd.workLine'), v: u.work, cls: 'sub' },
      { op: '', k: 'netPay', label: t('bd.netPay'), v: r.G - p.ee },
      { op: '−', k: 'state', label: t('comp.state'), v: p.state, tax: p.state },
      { op: '−', k: 'muni', label: `${t('comp.muni')} (${num(x.s.local, 2)}%${c ? ', ' + c.name : ''})`, v: p.muni, tax: p.muni },
    ];
    if (p.church > .5) L.push({ op: '−', k: 'church', label: `${t('comp.church')} (${num(u.churchRate, 2)}%)`, v: p.church, tax: p.church });
    L.push(
      { op: '−', k: 'hc', label: t('comp.hc'), v: p.hc, tax: p.hc },
      { op: '−', k: 'yle', label: t(u.aland ? 'comp.media' : 'comp.yle'), v: p.yle, tax: p.yle },
      { op: '=', k: 'net', label: t(fl ? 'f.yourNetSalary' : 'bd.net'), v: r.net, cls: 'tot' },
    );
    return L;
  }

  // Every threshold is read off the model: the yearly amount from which a test on the result holds.
  function zones(x) {
    const s = x.s, fl = s.regime === 'freelance', k = x.months();
    const from = test => {
      let lo = 0, hi = 1e6;
      for (let i = 0; i < 45; i++) { const m = (lo + hi) / 2; if (test(compute(m, s, {}))) hi = m; else lo = m; }
      return hi;
    };
    const base = v => from(r => r.u.stateBase > v), pure = v => from(r => r.u.pure > v);
    const [b1, b2, b3, b4] = P.brackets.map(b => b[0]), rate = i => pct((place(s).aland ? P.bracketsAx : P.brackets)[i][1], 2);
    const start = from(r => r.G > P.yel.lo && r.u.unused <= 0), mid = Math.max(start, base(b1)), basicEnd = from(r => r.G > P.basic.max && r.u.basic <= 0);
    const z = (key, kind, a, b, ...args) => ({ k: key, kind, band: [a / k, b / k], args });
    return [
      fl && z('yelMin', 'cliff', P.yel.lo, P.yel.lo, eur(P.yel.lo), pct(P.yel.rate * (s.fl === 'new' ? 1 - P.yel.newCut : 1), 2)),
      z('day', 'cliff', P.ee.dayMin, P.ee.dayMin, eur(P.ee.dayMin), pct(fl ? P.yel.day : P.ee.day, 2), pct(P.yel.dayLow, 2), fl),
      z('start', 'step', start, start, fl),
      basicEnd > mid && z('basic', 'trap', mid, basicEnd, eur(b1), rate(1)),
      z('mid', 'step', base(b2), base(b2), eur(b2), rate(1), rate(2)),
      // For a freelancer the shrinking discount can stop right at the fourth bracket: the two cancel out.
      ...(fl ? [Math.abs(base(b3) - pure(P.work.hi)) > 1200 && z('upper', 'step', base(b3), base(b3), eur(b3), rate(2), rate(3))]
        : [z('fade', 'trap', base(b3), pure(P.work.hi), eur(b3), rate(3), eur(P.work.hi))]),
      z('top', 'step', base(b4), base(b4), eur(b4), rate(3), rate(4)),
      fl && z('yelMax', 'relief', P.yel.hi, P.yel.hi, eur(P.yel.hi)),
    ];
  }

  return {
    P, SRC, REF_WAGES, POLITICIANS, ROW_DEFS, COMP_KEYS, COMP_COLORS, BASE_TIP,
    GAPS: ['next', 'flYel', 'flSimple', 'flCheck', 'alandBase', 'erPension', 'erInsurance', 'erUnemp', 'church', 'holiday', 'onlyWage', 'check', 'notIncl', 'wages', 'govPay', 'ministerMp', 'govSocial', 'mpAllow', 'ceoPay'],
    currency: 'EUR',
    regions: [], sizes: SIZES, minRoles: MIN_ROLES, factors: [12, 12.5], factorDigits: 1, vatStandard: 25.5,
    features: { cadre: true, partsHint: true },
    state: { salary: 3600, factor: 12.5, minRole: 'minister', cadre: false, commune: 'Helsinki', region: 'fi', local: 5.3, vatRate: 25.5, size: 'small' },
    urlFields: {
      months: ['factor', 'num', [12, 12.5]], church: ['cadre', 'bool'],
      commune: ['commune', 'str'], muni: ['local', 'num'],
      size: ['size', 'str', SIZES], role: ['minRole', 'str', MIN_ROLES],
    },
    freelance: { kinds: ['tmi', 'new'], src: { tmi: ['yel', 'entDed', 'sava'], new: ['yel', 'entDed', 'sava'] } },
    local: { label: 'muniLabel', tip: 'muniRule', digits: 2, step: .05, range: list => list.length ? [Math.min(...list.map(c => c.rate)), Math.max(...list.map(c => c.rate))] : [4.7, 19.7], notDue: () => false, hideInMinister: false },
    parseCommunes: list => {
      const out = [];
      for (const [name, sv, rate, church, orth, region] of list) {
        COMMUNE.set(name, { church, orth, region });
        out.push({ name, rate, region, sub: sv, id: name, orth });
        if (sv) {
          COMMUNE.set(sv, { church, orth, region });
          out.push({ name: sv, rate, region, sub: name, id: sv, orth });
        }
      }
      loaded.value++;
      return out;
    },
    communeLabel: c => c.sub ? `${c.name} (${c.sub})` : c.name,
    communeTag: c => `${num(c.rate, 2)}%`,
    communeHint: c => t(c.region === 'ax' ? 'communeHintAx' : 'communeHint', num(c.rate, 2) + '%', num(COMMUNE.get(c.id).church, 2) + '%', num(c.orth, 2) + '%'),
    partsHint: x => t('partsHint', eur(P.work.child), eur(2 * P.work.child)),
    minSalary: role => Math.round(GOV[role] * 100) / 100,
    env: () => ({}),
    compute,
    own: (p, plain) => {
      if (p.regime === 'mp') {
        const r = computeMinister(p.lo, plain);
        return { net: r.net + GOV.mpAllow, allow: GOV.mpAllow };
      }
      return { net: computeMinister(p.lo, plain).net, allow: 0 };
    },
    segLabels: {}, recvLabels: {},
    polNote: p => 'polNote.' + p.regime,
    polTipNote: p => 'polTipNote.' + (p.note || p.role || p.key),
    polSrc: p => t('src.pol.' + (p.role || p.key)),
    polNoteLink: 'govCut',
    refKeys: ['er', 'ee', 'taxable', 'work', 'muni', 'aland', 'freelance', 'vat', 'minister', 'notIncl'],
    tips, breakdown, zones,
  };
};
