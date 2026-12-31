// Bulgarian salary rules for income year 2026. Loaded by ../index.html?country=bg.
window.TAX_COUNTRY = ({ t, eur, eur2, num, pct, int, vr, esc, link, sources }) => {
  const SIZES = ['z04', 'z07', 'z11'];
  const TZPB = { z04: .004, z07: .007, z11: .011 };
  const MIN_ROLES = ['min', 'dpm', 'pm'];

  // Employee born after 1959: pension, sickness and maternity, unemployment, second pillar (UPF), health.
  const EE = { pen: .0658, sick: .014, unemp: .004, upf: .022, health: .032 };
  const ER = { pen: .0822, sick: .021, unemp: .006, upf: .028, health: .048 };
  const sum = o => Object.values(o).reduce((a, b) => a + b, 0);
  // Self-employed: no unemployment cover; sickness and maternity is a choice.
  const SELF = { pen: .148, upf: .05, health: .08 }, SELF_SICK = { ...SELF, sick: .035 };
  const SELF_FUNDS = { basic: SELF, sick: SELF_SICK };
  const P = {
    tax: .10, ee: sum(EE), er: sum(ER), flat: .25,
    self: Object.fromEntries(Object.entries(SELF_FUNDS).map(([k, o]) => [k, sum(o)])),
    // Lowest monthly income a self-employed person is insured on: 1,077 lev until July, 620.20 € from August.
    floors: [[7, 550.66], [5, 620.20]],
    // Monthly ceiling: 4,130 lev until July, 2,300 € from August (2026 DOO budget act).
    caps: [[7, 2111.64], [5, 2300]],
    // Child relief, a yearly tax-base reduction: 6,000 / 12,000 / 18,000 lev.
    kids: [0, 3067.75, 6135.50, 9203.25],
    // Monthly child benefit for the whole family by number of children, on gross income per person; limits since 1 August.
    child: { amount: [0, 25.57, 56.25, 84.37, 89.48], more: 10.23, full: 415, part: 466, cut: .8 },
    // Social aid tops income up to a share of the base for each person; heating aid is all or nothing at a higher limit.
    aid: { base: 117.19, single: 1.65, partner: 1, lone: 1.2, child: 1 },
    heat: { single: 1.85, partner: 1.72, lone: 1.8, child: 1.3, month: 64.39, months: 5 },
    brackets: [[Infinity, .10]],
  };
  const capYear = P.caps.reduce((a, [n, c]) => a + n * c, 0);
  const floorYear = P.floors.reduce((a, [n, c]) => a + n * c, 0);
  const MIN_WAGE = 620.20;

  const REF_WAGES = [
    { key: 'min', m: MIN_WAGE, year: 2026, color: '--w-min' },
    { key: 'avg', m: 1438, year: 2026, color: '--w-avg' },
  ];

  // Monthly base pay since the June 2026 freeze: MP = 3 × March 2026 public-sector average.
  const MP = 4236;
  const MONTHLY = { pm: 6566, dpm: 6142.20, min: 5719, mp: MP, pres: 8472 };
  const GOV = Object.fromEntries(Object.entries(MONTHLY).map(([k, v]) => [k, v * 12]));
  const DOC_GOV = 'https://fakti.bg/razsledvania/1055350-osnovnata-zaplata-na-deputatite-mina-4-200-na-ministrite-okolo-5-719-a-vicepremierite-6-200';
  const DOC_MP = 'https://www.novinite.com/articles/239074/Bulgarian+MPs+Freeze+Salaries+at+%E2%82%AC4,236+After+Automatic+Indexation+is+Scrapped';
  const POLITICIANS = [
    { kind: 'stat', key: 'pres', icon: '🏛️', lo: GOV.pres, hi: GOV.pres, url: DOC_GOV },
    { kind: 'stat', key: 'pm', icon: '⭐', lo: GOV.pm, hi: GOV.pm, url: DOC_GOV },
    { kind: 'stat', key: 'dpm', icon: '📎', lo: GOV.dpm, hi: GOV.dpm, url: DOC_GOV },
    { kind: 'stat', key: 'min', icon: '💼', lo: GOV.min, hi: GOV.min, url: DOC_GOV },
    { kind: 'stat', key: 'mp', icon: '🖇️', lo: GOV.mp, hi: GOV.mp, url: DOC_MP },
  ];

  const SRC = {
    tax: 'https://nra.bg/wps/portal/nra/taxes/danak-varhu-dohodite-na-fizicheskite-lica',
    contrib: 'https://kik-info.com/spravochnik/osigurovki-i-danaci/',
    cap: 'https://eurofast.eu/changes-to-the-social-security-system-in-bulgaria-as-of-1-august-2026/',
    tzpb: 'https://kik-info.com/novini/novini-i-akcenti/Ot-01082026-Osigurovki-MOD-TZPB-bolnichni.208156.php',
    fam: 'https://trudipravo.bg/?p=140875',
    famShare: 'https://www.innovires.com/blog/danachni-oblekchenia-deca.html',
    famLaw: 'https://kik-info.com/normativna-baza/zakoni/zddfl/',
    self: 'https://www.innovires.com/blog/osigurovki-samoosiguriavasht.html',
    next: 'https://kik-info.com/novini/novini-i-akcenti/2027-Osigurovki-MRZ-MOD-TZPB-bolnichni-oblekcheniya.209049.php',
    minWage: 'https://bntnews.bg/news/minimum-wage-in-bulgaria-will-be-%E2%82%AC62020-from-1-january-2026-1364952news.html',
    nsi: 'https://www.nsi.bg/press-release/naeti-lica-i-sredna-rabotna-zaplata-9213',
    child: 'https://kik-info.com/normativna-baza/darzhaven-vestnik/2026/69',
    childLaw: 'https://kik-info.com/normativna-baza/zakoni/0X2135441920/',
    aid: 'https://kik-info.com/normativna-baza/pravilnici/0X-13038592/',
    heat: 'https://www.mlsp.government.bg/uploads/41/pkhurvsp/za-otoplenie-ot-31072026-g.pdf',
    vat: 'https://nra.bg/wps/portal/nra/taxes/dds',
    govPay: DOC_GOV,
    mpPay: DOC_MP,
  };

  const insured = G => P.caps.reduce((a, [n, c]) => a + n * Math.min(G / 12, c), 0);
  const kidsBase = kids => P.kids[Math.min(kids, 3)];

  function person(G) {
    const ins = insured(G);
    const ee = P.ee * ins;
    const base = Math.max(0, G - ee);
    return { G, ins, ee, base, tax: P.tax * base };
  }

  // One parent claims the relief; what their tax can't absorb passes to the other through the annual returns.
  function family(me, partner, kids) {
    const value = P.tax * kidsBase(kids);
    const used = Math.min(value, me.tax + (partner ? partner.tax : 0));
    const usedWo = Math.min(value, partner ? partner.tax : 0);
    return { value, used, usedWo, mine: used - usedWo };
  }

  const limitFor = (g, couple, kids) => P.aid.base * ((couple ? 2 * g.partner : kids ? g.lone : g.single) + kids * g.child);

  // gross: the home's monthly pay before anything comes off. taxed: the same after a freelancer's flat expenses.
  function benefits(gross, taxed, couple, kids) {
    const c = P.child, people = (couple ? 2 : 1) + kids, per = taxed / people;
    const all = kids ? c.amount[Math.min(kids, 4)] + c.more * Math.max(0, kids - 4) : 0;
    const child = per <= c.full ? all : per <= c.part ? c.cut * all : 0;
    const limit = limitFor(P.aid, couple, kids), heatLimit = limitFor(P.heat, couple, kids), income = gross + child;
    const aid = Math.max(0, limit - income), heat = income <= heatLimit ? P.heat.month * P.heat.months : 0;
    return { gross, per, people, all, child, aid, heat, limit, heatLimit, total: 12 * (child + aid) + heat };
  }

  // What a home without any pay would get isn't counted as something your job takes away.
  function benefitShare(G, taxed, s, env) {
    if (!s.pa || s.regime === 'minister') return { ben: 0, on: null, wo: null };
    const couple = s.household === 'joint', p = couple ? env.partner.G / 12 : 0;
    const on = benefits(G / 12 + p, taxed / 12 + p, couple, s.children), wo = p > 0 ? benefits(p, p, couple, s.children) : null;
    return { ben: on.total - (wo ? wo.total : 0), on, wo };
  }

  // Registered freelancer: 25% flat expenses, contributions on the rest between the floor and the ceiling.
  function computeFreelance(G, s, env) {
    const kind = SELF_FUNDS[s.fl] ? s.fl : 'basic';
    const exp = P.flat * G, inc = G - exp;
    const ins = P.caps.reduce((a, [n, c], i) => a + n * Math.min(Math.max(inc / 12, P.floors[i][1]), c), 0);
    const sf = Math.min(G, P.self[kind] * ins);
    const base = Math.max(0, inc - sf), tax = P.tax * base;
    const u = { G, m: G / 12, kind, exp, inc, ins, sf, base, tax };
    const fam = family(u, s.household === 'joint' ? env.partner : null, s.children);
    const b = benefitShare(G, inc, s, env), net = G - sf - tax + fam.mine + b.ben, vatShare = s.vatRate / (100 + s.vatRate);
    return { G, cost: G, net, u, fam, b, vatShare, regime: 'freelance',
      parts: { er: 0, ee: 0, sf, ir: tax, fam: -fam.mine, ben: -b.ben, vat: s.vat ? Math.max(0, net) * vatShare : 0 } };
  }

  function compute(G, s, env) {
    if (s.regime === 'freelance') return computeFreelance(G, s, env);
    const u = person(G);
    u.m = G / s.factor;
    const partner = s.household === 'joint' ? env.partner : null;
    const fam = family(u, partner, s.children);
    const tz = TZPB[s.size] || TZPB.z04;
    const er = P.er * u.ins + tz * u.ins;
    const b = benefitShare(G, G, s, env), net = G - u.ee - u.tax + fam.mine + b.ben;
    const vatShare = s.vatRate / (100 + s.vatRate);
    const vat = s.vat ? Math.max(0, net) * vatShare : 0;
    return { G, cost: G + er, net, u, fam, b, er, tz, vatShare,
      parts: { er, ee: u.ee, sf: 0, ir: u.tax, fam: -fam.mine, ben: -b.ben, vat } };
  }

  const COMP_KEYS = ['er', 'ee', 'sf', 'ir', 'fam', 'ben', 'vat'];
  const COMP_COLORS = { er: 'var(--k-er)', ee: 'var(--k-ee)', sf: 'var(--k-ee)', ir: 'var(--k-ir)', fam: 'var(--k-pa)', ben: 'var(--k-reg)', vat: 'var(--k-vat)' };
  const ROW_DEFS = [
    { key: 'full', color: 'var(--c-full)', set: ['er', 'ee', 'sf', 'ir', 'fam', 'ben', 'vat'], base: 'cost' },
    { key: 'work', color: 'var(--c-work)', set: ['er', 'ee', 'sf', 'ir', 'fam', 'ben'], base: 'cost' },
    { key: 'employee', color: 'var(--c-emp)', set: ['ee', 'ir', 'fam', 'ben'], base: 'G' },
  ];
  const BASE_TIP = { cost: 'cost', G: 'gross' };
  const p2 = v => pct(v, 2);

  function tips(x) {
    const s = x.s;
    const row = (label, v) => `<tr><td>${label}</td><td>${eur(v)}</td></tr>`;
    const tot = (label, v) => `<tr class="t"><td>${label}</td><td>${eur(v)}</td></tr>`;
    const split = (o, ins) => Object.entries(o).map(([k, r]) => row(`${t('fund.' + k)} ${p2(r)}`, r * ins)).join('');
    const tipBuilders = {
      ministerRules: () => `<h4>${t('ministerOn')}</h4><p>${t('tip.ministerRules')}</p>${sources('govPay', 'mpPay')}`,
      factor12: () => `<h4>${t('tip.monthsPaid', 12)}</h4><p>${t('tip.f12')}</p>`,
      joint: () => `<h4>${t('tip.jointH')}</h4><p>${t('tip.joint')}</p>${sources('famLaw', 'famShare')}`,
      size: () => `<h4>${t('employerSize')}</h4><p>${t('tip.size')}</p>${sources('tzpb')}`,
      gross: r => `<h4>${t('bd.gross')}</h4><p>${r ? t('tip.grossCalc', eur(r.u.m), s.factor, eur(r.G)) : ''} ${t('tip.gross')}</p>`,
      cost: r => {
        if (!r) return `<h4>${t('tip.costH')}</h4><p>${t('tip.costShort')}</p>`;
        return `<h4>${t('bd.cost')}</h4><table>${row(t('bd.gross'), r.G)}${row(t('comp.er'), r.parts.er)}${tot(t('tip.costH'), r.cost)}</table><p class="m">${t('tip.costM')}</p>`;
      },
      insured: r => `<h4>${t('bd.insured')}</h4><p>${t('tip.insured', eur(P.caps[0][1]), eur(P.caps[1][1]), eur(capYear))}</p>${r ? `<table>${tot(t('bd.insured'), r.u.ins)}</table>` : ''}${sources('cap')}`,
      er: r => `<h4>${t('comp.er')}</h4><p>${t('tip.er')}</p>${r ? `<table>${split(ER, r.u.ins)}${row(`${t('fund.tzpb')} ${p2(r.tz)}`, r.tz * r.u.ins)}${tot(t('comp.er'), r.er)}</table>` : ''}${sources('contrib', 'tzpb', 'cap')}`,
      ee: r => `<h4>${t('comp.ee')}</h4><p>${t('tip.ee')}</p>${r ? `<table>${split(EE, r.u.ins)}${tot(t('comp.ee'), r.u.ee)}</table>` : ''}${sources('contrib', 'cap')}`,
      taxable: r => `<h4>${t('bd.taxableBg')}</h4><p>${t('tip.taxable', r ? ` = <b>${eur(r.u.base)}</b>` : '')}</p>`,
      ir: r => `<h4>${t('comp.ir')}</h4><p>${t('tip.ir')}</p>${r ? `<table>${row(t('bd.taxableBg'), r.u.base)}${tot(`10% × ${eur(r.u.base)}`, r.u.tax)}</table>` : ''}${sources('tax')}`,
      fam: r => {
        const f = r && r.fam, fl = s.regime === 'freelance';
        return `<h4>${t('comp.fam')}</h4><p>${t(fl ? 'f.tip.fam' : 'tip.fam')}</p>${f && f.value ? `<table>
          ${row(t('tip.famBase', s.children), kidsBase(s.children))}
          ${row(t('tip.famValue'), f.value)}
          ${tot(t('tip.famUsed'), f.used)}
          ${f.usedWo ? row('− ' + t('tip.famWithout'), -f.usedWo) : ''}
          ${tot(t('tip.famYours'), f.mine)}</table>` : ''}<p class="m">${t('tip.famM')}</p>${sources('famLaw', 'famShare')}`;
      },
      paToggle: () => `<h4>${t('comp.ben')}</h4><p>${t('tip.paToggle')}</p>${sources('child', 'aid', 'heat')}`,
      ben: r => {
        const b = r && r.b, on = b && b.on;
        return `<h4>${t('comp.ben')}</h4><p>${t('tip.ben')}</p>${on ? `<table>
          ${row(t('tip.benGross'), 12 * on.gross)}
          ${['child', 'aid'].filter(k => on[k] > .04).map(k => row('+ ' + t('ben.' + k), 12 * on[k])).join('')}
          ${on.heat ? row('+ ' + t('ben.heat'), on.heat) : ''}
          ${tot(t('tip.benHome'), on.total)}
          ${b.wo ? row('− ' + t('tip.benWithout'), -b.wo.total) + tot(t('tip.famYours'), b.ben) : ''}</table>` : ''}<p class="m">${t('tip.benM')}</p>${sources('child', 'childLaw', 'aid', 'heat')}`;
      },
      vat: r => `<h4>${t('tip.vatH')}</h4>
        <p>${t('tip.vat1', vr(s.vatRate) + '%', eur(1000), eur(1000 + s.vatRate * 10), eur(s.vatRate * 10))}</p>
        <p>${t('tip.vat2', vr(s.vatRate), vr(100 + s.vatRate), pct(x.vatShare(), 2))}</p>
        ${r ? `<p>${t('tip.vat3', eur(r.net), pct(x.vatShare(), 2), eur(r.parts.vat))}</p>` : ''}
        <p class="m">${t('tip.vatM')}</p>${sources('vat')}`,
      net: r => `<h4>${t('bd.net')}</h4><p>${t('tip.net', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('yourNetPay')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? t('tip.yoursCalc', eur(r.net - r.parts.vat), pct((r.net - r.parts.vat) / r.cost)) : ''}</p>`,
    };
    const turnover = () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`;
    const freelanceTips = {
      cost: turnover,
      gross: turnover,
      flat: r => `<h4>${t('bd.flat')}</h4><p>${t('tip.flat', pct(P.flat, 0))}</p>${r ? `<table>${tot(`${pct(P.flat, 0)} × ${eur(r.G)}`, r.u.exp)}</table>` : ''}${sources('famLaw')}`,
      insured: r => `<h4>${t('f.bd.insured')}</h4><p>${t('f.tip.insured', eur2(P.floors[0][1]), eur2(P.floors[1][1]), eur2(P.caps[0][1]), eur(P.caps[1][1]))}</p>${r ? `<table>${row(t('tip.afterFlat'), r.u.inc)}${tot(t('f.bd.insured'), r.u.ins)}</table>` : ''}${sources('self')}`,
      sf: r => `<h4>${t('comp.sf')}</h4><p>${t('tip.sf', pct(P.self.basic, 1), pct(SELF_SICK.sick, 1))}</p>${r ? `<table>${split(SELF_FUNDS[r.u.kind], r.u.ins)}${tot(t('comp.sf'), r.u.sf)}</table>` : ''}${sources('self', 'contrib')}`,
      taxable: r => `<h4>${t('bd.taxableBg')}</h4><p>${t('f.tip.taxable', pct(P.flat, 0))}</p>${r ? `<table>${row(t('tip.afterFlat'), r.u.inc)}${row('− ' + t('comp.sf'), -Math.min(r.u.inc, r.u.sf))}${tot(t('bd.taxableBg'), r.u.base)}</table>` : ''}${sources('famLaw')}`,
      ir: r => `<h4>${t('comp.ir')}</h4><p>${t('f.tip.ir')}</p>${r ? `<table>${row(t('bd.taxableBg'), r.u.base)}${tot(`${pct(P.tax, 0)} × ${eur(r.u.base)}`, r.u.tax)}</table>` : ''}${sources('tax', 'famLaw')}`,
      net: r => `<h4>${t('f.yourNetSalary')}</h4><p>${t('f.tip.net', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('f.yourNetPay')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? ` <b>${eur(r.net - r.parts.vat)}</b> (${pct((r.net - r.parts.vat) / r.cost)})` : ''}</p>`,
    };
    return { tipBuilders, ministerTips: {}, freelanceTips };
  }

  function breakdown(r) {
    const p = r.parts;
    const ben = Math.abs(p.ben) > .5 ? [{ op: p.ben < 0 ? '+' : '−', k: 'ben', label: t('comp.ben'), v: Math.abs(p.ben), tax: p.ben }] : [];
    if (r.regime === 'freelance') return [
      { op: '', k: 'gross', label: t('f.basis.gross'), v: r.G },
      { op: '', k: 'flat', label: t('bd.flat'), v: r.u.exp, cls: 'sub' },
      { op: '', k: 'insured', label: t('f.bd.insured'), v: r.u.ins, cls: 'sub' },
      { op: '−', k: 'sf', label: t('comp.sf'), v: p.sf, tax: p.sf },
      { op: '', k: 'taxable', label: t('bd.taxableBg'), v: r.u.base, cls: 'sub' },
      { op: '−', k: 'ir', label: t('comp.ir'), v: p.ir, tax: p.ir },
      ...(Math.abs(p.fam) > .5 ? [{ op: '+', k: 'fam', label: t('comp.fam'), v: -p.fam, tax: p.fam }] : []),
      ...ben,
      { op: '=', k: 'net', label: t('f.yourNetSalary'), v: r.net, cls: 'tot' },
    ];
    const L = [
      { op: '', k: 'gross', label: t('bd.gross'), v: r.G },
      { op: '+', k: 'er', label: t('comp.er'), v: p.er, tax: p.er, cls: 'sub' },
      { op: '=', k: 'cost', label: t('bd.cost'), v: r.cost, cls: 'tot' },
      { op: '', k: 'gross', label: t('bd.gross'), v: r.G },
    ];
    if (r.u.ins < r.G - .5) L.push({ op: '', k: 'insured', label: t('bd.insured'), v: r.u.ins, cls: 'sub' });
    L.push(
      { op: '−', k: 'ee', label: t('comp.ee'), v: p.ee, tax: p.ee },
      { op: '', k: 'taxable', label: t('bd.taxableBg'), v: r.u.base, cls: 'sub' },
      { op: '−', k: 'ir', label: t('comp.ir'), v: p.ir, tax: p.ir },
    );
    if (Math.abs(p.fam) > .5) L.push({ op: '+', k: 'fam', label: t('comp.fam'), v: -p.fam, tax: p.fam });
    L.push(...ben, { op: '=', k: 'net', label: t('bd.net'), v: r.net, cls: 'tot' });
    return L;
  }

  function zones(x) {
    const s = x.s, fl = s.regime === 'freelance', k = 12 / x.months(), env = x.env();
    const keep = fl ? 1 - P.flat : 1, at = v => v / keep * k;
    const rate = fl ? P.self[SELF_FUNDS[s.fl] ? s.fl : 'basic'] : P.ee;
    const fam = compute(0, s, env).fam, left = fam.value - fam.usedWo;
    const start = fl || left > .5 ? x.firstMonthly(m => {
      const r = compute(m * x.months(), s, env);
      return r.parts.ir + r.parts.fam > .5;
    }) : null;
    const lowest = floorYear / 12 * rate, all = lowest * k;
    return [
      fl && { k: 'allMin', kind: 'trap', band: [0, all], args: [eur(lowest)] },
      start && { k: 'taxStart', kind: 'step', band: [start, start], args: [left > .5 ? eur(left / 12) : null, fl] },
      fl && { k: 'floor', kind: 'step', band: P.floors.map(f => at(f[1])), args: [eur(P.floors[0][1]), eur(P.floors[1][1]), pct(rate, 1)] },
      { k: 'ceiling', kind: 'relief', band: P.caps.map(c => at(c[1])), args: [eur(P.caps[0][1]), eur(P.caps[1][1]), fl] },
      ...(s.pa ? benefitZones(x) : []),
    ];
  }

  function benefitZones(x) {
    const s = x.s, env = x.env(), kids = s.children, run = m => compute(m * x.months(), s, env), on = m => run(m).b.on, first = on(.01), out = [];
    const two = s.household === 'joint' && env.partner.G > 0, fl = s.regime === 'freelance';
    if (first.aid) { const end = x.firstMonthly(m => !on(m).aid); if (end > 20) out.push({ k: 'topup', kind: 'trap', band: [0, end], args: [eur(first.limit), kids > 0, two] }); }
    const push = (k, gone, args) => {
      if (gone(first)) return;
      const m = x.firstMonthly(v => gone(on(v))), kept = run(m - .1).net;
      let back = m;
      while (back < 3 * m && run(back += 1).net < kept) ;
      out.push({ k, kind: 'cliff', band: [m, m], args: [x.fmtM(back, 5) + x.perUnit(), two, ...args] });
    };
    push('heat', b => !b.heat, [eur(P.heat.month * P.heat.months), eur(P.heat.month), kids > 0]);
    if (kids) {
      const c = P.child, all = first.all;
      push('childCut', b => b.per > c.full, [eur2((1 - c.cut) * all), eur2(all), eur(c.full), eur(c.full * first.people), fl]);
      push('childEnd', b => b.per > c.part, [eur2(c.cut * all), eur(c.part), eur(c.part * first.people), fl]);
    }
    return out;
  }

  // Social benefits a month on 1 January 2027, for the compare page and the map: see `social` in add_country.md.
  const SOCIAL = {
    minIncome: { name: 'месечна социална помощ', single: 219.29, couple: 265.8, couple2: 531.6, housing: 'none', housingSingle: null, from: '2027-01', src: ['https://kik-info.com/normativna-baza/pravilnici/0X-13038592/', 'https://www.mlsp.government.bg/uploads/68/zhizneno-ravnishche/liniya-na-bednost-za-2027-g-podpisana-1.pdf'] },
    unemployment: { name: 'парично обезщетение за безработица', rate: 60, base: 'gross', rateLater: null, laterFrom: null, min: 273, max: 1275.96, atMedian: 862.8, months: 6, needMonths: 12, needWithin: 18, from: '2027-01', src: ['https://kik-info.com/normativna-baza/kodeksi/kso/', 'https://kik-info.com/novini/novini-i-akcenti/Ot-01082026-Osigurovki-MOD-TZPB-bolnichni.208156.php', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en', 'https://kik-info.com/novini/novini-i-akcenti/2027-Osigurovki-MRZ-MOD-TZPB-bolnichni-oblekcheniya.209049.php'] },
    child: { name: 'месечни помощи за отглеждане на дете', one: 24, two: 65, tested: true, until: 18, from: '2027-01', src: ['https://kik-info.com/normativna-baza/darzhaven-vestnik/2026/115', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'] },
    leave: { motherWeeks: 58.6, motherPay: 78, fatherWeeks: 2.1, fatherPay: 78, sharedWeeks: 60.8, sharedPay: 31.3, fatherReserved: 10.8, from: '2027-01', src: ['https://kik-info.com/normativna-baza/kodeksi/kso/', 'https://kik-info.com/novini/novini-i-akcenti/Ot-01082026-Osigurovki-MOD-TZPB-bolnichni.208156.php', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en', 'https://kik-info.com/novini/novini-i-akcenti/2027-Osigurovki-MRZ-MOD-TZPB-bolnichni-oblekcheniya.209049.php'] },
    sick: { pay: 77, waitDays: 0, employerWeeks: 0.4, maxWeeks: null, from: '2026-01', src: ['https://kik-info.com/normativna-baza/kodeksi/kso/', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'] },
    pension: { ageMen: 64.83, ageWomen: 62.67, floor: 183.81, minFull: 347.51, from: '2027-01', src: ['https://trudipravo.bg/?p=139715', 'https://kik-info.com/novini/novini-i-akcenti/Ot-01082026-Osigurovki-MOD-TZPB-bolnichni.208156.php', 'https://bnrnews.bg/en/post/494109/social-old-age-pension-in-bulgaria-will-rise-to-euro18381-from-july-1', 'https://www.nssi.bg/wp-content/uploads/NOI_buletin_2_2026.pdf', 'https://kik-info.com/novini/novini-i-akcenti/2027-Osigurovki-MRZ-MOD-TZPB-bolnichni-oblekcheniya.209049.php'] },
    health: { kind: 'insurance' },
    // No recent official source confirms these.
    unsure: ['minIncome.single', 'minIncome.couple', 'minIncome.couple2'],
  };

  return {
    social: SOCIAL,
    benParts: r => { const f = b => b && { ...b, heat: b.heat / 12 }; return { ben: r.b && r.b.on && [f(r.b.on), f(r.b.wo), 12, { child: t('ben.child'), aid: t('ben.aid'), heat: t('ben.heat') }] }; },
    GAPS: ['next', 'polPay', 'polIns', 'wages', 'ceiling', 'benClaim', 'benYear', 'benHeat', 'benSelf', 'benOut', 'tzpb', 'flKinds', 'flFinal', 'eood', 'notIncl'],
    P, SRC, REF_WAGES, POLITICIANS, ROW_DEFS, COMP_KEYS, COMP_COLORS, BASE_TIP,
    currency: 'EUR', nextStep: 100,
    regions: [], sizes: SIZES, minRoles: MIN_ROLES, factors: [12], factorDigits: 0, vatStandard: 20,
    benefits: ['ben'],
    features: { pa: true },
    communes: false,
    local: null,
    state: { salary: 1438, factor: 12, minRole: 'pm', commune: '', region: '', local: 0, vatRate: 20, size: 'z04', pa: true },
    urlFields: { tzpb: ['size', 'str', SIZES], role: ['minRole', 'str', MIN_ROLES], benefits: ['pa', 'bool'] },
    minSalary: role => GOV[role],
    env: s => ({ partner: person(Math.max(0, Number(s.partnerGross) || 0)) }),
    compute,
    own: (p, plain, env) => ({ net: compute(p.lo, plain, env).net, allow: 0 }),
    segLabels: { fam: 'famLost', ben: 'benLost' }, recvLabels: { fam: 'famReceived', ben: 'benReceived' },
    polNote: () => 'polNote.stat',
    polTipNote: p => 'polTipNote.' + (p.role || p.key),
    polSrc: p => t('src.pol.' + (p.role || p.key)),
    polNoteLink: 'govPay',
    refKeys: ['er', 'ee', 'ir', 'free', 'fam', 'ben', 'vat', 'minister', 'notIncl'],
    tips, breakdown, zones,
    freelance: { kinds: ['basic', 'sick'], src: { basic: ['self', 'famLaw'], sick: ['self', 'famLaw'] } },
  };
};
