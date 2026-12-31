// Romanian salary rules for income year 2026, at the rates in force since 1 July 2026. Loaded by ../index.html?country=ro.
window.TAX_COUNTRY = ({ t, eur, eur2, num, pct, int, vr, esc, link, sources }) => {
  const INF = Infinity;
  const REGIONS = ['o26', 'u26'];
  const MIN_ROLES = ['mp', 'min', 'pm', 'pres'];

  const MIN_WAGE = 4325;
  const P = {
    cas: .25, cass: .10, cam: .0225, ir: .10,
    // Untaxed part of a full-time minimum wage (OUG 89/2025, art. III): 200 lei since July, base pay exactly the minimum and gross with bonuses at or under 4,600.
    untaxed: 200, untaxedCeil: 4600,
    // Deducere personală, % of the minimum wage by number of dependants (0..4+), 0.5 point less per 50 lei above it.
    ded: [.20, .25, .30, .35, .45], dedSpan: 2000, dedStep: 50, dedCut: .005,
    u26: .15, school: 100, depMax: .20,
    brackets: [[INF, .10]],
    // Self-employed thresholds count in minimum wages of 1 January.
    // Law 196/2016: limits on net income per equivalent person, then the child aid by 1 to 4+ children for couples and lone parents.
    vmi: {
      more: .5, work: .5, workMax: 500, low: 393, high: 998, min: 50, cass: .10,
      couple: [[186, 372, 556, 741], [145, 288, 431, 571]], lone: [[227, 451, 675, 900], [202, 394, 593, 786]],
    },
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
    vmi: 'https://primariatarnaveni.ro/docs/ACTE%20NECESARE/ASISTENTA%20SOCIALA/Venit%20minim%20de%20incluziune/Legea%20nr.196_2016-venitul%20minim%20de%20incluziune%20-%20la%20data%20de%20-08_07_2026.pdf',
    vmiCass: 'https://static.anaf.ro/static/10/Anaf/legislatie/L_141_2025.pdf',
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
    // Below the minimum wage is part-time, above it base pay isn't the minimum any more: neither gets the untaxed amount.
    const untaxed = Math.abs(m - MIN_WAGE) < .5 ? P.untaxed : 0;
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

  // Monthly minimum inclusion income. net: the household's income, work: the part that is pay or self-employed income.
  function vmi(net, work, couple, kids) {
    const v = P.vmi, size = 1 + v.more * ((couple ? 1 : 0) + kids), counted = net - Math.min(v.work * work, v.workMax), per = counted / size;
    const inc = per <= v.low ? Math.max(v.min, v.low * size - counted) : 0;
    const fam = kids && per <= v.high ? v[couple ? 'couple' : 'lone'][per <= v.low ? 0 : 1][Math.min(kids, 4) - 1] : 0;
    return { net, counted, size, per, inc, fam, cass: v.cass * (inc + fam), total: (1 - v.cass) * (inc + fam) };
  }

  // What a household without any pay would get isn't counted as something your job takes away. mine, work and irP are monthly.
  function benefitShare(mine, work, irP, s, env) {
    if (!s.pa || s.regime === 'minister') return { ben: 0, on: null, wo: null };
    const couple = s.household === 'joint', alone = couple && env.partnerM > 0 ? household(0, env.partnerM, s.children, false, true).partner : null;
    const p = alone ? alone.m - alone.cas - alone.cass - alone.ir : 0;
    const on = vmi(mine + p - irP, work + p - irP, couple, s.children), wo = p > 0 ? vmi(p, p, couple, s.children) : null;
    return { ben: 12 * (on.total - (wo ? wo.total : 0)), on, wo };
  }

  function freelance(G, u, x, s, env) {
    const own = u.er + u.cit + u.cas + u.cass + u.ir + u.div, mine = G - own;
    // Dividends are income, but not pay from work.
    const b = benefitShare(mine / 12, (u.divCass == null ? mine : u.wage - u.cas - u.wCass - u.ir) / 12, x.irP / 12, s, env);
    const net = mine - x.irP + b.ben, vatShare = s.vatRate / (100 + s.vatRate);
    return { G, cost: G, net, payNet: mine, b, u: { m: G / 12, ...u }, k: 12, irMe: u.ir, irP: x.irP, vatShare, regime: 'freelance',
      parts: { er: u.er, cit: u.cit, cas: u.cas, cass: u.cass, ir: u.ir + x.irP, div: u.div, ben: -b.ben, vat: s.vat ? Math.max(0, net) * vatShare : 0 } };
  }

  // PFA: CAS on a flat 12 or 24 minimum wages, CASS on income between 6 and 72 of them. The CASS top-up to 6 isn't deductible.
  function computePfa(G, s, env) {
    const F = P.fl, w = F.wage, mp = s.household === 'joint' ? env.partnerM : 0;
    const casBase = G >= F.casHigh * w ? F.casHigh * w : G >= F.casLow * w ? F.casLow * w : 0;
    const cas = P.cas * casBase, cassBase = Math.min(G, F.cassMax * w), cassDed = P.cass * cassBase;
    const taxable = Math.max(0, G - cas - cassDed), ir = P.ir * taxable;
    const topUp = Math.min(Math.max(0, P.cass * F.cassMin * w - cassDed), G - cas - cassDed - ir);
    const h = household(0, mp, s.children, false, s.household === 'joint', G / 12);
    return freelance(G, { er: 0, cit: 0, div: 0, cas, casBase, cass: cassDed + topUp, cassBase, topUp, taxable, ir }, { irP: partnerExtra(h, s, mp) * 12 }, s, env);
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
        ded: w.ded * 12, taxable: w.taxable * 12, ir: w.ir * 12 }, { irP: partnerExtra(h, s, mp) * 12 }, s, env);
    };
    const a = run(true), b = run(false);
    return a && a.net + a.parts.ben >= b.net + b.parts.ben ? a : b;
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
    const b = benefitShare(net / k, net / k, irPartner, s, env), hhNet = net - irP + b.ben;
    const vatShare = s.vatRate / (100 + s.vatRate);
    const vat = s.vat ? Math.max(0, hhNet) * vatShare : 0;
    return { G, cost: G + er, net: hhNet, payNet: net, b, u, k, irMe, irP, er, vatShare,
      parts: { er, cit: 0, cas, cass, ir, div: 0, ben: -b.ben, vat } };
  }

  const COMP_KEYS = ['er', 'cit', 'cas', 'cass', 'ir', 'div', 'ben', 'vat'];
  const COMP_COLORS = { er: 'var(--k-er)', cit: 'var(--k-reg)', cas: 'var(--k-ee)', cass: 'var(--k-csg)', ir: 'var(--k-ir)', div: 'var(--k-vm)', ben: 'var(--k-pa)', vat: 'var(--k-vat)' };
  const ROW_DEFS = [
    { key: 'full', color: 'var(--c-full)', set: ['er', 'cit', 'cas', 'cass', 'ir', 'div', 'ben', 'vat'], base: 'cost' },
    { key: 'work', color: 'var(--c-work)', set: ['er', 'cit', 'cas', 'cass', 'ir', 'div', 'ben'], base: 'cost' },
    { key: 'employee', color: 'var(--c-emp)', set: ['cas', 'cass', 'ir', 'ben'], base: 'G' },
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
      paToggle: () => `<h4>${t('comp.ben')}</h4><p>${t('tip.paToggle')}</p>${sources('vmi', 'vmiCass')}`,
      ben: r => {
        const b = r && r.b, on = b && b.on;
        return `<h4>${t('comp.ben')}</h4><p>${t('tip.ben', eur(P.vmi.low), eur(P.vmi.high))}</p>${on ? `<table>
          ${row(t('tip.benNet'), on.net)}
          ${row(t('tip.benPer', num(on.size, 1)), on.per)}
          ${on.inc ? row('+ ' + t('ben.inc'), on.inc) : ''}
          ${on.fam ? row('+ ' + t('ben.fam'), on.fam) : ''}
          ${on.cass ? row('− ' + t('tip.benCass'), -on.cass) : ''}
          ${tot(t('tip.benMonth'), on.total)}
          ${b.wo ? row('− ' + t('tip.benWithout'), -b.wo.total) : ''}
          ${tot(t('tip.benYear'), b.ben)}</table>` : ''}<p class="m">${t('tip.benM')}</p>${sources('vmi', 'vmiCass')}`;
      },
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
    const ben = Math.abs(p.ben) > .5 ? [{ op: p.ben < 0 ? '+' : '−', k: 'ben', label: t('comp.ben'), v: Math.abs(p.ben), tax: p.ben }] : [];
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
      F.push(...ben, { op: '=', k: 'net', label: t('f.yourNetSalary'), v: r.net, cls: 'tot' });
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
    L.push(...ben, { op: '=', k: 'net', label: t('bd.net'), v: r.net, cls: 'tot' });
    return L;
  }

  // The aid that shrinks with each leu, then the limit where a family loses the rest at once.
  function benefitZones(x) {
    const s = x.s, env = x.env(), v = P.vmi, run = m => compute(m * x.months(), s, env);
    if (!s.pa) return [];
    const on = m => run(m).b.on, first = on(.01), two = s.household === 'joint' && env.partnerM > 0, out = [];
    const past = lim => first.per > lim ? null : x.firstMonthly(m => on(m).per > lim);
    const low = past(v.low), ends = [];
    // Net pay can fall back under the limit, so look for every crossing.
    if (s.children) for (let m = 0; m < 3 * MIN_WAGE && ends.length < 2; m += 50) if (on(m || .01).per <= v.high && on(m + 50).per > v.high) ends.push(x.firstMonthly(w => on(w).per > v.high, m, m + 50));
    if (low > 50) {
      const a = on(low - .1), b = on(low + .1);
      out.push({ k: 'topup', kind: 'trap', band: [0, low], args: [eur(v.workMax), eur(a.total - b.total), b.fam > 0, two] });
    }
    ends.forEach((high, i) => {
      const a = run(high - .1), lost = a.b.on.total;
      let back = high;
      while (back < 3 * high && run(back += 10).net < a.net) ;
      out.push({ k: i ? 'famEnd2' : 'famEnd', kind: 'cliff', band: [high, high], args: [eur(lost), eur(a.b.on.net), x.fmtM(back, 10) + x.perUnit(), two, s.regime === 'freelance'] });
    });
    return out;
  }

  const zones = x => [...payZones(x), ...benefitZones(x)];

  function payZones(x) {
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
      { k: 'floor', kind: 'step', band: [floor * k, floor * k], args: [eur(floor)] },
      { k: 'taper', kind: 'trap', band: [MIN_WAGE * k, top * k], args: [eur(MIN_WAGE), pct(P.ir * P.dedCut * MIN_WAGE / P.dedStep, 1), low > 1] },
      { k: 'untaxed', kind: 'cliff', band: [MIN_WAGE * k, MIN_WAGE * k], args: [eur(P.untaxed), eur((at(MIN_WAGE).net - at(MIN_WAGE + 1).net) / 12), eur(P.untaxedCeil)] },
      low > 1 && { k: 'dedEnd', kind: 'cliff', band: [top * k, top * k], args: [eur(low)] },
    ];
  }

  // Social benefits a month on 1 January 2027, for the compare page and the map: see `social` in add_country.md.
  const SOCIAL = {
    minIncome: { name: 'venit minim de incluziune (VMI)', single: P.vmi.low, couple: 589.5, couple2: 1354.5, housing: 'none', housingSingle: null, from: '2026-05', src: ['https://seini.ro/wp-content/uploads/2026/04/CUANTUM-VMI-1-MARTIE-2026.pdf', 'https://primariatarnaveni.ro/docs/ACTE%20NECESARE/ASISTENTA%20SOCIALA/Venit%20minim%20de%20incluziune/Legea%20nr.196_2016-venitul%20minim%20de%20incluziune%20-%20la%20data%20de%20-08_07_2026.pdf', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'] },
    unemployment: { name: 'indemnizație de șomaj', rate: 12, base: 'flat', rateLater: null, laterFrom: null, min: 660, max: null, atMedian: 1139.7, months: 9, needMonths: 12, needWithin: 24, from: '2026-01', src: ['https://stirileprotv.ro/stiri/financiar/cum-influen-eaza-vechimea-in-munca-valoarea-indemniza-iei-de-somaj-ca-i-bani-pot-primi-romanii-in-2027.html', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'] },
    child: { name: 'alocație de stat pentru copii', one: 314, two: 628, tested: false, until: 18, from: '2027-01', src: ['https://www.digi24.ro/stiri/economie/alocatiile-copiilor-raman-inghetate-si-in-2026-dupa-ce-guvernul-a-suspendat-pentru-al-doilea-an-la-rand-majorarea-cu-inflatia-3572255', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en', 'https://alba24.ro/alocatii-pentru-copii-in-2027-cu-cat-cresc-sumele-cine-beneficiaza-si-cand-se-platesc-banii-in-ianuarie-1174679.html'] },
    leave: { motherWeeks: 18, motherPay: 85, fatherWeeks: 2, fatherPay: 100, sharedWeeks: 95, sharedPay: 45, from: '2026-01', src: ['https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en', 'https://www.capital.ro/concediul-de-maternitate-2026-drepturi-si-indemnizatii-pentru-viitoarele-mame-documentele-necesare.html', 'https://playtech.ro/2026/cate-zile-libere-primesti-la-nasterea-copilului-in-2026-ce-spune-legea/', 'https://www.digi24.ro/stiri/economie/concediul-de-crestere-a-copilului-in-2026-cine-are-dreptul-ce-indemnizatie-primesc-parintii-si-ce-reguli-trebuie-respectate-3624855'], fatherReserved: 10.7 },
    sick: { pay: 72.5, waitDays: 1, employerWeeks: 0.7, maxWeeks: 26, from: '2026-02', src: ['https://www.contzilla.ro/concedii-medicale-in-2026-calendarul-modificarilor-legislative/', 'https://permisdeantreprenor.ro/concediu-medical-2026/', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'] },
    pension: { ageMen: 65, ageWomen: 62.67, floor: 572, minFull: 1375, from: '2027-01', src: ['https://www.digi24.ro/stiri/actualitate/social/varsta-de-pensionare-creste-pentru-femei-din-iulie-2026-cum-se-stabileste-data-exacta-si-cine-este-vizat-anexa-completa-3833243', 'https://seini.ro/wp-content/uploads/2026/04/CUANTUM-VMI-1-MARTIE-2026.pdf', 'https://alba24.ro/pensia-sociala-in-2026-cine-poate-beneficia-de-indemnizatia-minima-cat-este-si-care-sunt-conditiile-de-acordare-1118598.html', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en', 'https://redactia.ro/pensii-si-alocatii-mai-mari-de-la-1-ianuarie-2027-guvernul-a-aprobat-majorarile-tabel-cu-noile-sume-si-lista-masurilor-care-vizeaza-aproape-10-milioane-de-romani-501032', 'https://www.digi24.ro/stiri/actualitate/social/varsta-de-pensionare-creste-de-doua-ori-in-2027-cand-si-cu-cat-se-majoreaza-pragul-legal-4099851'] },
    health: { kind: 'insurance' },
    // No recent official source confirms these.
    unsure: ['minIncome.single', 'minIncome.couple', 'minIncome.couple2', 'child.one', 'child.two', 'sick.waitDays'],
  };

  return {
    social: SOCIAL,
    benParts: r => { const f = d => d && { inc: d.inc * d.total / (d.inc + d.fam || 1), fam: d.fam * d.total / (d.inc + d.fam || 1) }; return { ben: r.b && r.b.on && [f(r.b.on), f(r.b.wo), 12, { inc: t('ben.inc'), fam: t('ben.fam') }] }; },
    GAPS: ['halfYear', 'next', 'untaxed', 'benClaim', 'benWork', 'benCass', 'benEnergy', 'benOut', 'polPay', 'draft', 'wages', 'school', 'pfa', 'srlSetup', 'srlLimit', 'srlOut', 'notIncl'],
    P, SRC, REF_WAGES, POLITICIANS, ROW_DEFS, COMP_KEYS, COMP_COLORS, BASE_TIP,
    currency: 'RON', nextStep: 500,
    regions: REGIONS, sizes: [], minRoles: MIN_ROLES, factors: [12], factorDigits: 0, vatStandard: 21,
    benefits: ['ben'],
    features: { pa: true },
    communes: false,
    local: null,
    state: { salary: 6000, factor: 12, minRole: 'pm', commune: '', region: 'o26', local: 0, vatRate: 21, size: 'all', pa: true },
    urlFields: { age: ['region', 'str', REGIONS], role: ['minRole', 'str', MIN_ROLES], benefits: ['pa', 'bool'] },
    minSalary: role => GOV[role],
    env: s => ({ partnerM: Math.max(0, Number(s.partnerGross) || 0) / 12 }),
    compute,
    own: (p, plain, env) => ({ net: compute(p.lo, plain, env).net, allow: 0 }),
    segLabels: { ben: 'benLost' }, recvLabels: { ben: 'benReceived' },
    polNote: () => 'polNote.stat',
    polTipNote: p => 'polTipNote.' + p.key,
    polSrc: p => t('src.pol.' + p.key),
    polNoteLink: 'govPay',
    refKeys: ['er', 'ee', 'untaxed', 'ded', 'ir', 'ben', 'pfa', 'srl', 'vat', 'minister', 'notIncl'],
    tips, breakdown, zones,
    freelance: { kinds: ['pfa', 'srl'], max: { srl: P.srl.max }, taxKeys: ['cit', 'div'], noCommune: ['pfa'], src: { pfa: ['pfa', 'cf'], srl: ['cf', 'micro', 'flCompare'] } },
  };
};
