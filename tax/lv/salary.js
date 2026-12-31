// Latvian salary rules for income year 2026. Loaded by ../index.html?country=lv.
window.TAX_COUNTRY = ({ t, eur, eur2, num, pct, int, vr, esc, link, sources }) => {
  const INF = Infinity;
  const MIN_ROLES = ['mp', 'minister', 'pm'];
  const KINDS = ['sdv', 'mun'];
  const RENTS = ['low', 'mid', 'high'];

  const P = {
    cap: 105300,
    low: .255, high: .33,
    brackets: [[105300, .255], [INF, .33]],
    extra: { rate: .03, from: 200000 },
    ntm: 6600,
    dep: 3000,
    ee: .105, er: .2359,
    // Self-employed: the full rate is due on the minimum wage only, the rest pays the pension rate.
    fl: { full: .3107, pens: .10, mun: .25, munMax: 50000 },
    // Above the cap the 34.09% becomes a 25% solidarity tax: the 9.09-point overpayment goes back to the employer.
    sn: { rate: .25, ee: .105, er: .145, iin: .10 },
    // Minimum income per month (first person, each other one), its multipliers for the housing benefit, and the home: m² and assumed cost per m².
    ben: { first: 187, more: 131, winter: 1.7, winterKids: 2, summer: 1.3, m2: 32, m2More: 18, cost: { low: 4, mid: 6.4, high: 9 } },
  };
  const MIN_WAGE = 780;

  // Monthly gross: minimum wage 2026, CSP full-time median and mean for Q3 2026.
  const REF_WAGES = [
    { key: 'min', m: MIN_WAGE, year: 2026, color: '--w-min' },
    { key: 'med', m: 1561, year: 2026, color: '--w-med' },
    { key: 'avg', m: 1926, year: 2026, color: '--w-avg' },
  ];

  // Pay law: base salary 1,237.06 in 2026 × 7.00, 6.20 and 3.50, rounded to whole euros.
  const ROLE = { pm: { m: 8659 }, minister: { m: 7670 }, mp: { m: 4330 } };
  const DOC_PAY = 'https://likumi.lv/ta/id/202273-valsts-un-pasvaldibu-instituciju-amatpersonu-un-darbinieku-atlidzibas-likums';
  const POLITICIANS = [
    { kind: 'stat', key: 'pm', icon: '⭐', regime: 'pm', lo: ROLE.pm.m * 12, hi: ROLE.pm.m * 12, url: DOC_PAY },
    { kind: 'stat', key: 'minister', icon: '💼', regime: 'minister', lo: ROLE.minister.m * 12, hi: ROLE.minister.m * 12, url: DOC_PAY },
    { kind: 'stat', key: 'mp', icon: '🏛️', regime: 'mp', lo: ROLE.mp.m * 12, hi: ROLE.mp.m * 12, url: DOC_PAY },
    { kind: 'gov', name: 'Edgars Rinkēvičs', role: 'president', lo: ROLE.pm.m * 12, hi: ROLE.pm.m * 12, url: DOC_PAY },
  ];

  const SRC = {
    iin: 'https://likumi.lv/ta/id/56880-par-iedzivotaju-ienakuma-nodokli',
    apply: 'https://likumi.lv/ta/id/218825-likuma-par-iedzivotaju-ienakuma-nodokli-normu-piemerosanas-kartiba',
    vsaoi: 'https://likumi.lv/ta/id/45466-par-valsts-socialo-apdrosinasanu',
    fm: 'https://www.fm.gov.lv/en/changes-taxation-and-finances-2026',
    snLaw: 'https://likumi.lv/ta/id/278636-solidaritates-nodokla-likums',
    self: 'https://lvportals.lv/e-konsultacijas/37771-ka-pasnodarbinatajam-jamaksa-nodokli-2026-gada-2025',
    mun: 'https://likumi.lv/ta/id/215302-mikrouznemumu-nodokla-likums',
    vatLaw: 'https://likumi.lv/ta/id/253451-pievienotas-vertibas-nodokla-likums',
    wages: 'https://lvportals.lv/dienaskartiba/397874-videjais-atalgojums-pirms-nodoklu-nomaksas-1926-eiro-2026',
    benLaw: 'https://likumi.lv/ta/id/68488-socialo-pakalpojumu-un-socialas-palidzibas-likums',
    benRules: 'https://likumi.lv/ta/id/319717',
    benExamples: 'https://lvportals.lv/skaidrojumi/395187-ari-saja-apkures-sezona-pieaugs-majokla-pabalsta-apmers-2026',
    benSavings: 'https://lvportals.lv/dienaskartiba/387825-svariga-informacija-par-majokla-pabalsta-pieskirsanas-nosacijumiem-riga-2026',
    polPay: DOC_PAY,
    polBase: 'https://lvportals.lv/dienaskartiba/398517-saeima-atbalsta-atlidzibas-iesaldesanu-valsts-un-pasvaldibu-sektora-2026',
  };

  const employee = G => {
    const vsa = P.ee * Math.min(G, P.cap), sn = P.sn.ee * Math.max(0, G - P.cap);
    return { G, vsa, sn, ins: vsa + sn, own: G - vsa - sn };
  };
  // Below the minimum wage the employer owes the whole 34.09% on the gap, unless a child under 3 is in the household.
  const employerSide = (G, exempt) => {
    const vsa = P.er * Math.min(G, P.cap), sn = P.sn.er * Math.max(0, G - P.cap);
    const min = exempt || !G ? 0 : (P.er + P.ee) * Math.max(0, MIN_WAGE * 12 - G);
    return { vsa, sn, min, er: vsa + sn + min };
  };
  const freelancer = G => {
    const base = MIN_WAGE * 12, reached = G >= base - .001;
    const full = reached ? P.fl.full * base : 0, pensBase = Math.min(G, P.cap) - (reached ? base : 0);
    const pens = P.fl.pens * pensBase, sn = P.sn.rate * Math.max(0, G - P.cap), ins = full + pens + sn;
    return { G, base, full, pensBase, pens, sn, ins, own: G - ins };
  };

  // Annual tax of one person with `deps` dependants claimed. The 33% band starts at the cap on income before
  // deductions; those come off the 25.5% part first (Regulation 899, point 96.8).
  function personTax(u, deps) {
    if (u.mun) return { G: u.G, ntm: 0, deps: 0, depUsed: 0, T: 0, low: 0, high: 0, extra: 0, snCredit: 0, raw: 0, tax: 0 };
    const G = u.G, ntm = Math.min(P.ntm, u.own), depUsed = Math.min(deps * P.dep, u.own - ntm);
    const T = Math.max(0, u.own - ntm - depUsed);
    const high = Math.min(T, Math.max(0, G - P.cap)), low = T - high;
    const extra = P.extra.rate * Math.max(0, G - P.extra.from);
    const snCredit = P.sn.iin * Math.max(0, G - P.cap);
    const raw = P.low * low + P.high * high + extra;
    return { G, ntm, deps, depUsed, T, low, high, extra, snCredit, raw, tax: raw - snCredit };
  }

  // A couple puts each child on whichever parent saves the household the most. With a child under 3,
  // a partner who doesn't work counts as one more dependant.
  function householdTax(mine, partner, kids, baby) {
    if (!partner) {
      const me = personTax(mine, kids), me0 = personTax(mine, 0);
      return { me, them: null, total: me.tax, pre: me0.tax, kidsMine: kids, spouse: 0 };
    }
    const pre = personTax(mine, 0).tax + personTax(partner, 0).tax;
    const forMe = baby && !partner.G && mine.G ? 1 : 0, forThem = baby && !mine.G && partner.G ? 1 : 0;
    let best = null;
    for (let c = 0; c <= kids; c++) {
      const me = personTax(mine, c + forMe), them = personTax(partner, kids - c + forThem);
      const sum = me.tax + them.tax;
      if (!best || sum < best.total - 1e-9) best = { me, them, total: sum, pre, kidsMine: c, spouse: forMe };
    }
    return best;
  }

  const none = employee(0);

  // Your share = the household with your pay minus the household without it.
  function incomeTaxes(u, s, env) {
    const couple = s.household === 'joint', pu = couple ? env.partner : null;
    const baby = s.children > 0 && s.under3 > 0;
    const hh = householdTax(u, pu, s.children, baby);
    const wo = couple ? householdTax(none, pu, s.children, baby) : null;
    const preWo = wo ? wo.pre : 0, totWo = wo ? wo.total : 0;
    const ir = hh.pre - preWo;
    const kids = (hh.total - hh.pre) - (totWo - preWo);
    return { hh, wo, ir, kids };
  }

  // Monthly help for a household living on `net` a month. The housing benefit has a higher limit from November to April.
  function benefits(net, couple, kids, rent) {
    const b = P.ben, n = (couple ? 2 : 1) + kids, floor = b.first + b.more * (n - 1);
    const housing = Math.round(b.cost[rent] * (b.m2 + b.m2More * (n - 1)) / 10) * 10;
    const gmi = Math.max(0, floor - net), income = net + gmi;
    const help = k => Math.min(housing, Math.max(0, floor * k + housing - income));
    const winter = help(kids ? b.winterKids : b.winter), summer = help(b.summer);
    return { floor, housing, net, gmi, winter, summer, total: gmi + (winter + summer) / 2 };
  }

  // Help for a household without any pay isn't counted as something your job takes away.
  function benefitShare(own, s, env, tax) {
    if (!s.pa || s.regime === 'minister') return { ben: 0, benDet: null, benWo: null };
    const couple = s.household === 'joint', pu = couple ? env.partner : null, due = net => benefits(net / 12, couple, s.children, s.rent);
    const benDet = due(own + (pu ? pu.own : 0) - tax.hh.total);
    const benWo = pu && pu.G > 0 ? due(pu.own - tax.wo.total) : null;
    return { ben: 12 * (benDet.total - (benWo ? benWo.total : 0)), benDet, benWo };
  }

  function computeFreelance(G, s, env) {
    const mun = s.fl === 'mun', flat = P.fl.mun * G;
    const u = mun ? { G, mun: true, ins: 0, own: 0 } : freelancer(G);
    u.m = G / 12;
    const tax = incomeTaxes(u, s, env);
    Object.assign(tax, benefitShare(mun ? G - flat : u.own, s, env, tax));
    const net = G - (mun ? flat : 0) - u.ins - tax.ir - tax.kids + tax.ben;
    const vatShare = s.vatRate / (100 + s.vatRate);
    return { G, cost: G, net, u, tax, vatShare, regime: 'freelance',
      parts: { er: 0, ee: 0, sf: u.ins, mun: mun ? flat : 0, ir: tax.ir, kids: tax.kids, ben: -tax.ben, vat: s.vat ? Math.max(0, net) * vatShare : 0 } };
  }

  function compute(G, s, env) {
    if (s.regime === 'freelance') return computeFreelance(G, s, env);
    const u = employee(G);
    u.m = G / s.factor;
    const tax = incomeTaxes(u, s, env);
    const emp = employerSide(G, s.children > 0 && s.under3 > 0);
    Object.assign(tax, benefitShare(u.own, s, env, tax));
    const net = G - u.ins - tax.ir - tax.kids + tax.ben;
    const vatShare = s.vatRate / (100 + s.vatRate);
    const vat = s.vat ? Math.max(0, net) * vatShare : 0;
    return { G, cost: G + emp.er, net, u, tax, emp, vatShare, regime: s.regime === 'minister' ? 'minister' : undefined,
      parts: { er: emp.er, ee: u.ins, sf: 0, mun: 0, ir: tax.ir, kids: tax.kids, ben: -tax.ben, vat } };
  }

  const COMP_KEYS = ['er', 'ee', 'sf', 'mun', 'ir', 'kids', 'ben', 'vat'];
  const COMP_COLORS = { er: 'var(--k-er)', ee: 'var(--k-ee)', sf: 'var(--k-ee)', mun: 'var(--k-csg)', ir: 'var(--k-ir)', kids: 'var(--k-com)', ben: 'var(--k-pa)', vat: 'var(--k-vat)' };
  const ROW_DEFS = [
    { key: 'full', color: 'var(--c-full)', set: ['er', 'ee', 'sf', 'mun', 'ir', 'kids', 'ben', 'vat'], base: 'cost' },
    { key: 'work', color: 'var(--c-work)', set: ['er', 'ee', 'sf', 'mun', 'ir', 'kids', 'ben'], base: 'cost' },
    { key: 'employee', color: 'var(--c-emp)', set: ['ee', 'ir', 'kids', 'ben'], base: 'G' },
  ];
  const BASE_TIP = { cost: 'cost', G: 'gross' };

  function tips(x) {
    const s = x.s;
    const row = (label, v) => `<tr><td>${label}</td><td>${eur(v)}</td></tr>`;
    const tot = (label, v) => `<tr class="t"><td>${label}</td><td>${eur(v)}</td></tr>`;
    const capped = G => Math.min(G, P.cap), over = G => Math.max(0, G - P.cap);
    const irTable = (p, label) => `${label ? `<tr><td colspan="2"><b>${label}</b></td></tr>` : ''}
      ${row(`${pct(P.low, 1)} × ${eur(p.low)}`, P.low * p.low)}
      ${p.high > 0 ? row(`${pct(P.high, 0)} × ${eur(p.high)}`, P.high * p.high) : ''}
      ${p.extra > 0 ? row(t('tip.irExtra'), p.extra) : ''}
      ${p.snCredit > 0 ? row('− ' + t('bd.snCredit'), -p.snCredit) : ''}
      ${tot(t('tip.irPre'), p.raw - p.snCredit)}`;
    const ministerTips = {
      gross: () => `<h4>${t('bd.minGross')}</h4><p>${t('tip.minGross')}</p>${sources('polPay', 'polBase')}`,
      cost: () => `<h4>${t('bd.stateCost')}</h4><p>${t('tip.stateCost')}</p>`,
    };
    const tipBuilders = {
      ministerRules: () => `<h4>${t('ministerOn')}</h4><p>${t('tip.ministerRules')}</p>${sources('polPay', 'polBase')}`,
      factor12: () => `<h4>${t('tip.monthsPaid', 12)}</h4><p>${t('tip.f12')}</p>`,
      joint: () => `<h4>${t('tip.jointH')}</h4><p>${t('tip.joint')}</p>${sources('iin')}`,
      gross: r => `<h4>${t('bd.gross')}</h4><p>${r ? t('tip.grossCalc', eur2(r.u.m), s.factor, eur(r.G)) : ''} ${t('tip.gross')}</p>`,
      cost: r => {
        if (!r) return `<h4>${t('tip.costH')}</h4><p>${t('tip.costShort')}</p>`;
        return `<h4>${t('bd.cost')}</h4><table>${row(t('bd.gross'), r.G)}${row(t('comp.er'), r.parts.er)}${tot(t('tip.costH'), r.cost)}</table><p class="m">${t('tip.costM')}</p>`;
      },
      er: r => `<h4>${t('comp.er')}</h4><p>${t('tip.er', eur(P.cap))}</p>${r ? `<table>
          ${row(`${t('bd.erVsa')} ${pct(P.er, 2)} × ${eur(capped(r.G))}`, r.emp.vsa)}
          ${r.emp.min > 0 ? row(t('bd.erMin'), r.emp.min) : ''}
          ${r.emp.sn > 0 ? row(`${t('bd.erSn')} ${pct(P.sn.er, 1)} × ${eur(over(r.G))}`, r.emp.sn) : ''}
          ${tot(`${t('total')} ${pct(r.parts.er / r.G, 2)}`, r.parts.er)}</table>` : ''}${sources('vsaoi', 'snLaw')}`,
      erVsa: () => `<h4>${t('bd.erVsa')}</h4><p>${t('tip.erVsa', eur(P.cap))}</p>${sources('vsaoi')}`,
      erMin: () => `<h4>${t('bd.erMin')}</h4><p>${t('tip.erMin', eur(MIN_WAGE), pct(P.er + P.ee, 2))}</p>${sources('vsaoi')}`,
      erSn: () => `<h4>${t('bd.erSn')}</h4><p>${t('tip.sn', eur(P.cap))}</p>${sources('snLaw')}`,
      ee: r => `<h4>${t('comp.ee')}</h4><p>${t('tip.ee', eur(P.cap))}</p>${r ? `<table>
          ${row(`${t('bd.eeVsa')} ${pct(P.ee, 1)} × ${eur(capped(r.G))}`, r.u.vsa)}
          ${r.u.sn > 0 ? row(`${t('bd.eeSn')} ${pct(P.sn.ee, 1)} × ${eur(over(r.G))}`, r.u.sn) : ''}
          ${tot(t('youPay'), r.u.ins)}</table>` : ''}${sources('vsaoi', 'snLaw')}`,
      eeVsa: () => `<h4>${t('bd.eeVsa')}</h4><p>${t('tip.eeVsa', eur(P.cap))}</p>${sources('vsaoi')}`,
      eeSn: () => `<h4>${t('bd.eeSn')}</h4><p>${t('tip.sn', eur(P.cap))}</p>${sources('snLaw')}`,
      taxable: () => `<h4>${t('bd.taxable')}</h4><p>${t('tip.taxable')}</p>${sources('iin')}`,
      ntm: () => `<h4>${t('bd.ntm')}</h4><p>${t('tip.ntm', eur(P.ntm / 12), eur(P.ntm))}</p>${sources('iin', 'fm')}`,
      deps: () => `<h4>${t('bd.deps')}</h4><p>${t('tip.deps', eur(P.dep / 12))}</p>${sources('iin')}`,
      snCredit: () => `<h4>${t('bd.snCredit')}</h4><p>${t('tip.snCredit', eur(P.cap))}</p>${sources('iin', 'snLaw')}`,
      ir: r => {
        if (!r) return `<h4>${t('comp.ir')}</h4><p>${t('tip.irShort', eur(P.cap), eur(P.extra.from))}</p>${sources('iin', 'apply')}`;
        const h = r.tax.hh;
        return `<h4>${t('comp.ir')}</h4><p class="m">${t('tip.irM', eur(P.cap))}</p><table>
          ${irTable(personTax(r.u, 0), h.them ? t('tip.irYou') : '')}
          ${h.them ? irTable(personTax(x.env().partner, 0), t('tip.irPartner')) : ''}
          ${h.them ? `${tot(t('tip.irHousehold'), h.pre)}${row('− ' + t('tip.irWithout'), -r.tax.wo.pre)}${tot(t('tip.irYours'), r.parts.ir)}` : ''}
          </table>${sources('iin', 'apply')}`;
      },
      kids: r => {
        const h = r && r.tax.hh;
        return `<h4>${t('comp.kids')}</h4><p>${t('tip.kids', eur(P.dep / 12), eur(P.dep))}</p>${h && s.children ? `<table>
          ${row(t('tip.kidsAll', s.children), s.children * P.dep)}
          ${h.spouse ? row(t('tip.kidsSpouse'), P.dep) : ''}
          ${h.them ? row(t('tip.kidsMine'), (h.kidsMine + h.spouse) * P.dep) : ''}
          ${row(t('tip.kidsUsedMe'), h.me.depUsed)}
          ${h.them ? row(t('tip.kidsUsedThem'), h.them.depUsed) : ''}
          ${tot(t('tip.irYours'), -r.parts.kids)}</table>
          ${h.me.depUsed + (h.them ? h.them.depUsed : 0) < (s.children + h.spouse) * P.dep - .5 ? `<p class="m">${t('tip.kidsLostNote')}</p>` : ''}` : ''}${sources('iin')}`;
      },
      paToggle: () => `<h4>${t('comp.ben')}</h4><p>${t('tip.paToggle')}</p>${sources('benLaw', 'benSavings')}`,
      rent: () => `<h4>${t('rentLevel')}</h4><p>${t('tip.rent', eur(benefits(0, s.household === 'joint', s.children, s.rent).housing))}</p>${sources('benRules')}`,
      ben: r => {
        const d = r && r.tax.benDet, o = d && r.tax.benWo;
        return `<h4>${t('comp.ben')}</h4><p>${t('tip.ben')}</p>${d ? `<table>
          ${row(t('tip.benCounted'), d.net)}
          ${d.gmi > .5 ? row(t('tip.benGmi'), d.gmi) : ''}
          ${row(t('tip.benWinter'), d.winter)}${row(t('tip.benSummer'), d.summer)}
          ${tot(t('tip.benMonth'), d.total)}
          ${o && o.total ? row('− ' + t('tip.benWithout'), -o.total) : ''}
          ${tot(t('tip.benYear'), -r.parts.ben)}</table>` : ''}<p class="m">${t('tip.benM')}</p>${sources('benLaw', 'benRules', 'benExamples')}`;
      },
      vat: r => `<h4>${t('tip.vatH')}</h4>
        <p>${t('tip.vat1', vr(s.vatRate) + '%', eur(100), eur(100 + s.vatRate, 2), eur(s.vatRate, 2))}</p>
        <p>${t('tip.vat2', vr(s.vatRate), vr(100 + s.vatRate), pct(x.vatShare(), 2))}</p>
        ${r ? `<p>${t('tip.vat3', eur(r.net), pct(x.vatShare(), 2), eur(r.parts.vat))}</p>` : ''}
        <p class="m">${t('tip.vatM')}</p>${sources('vatLaw')}`,
      net: r => `<h4>${t('bd.net')}</h4><p>${t('tip.net', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('yourNetPay')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? t('tip.yoursCalc', eur(r.net - r.parts.vat), pct((r.net - r.parts.vat) / r.cost)) : ''}</p>`,
    };
    const freelanceTips = {
      cost: () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`,
      gross: () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`,
      sf: r => `<h4>${t('comp.sf')}</h4><p>${t('tip.sf', eur(MIN_WAGE), pct(P.fl.full, 2), pct(P.fl.pens, 0))}</p>${r ? `<table>
          ${r.u.full > 0 ? row(`${pct(P.fl.full, 2)} × ${eur(r.u.base)}`, r.u.full) : ''}
          ${row(`${pct(P.fl.pens, 0)} × ${eur(r.u.pensBase)}`, r.u.pens)}
          ${r.u.sn > 0 ? row(`${t('bd.eeSn')} ${pct(P.sn.rate, 0)} × ${eur(over(r.G))}`, r.u.sn) : ''}
          ${tot(t('youPay'), r.u.ins)}</table>` : ''}${sources('vsaoi', 'self')}`,
      sfFull: () => `<h4>${t('bd.sfFull')}</h4><p>${t('tip.sfFull', eur(MIN_WAGE), pct(P.fl.full, 2))}</p>${sources('vsaoi', 'self')}`,
      sfPens: () => `<h4>${t('bd.sfPens')}</h4><p>${t('tip.sfPens', eur(MIN_WAGE), pct(P.fl.pens, 0))}</p>${sources('vsaoi', 'self')}`,
      eeSn: () => `<h4>${t('bd.eeSn')}</h4><p>${t('tip.sfSn', eur(P.cap), pct(P.sn.rate, 0))}</p>${sources('snLaw', 'iin')}`,
      mun: r => `<h4>${t('comp.mun')}</h4><p>${t('tip.mun', eur(P.fl.munMax))}</p>${r ? `<table>${tot(`${pct(P.fl.mun, 0)} × ${eur(r.G)}`, r.parts.mun)}</table>` : ''}${sources('mun')}`,
      taxable: () => `<h4>${t('bd.taxable')}</h4><p>${t('tip.flTaxable')}</p>${sources('iin')}`,
      ntm: () => `<h4>${t('bd.ntm')}</h4><p>${t('tip.flNtm', eur(P.ntm / 12), eur(P.ntm))}</p>${sources('iin', 'fm')}`,
      net: r => `<h4>${t('f.yourNetSalary')}</h4><p>${t('tip.flNet', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
      yours: r => `<h4>${t('tip.yoursH')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? ` <b>${eur(r.net - r.parts.vat)}</b> (${pct((r.net - r.parts.vat) / r.cost)})` : ''}</p>`,
    };
    return { tipBuilders, ministerTips, freelanceTips };
  }

  function breakdown(r) {
    const p = r.parts, ben = Math.abs(p.ben) > .5 ? [{ op: p.ben < 0 ? '+' : '−', k: 'ben', label: t(p.ben < 0 ? 'benReceived' : 'benLost'), v: Math.abs(p.ben), tax: p.ben }] : [], min = r.regime === 'minister', fl = r.regime === 'freelance', me = r.tax.hh.me;
    const L = [];
    if (fl) {
      L.push({ op: '', k: 'gross', label: t('f.basis.gross'), v: r.G });
      if (r.u.mun) return [...L, { op: '−', k: 'mun', label: t('comp.mun'), v: p.mun, tax: p.mun }, ...ben, { op: '=', k: 'net', label: t('f.yourNetSalary'), v: r.net, cls: 'tot' }];
      if (r.u.full > 0) L.push({ op: '−', k: 'sfFull', label: t('bd.sfFull'), v: r.u.full, tax: r.u.full });
      L.push({ op: '−', k: 'sfPens', label: t('bd.sfPens'), v: r.u.pens, tax: r.u.pens });
    } else {
      L.push(
        { op: '', k: 'gross', label: t(min ? 'bd.minGross' : 'bd.gross'), v: r.G },
        { op: '+', k: 'erVsa', label: t('bd.erVsa'), v: r.emp.vsa, tax: r.emp.vsa, cls: 'sub' },
      );
      if (r.emp.min > .5) L.push({ op: '+', k: 'erMin', label: t('bd.erMin'), v: r.emp.min, tax: r.emp.min, cls: 'sub' });
      if (r.emp.sn > 0) L.push({ op: '+', k: 'erSn', label: t('bd.erSn'), v: r.emp.sn, tax: r.emp.sn, cls: 'sub' });
      L.push(
        { op: '=', k: 'cost', label: t(min ? 'bd.stateCost' : 'bd.cost'), v: r.cost, cls: 'tot' },
        { op: '', k: 'gross', label: t(min ? 'bd.minGross' : 'bd.gross'), v: r.G },
        { op: '−', k: 'eeVsa', label: t('bd.eeVsa'), v: r.u.vsa, tax: r.u.vsa },
      );
    }
    if (r.u.sn > 0) L.push({ op: '−', k: 'eeSn', label: t('bd.eeSn'), v: r.u.sn, tax: r.u.sn });
    L.push({ op: '', k: 'ntm', label: t('bd.ntm'), v: me.ntm, cls: 'sub' });
    if (me.depUsed > .5) L.push({ op: '', k: 'deps', label: t('bd.deps'), v: me.depUsed, cls: 'sub' });
    L.push({ op: '', k: 'taxable', label: t('bd.taxable'), v: me.T, cls: 'sub' });
    if (me.snCredit > 0) L.push({ op: '', k: 'snCredit', label: t('bd.snCredit'), v: me.snCredit, cls: 'sub' });
    L.push({ op: p.ir < 0 ? '+' : '−', k: 'ir', label: t('comp.ir'), v: Math.abs(p.ir), tax: p.ir });
    if (Math.abs(p.kids) > .5) L.push({ op: p.kids < 0 ? '+' : '−', k: 'kids', label: t(p.kids < 0 ? 'kidsReceived' : 'kidsLost'), v: Math.abs(p.kids), tax: p.kids });
    L.push(...ben, { op: '=', k: 'net', label: t(fl ? 'f.yourNetSalary' : 'bd.net'), v: r.net, cls: 'tot' });
    return L;
  }

  function zones(x) {
    const s = x.s, fl = s.regime === 'freelance', yr = x.months(), env = x.env(), min = MIN_WAGE * 12 / yr;
    const got = m => compute(m * yr, s, env).tax.benDet, eats = s.pa && !(got(.01).total <= 0);
    const from = eats && x.firstMonthly(m => got(m).summer < got(m).housing), end = eats && x.firstMonthly(m => got(m).total <= 0);
    const winterStart = eats && x.firstMonthly(m => got(m).winter < got(m).housing), summerEnd = eats && x.firstMonthly(m => got(m).summer <= 0), poor = eats && x.firstMonthly(m => got(m).gmi <= 0);
    const hidden = m => eats && ((m >= from && m <= end) || m <= poor);
    const show = m => m > 50 && m < end - 50 ? x.fmtM(m, 10) : '';
    const flDrop = fl && compute(min * yr - 1, s, env).net - compute(min * yr, s, env).net;
    const help = [
      eats && poor > 300 && from > poor + 1 && { k: 'gmi', kind: 'trap', band: [.01, poor], args: [eur(got(.01).floor)] },
      eats && end > 300 && { k: 'housing', kind: 'trap', band: [from > poor + 1 ? from : .01, end], args: [show(winterStart), show(summerEnd), winterStart < summerEnd, s.household === 'joint' && s.partnerGross > 0] },
    ];
    if (fl && s.fl === 'mun') return help;
    const taxed = m => { const p = compute(m * yr, s, env).parts; return p.ir + p.kids > 1; };
    const point = (k, kind, m, ...args) => m != null && { k, kind, band: [m, m], args };
    // A freelancer's tax can start below the minimum wage, then the full contributions wipe it out for a few euros.
    const early = fl ? x.firstMonthly(taxed, 0, min - 1) : null, start = early ?? x.firstMonthly(taxed, fl ? min : 0);
    return [
      ...help,
      !hidden(start) && point('taxStart', 'step', start, eur(P.ntm / 12), eur(P.dep / 12), s.children > 0, pct(P.low, 1)),
      fl ? flDrop > 120 && point('flMin', 'cliff', min, eur(MIN_WAGE), pct(P.fl.pens, 0), pct(P.fl.full, 2), eur((P.fl.full - P.fl.pens) * MIN_WAGE), early != null)
        : !hidden(min) && !(s.children > 0 && s.under3 > 0) && point('floor', 'step', min, eur(MIN_WAGE), pct(P.er + P.ee, 2)),
      point(fl ? 'flCap' : 'cap', fl ? 'step' : 'relief', P.cap / yr, eur(P.cap), pct(P.low, 1), pct(P.high, 0)),
      point('extra', 'step', P.extra.from / yr, eur(P.extra.from), pct(P.extra.rate, 0)),
    ];
  }

  // Social benefits a month on 1 January 2027, for the compare page and the map: see `social` in add_country.md.
  const SOCIAL = {
    minIncome: { name: 'garantētais minimālais ienākums (GMI)', single: 207, couple: 352, couple2: 642, housing: 'separate', housingSingle: null, from: '2027-01', src: ['https://lvportals.lv/dienaskartiba/398546-izmainas-socialaja-joma-2027-gada-2026', 'https://lvportals.lv/skaidrojumi/395187-ari-saja-apkures-sezona-pieaugs-majokla-pabalsta-apmers-2026', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'] },
    unemployment: { name: 'bezdarbnieka pabalsts', rate: 50, base: 'gross', rateLater: 37.5, laterFrom: 3, min: null, max: 4388, atMedian: 780.5, months: 8, needMonths: 12, needWithin: 16, from: '2026-01', src: ['https://www.vsaa.gov.lv/lv/pakalpojumi/bezdarbnieka-pabalsts', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'] },
    child: { name: 'ģimenes valsts pabalsts', one: 25, two: 100, tested: false, until: 16, from: '2027-01', src: ['https://www.vsaa.gov.lv/lv/pakalpojumi/gimenes-valsts-pabalsts', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'] },
    leave: { motherWeeks: 18, motherPay: 80, fatherWeeks: 2, fatherPay: 80, sharedWeeks: 48, sharedPay: 60, from: '2026-01', src: ['https://www.vsaa.gov.lv/lv/pakalpojumi/maternitates-pabalsts', 'https://www.vsaa.gov.lv/lv/pakalpojumi/paternitates-pabalsts', 'https://www.vsaa.gov.lv/lv/pakalpojumi/vecaku-pabalsts', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'], fatherReserved: 10.7 },
    sick: { pay: 77, waitDays: 1, employerWeeks: 1.3, maxWeeks: 26, from: '2026-01', src: ['https://www.vsaa.gov.lv/lv/pakalpojumi/slimibas-pabalsts', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'] },
    pension: { ageMen: 65, ageWomen: 65, floor: 207, minFull: 377.6, from: '2027-01', src: ['https://lvportals.lv/skaidrojumi/398562-2027-gada-pieaugs-minimalas-pensijas-valsts-sociala-nodrosinajuma-pabalsti-un-atlidzibas-2026', 'https://www.vsaa.gov.lv/lv/pakalpojumi/vecuma-pensija', 'https://www.vsaa.gov.lv/lv/media/7490/download?attachment', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'] },
    health: { kind: 'tax' },
    // No recent official source confirms these.
    unsure: ['unemployment.max', 'leave.sharedWeeks'],
  };

  return {
    social: SOCIAL,
    benParts: r => { const f = d => d && { gmi: d.gmi, home: (d.winter + d.summer) / 2 }; return { ben: r.tax && r.tax.benDet && [f(r.tax.benDet), f(r.tax.benWo), 12, { gmi: t('tip.benGmi'), home: t('benName.home') }] }; },
    GAPS: ['benSimple', 'benSeason', 'benCosts', 'benOut', 'next27', 'snBase', 'flSn', 'band33', 'sn', 'flExpenses', 'flBase', 'mun', 'patent', 'erMin', 'spouse', 'wages', 'mpExtra', 'notIncl'],
    P, SRC, REF_WAGES, POLITICIANS, ROW_DEFS, COMP_KEYS, COMP_COLORS, BASE_TIP,
    currency: 'EUR', nextStep: 100,
    regions: [], sizes: [], minRoles: MIN_ROLES, factors: [12], factorDigits: 0, vatStandard: 21,
    benefits: ['ben'], rents: RENTS,
    features: { under3: true, pa: true },
    freelance: { kinds: KINDS, max: { mun: P.fl.munMax }, src: { sdv: ['self', 'vsaoi', 'iin'], mun: ['mun', 'vatLaw'] } },
    communes: false,
    local: null,
    state: { salary: 1900, factor: 12, minRole: 'minister', under3: 0, commune: '', region: '', local: 0, vatRate: 21, size: '', pa: true, rent: 'mid' },
    urlFields: { under3: ['under3', 'num'], benefits: ['pa', 'bool'], rent: ['rent', 'str', RENTS], role: ['minRole', 'str', MIN_ROLES] },
    minSalary: role => ROLE[role].m * 12,
    env: s => ({ partner: employee(Math.max(0, Number(s.partnerGross) || 0)) }),
    compute,
    own: (p, plain, env) => ({ net: compute(p.lo, { ...plain, regime: 'minister' }, env).net, allow: 0 }),
    segLabels: { kids: 'kidsLost', ben: 'benLost' }, recvLabels: { kids: 'kidsReceived', ben: 'benReceived' },
    polNote: p => 'polNote.' + p.regime,
    polTipNote: p => 'polTipNote.' + p.role,
    polSrc: p => t('src.pol.' + (p.role || p.key)),
    polNoteLink: 'polPay',
    refKeys: ['er', 'ee', 'freelance', 'ir', 'kids', 'vat', 'minister', 'ben', 'notIncl'],
    tips, breakdown, zones,
  };
};
