// Estonian salary rules for income year 2026. Loaded by ../index.html?country=ee.
window.TAX_COUNTRY = ({ t, eur, eur2, num, pct, int, vr, esc, link, sources }) => {
  const INF = Infinity;
  const PILLARS = ['p2', 'p4', 'p6', 'p0'];
  const AGES = ['work', 'pension'];
  const RENTS = ['low', 'mid', 'high'];
  const MIN_ROLES = ['mp', 'min', 'pm', 'pres'];

  const P = {
    it: .22, soc: .33, uiEe: .016, uiEr: .008,
    pillar: { p0: 0, p2: .02, p4: .04, p6: .06 },
    // Basic exemption per month: flat from 2026, higher at old-age pension age.
    exempt: { work: 700, pension: 776 },
    // Social tax minimum obligation base per month.
    socMin: 886,
    brackets: [[INF, .22]],
    // Sole trader: yearly ceiling of 10 minimum wages (886 € until March, 946 € after).
    fieMax: 10 * (3 * 886 + 9 * 946),
    // Own company: monthly pay assumed before dividends, and the tax on paid-out profit (22/78 of the net).
    ou: { pay: 2196, div: .22 },
    // Entrepreneur account: 20% of receipts, split 22/55 income tax and 33/55 social tax.
    ek: { rate: .2, max: 40000 },
    // Subsistence benefit per month: living costs per person, assumed housing costs for 1 to 4 people then per extra one, and the child allowances it counts as income.
    ben: {
      first: 220, adult: 176, child: 264, housing: { low: [250, 300, 350, 400, 50], mid: [400, 475, 550, 650, 75], high: [600, 700, 850, 950, 100] },
      allowance: kids => 80 * Math.min(kids, 2) + 100 * Math.max(0, kids - 2) + (kids >= 7 ? 650 : kids >= 3 ? 450 : 0),
    },
  };
  const MIN_WAGE = 946;

  const REF_WAGES = [
    { key: 'min', m: MIN_WAGE, year: 2026, color: '--w-min' },
    { key: 'med', m: 1821, year: 2026, color: '--w-med' },
    { key: 'avg', m: P.ou.pay, year: 2026, color: '--w-avg' },
  ];

  // Monthly pay from 1 April 2026: top rate 10,239.71 (President basis) or the lower temporary rate 9,256.41 (PM basis) × coefficient.
  const MONTHLY = { pres: 10239.71, pm: 9256.41, dep: 8703.75, min: 7867.95, mp: 6655.81 };
  const GOV = Object.fromEntries(Object.entries(MONTHLY).map(([k, v]) => [k, Math.round(v * 12)]));
  const DOC_GOV = 'https://www.fin.ee/sites/default/files/documents/2026-03/korgemad_riigit_ametipalk_13032026_kodulehele.pdf';
  const POLITICIANS = [
    { kind: 'stat', key: 'pres', icon: '🏰', regime: 'official', lo: GOV.pres, hi: GOV.pres, url: DOC_GOV },
    { kind: 'stat', key: 'pm', icon: '⭐', regime: 'official', lo: GOV.pm, hi: GOV.pm, url: DOC_GOV },
    { kind: 'stat', key: 'dep', icon: '🪑', regime: 'official', lo: GOV.dep, hi: GOV.dep, url: DOC_GOV },
    { kind: 'stat', key: 'min', icon: '💼', regime: 'official', lo: GOV.min, hi: GOV.min, url: DOC_GOV },
    { kind: 'stat', key: 'mp', icon: '🏛️', regime: 'official', lo: GOV.mp, hi: GOV.mp, url: DOC_GOV },
  ];

  const SRC = {
    rates: 'https://emta.ee/eraklient/maksud-ja-tasumine/tulu-deklareerimine/maksumaarad',
    changes: 'https://emta.ee/uudised/maksumuudatused-2026',
    example: 'https://emta.ee/node/330/chapter/13291/pdf',
    rate22: 'https://www.grantthornton.ee/en/insights1/calculating-the-basic-exemption-from-2026/',
    ui: 'https://emta.ee/ariklient/maksud-ja-tasumine/tulumaks-ja-sotsiaalmaks/tootuskindlustusmakse',
    soc: 'https://emta.ee/ariklient/maksud-ja-tasumine/tulumaks-ja-sotsiaalmaks/sotsiaalmaks',
    transfer: 'https://emta.ee/eraklient/maksud-ja-tasumine/maksusoodustused/maksusoodustuste-ulekandmine',
    minWage: 'https://www.err.ee/1609943063/tooandjad-ja-ametiuhingud-joudsid-alampalga-kusimuses-kokkuleppele',
    wages: 'https://www.err.ee/1610211793/keskmine-palk-oli-kolmandas-kvartalis-2196-eurot',
    govPay: DOC_GOV,
    fie: 'https://emta.ee/ariklient/registreerimine-ettevotlus/ettevotjale/fuusilisest-isikust-ettevotjale-fie/sotsiaalmaks',
    fieBase: 'https://emta.ee/eraklient/valismaalasele-mitteresidendile/mitteresidendile/ettevotlustulu',
    fiePens: 'https://emta.ee/ariklient/registreerimine-ettevotlus/ettevotjale/fuusilisest-isikust-ettevotjale-fie/kohustuslik-kogumispensioni-makse',
    ek: 'https://emta.ee/eraklient/maksud-ja-tasumine/maksustatavad-tulud/ettevotluskonto',
    div: 'https://emta.ee/ariklient/maksud-ja-tasumine/tulumaks-ja-sotsiaalmaks/dividendide-maksustamine',
    ouPay: 'https://emta.ee/ariklient/e-teenused-koolitused/nouanded/teadmiseks-toojoumaksude-tasumisel',
    flCheck: 'https://pilvebyroo.ee/fie-voi-ou-2026/',
    benLaw: 'https://www.riigiteataja.ee/akt/130122025029',
    benAmount: 'https://www.sm.ee/sites/default/files/documents/2025-12/Infop%C3%A4ev%20sotsiaalhoolekande%20seaduse%20muudatustest%20toimetulekutoetuse%20vaatest%209.12.2025.pdf',
    benKids: 'https://www.riigiteataja.ee/akt/111072026058',
    benTln: 'https://www.err.ee/1608748063',
    next: 'https://emta.ee/uudised/maksumuudatused-2027-aastal',
  };

  // official: President, Riigikogu and government members are outside unemployment insurance.
  function person(G, s) {
    const official = s.regime === 'minister';
    const pension = !official && s.size === 'pension';
    const rate = P.pillar[s.region] ?? .02;
    const ui = official || pension ? 0 : P.uiEe * G;
    const ii = rate * G;
    const ex = P.exempt[pension ? 'pension' : 'work'] * 12;
    const afterContrib = G - ui - ii;
    const exUsed = Math.min(ex, Math.max(0, afterContrib));
    const base = Math.max(0, afterContrib - ex);
    return { G, official, pension, rate, ui, ii, ex, exUsed, base, it: P.it * base };
  }

  // Monthly benefit for a household living on `net` a month: what is missing for living and housing costs.
  function benefits(net, couple, kids, rent) {
    const b = P.ben, list = b.housing[rent], n = (couple ? 2 : 1) + kids;
    const living = b.first + (couple ? b.adult : 0) + kids * b.child, housing = list[Math.min(n, 4) - 1] + Math.max(0, n - 4) * list[4];
    const allowance = b.allowance(kids);
    return { living, housing, net, allowance, total: Math.max(0, living + housing - net - allowance) };
  }

  // Help for a household without any pay isn't counted as something your job takes away.
  function benefitShare(net, s, env) {
    if (!s.pa || s.regime === 'minister' || s.size === 'pension') return { ben: 0, det: null, wo: null };
    const couple = s.household === 'joint', other = couple ? env.partner : 0;
    const det = benefits((net + other) / 12, couple, s.children, s.rent);
    const wo = other > 0 ? benefits(other / 12, couple, s.children, s.rent) : null;
    return { ben: 12 * (det.total - (wo ? wo.total : 0)), det, wo };
  }

  const flResult = (G, s, env, u, p) => {
    const parts = { er: 0, eru: 0, sf: p.sf, ee: 0, ii: p.ii, ir: p.ir, dt: p.dt || 0 };
    const own = G - parts.sf - parts.ii - parts.ir - parts.dt, help = benefitShare(own, s, env), net = own + help.ben, vatShare = s.vatRate / (100 + s.vatRate);
    return { G, cost: G, net, vatShare, help, regime: 'freelance', u: { m: G / 12, kind: s.fl, ...u }, parts: { ...parts, ben: -help.ben, vat: s.vat ? Math.max(0, net) * vatShare : 0 } };
  };

  function computeFreelance(G, s, env) {
    const pension = s.size === 'pension', rate = P.pillar[s.region] ?? .02, ex = P.exempt[pension ? 'pension' : 'work'] * 12;
    if (s.fl === 'ek') {
      const tax = P.ek.rate * G;
      return flResult(G, s, env, { rate, iiBase: G }, { sf: tax * 33 / 55, ir: tax * 22 / 55, ii: rate * G });
    }
    const own = s.fl === 'ou', per = 1 + P.soc;
    const pay = own ? Math.min(P.ou.pay * 12, G / per) : 0;
    const min = pension ? 0 : P.socMin * 12;
    const socBase = own ? pay : Math.min(G / P.soc, P.fieMax, Math.max(G / per, min));
    const sf = P.soc * socBase, profit = own ? Math.max(0, G - pay - sf) : 0;
    const income = G - sf - profit, iiBase = own ? pay : Math.min(income, P.fieMax), ii = rate * iiBase;
    const base = Math.max(0, income - ii - ex);
    return flResult(G, s, env, { rate, ii, iiBase, ex, exUsed: Math.min(ex, income - ii), base, socBase, pay, profit, min: P.soc * min },
      { sf, ii, ir: P.it * base, dt: P.ou.div * profit });
  }

  function compute(G, s, env) {
    if (s.regime === 'freelance') return computeFreelance(G, s, env);
    const u = person(G, s);
    u.m = G / s.factor;
    const socBase = u.official || u.pension ? G : Math.max(G, P.socMin * 12);
    const soc = P.soc * socBase;
    const uiEr = u.official ? 0 : P.uiEr * G;
    const own = G - u.ui - u.ii - u.it, help = benefitShare(own, s, env), net = own + help.ben;
    const vatShare = s.vatRate / (100 + s.vatRate);
    const vat = s.vat ? Math.max(0, net) * vatShare : 0;
    return { G, cost: G + soc + uiEr, net, u, socBase, vatShare, help, regime: u.official ? 'minister' : undefined,
      parts: { er: soc, eru: uiEr, sf: 0, ee: u.ui, ii: u.ii, ir: u.it, dt: 0, ben: -help.ben, vat } };
  }

  const COMP_KEYS = ['er', 'eru', 'sf', 'ee', 'ii', 'ir', 'dt', 'ben', 'vat'];
  const COMP_COLORS = { er: 'var(--k-er)', eru: 'var(--k-vm)', sf: 'var(--k-ee)', ee: 'var(--k-ee)', ii: 'var(--k-csg)', ir: 'var(--k-ir)', dt: 'var(--k-reg)', ben: 'var(--k-pa)', vat: 'var(--k-vat)' };
  const ROW_DEFS = [
    { key: 'full', color: 'var(--c-full)', set: ['er', 'eru', 'sf', 'ee', 'ii', 'ir', 'dt', 'ben', 'vat'], base: 'cost' },
    { key: 'work', color: 'var(--c-work)', set: ['er', 'eru', 'sf', 'ee', 'ii', 'ir', 'dt', 'ben'], base: 'cost' },
    { key: 'employee', color: 'var(--c-emp)', set: ['ee', 'ii', 'ir', 'ben'], base: 'G' },
  ];
  const BASE_TIP = { cost: 'cost', G: 'gross' };

  const FL_SRC = { ou: 'ouPay', fie: 'fiePens', ek: 'ek' };

  function tips(x) {
    const s = x.s;
    const row = (label, v) => `<tr><td>${label}</td><td>${eur(v)}</td></tr>`;
    const tot = (label, v) => `<tr class="t"><td>${label}</td><td>${eur(v)}</td></tr>`;
    const pc = v => vr(v * 100) + '%';
    const tipBuilders = {
      ministerRules: () => `<h4>${t('ministerOn')}</h4><p>${t('tip.ministerRules')}</p>${sources('govPay', 'ui')}`,
      factor12: () => `<h4>${t('tip.monthsPaid', 12)}</h4><p>${t('tip.f12')}</p>`,
      joint: () => `<h4>${t('tip.jointH')}</h4><p>${t('tip.joint')}</p>${sources('transfer')}`,
      reg: () => `<h4>${t('region')}</h4><p>${t('tip.reg')}</p>${sources('rates')}`,
      size: () => `<h4>${t('employerSize')}</h4><p>${t('tip.size')}</p>${sources('rates', 'ui', 'soc')}`,
      gross: r => `<h4>${t('bd.gross')}</h4><p>${r ? t('tip.grossCalc', eur(r.u.m), s.factor, eur(r.G)) : ''} ${t('tip.gross')}</p>`,
      cost: r => {
        if (!r) return `<h4>${t('tip.costH')}</h4><p>${t('tip.costShort')}</p>`;
        return `<h4>${t('bd.cost')}</h4><table>${row(t('bd.gross'), r.G)}${row(t('comp.er'), r.parts.er)}${row(t('comp.eru'), r.parts.eru)}${tot(t('tip.costH'), r.cost)}</table><p class="m">${t('tip.costM')}</p>`;
      },
      er: r => `<h4>${t('comp.er')}</h4><p>${t('tip.er')}</p>${r ? `<table>${r.socBase > r.G ? row(t('tip.socMin'), r.socBase) : ''}${tot(`33% × ${eur(r.socBase)}`, r.parts.er)}</table>` : ''}${sources('soc')}`,
      eru: r => `<h4>${t('comp.eru')}</h4><p>${t('tip.eru')}</p>${r ? `<table>${tot(`${pc(r.u.official ? 0 : P.uiEr)} × ${eur(r.G)}`, r.parts.eru)}</table>` : ''}${sources('ui')}`,
      ee: r => `<h4>${t('comp.ee')}</h4><p>${t('tip.ee')}</p>${r ? `<table>${tot(`${pc(r.u.ui ? P.uiEe : 0)} × ${eur(r.G)}`, r.u.ui)}</table>` : ''}${sources('ui')}`,
      ii: r => `<h4>${t('comp.ii')}</h4><p>${t('tip.ii')}</p>${r ? `<table>${tot(`${pc(r.u.rate)} × ${eur(r.G)}`, r.u.ii)}</table>` : ''}${sources('rates')}`,
      exempt: r => `<h4>${t('bd.exempt')}</h4><p>${t('tip.exempt')}</p>${r ? `<table>${row(t('tip.exemptYear'), r.u.ex)}${tot(t('tip.exemptUsed'), r.u.exUsed)}</table>` : ''}${sources('rates', 'changes')}`,
      taxable: r => `<h4>${t('bd.taxable')}</h4><p>${t('tip.taxable', r ? ` = <b>${eur(r.u.base)}</b>` : '')}</p>${sources('example')}`,
      ir: r => `<h4>${t('comp.ir')}</h4><p>${t('tip.ir')}</p>${r ? `<table>${row(t('bd.taxable'), r.u.base)}${tot(`22% × ${eur(r.u.base)}`, r.u.it)}</table>` : ''}${sources('rates', 'rate22')}`,
      paToggle: () => `<h4>${t('comp.ben')}</h4><p>${t('tip.paToggle')}</p>${sources('benLaw')}`,
      rent: () => `<h4>${t('rentLevel')}</h4><p>${t('tip.rent', eur(benefits(0, s.household === 'joint', s.children, s.rent).housing))}</p>${sources('benLaw', 'benTln')}`,
      ben: r => {
        const d = r && r.help.det, o = d && r.help.wo;
        return `<h4>${t('comp.ben')}</h4><p>${t('tip.ben')}</p>${d ? `<table>
          ${row(t('tip.benLiving'), d.living)}${row('+ ' + t('tip.benHousing'), d.housing)}
          ${row('− ' + t('tip.benCounted'), -d.net)}${d.allowance ? row('− ' + t('tip.benAllowance'), -d.allowance) : ''}
          ${tot(t('tip.benMonth'), d.total)}
          ${o && o.total ? row('− ' + t('tip.benWithout'), -o.total) : ''}
          ${tot(t('tip.benYear'), -r.parts.ben)}</table>` : ''}<p class="m">${t('tip.benM')}</p>${sources('benLaw', 'benAmount', 'benKids')}`;
      },
      vat: r => `<h4>${t('tip.vatH')}</h4>
        <p>${t('tip.vat1', vr(s.vatRate) + '%', eur(1000), eur(1000 + s.vatRate * 10), eur(s.vatRate * 10))}</p>
        <p>${t('tip.vat2', vr(s.vatRate), vr(100 + s.vatRate), pct(x.vatShare(), 2))}</p>
        ${r ? `<p>${t('tip.vat3', eur(r.net), pct(x.vatShare(), 2), eur(r.parts.vat))}</p>` : ''}
        <p class="m">${t('tip.vatM')}</p>${sources('rates')}`,
      net: r => `<h4>${t('bd.net')}</h4><p>${t('tip.net', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('yourNetPay')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? t('tip.yoursCalc', eur(r.net - r.parts.vat), pct((r.net - r.parts.vat) / r.cost)) : ''}</p>`,
    };
    const freelanceTips = {
      cost: () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`,
      gross: () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`,
      size: () => `<h4>${t('employerSize')}</h4><p>${t('f.tip.size', s.fl)}</p>${sources('rates', 'soc')}`,
      reg: () => `<h4>${t('region')}</h4><p>${t('f.tip.reg', s.fl)}</p>${sources('rates', FL_SRC[s.fl])}`,
      sf: r => `<h4>${t('comp.sf')}</h4><p>${t('f.tip.sf', s.fl, eur(P.socMin * 12 * P.soc), eur(P.soc * P.fieMax))}</p>${r ? `<table>${s.fl === 'ek' ? tot(`12% × ${eur(r.G)}`, r.parts.sf) : row(t(s.fl === 'ou' ? 'bd.ouPay' : 'tip.sfBase'), r.u.socBase) + tot(`33% × ${eur(r.u.socBase)}`, r.parts.sf)}</table>` : ''}${sources(...(s.fl === 'fie' ? ['fie', 'fieBase'] : s.fl === 'ek' ? ['ek'] : ['soc', 'ouPay']))}`,
      ii: r => `<h4>${t('comp.ii')}</h4><p>${t('f.tip.ii', s.fl)}</p>${r ? `<table>${tot(`${pc(r.u.rate)} × ${eur(r.u.iiBase)}`, r.parts.ii)}</table>` : ''}${sources(FL_SRC[s.fl])}`,
      exempt: r => `<h4>${t('bd.exempt')}</h4><p>${t('f.tip.exempt')}</p>${r && r.u.ex ? `<table>${row(t('tip.exemptYear'), r.u.ex)}${tot(t('tip.exemptUsed'), r.u.exUsed)}</table>` : ''}${sources('rates', 'changes')}`,
      taxable: r => `<h4>${t('f.bd.taxable')}</h4><p>${t('f.tip.taxable', s.fl)}${r ? ` <b>${eur(r.u.base || 0)}</b>` : ''}</p>${sources(FL_SRC[s.fl])}`,
      ir: r => `<h4>${t('comp.ir')}</h4><p>${t('f.tip.ir', s.fl)}</p>${r ? `<table>${s.fl === 'ek' ? tot(`8% × ${eur(r.G)}`, r.parts.ir) : row(t('f.bd.taxable'), r.u.base) + tot(`22% × ${eur(r.u.base)}`, r.parts.ir)}</table>` : ''}${sources(s.fl === 'ek' ? 'ek' : 'rates')}`,
      ouPay: () => `<h4>${t('bd.ouPay')}</h4><p>${t('f.tip.ouPay', eur(P.ou.pay))}</p>${sources('ouPay', 'wages')}`,
      profit: () => `<h4>${t('bd.profit')}</h4><p>${t('f.tip.profit')}</p>${sources('ouPay', 'div')}`,
      dt: r => `<h4>${t('comp.dt')}</h4><p>${t('f.tip.dt')}</p>${r ? `<table>${tot(`22% × ${eur(r.u.profit || 0)}`, r.parts.dt)}</table>` : ''}${sources('div')}`,
      net: r => `<h4>${t('f.yourNetSalary')}</h4><p>${t('f.tip.net', s.fl)}${r ? ` <b>${eur(r.net)}</b>` : ''}</p>`,
      yours: r => `<h4>${t('tip.yoursH')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? ` <b>${eur(r.net - r.parts.vat)}</b> (${pct((r.net - r.parts.vat) / r.cost)})` : ''}</p>`,
    };
    return { tipBuilders, ministerTips: {}, freelanceTips };
  }

  function breakdown(r) {
    const p = r.parts;
    const ben = Math.abs(p.ben) > .5 && { op: p.ben < 0 ? '+' : '−', k: 'ben', label: t(p.ben < 0 ? 'benReceived' : 'benLost'), v: Math.abs(p.ben), tax: p.ben };
    if (r.regime === 'freelance') {
      const u = r.u, own = u.kind === 'ou';
      return [
        { op: '', k: 'gross', label: t('f.basis.gross'), v: r.G },
        { op: '−', k: 'sf', label: t('comp.sf'), v: p.sf, tax: p.sf },
        own && { op: '', k: 'ouPay', label: t('bd.ouPay'), v: u.pay, cls: 'sub' },
        p.ii > 0 && { op: '−', k: 'ii', label: t('comp.ii'), v: p.ii, tax: p.ii },
        u.kind !== 'ek' && { op: '', k: 'exempt', label: t('bd.exempt'), v: u.exUsed, cls: 'sub' },
        u.kind !== 'ek' && { op: '', k: 'taxable', label: t('f.bd.taxable'), v: u.base, cls: 'sub' },
        { op: '−', k: 'ir', label: t('comp.ir'), v: p.ir, tax: p.ir },
        own && { op: '', k: 'profit', label: t('bd.profit'), v: u.profit, cls: 'sub' },
        own && { op: '−', k: 'dt', label: t('comp.dt'), v: p.dt, tax: p.dt },
        ben,
        { op: '=', k: 'net', label: t('f.yourNetSalary'), v: r.net, cls: 'tot' },
      ].filter(Boolean);
    }
    const L = [
      { op: '', k: 'gross', label: t(r.regime === 'minister' ? 'bd.minGross' : 'bd.gross'), v: r.G },
      { op: '+', k: 'er', label: t('comp.er'), v: p.er, tax: p.er, cls: 'sub' },
    ];
    if (p.eru > 0) L.push({ op: '+', k: 'eru', label: t('comp.eru'), v: p.eru, tax: p.eru, cls: 'sub' });
    L.push(
      { op: '=', k: 'cost', label: t('bd.cost'), v: r.cost, cls: 'tot' },
      { op: '', k: 'gross', label: t(r.regime === 'minister' ? 'bd.minGross' : 'bd.gross'), v: r.G },
    );
    if (p.ee > 0) L.push({ op: '−', k: 'ee', label: t('comp.ee'), v: p.ee, tax: p.ee });
    if (p.ii > 0) L.push({ op: '−', k: 'ii', label: t('comp.ii'), v: p.ii, tax: p.ii });
    L.push(
      { op: '', k: 'exempt', label: t('bd.exempt'), v: r.u.exUsed, cls: 'sub' },
      { op: '', k: 'taxable', label: t('bd.taxable'), v: r.u.base, cls: 'sub' },
      { op: '−', k: 'ir', label: t('comp.ir'), v: p.ir, tax: p.ir },
      ben,
      { op: '=', k: 'net', label: t('bd.net'), v: r.net, cls: 'tot' },
    );
    return L.filter(Boolean);
  }

  function zones(x) {
    const s = x.s, pension = s.size === 'pension', fl = s.regime === 'freelance' ? s.fl : '', pillar = P.pillar[s.region] ?? .02;
    const at = m => compute(m * x.months(), s, x.env()).help, end = at(.01).ben + (at(.01).wo || { total: 0 }).total > 0 ? x.firstMonthly(m => at(m).det.total <= 0) : 0;
    const topup = end > 150 && { k: 'topup', kind: 'trap', band: [.01, end], args: [s.household === 'joint' && s.partnerGross > 0, s.children] }, shown = m => m > end;
    if (fl === 'ek') return [topup];
    const k = 12 / x.months(), per = 1 + P.soc, ex = P.exempt[pension ? 'pension' : 'work'];
    const need = ex / (1 - pillar - (pension || fl ? 0 : P.uiEe));
    const free = !fl ? need : fl === 'fie' && !pension && need < P.socMin ? need + P.soc * P.socMin : need * per;
    const floor = P.socMin * (fl ? per : 1), cap = P.fieMax * per / 12, div = P.ou.pay * per;
    return [
      topup,
      !pension && fl !== 'ou' && shown(floor * k) && { k: 'floor', kind: 'step', band: [floor * k, floor * k], args: [eur(P.socMin), eur2(P.socMin * P.soc), fl] },
      shown(free * k) && { k: 'taxStart', kind: 'step', band: [free * k, free * k], args: [eur(ex)] },
      fl === 'ou' && shown(div) && { k: 'div', kind: 'relief', band: [div, div], args: [eur(P.ou.pay)] },
      fl === 'fie' && { k: 'cap', kind: 'relief', band: [cap, cap], args: [eur(P.soc * P.fieMax), pillar > 0] },
    ];
  }

  // Social benefits a month on 1 January 2027, for the compare page and the map: see `social` in add_country.md.
  const SOCIAL = {
    minIncome: { name: 'toimetulekutoetus', single: 231, couple: 415.8, couple2: 970.2, housing: 'separate', housingSingle: null, from: '2027-01', src: ['https://api.riigikogu.ee/api/files/8ec3df52-8023-4b86-80ba-8ee67baa702c/download', 'https://www.riigiteataja.ee/public-api/api/v1/akt/130122025029/blob-html', 'https://www.sm.ee/sites/default/files/documents/2025-12/Infop%C3%A4ev%20sotsiaalhoolekande%20seaduse%20muudatustest%20toimetulekutoetuse%20vaatest%209.12.2025.pdf', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'] },
    unemployment: { name: 'töötuskindlustushüvitis', rate: 60, base: 'gross', rateLater: 40, laterFrom: 4, min: 473, max: null, atMedian: 1093, months: 7, needMonths: 12, needWithin: 36, from: '2027-01', src: ['https://www.riigiteataja.ee/public-api/api/v1/akt/111122026007/blob-html', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'] },
    child: { name: 'lapsetoetus', one: 80, two: 160, tested: false, until: 19, from: '2027-01', src: ['https://www.riigiteataja.ee/public-api/api/v1/akt/111072026058/blob-html', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'] },
    leave: { motherWeeks: 14.3, motherPay: 100, fatherWeeks: 4.3, fatherPay: 100, sharedWeeks: 67.9, sharedPay: 100, from: '2027-01', src: ['https://sotsiaalkindlustusamet.ee/en/family-benefits-and-allowances/family-benefits-overview/child-and-family-benefits-rates', 'https://www.riigiteataja.ee/public-api/api/v1/akt/111072026058/blob-html', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'], fatherReserved: 4.3 },
    sick: { pay: 63, waitDays: 3, employerWeeks: 0.7, maxWeeks: 26, from: '2027-01', src: ['https://tervisekassa.ee/en/people/benefits-provided-health-insurance-fund/sickness-benefit', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'] },
    pension: { ageMen: 65.08, ageWomen: 65.08, floor: 414.1, minFull: null, from: '2027-01', src: ['https://sotsiaalkindlustusamet.ee/en/pension-and-benefits/pension-amount/pension-and-allowances-rates', 'https://news.err.ee/1609774161/estonia-s-retirement-age-to-rise-to-65-years-and-1-month-for-2027', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'] },
    health: { kind: 'insurance' },
    // No recent official source confirms these.
    unsure: ['unemployment.min'],
  };

  return {
    social: SOCIAL,
    GAPS: ['benSimple', 'benHousing', 'fieMax', 'ouPay', 'ouOut', 'ek', 'fie', 'next', 'polApr', 'pension', 'wages', 'check', 'notIncl'],
    P, SRC, REF_WAGES, POLITICIANS, ROW_DEFS, COMP_KEYS, COMP_COLORS, BASE_TIP,
    currency: 'EUR', nextStep: 100,
    regions: PILLARS, sizes: AGES, minRoles: MIN_ROLES, factors: [12], factorDigits: 0, vatStandard: 24,
    benefits: ['ben'], rents: RENTS,
    features: { pa: true },
    communes: false,
    local: null,
    state: { salary: 2000, factor: 12, minRole: 'pm', commune: '', region: 'p2', local: 0, vatRate: 24, size: 'work', pa: true, rent: 'mid' },
    urlFields: { pillar: ['region', 'str', PILLARS], age: ['size', 'str', AGES], benefits: ['pa', 'bool'], rent: ['rent', 'str', RENTS], role: ['minRole', 'str', MIN_ROLES] },
    minSalary: role => GOV[role],
    // The partner's yearly take-home pay.
    env: s => {
      const u = person(Math.max(0, Number(s.partnerGross) || 0), { ...s, regime: 'employee' });
      return { partner: u.G - u.ui - u.ii - u.it };
    },
    compute,
    own: (p, plain, env) => ({ net: compute(p.lo, { ...plain, regime: 'minister' }, env).net, allow: 0 }),
    segLabels: { ben: 'benLost' }, recvLabels: { ben: 'benReceived' },
    polNote: () => 'polNote.official',
    polTipNote: p => 'polTipNote.' + p.key,
    polSrc: () => t('src.govPay'),
    polNoteLink: 'govPay',
    refKeys: ['er', 'ee', 'ir', 'pension', 'fl', 'vat', 'minister', 'ben', 'notIncl'],
    tips, breakdown, zones,
    freelance: { kinds: ['ou', 'fie', 'ek'], keepSizes: true, max: { ek: P.ek.max }, taxKeys: ['dt'], src: { ou: ['ouPay', 'div', 'flCheck'], fie: ['fie', 'fiePens', 'flCheck'], ek: ['ek'] } },
  };
};
