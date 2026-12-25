// Romanian salary rules for income year 2026, at the rates in force since 1 July 2026. Loaded by ../index.html?country=ro.
window.TAX_COUNTRY = ({ t, eur, eur2, num, pct, int, vr, esc, link, sources }) => {
  const INF = Infinity;
  const REGIONS = ['o26', 'u26'];
  const MIN_ROLES = ['mp', 'min', 'pm', 'pres'];

  const MIN_WAGE = 4325;
  const P = {
    cas: .25, cass: .10, cam: .0225, ir: .10,
    // Untaxed part of a full-time minimum wage (OUG 89/2025, art. III): 200 lei since July, while gross stays at or under 4,600.
    untaxed: 200, untaxedCeil: 4600,
    // Deducere personală, % of the minimum wage by number of dependants (0..4+), 0.5 point less per 50 lei above it.
    ded: [.20, .25, .30, .35, .45], dedSpan: 2000, dedStep: 50, dedCut: .005,
    u26: .15, school: 100, depMax: .20,
    brackets: [[INF, .10]],
    // Self-employed thresholds count in minimum wages of 1 January.
    fl: { wage: 4050, cassMin: 6, casLow: 12, casHigh: 24, cassMax: 72, divSteps: [6, 12, 24] },
    // Company: 1% micro tax up to 100,000 € at the BNR rate of 31 December 2025, else 16% on profit.
    srl: { micro: .01, profit: .16, div: .16, max: 100000 * 5.0985 },
  };

  const REF_WAGES = [
    { key: 'min', m: MIN_WAGE, year: 2026, color: '--w-min' },
    { key: 'avg', m: 9594, year: 2026, color: '--w-avg' },
  ];

  // Law 153/2017, annex IX: 12, 11.5, 10.5 and 9 × 2,080 lei, frozen since 2019.
  const MONTHLY = { pres: 24960, pm: 23920, min: 21840, mp: 18720 };
  const GOV = Object.fromEntries(Object.entries(MONTHLY).map(([k, v]) => [k, v * 12]));
  const DOC_LAW = 'https://legislatie.just.ro/Public/DetaliiDocument/227317';
  const DOC_PAY = 'https://www.cotidianul.ro/politicienii-vor-incasa-si-cu-30-in-plus-pe-noua-lege-a-salarizarii-cum-arata-lefurile-demnitarilor-pe-formula-de-crestere-etapizata/';
  const POLITICIANS = [
    { kind: 'stat', key: 'pres', icon: '⭐', lo: GOV.pres, hi: GOV.pres, url: DOC_LAW },
    { kind: 'stat', key: 'pm', icon: '🏛️', lo: GOV.pm, hi: GOV.pm, url: DOC_LAW },
    { kind: 'stat', key: 'min', icon: '💼', lo: GOV.min, hi: GOV.min, url: DOC_LAW },
    { kind: 'stat', key: 'mp', icon: '📎', lo: GOV.mp, hi: GOV.mp, url: DOC_LAW },
  ];

  const SRC = {
    cf: 'https://static.anaf.ro/static/10/Anaf/legislatie/Cod_fiscal_norme_2023.htm',
    untaxed: 'https://static.anaf.ro/static/10/Anaf/legislatie/OUG_89_2025.pdf',
    minWage: 'https://permisdeantreprenor.ro/salariul-minim-2026-4325-lei-1-iulie/',
    ins: 'https://www.economica.net/?p=1003974',
    vat: 'https://static.anaf.ro/static/10/Anaf/legislatie/Cod_fiscal_norme_2023.htm',
    pfa: 'https://www.contzilla.ro/plafoane-cas-si-cass-la-pfa-in-2026/',
    micro: 'https://www.contzilla.ro/cursul-de-schimb-si-calculul-unor-plafoane-2026/',
    flCompare: 'https://www.contzilla.ro/antreprenor-vs-angajat-in-2026-care-este-povara-fiscala/',
    govPay: DOC_LAW,
    payNews: DOC_PAY,
  };

  const dedPct = (m, deps) => {
    const base = P.ded[Math.min(deps, 4)];
    if (m <= MIN_WAGE) return base;
    if (m > MIN_WAGE + P.dedSpan) return 0;
    return Math.max(0, base - P.dedCut * Math.ceil((m - MIN_WAGE) / P.dedStep));
  };

  // One person's month. o: { deps, u26, school }.
  function month(m, o) {
    if (m <= 0) return { m: 0, deps: o.deps, untaxed: 0, base: 0, cas: 0, cass: 0, ded: 0, dedBase: 0, dedU26: 0, dedSchool: 0, taxable: 0, ir: 0, cam: 0, topUp: 0 };
    // Pay under the minimum wage is part-time, and part-timers don't get the untaxed amount.
    const untaxed = m >= MIN_WAGE && m <= P.untaxedCeil ? P.untaxed : 0;
    const base = m - untaxed;
    const cas = P.cas * base, cass = P.cass * base;
    // Contributions can't fall below those on a full minimum wage; the employer pays the gap.
    const floor = MIN_WAGE - P.untaxed;
    const topUp = base < floor ? (P.cas + P.cass) * (floor - base) : 0;
    const dedBase = dedPct(m, o.deps) * MIN_WAGE;
    const dedU26 = o.u26 && m <= MIN_WAGE + P.dedSpan ? P.u26 * MIN_WAGE : 0;
    const dedSchool = P.school * (o.school || 0);
    const room = Math.max(0, base - cas - cass);
    const ded = Math.min(room, dedBase + dedU26 + dedSchool);
    const taxable = room - ded;
    return { m, deps: o.deps, untaxed, base, cas, cass, ded, dedBase, dedU26, dedSchool, taxable, ir: P.ir * taxable, cam: P.cam * base, topUp };
  }

  const isDep = m => m <= P.depMax * MIN_WAGE;

  // Household income tax for a month; the 100 lei per child at school goes to whichever parent it saves more.
  // inc: all of my monthly income, which decides if my spouse can count me as supported.
  function household(mMe, mPartner, kids, u26, couple, inc = mMe) {
    if (!couple) return { me: month(mMe, { deps: kids, u26, school: kids }), partner: null };
    const dMe = kids + (isDep(mPartner) ? 1 : 0), dP = kids + (isDep(inc) ? 1 : 0);
    const a = { me: month(mMe, { deps: dMe, u26, school: kids }), partner: month(mPartner, { deps: dP, school: 0 }) };
    const b = { me: month(mMe, { deps: dMe, u26, school: 0 }), partner: month(mPartner, { deps: dP, school: kids }) };
    return a.me.ir + a.partner.ir <= b.me.ir + b.partner.ir ? a : b;
  }

  const partnerExtra = (h, s, mp) => s.household === 'joint' ? h.partner.ir - household(0, mp, s.children, false, true).partner.ir : 0;

  function freelance(G, u, x, s) {
    const own = u.er + u.cit + u.cas + u.cass + u.ir + u.div, net = G - own - x.irP, vatShare = s.vatRate / (100 + s.vatRate);
    return { G, cost: G, net, payNet: G - own, u: { m: G / 12, ...u }, k: 12, irMe: u.ir, irP: x.irP, vatShare, regime: 'freelance',
      parts: { er: u.er, cit: u.cit, cas: u.cas, cass: u.cass, ir: u.ir + x.irP, div: u.div, vat: s.vat ? Math.max(0, net) * vatShare : 0 } };
  }

  // PFA: CAS on a flat 12 or 24 minimum wages, CASS on income between 6 and 72 of them. The CASS top-up to 6 isn't deductible.
  function computePfa(G, s, env) {
    const F = P.fl, w = F.wage, mp = s.household === 'joint' ? env.partnerM : 0;
    const casBase = G >= F.casHigh * w ? F.casHigh * w : G >= F.casLow * w ? F.casLow * w : 0;
    const cas = P.cas * casBase, cassBase = Math.min(G, F.cassMax * w), cassDed = P.cass * cassBase;
    const taxable = Math.max(0, G - cas - cassDed), ir = P.ir * taxable;
    const topUp = Math.min(Math.max(0, P.cass * F.cassMin * w - cassDed), G - cas - cassDed - ir);
    const h = household(0, mp, s.children, false, s.household === 'joint', G / 12);
    return freelance(G, { er: 0, cit: 0, div: 0, cas, casBase, cass: cassDed + topUp, cassBase, topUp, taxable, ir }, { irP: partnerExtra(h, s, mp) * 12 }, s);
  }

  const divCassBase = paid => Math.max(0, ...P.fl.divSteps.map(n => n * P.fl.wage).filter(v => paid >= v));

  // One-person SRL: the owner is its minimum-wage employee (1% micro tax), or there is no employee (16% profit tax). Best of the two.
  function computeSrl(G, s, env) {
    const couple = s.household === 'joint', mp = couple ? env.partnerM : 0, u26 = s.region === 'u26';
    const run = micro => {
      const h = household(micro ? MIN_WAGE : 0, mp, s.children, u26, couple, G / 12), w = h.me;
      const wage = w.m * 12, er = w.cam * 12, cit = (micro ? P.srl.micro : P.srl.profit) * G, profit = G - cit - wage - er;
      if (profit < 0) return null;
      const div = P.srl.div * profit, divBase = divCassBase(profit - div), divCass = P.cass * divBase, wCass = w.cass * 12;
      return freelance(G, { micro, wage, untaxed: w.untaxed * 12, wBase: w.base * 12, er, cit, profit, div, divBase, divCass, wCass, cas: w.cas * 12, cass: wCass + divCass,
        ded: w.ded * 12, taxable: w.taxable * 12, ir: w.ir * 12 }, { irP: partnerExtra(h, s, mp) * 12 }, s);
    };
    const a = run(true), b = run(false);
    return a && a.net >= b.net ? a : b;
  }

  function compute(G, s, env) {
    if (s.regime === 'freelance') return (s.fl === 'srl' ? computeSrl : computePfa)(G, s, env);
    const m = G / s.factor;
    const couple = s.household === 'joint';
    const mp = couple ? env.partnerM : 0;
    const u26 = s.region === 'u26';
    const h = household(m, mp, s.children, u26, couple);
    const u = h.me;
    u.G = G;
    const irPartner = partnerExtra(h, s, mp);
    const k = s.factor;
    const er = (u.cam + u.topUp) * k, cas = u.cas * k, cass = u.cass * k, irMe = u.ir * k, irP = irPartner * k;
    const ir = irMe + irP;
    const net = G - cas - cass - irMe;
    const hhNet = net - irP;
    const vatShare = s.vatRate / (100 + s.vatRate);
    const vat = s.vat ? Math.max(0, hhNet) * vatShare : 0;
    return { G, cost: G + er, net: hhNet, payNet: net, u, k, irMe, irP, er, vatShare,
      parts: { er, cit: 0, cas, cass, ir, div: 0, vat } };
  }

  const COMP_KEYS = ['er', 'cit', 'cas', 'cass', 'ir', 'div', 'vat'];
  const COMP_COLORS = { er: 'var(--k-er)', cit: 'var(--k-reg)', cas: 'var(--k-ee)', cass: 'var(--k-csg)', ir: 'var(--k-ir)', div: 'var(--k-vm)', vat: 'var(--k-vat)' };
  const ROW_DEFS = [
    { key: 'full', color: 'var(--c-full)', set: ['er', 'cit', 'cas', 'cass', 'ir', 'div', 'vat'], base: 'cost' },
    { key: 'work', color: 'var(--c-work)', set: ['er', 'cit', 'cas', 'cass', 'ir', 'div'], base: 'cost' },
    { key: 'employee', color: 'var(--c-emp)', set: ['cas', 'cass', 'ir'], base: 'G' },
  ];
  const BASE_TIP = { cost: 'cost', G: 'gross' };

  function tips(x) {
    const s = x.s;
    const row = (label, v) => `<tr><td>${label}</td><td>${eur(v)}</td></tr>`;
    const tot = (label, v) => `<tr class="t"><td>${label}</td><td>${eur(v)}</td></tr>`;
    const tipBuilders = {
      ministerRules: () => `<h4>${t('ministerOn')}</h4><p>${t('tip.ministerRules')}</p>${sources('govPay', 'payNews')}`,
      factor12: () => `<h4>${t('tip.monthsPaid', 12)}</h4><p>${t('tip.f12')}</p>`,
      joint: () => `<h4>${t('tip.jointH')}</h4><p>${t('tip.joint', eur(P.depMax * MIN_WAGE))}</p>${sources('cf')}`,
      reg: () => `<h4>${t('region')}</h4><p>${t('tip.reg', eur(P.u26 * MIN_WAGE), eur(MIN_WAGE + P.dedSpan))}</p>${sources('cf')}`,
      gross: r => `<h4>${t('bd.gross')}</h4><p>${r ? t('tip.grossCalc', eur(r.u.m), s.factor, eur(r.G)) : ''} ${t('tip.gross')}</p>`,
      cost: r => {
        if (!r) return `<h4>${t('tip.costH')}</h4><p>${t('tip.costShort')}</p>`;
        return `<h4>${t('bd.cost')}</h4><table>${row(t('bd.gross'), r.G)}${row(t('comp.er'), r.parts.er)}${tot(t('tip.costH'), r.cost)}</table><p class="m">${t('tip.costM')}</p>`;
      },
      er: r => `<h4>${t('comp.er')}</h4><p>${t('tip.er')}</p>${r ? `<table>${row(`2.25% × ${eur(r.u.base * r.k)}`, r.u.cam * r.k)}${r.u.topUp ? row(t('tip.topUp'), r.u.topUp * r.k) : ''}${tot(t('comp.er'), r.er)}</table>` : ''}${sources('cf')}`,
      untaxed: r => `<h4>${t('bd.untaxed')}</h4><p>${t('tip.untaxed', eur(P.untaxed), eur(MIN_WAGE), eur(P.untaxedCeil))}</p>${r ? `<p>−${eur(r.u.untaxed * r.k)}</p>` : ''}${sources('untaxed')}`,
      cas: r => `<h4>${t('comp.cas')}</h4><p>${t('tip.cas')}</p>${r ? `<table>${tot(`25% × ${eur(r.u.base * r.k)}`, r.parts.cas)}</table>` : ''}${sources('cf')}`,
      cass: r => `<h4>${t('comp.cass')}</h4><p>${t('tip.cass')}</p>${r ? `<table>${tot(`10% × ${eur(r.u.base * r.k)}`, r.parts.cass)}</table>` : ''}${sources('cf')}`,
      ded: r => {
        const u = r && r.u;
        return `<h4>${t('bd.ded')}</h4><p>${t('tip.ded', eur(MIN_WAGE), eur(MIN_WAGE + P.dedSpan))}</p>${u ? `<table>
          ${row(t('tip.dedBase', pct(dedPct(u.m, u.deps), 1)), u.dedBase * r.k)}
          ${u.dedU26 ? row(t('tip.dedU26'), u.dedU26 * r.k) : ''}
          ${u.dedSchool ? row(t('tip.dedSchool'), u.dedSchool * r.k) : ''}
          ${tot(t('tip.dedUsed'), u.ded * r.k)}</table>` : ''}<p class="m">${t('tip.dedM')}</p>${sources('cf')}`;
      },
      taxable: r => `<h4>${t('bd.taxableRo')}</h4><p>${t('tip.taxable', r ? ` = <b>${eur(r.u.taxable * r.k)}</b>` : '')}</p>`,
      ir: r => `<h4>${t('comp.ir')}</h4><p>${t('tip.ir')}</p>${r ? `<table>${row(t('bd.taxableRo'), r.u.taxable * r.k)}${row(`10% × ${eur(r.u.taxable * r.k)}`, r.irMe)}${r.irP ? row(t('tip.irPartner'), r.irP) : ''}${tot(t('comp.ir'), r.parts.ir)}</table>` : ''}${sources('cf')}`,
      irP: r => `<h4>${t('bd.irPartner')}</h4><p>${t('tip.irPartnerLong', eur(P.depMax * MIN_WAGE))}</p>${r ? `<p>${eur(r.irP)}</p>` : ''}`,
      vat: r => `<h4>${t('tip.vatH')}</h4>
        <p>${t('tip.vat1', vr(s.vatRate) + '%', eur(1000), eur(1000 + s.vatRate * 10), eur(s.vatRate * 10))}</p>
        <p>${t('tip.vat2', vr(s.vatRate), vr(100 + s.vatRate), pct(x.vatShare(), 2))}</p>
        ${r ? `<p>${t('tip.vat3', eur(r.net), pct(x.vatShare(), 2), eur(r.parts.vat))}</p>` : ''}
        <p class="m">${t('tip.vatM')}</p>${sources('vat')}`,
      net: r => `<h4>${t('bd.net')}</h4><p>${t('tip.net', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('yourNetPay')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? t('tip.yoursCalc', eur(r.net - r.parts.vat), pct((r.net - r.parts.vat) / r.cost)) : ''}</p>`,
    };
    const w = P.fl.wage, head = (k, body) => `<h4>${t(k)}</h4><p>${body}</p>`;
    const freelanceTips = {
      cost: () => head('f.basis.gross', t('f.basisTip.gross')),
      gross: () => head('f.basis.gross', t('f.basisTip.gross')),
      reg: () => head('region', t('f.tip.reg')) + sources('cf'),
      cas: r => !r || !r.u.wage && r.u.casBase == null ? head('comp.cas', t('f.tip.casNone')) : r.u.casBase == null
        ? head('comp.cas', t('f.tip.casSrl')) + `<table>${tot(`25% × ${eur(r.u.wBase)}`, r.u.cas)}</table>` + sources('cf')
        : head('comp.cas', t('f.tip.casPfa', eur(P.fl.casLow * w), eur(P.fl.casHigh * w))) + `<table>${tot(`25% × ${eur(r.u.casBase)}`, r.u.cas)}</table>` + sources('pfa', 'cf'),
      cass: r => !r ? head('comp.cass', t('f.tip.cassShort')) : r.u.divCass == null
        ? head('comp.cass', t('f.tip.cassPfa', eur(P.cass * P.fl.cassMin * w), eur(P.fl.cassMax * w))) + `<table>${row(`10% × ${eur(r.u.cassBase)}`, r.u.cass - r.u.topUp)}${r.u.topUp > .5 ? row(t('f.tip.cassTopUp'), r.u.topUp) : ''}${tot(t('comp.cass'), r.u.cass)}</table>` + sources('pfa', 'cf')
        : head('comp.cass', t('f.tip.cassSrl')) + `<table>${r.u.wage ? row(`10% × ${eur(r.u.wBase)}`, r.u.wCass) : ''}${row(t('bd.cassDiv'), r.u.divCass)}${tot(t('comp.cass'), r.u.cass)}</table>` + sources('cf'),
      cassDiv: r => head('bd.cassDiv', t('f.tip.cassDiv', ...P.fl.divSteps.map(n => eur(n * w)), ...P.fl.divSteps.map(n => eur(P.cass * n * w)))) + (r && r.u.profit != null ? `<table>${row(t('f.tip.divPaid'), r.u.profit - r.u.div)}${tot(t('bd.cassDiv'), r.u.divCass)}</table>` : '') + sources('cf'),
      er: r => head('comp.er', t('f.tip.er')) + (r ? `<table>${tot(`2.25% × ${eur(r.u.wBase || 0)}`, r.parts.er)}</table>` : '') + sources('cf'),
      cit: r => head('comp.cit', t('f.tip.cit', eur(P.srl.max))) + (r ? `<table>${tot(`${r.u.micro ? '1%' : '16%'} × ${eur(r.G)}`, r.parts.cit)}</table>` : '') + sources('cf', 'micro'),
      wage: r => head('bd.wage', t('f.tip.wage', eur(MIN_WAGE))) + (r ? `<p>${eur(MIN_WAGE)} × 12 = <b>${eur(r.u.wage || 0)}</b></p>` : '') + sources('cf'),
      profit: () => head('bd.profit', t('f.tip.profit')),
      div: r => head('comp.div', t('f.tip.div')) + (r ? `<table>${tot(`16% × ${eur(r.u.profit || 0)}`, r.parts.div)}</table>` : '') + sources('cf'),
      taxable: r => head('bd.taxableRo', t(r && r.u.wage ? 'f.tip.taxableSrl' : 'f.tip.taxablePfa')),
      ir: r => head('comp.ir', t(s.fl === 'srl' ? 'f.tip.irSrl' : 'f.tip.irPfa')) + (r ? `<table>${row(`10% × ${eur(r.u.taxable)}`, r.irMe)}${r.irP ? row(t('tip.irPartner'), r.irP) : ''}${tot(t('comp.ir'), r.parts.ir)}</table>` : '') + sources('cf'),
      net: r => head('f.yourNetSalary', t('f.tip.net', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')),
      yours: r => `<h4>${t(s.vat ? 'tip.yoursH' : 'f.yourNetPay')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? ` <b>${eur(r.net - r.parts.vat)}</b> (${pct((r.net - r.parts.vat) / r.cost)})` : ''}</p>`,
    };
    return { tipBuilders, ministerTips: {}, freelanceTips };
  }

  function breakdown(r) {
    const p = r.parts, u = r.u, k = r.k;
    if (r.regime === 'freelance') {
      const F = [{ op: '', k: 'gross', label: t('f.basis.gross'), v: r.G }];
      if (u.profit != null) {
        F.push({ op: '−', k: 'cit', label: t('comp.cit'), v: p.cit, tax: p.cit });
        if (u.wage) F.push(
          { op: '', k: 'wage', label: t('bd.wage'), v: u.wage, cls: 'sub' },
          { op: '−', k: 'er', label: t('comp.er'), v: p.er, tax: p.er },
          { op: '−', k: 'cas', label: t('comp.cas'), v: p.cas, tax: p.cas },
          { op: '−', k: 'cass', label: t('comp.cass'), v: u.wCass, tax: u.wCass },
          { op: '−', k: 'ir', label: t('comp.ir'), v: r.irMe, tax: r.irMe });
        F.push({ op: '', k: 'profit', label: t('bd.profit'), v: u.profit, cls: 'sub' }, { op: '−', k: 'div', label: t('comp.div'), v: p.div, tax: p.div });
        if (u.divCass) F.push({ op: '−', k: 'cassDiv', label: t('bd.cassDiv'), v: u.divCass, tax: u.divCass });
      } else F.push(
        { op: '−', k: 'cas', label: t('comp.cas'), v: p.cas, tax: p.cas },
        { op: '−', k: 'cass', label: t('comp.cass'), v: p.cass, tax: p.cass },
        { op: '', k: 'taxable', label: t('bd.taxableRo'), v: u.taxable, cls: 'sub' },
        { op: '−', k: 'ir', label: t('comp.ir'), v: r.irMe, tax: r.irMe });
      if (Math.abs(r.irP) > .5) F.push({ op: '−', k: 'irP', label: t('bd.irPartner'), v: r.irP, tax: r.irP });
      F.push({ op: '=', k: 'net', label: t('f.yourNetSalary'), v: r.net, cls: 'tot' });
      return F;
    }
    const L = [
      { op: '', k: 'gross', label: t('bd.gross'), v: r.G },
      { op: '+', k: 'er', label: t('comp.er'), v: p.er, tax: p.er, cls: 'sub' },
      { op: '=', k: 'cost', label: t('bd.cost'), v: r.cost, cls: 'tot' },
      { op: '', k: 'gross', label: t('bd.gross'), v: r.G },
    ];
    if (u.untaxed > 0) L.push({ op: '', k: 'untaxed', label: t('bd.untaxed'), v: u.untaxed * k, cls: 'sub' });
    L.push(
      { op: '−', k: 'cas', label: t('comp.cas'), v: p.cas, tax: p.cas },
      { op: '−', k: 'cass', label: t('comp.cass'), v: p.cass, tax: p.cass },
    );
    if (u.ded > 0) L.push({ op: '', k: 'ded', label: t('bd.ded'), v: u.ded * k, cls: 'sub' });
    L.push(
      { op: '', k: 'taxable', label: t('bd.taxableRo'), v: u.taxable * k, cls: 'sub' },
      { op: '−', k: 'ir', label: t('comp.ir'), v: r.irMe, tax: r.irMe },
    );
    if (Math.abs(r.irP) > .5) L.push({ op: '−', k: 'irP', label: t('bd.irPartner'), v: r.irP, tax: r.irP });
    L.push({ op: '=', k: 'net', label: t('bd.net'), v: r.net, cls: 'tot' });
    return L;
  }

  function zones(x) {
    const s = x.s, env = x.env(), at = m => compute(m * 12, s, env), k = 12 / x.months();
    if (s.regime === 'freelance' && s.fl === 'srl') {
      // Every point where the setup or the health contribution on dividends changes.
      const mark = m => { const u = at(m).u; return u.divBase + (u.micro ? .5 : 0); };
      const out = [], end = P.srl.max / 12;
      for (let lo = 100; lo < end; lo += 100) {
        const m1 = Math.min(end, lo + 100), a = mark(lo);
        if (mark(m1) === a) continue;
        let l = lo, h = m1;
        for (let i = 0; i < 30; i++) { const mid = (l + h) / 2; if (mark(mid) === a) l = mid; else h = mid; }
        const u = at(h).u, was = at(l).u;
        out.push(u.micro !== was.micro ? { k: 'hire', kind: 'relief', band: [h, h], args: [eur(MIN_WAGE)] }
          : { k: 'divStep' + (P.fl.divSteps.findIndex(n => n * P.fl.wage === u.divBase) + (u.micro ? 1 : 0)), kind: 'cliff', band: [h, h], args: [eur(u.divBase), eur(was.divCass), eur(u.divCass), u.micro] });
      }
      return out;
    }
    if (s.regime === 'freelance') {
      const F = P.fl, w = F.wage, m = n => n * w / 12;
      return [
        { k: 'cassMin', kind: 'step', band: [m(F.cassMin), m(F.cassMin)], args: [eur(P.cass * F.cassMin * w), eur(F.cassMin * w)] },
        { k: 'cas1', kind: 'cliff', band: [m(F.casLow), m(F.casLow)], args: [eur(F.casLow * w), eur(P.cas * F.casLow * w)] },
        { k: 'cas2', kind: 'cliff', band: [m(F.casHigh), m(F.casHigh)], args: [eur(F.casHigh * w), eur(P.cas * F.casLow * w), eur(P.cas * F.casHigh * w)] },
        { k: 'cassMax', kind: 'relief', band: [m(F.cassMax), m(F.cassMax)], args: [eur(F.cassMax * w), eur(P.cass * F.cassMax * w)] },
      ];
    }
    // The deduction taper, the untaxed 200 lei and the part-time floor all sit around the minimum wage.
    const u26 = s.region === 'u26', deps = s.children + (s.household === 'joint' && isDep(env.partnerM) ? 1 : 0), top = MIN_WAGE + P.dedSpan, floor = MIN_WAGE - P.untaxed;
    const start = x.firstMonthly(m => at(m).irMe > .5, 1, MIN_WAGE - 1), dep = P.depMax * MIN_WAGE;
    const end = month(top, { deps, u26, school: 0 }), low = P.ir * (end.dedBase + end.dedU26);
    return [
      s.household === 'joint' && at(dep + 1).irP > 12 && { k: 'spouse', kind: 'cliff', band: [dep * k, dep * k] },
      start && { k: 'taxStart', kind: 'step', band: [start * k, start * k], args: [s.children > 0 || deps > 0 || u26] },
      { k: 'floor', kind: 'step', band: [floor * k, floor * k], args: [eur(floor), eur(MIN_WAGE), eur(P.untaxed)] },
      { k: 'taper', kind: 'trap', band: [MIN_WAGE * k, top * k], args: [eur(MIN_WAGE), pct(P.ir * P.dedCut * MIN_WAGE / P.dedStep, 1), low > 1] },
      { k: 'untaxed', kind: 'cliff', band: [P.untaxedCeil * k, P.untaxedCeil * k], args: [eur(P.untaxed), eur((at(P.untaxedCeil).net - at(P.untaxedCeil + 1).net) / 12)] },
      low > 1 && { k: 'dedEnd', kind: 'cliff', band: [top * k, top * k], args: [eur(low)] },
    ];
  }

  return {
    GAPS: ['halfYear', 'next', 'untaxed', 'polPay', 'draft', 'wages', 'school', 'pfa', 'srlSetup', 'srlLimit', 'srlOut', 'notIncl'],
    P, SRC, REF_WAGES, POLITICIANS, ROW_DEFS, COMP_KEYS, COMP_COLORS, BASE_TIP,
    currency: 'RON', nextStep: 500,
    regions: REGIONS, sizes: [], minRoles: MIN_ROLES, factors: [12], factorDigits: 0, vatStandard: 21,
    features: {},
    communes: false,
    local: null,
    state: { salary: 6000, factor: 12, minRole: 'pm', commune: '', region: 'o26', local: 0, vatRate: 21, size: 'all' },
    urlFields: { age: ['region', 'str', REGIONS], role: ['minRole', 'str', MIN_ROLES] },
    minSalary: role => GOV[role],
    env: s => ({ partnerM: Math.max(0, Number(s.partnerGross) || 0) / 12 }),
    compute,
    own: (p, plain, env) => ({ net: compute(p.lo, plain, env).net, allow: 0 }),
    polNote: () => 'polNote.stat',
    polTipNote: p => 'polTipNote.' + p.key,
    polSrc: p => t('src.pol.' + p.key),
    polNoteLink: 'govPay',
    refKeys: ['er', 'ee', 'untaxed', 'ded', 'ir', 'pfa', 'srl', 'vat', 'minister', 'notIncl'],
    tips, breakdown, zones,
    freelance: { kinds: ['pfa', 'srl'], max: { srl: P.srl.max }, taxKeys: ['cit', 'div'], noCommune: ['pfa'], src: { pfa: ['pfa', 'cf'], srl: ['cf', 'micro', 'flCompare'] } },
  };
};
