// Polish salary rules for 2026 income: employment contract (umowa o pracę) and sole trader (B2B). Loaded by ../index.html?country=pl.
window.TAX_COUNTRY = ({ t, eur, eur2, num, pct, int, vr, esc, link, sources }) => {
  const INF = Infinity;
  const MIN_ROLES = ['sec', 'min', 'vpm', 'pm'];
  const KINDS = ['ryczalt', 'liniowy', 'skala'];
  const RENTS = ['none', 'low', 'mid', 'high'];

  const P = {
    // ZUS: pension and disability stop at 30x the forecast average wage for the year.
    zus: { em: .0976, rentEe: .015, chor: .0245, rentEr: .065, wyp: .0167, fp: .0245, fgsp: .001, cap: 282600 },
    nfz: .09,
    kup: 3000,
    pit: { thr: 120000, r1: .12, r2: .32, red: 3600 },
    // Yearly pay free of PIT: under 26 (employees), or with 4 children or more. One shared limit.
    youth: 85528, bigFamily: 4,
    sol: { thr: 1000000, r: .04 },
    child: [1112.04, 1112.04, 2000.04, 2700], childLimit: 112000,
    // Sole trader, full ZUS: 60% of the forecast average wage, sickness cover included, amounts per month.
    self: {
      base: 5652, em: .1952, rent: .08, chor: .0245, wyp: .0167, fp: .0245,
      lin: { r: .19, nfz: .049, ded: 14100 },
      lump: { r: .12, avg: 9228.64, bands: [[60000, .6], [300000, 1], [INF, 1.8]], max: 8517200 },
    },
    // More from the 3rd child on, and once a year for school.
    zr: { perChild: 124, big: 95, school: 100, crit: 674, min: 20 },
    // Housing allowance by household size (1 to 6). The costs per m² are our own assumption.
    dm: { m2: [35, 40, 45, 55, 65, 70], more: 5, own: [.15, .12, .12, .12, .10], crit: { one: 3561.42, more: 2671.07 }, max: .7, min: .005 * 8903.56, cost: { low: 14, mid: 18, high: 24 } },
    b800: 800,
    kb: 1935.26,
    // MP pay is 80% of a deputy minister's salary; the parliamentary allowance is 25%.
    mp: Math.round(.8 * 8.96 * 1935.26 * 100) / 100, dieta: Math.round(.25 * 8.96 * 1935.26 * 100) / 100, dietaFree: 3000,
    // Reference table only: the scale on taxable income, with the 30,000 zł tax-free amount.
    brackets: [[30000, 0], [120000, .12], [INF, .32]],
  };
  const MIN_WAGE = 4806;

  // Monthly gross: minimum wage 2026, GUS median (June 2026) and average wage in the national economy (3rd quarter 2026).
  const REF_WAGES = [
    { key: 'min', m: MIN_WAGE, year: 2026, color: '--w-min' },
    { key: 'med', m: 7574.76, year: 2026, color: '--w-med' },
    { key: 'avg', m: 9317.01, year: 2026, color: '--w-avg' },
  ];

  // Base salary + function allowance, as multiples of the 2026 base amount.
  const MULT = { pm: 8.68 + 2.8, vpm: 7.98 + 2.24, min: 7.84 + 2.10, sec: 7.04 + 1.92 };
  const GOV = Object.fromEntries(Object.entries(MULT).map(([k, v]) => [k, Math.round(v * P.kb * 100) / 100 * 12]));
  const DOC_REG = 'https://api.sejm.gov.pl/eli/acts/DU/2024/778/text.html';
  const DOC_MP = 'https://www.rmf24.pl/fakty/polityka/news-podwyzki-dla-parlamentarzystow-wiecej-na-mieszkanie-biuro-i-,nId,8065028';
  const POLITICIANS = [
    { kind: 'stat', key: 'pm', icon: '⭐', regime: 'pm', lo: GOV.pm, hi: GOV.pm, url: DOC_REG },
    { kind: 'stat', key: 'vpm', icon: '🎖️', regime: 'vpm', lo: GOV.vpm, hi: GOV.vpm, url: DOC_REG },
    { kind: 'stat', key: 'min', icon: '💼', regime: 'min', lo: GOV.min, hi: GOV.min, url: DOC_REG },
    { kind: 'stat', key: 'sec', icon: '📎', regime: 'sec', lo: GOV.sec, hi: GOV.sec, url: DOC_REG },
    { kind: 'stat', key: 'mp', icon: '🏛️', regime: 'mp', lo: P.mp * 12, hi: P.mp * 12, url: DOC_MP },
    { kind: 'gov', name: 'Adam Glapiński', role: 'nbp', lo: 1591068, hi: 1591068, url: 'https://www.money.pl/gospodarka/glapinski-zarobil-7-7-mln-zl-w-osiem-lat-oto-pensje-prezesow-nbp-7347065837218240a.html' },
    { kind: 'corp', name: 'Ireneusz Fąfara', role: 'orlen', lo: 1498000, hi: 1498000, url: 'https://www.money.pl/gospodarka/dane-wyszly-na-jaw-tyle-mogl-zarobic-daniel-obajtek-w-orlenie-7337176592796064a.html' },
  ];

  const SRC = {
    act: 'https://api.sejm.gov.pl/eli/acts/DU/2026/592/text.pdf',
    pit: 'https://www.podatki.gov.pl/pit/',
    zus: 'https://www.zus.pl/baza-wiedzy/skladki-wskazniki-odsetki/skladki/wysokosc-skladek-na-ubezpieczenia-spoleczne',
    cap: 'https://api.sejm.gov.pl/eli/acts/MP/2025/1206/text.pdf',
    zr: 'https://eli.gov.pl/api/acts/DU/2026/1240/text/U/D20261240Lj.pdf',
    dm: 'https://api.sejm.gov.pl/eli/acts/DU/2023/1335/text.pdf',
    dmLimits: 'https://www.infor.pl/prawo/nowosci-prawne/7521785,dodatek-mieszkaniowy-w-2026-r-ile-i-dla-kogo-wyzsze-limity-dochodowe-i-aktualne-normatywy-metrazu-mieszkania.html',
    zrAmounts: 'https://www.infor.pl/prawo/nowosci-prawne/7431652,zasilek-rodzinny-2026-wysokosc-swiadczenia-dodatki.html',
    b800: 'https://www.gov.pl/web/rodzina/swiadczenie-wychowawcze',
    minWage: 'https://www.gov.pl/web/rodzina/minimalne-wynagrodzenie-za-prace-w-2026-roku',
    gus: 'https://api.sejm.gov.pl/eli/acts/MP/2026/1122/text.pdf',
    median: 'https://stat.gov.pl/obszary-tematyczne/rynek-pracy/pracujacy-zatrudnieni-wynagrodzenia-koszty-pracy/rozklad-wynagrodzen-w-gospodarce-narodowej-w-czerwcu-2026-r-,32,30.html',
    lump: 'https://api.sejm.gov.pl/eli/acts/DU/2025/843/text.pdf',
    healthCap: 'https://api.sejm.gov.pl/eli/acts/MP/2025/1274/text.pdf',
    vat: 'https://www.podatki.gov.pl/vat/',
    reg: DOC_REG,
    budget: 'https://api.sejm.gov.pl/eli/acts/DU/2026/62/text.pdf',
    mpPay: DOC_MP,
  };

  const slices = (x, br) => {
    const out = []; let lo = 0;
    for (const [hi, r] of br) { if (x > lo) out.push({ from: lo, to: Math.min(x, hi), r, amt: (Math.min(x, hi) - lo) * r }); lo = hi; }
    return out;
  };
  const scaleBr = [[P.pit.thr, P.pit.r1], [INF, P.pit.r2]];
  const scale = I => Math.max(0, slices(I, scaleBr).reduce((s, b) => s + b.amt, 0) - P.pit.red);

  const solidarity = inc => P.sol.r * Math.max(0, inc - P.sol.thr);

  // Contributions and PIT income of one person. Exempt pay is PIT-free but still pays ZUS and NFZ.
  function employee(G, free = false) {
    const z = P.zus, base = Math.min(G, z.cap);
    const em = z.em * base, rent = z.rentEe * base, chor = z.chor * G;
    const soc = em + rent + chor;
    const nfz = P.nfz * Math.max(0, G - soc);
    const exempt = free ? Math.min(G, P.youth) : 0;
    const taxedRev = G - exempt, share = G > 0 ? taxedRev / G : 0;
    const kup = Math.min(taxedRev, P.kup), socDed = soc * share;
    const inc = Math.max(0, taxedRev - kup - socDed);
    return { G, em, rent, chor, soc, nfz, exempt, kup, socDed, inc, sol: solidarity(inc), kind: 'scale', own: 0, nfzDed: 0 };
  }
  const nobody = employee(0);
  const isBig = s => s.children >= P.bigFamily;

  const cent = v => Math.round(v * 100) / 100;
  const selfMonth = (() => {
    const f = P.self, em = cent(f.em * f.base), rent = cent(f.rent * f.base), chor = cent(f.chor * f.base), wyp = cent(f.wyp * f.base);
    return { em, rent, chor, wyp, fp: cent(f.fp * f.base), soc: em + rent + chor + wyp };
  })();
  const NFZ_MIN = 12 * cent(P.nfz * MIN_WAGE);
  const lumpHealth = rev => 12 * cent(P.nfz * cent(P.self.lump.avg * P.self.lump.bands.find(b => rev <= b[0])[1]));

  // Sole trader. Contributions are fixed amounts, so they can't take more than the turnover here.
  function selfEmployed(G, kind, free) {
    const f = P.self, soc = Math.min(G, 12 * selfMonth.soc), fp = Math.min(G - soc, 12 * selfMonth.fp), left = G - soc - fp;
    const exempt = free ? Math.min(G, P.youth) : 0, share = G > 0 ? (G - exempt) / G : 0;
    const u = { G, m: G / 12, soc, fp, exempt, kind: kind === 'skala' ? 'scale' : kind, own: 0, nfzDed: 0, sol: 0, self: true };
    if (kind === 'ryczalt') {
      u.nfz = Math.min(left, lumpHealth(G - soc));
      u.nfzDed = u.nfz / 2;
      u.inc = Math.max(0, G - exempt - soc * share - u.nfzDed);
      u.own = Math.min(left - u.nfz, f.lump.r * u.inc);
      return u;
    }
    const lin = kind === 'liniowy';
    u.nfz = Math.min(left, Math.max(NFZ_MIN, (lin ? f.lin.nfz : P.nfz) * left));
    if (lin) u.nfzDed = Math.min(u.nfz, f.lin.ded);
    u.inc = Math.max(0, G - exempt - (soc + fp) * share - u.nfzDed);
    if (lin) u.own = f.lin.r * u.inc;
    u.sol = solidarity(u.inc);
    return u;
  }

  const childCredit = kids => { let c = 0; for (let i = 0; i < kids; i++) c += P.child[Math.min(i, 3)]; return c; };

  // Household PIT for the year: joint return for spouses, single-parent return with children, then the child credit.
  // Flat tax or lump sum: taxed apart, and it rules out both the joint and the single-parent return.
  function household(me, them, kids) {
    const apart = me.kind !== 'scale';
    const people = [me, them].filter(p => p && p.kind === 'scale');
    const inc = people.reduce((s, p) => s + p.inc, 0);
    const alone = people.reduce((s, p) => s + scale(p.inc), 0);
    const halved = !apart && (!!them || kids > 0);
    const base = halved ? Math.min(alone, 2 * scale(inc / 2)) : alone;
    const mode = base < alone - .005 ? (them ? 'joint' : 'parent') : 'alone';
    let credit = people.some(p => p.G > 0) ? childCredit(kids) : 0;
    if (kids === 1 && inc + (me.kind === 'liniowy' ? me.inc : 0) > P.childLimit) credit = 0;
    // Credit beyond the tax is paid back, up to the contributions not already deducted under another scheme.
    const contrib = people.reduce((s, p) => s + p.soc + p.nfz, 0) + (apart ? me.nfz - me.nfzDed : 0);
    const net = Math.max(base - credit, -contrib);
    const sol = me.sol + (them ? them.sol : 0);
    return { base, halved, mode, inc, credit, used: base - net, own: me.own, sol, total: me.own + net + sol, people, apart };
  }

  // Means-tested family allowance per month; above the threshold it shrinks zloty for zloty.
  const fullAllowance = kids => kids * (P.zr.perChild + P.zr.school / 12) + Math.max(0, kids - 2) * P.zr.big;
  function familyAllowance(income, persons, kids) {
    if (!kids) return 0;
    const full = fullAllowance(kids);
    const over = income - P.zr.crit * persons;
    const v = over <= 0 ? full : full - over;
    return v >= P.zr.min ? v : 0;
  }
  // The law also takes off an employee's flat work costs.
  const netOf = p => p ? p.G - p.soc - (p.fp || 0) - p.nfz - (p.kup || 0) : 0;

  const housingCost = (persons, rent) => P.dm.cost[rent] * (P.dm.m2[Math.min(persons, 6) - 1] + Math.max(0, persons - 6) * P.dm.more);
  function housingAllowance(income, persons, rent) {
    const h = P.dm, cost = housingCost(persons, rent);
    const over = Math.max(0, income / persons - (persons > 1 ? h.crit.more : h.crit.one));
    const v = Math.min(h.max * cost, cost - h.own[Math.min(persons, 5) - 1] * Math.max(0, income)) - over;
    return v >= h.min ? v : 0;
  }

  // Your share of household taxes and benefits = the household with your pay minus the household without it.
  function incomeTaxes(u, s, env) {
    const couple = s.household === 'joint', kids = s.children, pu = couple ? env.partner : null;
    const hh = household(u, pu, kids);
    const wo = household(nobody, pu, kids);
    const ir = hh.total - wo.total;
    let zr = 0, zrWith = 0, zrWo = 0, dm = 0, dmWith = 0, dmWo = 0;
    const persons = (couple ? 2 : 1) + kids;
    // What the household would get if nobody worked isn't counted as taken away by the job.
    if (s.pa && s.regime !== 'minister') {
      const income = (netOf(u) + netOf(pu) - hh.total) / 12, without = pu && pu.G > 0 ? (netOf(pu) - wo.total) / 12 : null;
      zrWith = familyAllowance(income, persons, kids);
      if (without != null) zrWo = familyAllowance(without, persons, kids);
      zr = 12 * (zrWo - zrWith);
      if (s.rent !== 'none') {
        dmWith = housingAllowance(income, persons, s.rent);
        if (without != null) dmWo = housingAllowance(without, persons, s.rent);
        dm = 12 * (dmWo - dmWith);
      }
    }
    return { ir, hh, wo, zr, zrWith, zrWo, dm, dmWith, dmWo, persons, full: fullAllowance(kids) };
  }

  function employerSide(G, kind = 'firm') {
    const z = P.zus, base = Math.min(G, z.cap);
    const em = z.em * base, rent = z.rentEr * base, wyp = z.wyp * G;
    // State bodies don't pay into the wage guarantee fund; MPs aren't employees, so no Labour Fund either.
    const fp = kind === 'mp' ? 0 : z.fp * G, fgsp = kind === 'firm' ? z.fgsp * G : 0;
    return { em, rent, wyp, fp, fgsp, er: em + rent + wyp, fund: fp + fgsp };
  }

  const vatOf = (s, net) => s.vat ? Math.max(0, net) * s.vatRate / (100 + s.vatRate) : 0;

  // Ministers and MPs: ZUS, NFZ and PIT like any employee, no youth relief, no family allowance.
  // An MP salary isn't employment income, so the relief for 4 children or more doesn't cover it.
  function computeMinister(G, s, env, role = s.minRole) {
    const u = employee(G, role !== 'mp' && isBig(s));
    const tax = incomeTaxes(u, { ...s, regime: 'minister', pa: false }, env);
    const emp = employerSide(G, role === 'mp' ? 'mp' : 'state');
    const net = G - u.soc - u.nfz - tax.ir;
    return { G, cost: G + emp.er + emp.fund, net, u, tax, emp, regime: 'minister', role,
      parts: { er: emp.er, fund: emp.fund, sf: 0, ee: u.soc, nfz: u.nfz, ir: tax.ir, zr: 0, dm: 0, vat: vatOf(s, net) } };
  }

  function computeFreelance(G, s, env) {
    const u = selfEmployed(G, KINDS.includes(s.fl) ? s.fl : KINDS[0], isBig(s));
    const tax = incomeTaxes(u, s, env), sf = u.soc + u.fp;
    const net = G - sf - u.nfz - tax.ir - tax.zr - tax.dm;
    return { G, cost: G, net, u, tax, regime: 'freelance',
      parts: { er: 0, fund: 0, sf, ee: 0, nfz: u.nfz, ir: tax.ir, zr: tax.zr, dm: tax.dm, vat: vatOf(s, net) } };
  }

  function compute(G, s, env) {
    if (s.regime === 'minister') return computeMinister(G, s, env);
    if (s.regime === 'freelance') return computeFreelance(G, s, env);
    const u = employee(G, !!s.cadre || isBig(s));
    u.m = G / s.factor;
    const tax = incomeTaxes(u, s, env);
    const emp = employerSide(G);
    const net = G - u.soc - u.nfz - tax.ir - tax.zr - tax.dm;
    return { G, cost: G + emp.er + emp.fund, net, u, tax, emp,
      parts: { er: emp.er, fund: emp.fund, sf: 0, ee: u.soc, nfz: u.nfz, ir: tax.ir, zr: tax.zr, dm: tax.dm, vat: vatOf(s, net) } };
  }

  // The MP allowance: tax-free up to the monthly limit, the rest taxed at the MP's top rate.
  const dietaNet = () => 12 * (P.dieta - Math.max(0, P.dieta - P.dietaFree) * (P.mp * 12 > P.pit.thr ? P.pit.r2 : P.pit.r1));

  const COMP_KEYS = ['er', 'fund', 'sf', 'ee', 'nfz', 'ir', 'zr', 'dm', 'vat'];
  const COMP_COLORS = { er: 'var(--k-er)', fund: 'var(--k-vm)', sf: 'var(--k-ee)', ee: 'var(--k-ee)', nfz: 'var(--k-csg)', ir: 'var(--k-ir)', zr: 'var(--k-pa)', dm: 'var(--k-reg)', vat: 'var(--k-vat)' };
  const ROW_DEFS = [
    { key: 'full', color: 'var(--c-full)', set: COMP_KEYS, base: 'cost' },
    { key: 'work', color: 'var(--c-work)', set: ['er', 'fund', 'sf', 'ee', 'nfz', 'ir', 'zr', 'dm'], base: 'cost' },
    { key: 'employee', color: 'var(--c-emp)', set: ['ee', 'nfz', 'ir', 'zr', 'dm'], base: 'G' },
  ];
  const BASE_TIP = { cost: 'cost', G: 'gross' };

  function tips(x) {
    const s = x.s;
    const row = (label, v) => `<tr><td>${label}</td><td>${eur(v)}</td></tr>`;
    const tot = (label, v) => `<tr class="t"><td>${label}</td><td>${eur(v)}</td></tr>`;
    const rate = (r, d = 2) => pct(r, d);
    const irTable = (h, u) => {
      const joint = h.mode !== 'alone';
      const sl = joint ? slices(h.inc / 2, scaleBr).map(b => ({ ...b, amt: 2 * b.amt })) : h.people.flatMap(p => slices(p.inc, scaleBr));
      const gross = sl.reduce((a, b) => a + b.amt, 0);
      const own = h.apart ? row(`${pct(u.kind === 'liniowy' ? P.self.lin.r : P.self.lump.r, 0)} × ${eur(u.inc)}`, h.own) : '';
      const scaled = h.inc > 0 ? `${row(t(h.apart ? 'tip.irPartner' : 'tip.irIncome'), h.inc)}
        ${sl.map(b => row(`${joint ? '2 × ' : ''}${eur(b.from)} – ${eur(b.to)} × ${pct(b.r, 0)}`, b.amt)).join('')}
        ${row('− ' + t('tip.irReduction'), -(gross - h.base))}${tot(t('tip.irBase'), h.base)}` : '';
      return `${own}${scaled}${h.credit ? row('− ' + t('comp.child'), -h.used) : ''}${h.sol > 0 ? row(t('bd.sol'), h.sol) : ''}${tot(t('tip.irHousehold'), h.total)}`;
    };
    const exemptTip = r => `<h4>${t('bd.exempt')}</h4><p>${isBig(s) ? t('tip.big', eur(P.youth)) : t('tip.youth', eur(P.youth))}</p>${r ? `<p>−${eur(r.u.exempt)}</p>` : ''}${sources('act')}`;
    const ministerTips = {
      gross: r => `<h4>${t('bd.minGross')}</h4><p>${t('tip.minGross', eur2(P.kb))}</p>${r ? `<table>
        ${row(t('tip.minMonth'), r.G / 12)}${tot(t('aYear'), r.G)}</table>` : ''}${sources('reg', 'budget')}`,
      cost: () => `<h4>${t('bd.stateCost')}</h4><p>${t('tip.stateCost')}</p>`,
      fund: r => `<h4>${t('comp.fund')}</h4><p>${t('tip.minFund')}</p>${r ? `<p>${eur(r.parts.fund)}</p>` : ''}${sources('zus')}`,
      zr: () => `<h4>${t('comp.zr')}</h4><p>${t('tip.minZr')}</p>`,
    };
    const tipBuilders = {
      ministerRules: () => `<h4>${t('ministerOn')}</h4><p>${t('tip.ministerRules', eur2(P.kb))}</p>${sources('reg', 'budget', 'mpPay')}`,
      factor12: () => `<h4>${t('tip.monthsPaid', 12)}</h4><p>${t('tip.f12')}</p>`,
      cadre: () => `<h4>${t('cadre')}</h4><p>${t('tip.youth', eur(P.youth))}</p>${sources('act')}`,
      joint: () => `<h4>${t('tip.jointH')}</h4><p>${t('tip.joint')}</p>${sources('act', 'pit')}`,
      paToggle: () => `<h4>${t('includePa')}</h4><p>${t('tip.paToggle')}</p>${sources('zr', 'dm')}`,
      rent: () => {
        const n = (s.household === 'joint' ? 2 : 1) + s.children;
        return `<h4>${t('comp.dm')}</h4><p>${s.rent === 'none' ? t('tip.housingNone') : t('tip.housing', eur(housingCost(n, s.rent)), eur(P.dm.cost[s.rent]), housingCost(n, s.rent) / P.dm.cost[s.rent])}</p>${sources('dm')}`;
      },
      dm: r => {
        const d = r && r.tax;
        return `<h4>${t('comp.dm')}</h4><p>${t('tip.dm', pct(P.dm.own[Math.min(d ? d.persons : 1, 5) - 1], 0), pct(P.dm.max, 0), eur(P.dm.crit.one), eur(P.dm.crit.more))}</p>${d && s.rent !== 'none' ? `<table>
          ${row(t('tip.dmCost'), housingCost(d.persons, s.rent))}
          ${row(t('tip.zrWith'), d.dmWith)}
          ${d.dmWo ? row('− ' + t('tip.zrWithout'), -d.dmWo) : ''}
          ${tot(t('tip.zrYear'), -r.parts.dm)}</table>` : ''}${sources('dm', 'dmLimits')}`;
      },
      gross: r => `<h4>${t('bd.gross')}</h4><p>${r ? t('tip.grossCalc', eur2(r.u.m), s.factor, eur(r.G)) : ''} ${t('tip.gross')}</p>`,
      cost: r => {
        if (!r) return `<h4>${t('tip.costH')}</h4><p>${t('tip.costShort')}</p>`;
        return `<h4>${t('bd.cost')}</h4><table>${row(t('bd.gross'), r.G)}${row(t('comp.er'), r.parts.er)}${row(t('comp.fund'), r.parts.fund)}${tot(t('tip.costH'), r.cost)}</table><p class="m">${t('tip.costM')}</p>`;
      },
      er: r => `<h4>${t('comp.er')}</h4><p>${t('tip.er', eur(P.zus.cap))}</p>${r ? `<table>
          ${row(`${t('tip.em')} ${rate(P.zus.em)}`, r.emp.em)}
          ${row(`${t('tip.rent')} ${rate(P.zus.rentEr)}`, r.emp.rent)}
          ${row(`${t('tip.wyp')} ${rate(P.zus.wyp)}`, r.emp.wyp)}
          ${tot(`${t('total')} ${pct(r.parts.er / r.G, 2)}`, r.parts.er)}</table>` : ''}${sources('zus', 'cap')}`,
      fund: r => `<h4>${t('comp.fund')}</h4><p>${t('tip.fund')}</p>${r ? `<table>
          ${row(`${t('tip.fp')} ${rate(P.zus.fp)}`, r.emp.fp)}
          ${r.emp.fgsp ? row(`${t('tip.fgsp')} ${rate(P.zus.fgsp)}`, r.emp.fgsp) : ''}
          ${tot(t('total'), r.parts.fund)}</table>` : ''}${sources('zus')}`,
      ee: r => `<h4>${t('comp.ee')}</h4><p>${t('tip.ee', eur(P.zus.cap))}</p>${r ? `<table>
          ${row(`${t('tip.em')} ${rate(P.zus.em)}`, r.u.em)}
          ${row(`${t('tip.rent')} ${rate(P.zus.rentEe)}`, r.u.rent)}
          ${row(`${t('tip.chor')} ${rate(P.zus.chor)}`, r.u.chor)}
          ${tot(t('youPay'), r.u.soc)}</table>` : ''}${sources('zus', 'cap')}`,
      nfz: r => `<h4>${t('comp.nfz')}</h4><p>${t('tip.nfz')}</p>${r ? `<table>
          ${row(`9% × (${eur(r.G)} − ${eur(r.u.soc)})`, r.u.nfz)}</table>` : ''}${sources('pit')}`,
      kup: r => `<h4>${t('bd.kup')}</h4><p>${t('tip.kup')}</p>${r ? `<p>−${eur(r.u.kup)}</p>` : ''}${sources('act')}`,
      exempt: exemptTip,
      taxable: r => `<h4>${t('bd.taxablePl')}</h4><p>${t('tip.taxable', r ? ` = <b>${eur(r.u.inc)}</b>` : '')}</p>${sources('pit')}`,
      ir: r => {
        if (!r) return `<h4>${t('comp.ir')}</h4><p>${t('tip.irShort')}</p>${sources('act', 'pit')}`;
        const h = r.tax.hh;
        return `<h4>${t('comp.ir')}</h4><p class="m">${t('tip.irM', h.apart ? r.u.kind : h.mode)}</p><table>
          ${irTable(h, r.u)}
          ${r.tax.wo.total ? `${row('− ' + t('tip.irWithout'), -r.tax.wo.total)}${tot(t('tip.irYours'), r.parts.ir)}` : ''}
          </table>${sources('act', 'pit')}`;
      },
      sol: r => `<h4>${t('bd.sol')}</h4><p>${t('tip.sol', eur(P.sol.thr), pct(P.sol.r, 0))}</p>${r ? `<p>${eur(r.u.sol)}</p>` : ''}${sources('act')}`,
      child: r => {
        const h = r && r.tax.hh;
        return `<h4>${t('comp.child')}</h4><p>${t('tip.child', eur(P.childLimit))}</p>${h && h.credit ? `<table>
          ${row(t('tip.childFull', s.children), h.credit)}
          ${row(t('tip.childUsed'), h.used)}</table>` : ''}${sources('act')}`;
      },
      zr: r => {
        const d = r && r.tax;
        return `<h4>${t('comp.zr')}</h4><p>${t('tip.zr', eur(P.zr.crit), eur(P.zr.perChild), eur(P.zr.big), eur(P.zr.school), eur(P.zr.min))}</p>${d && d.full ? `<table>
          ${row(t('tip.zrFull', s.children), d.full)}
          ${row(t('tip.zrWith'), d.zrWith)}
          ${d.zrWo ? row('− ' + t('tip.zrWithout'), -d.zrWo) : ''}
          ${tot(t('tip.zrYear'), -r.parts.zr)}</table>` : ''}${sources('zr', 'zrAmounts')}`;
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
      sf: r => `<h4>${t('comp.sf')}</h4><p>${t('tip.sf', eur(P.self.base))}</p>${r ? `<table>
          ${['em', 'rent', 'chor', 'wyp', 'fp'].map(k => row(`${t('tip.' + k)} ${rate(P.self[k])}`, 12 * selfMonth[k])).join('')}
          ${tot(t('youPay'), r.parts.sf)}</table>` : ''}${sources('zus')}`,
      nfz: r => {
        const l = P.self.lump, b = r && l.bands.find(b => r.G - r.u.soc <= b[0]);
        return `<h4>${t('comp.nfz')}</h4><p>${s.fl === 'ryczalt' ? t('tip.nfzLump', eur(l.bands[0][0]), eur(l.bands[1][0])) : t('tip.nfzInc', pct(s.fl === 'liniowy' ? P.self.lin.nfz : P.nfz), eur2(NFZ_MIN / 12), s.fl === 'liniowy' ? eur(P.self.lin.ded) : '')}</p>${r ? `<table>
          ${s.fl === 'ryczalt' ? tot(`12 × 9% × ${pct(b[1], 0)} × ${eur2(l.avg)}`, r.u.nfz) : tot(t('youPay'), r.u.nfz)}</table>` : ''}${sources(s.fl === 'liniowy' ? 'healthCap' : 'zus')}`;
      },
      taxable: r => `<h4>${t(s.fl === 'ryczalt' ? 'bd.taxableLump' : 'bd.taxableSelf')}</h4><p>${t('tip.taxableSelf', s.fl)}${r ? ` <b>${eur(r.u.inc)}</b>` : ''}</p>${sources(s.fl === 'ryczalt' ? 'lump' : 'act')}`,
      apart: r => `<h4>${t('bd.apart')}</h4><p>${t('tip.apart')}</p>${r ? `<p>${eur(r.tax.ir - r.u.own - r.u.sol)}</p>` : ''}${sources('act')}`,
      net: r => `<h4>${t('f.yourNetSalary')}</h4><p>${t('tip.netSelf')}${r ? ` <b>${eur(r.net / 12)}</b>${x.perUnit()}` : ''}</p>`,
    };
    return { tipBuilders, ministerTips, freelanceTips };
  }

  function breakdown(r) {
    const p = r.parts, u = r.u, min = r.regime === 'minister', h = r.tax.hh;
    const taxLines = L => {
      L.push({ op: p.ir < 0 ? '+' : '−', k: 'ir', label: t(p.ir < 0 ? 'bd.irRefund' : 'comp.ir'), v: Math.abs(p.ir), tax: p.ir });
      const lost = h.apart ? r.tax.ir - u.own - u.sol : 0;
      if (lost > .5) L.push({ op: '', k: 'apart', label: t('bd.apart'), v: lost, cls: 'sub' });
      if (!h.apart && h.used > .5) L.push({ op: '', k: 'child', label: t('bd.childIn'), v: h.used, cls: 'sub' });
      if (u.sol > .5) L.push({ op: '', k: 'sol', label: t('bd.solIn'), v: u.sol, cls: 'sub' });
      for (const k of ['zr', 'dm']) if (Math.abs(p[k]) > .5) L.push({ op: p[k] < 0 ? '+' : '−', k, label: t(k + (p[k] < 0 ? 'Received' : 'Lost')), v: Math.abs(p[k]), tax: p[k] });
      return L;
    };
    if (r.regime === 'freelance') return [
      ...taxLines([
        { op: '', k: 'gross', label: t('f.basis.gross'), v: r.G },
        { op: '−', k: 'sf', label: t('comp.sf'), v: p.sf, tax: p.sf },
        { op: '−', k: 'nfz', label: t('comp.nfz'), v: p.nfz, tax: p.nfz },
        ...(u.exempt > 0 ? [{ op: '', k: 'exempt', label: t('bd.exempt'), v: u.exempt, cls: 'sub' }] : []),
        { op: '', k: 'taxable', label: t(u.kind === 'ryczalt' ? 'bd.taxableLump' : 'bd.taxableSelf'), v: u.inc, cls: 'sub' },
      ]),
      { op: '=', k: 'net', label: t('f.yourNetSalary'), v: r.net, cls: 'tot' },
    ];
    const L = [
      { op: '', k: 'gross', label: t(min ? 'bd.minGross' : 'bd.gross'), v: r.G },
      { op: '+', k: 'er', label: t('comp.er'), v: p.er, tax: p.er, cls: 'sub' },
    ];
    if (p.fund > 0) L.push({ op: '+', k: 'fund', label: t('comp.fund'), v: p.fund, tax: p.fund, cls: 'sub' });
    L.push(
      { op: '=', k: 'cost', label: t(min ? 'bd.stateCost' : 'bd.cost'), v: r.cost, cls: 'tot' },
      { op: '', k: 'gross', label: t(min ? 'bd.minGross' : 'bd.gross'), v: r.G },
      { op: '−', k: 'ee', label: t('comp.ee'), v: u.soc, tax: u.soc },
      { op: '−', k: 'nfz', label: t('comp.nfz'), v: u.nfz, tax: u.nfz },
    );
    if (u.exempt > 0) L.push({ op: '', k: 'exempt', label: t('bd.exempt'), v: u.exempt, cls: 'sub' });
    if (u.kup > 0) L.push({ op: '', k: 'kup', label: t('bd.kup'), v: u.kup, cls: 'sub' });
    L.push({ op: '=', k: 'taxable', label: t('bd.taxablePl'), v: u.inc, cls: 'sub' });
    taxLines(L);
    L.push({ op: '=', k: 'net', label: t('bd.net'), v: r.net, cls: 'tot' });
    return L;
  }

  // Thresholds are searched on the model, so they move with the household, the reliefs and the scheme.
  function zones(x) {
    const s = x.s, env = x.env(), n = x.months(), STEP = 500, fl = s.regime === 'freelance', lump = fl && s.fl === 'ryczalt', apart = fl && s.fl !== 'skala';
    const at = m => compute(m * n, s, env), point = (k, kind, m, ...args) => m != null && m > STEP && { k, kind, band: [m, m], args };
    const first = test => x.firstMonthly(m => test(at(m)));
    const free = P.pit.red / P.pit.r1, out = [];

    if (s.pa && s.children > 0 && s.regime !== 'minister') {
      const full = fullAllowance(s.children);
      const start = x.firstMonthly(m => at(m).tax.zrWith < full - .5, 0, 50000), end = start == null ? null : x.firstMonthly(m => at(m).tax.zrWith <= 0, start, 50000);
      if (end != null && end > start + 1) out.push({ k: 'allowance', kind: 'trap', band: [start, end], args: [eur(P.zr.crit), eur(full), eur(P.zr.min), x.fmtM(MIN_WAGE, 1), fl] });
    }
    if (s.pa && s.rent !== 'none' && s.regime !== 'minister') {
      const n = (s.household === 'joint' ? 2 : 1) + s.children, most = P.dm.max * housingCost(n, s.rent), got = m => at(m).tax.dmWith;
      const start = x.firstMonthly(m => got(m) < most - .5, 0, 50000), end = x.firstMonthly(m => got(m) <= 0, 0, 50000);
      const fast = x.firstMonthly(m => got(m) <= 0 || (netOf(at(m).u) + netOf(env.partner) * (s.household === 'joint') - at(m).tax.hh.total) / 12 / n > P.dm.crit[n > 1 ? 'more' : 'one'], 0, 50000);
      if (end > start + STEP) out.push({ k: 'housing', kind: 'trap', band: [Math.max(.01, start), end], args: [pct(P.dm.own[Math.min(n, 5) - 1], 0), eur(got(.01)), eur(P.dm.min), fast < end - 1 ? x.fmtM(fast, 50) + x.perUnit() : '', n] });
    }
    // One child: the credit goes in one blow once the parents' income passes the limit.
    if (s.children === 1) out.push(point('oneChild', 'cliff', first(r => r.tax.hh.credit === 0), eur2(P.child[0]), eur(P.childLimit)));

    if (fl) {
      const fixed = first(r => r.G > r.u.soc + r.u.fp + r.u.nfz + .01), self = selfMonth.soc + selfMonth.fp;
      out.push({ k: 'fixed', kind: 'trap', band: [0, fixed], args: [eur2(self), eur2(lump ? lumpHealth(0) / 12 : NFZ_MIN / 12)] });
      if (lump) P.self.lump.bands.slice(0, 2).forEach(([lim], i) => {
        const now = lumpHealth(lim) / 12, then = lumpHealth(lim + 1) / 12;
        out.push(point(i ? 'health3' : 'health2', 'cliff', lim / 12 + selfMonth.soc, eur(lim), eur2(now), eur2(then), eur(12 * (then - now))));
      });
      if (apart) {
        const own = first(r => r.u.own > .01);
        if (own != null && own > fixed + STEP) out.push(point('ownStart', 'step', own, pct(lump ? P.self.lump.r : P.self.lin.r, 0), eur(P.youth)));
      }
    }
    const health = fl && !lump ? first(r => r.u.nfz > NFZ_MIN + .01) : null;
    const begin = apart ? null : first(r => r.tax.hh.base - r.tax.wo.base > .01);
    const start = begin != null && begin > (fl ? out.find(z => z && z.k === 'fixed').band[1] : 0) ? begin : null;
    const top = apart ? null : first(r => (r.tax.hh.halved ? r.tax.hh.inc / 2 : r.tax.hh.inc) > P.pit.thr);
    const way = s.household === 'joint' ? 'joint' : s.children > 0 ? 'parent' : 'alone';
    const relief = !apart && (isBig(s) ? 'big' : s.cadre && s.regime === 'employee' ? 'young' : '');
    const startArgs = [eur(free), eur(2 * free), way, pct(P.pit.r1, 0), relief, eur(P.youth)];
    if (health != null && start != null && Math.abs(health - start) < STEP) {
      out.push({ k: 'startBoth', kind: 'step', band: [Math.min(health, start), Math.max(health, start)], args: [...startArgs, eur2(NFZ_MIN / 12)] });
    } else {
      out.push(point('healthUp', 'step', health, eur2(NFZ_MIN / 12), pct(s.fl === 'liniowy' ? P.self.lin.nfz : P.nfz), s.fl));
      out.push(point('taxStart', 'step', start, ...startArgs));
    }
    // When the 32% rate and the ZUS ceiling meet at the same pay they cancel out, and the line stays flat.
    const cap = fl ? null : P.zus.cap / n, meet = cap != null && top != null && Math.abs(cap - top) < STEP;
    if (!meet) {
      out.push(point('bracket', 'step', top, eur(P.pit.thr), eur(2 * P.pit.thr), way, pct(P.pit.r1, 0), pct(P.pit.r2, 0)));
      if (cap != null) out.push(point('ceiling', 'relief', cap, eur(P.zus.cap), pct(P.zus.em + P.zus.rentEe, 2), pct(P.zus.em + P.zus.rentEr, 2)));
    }
    if (!lump) out.push(point('solidarity', 'step', first(r => r.u.sol > 0), eur(P.sol.thr), pct(P.sol.r, 0)));
    return out.filter(Boolean).sort((a, b) => a.band[0] - b.band[0]);
  }

  // Social benefits a month on 1 January 2027, for the compare page and the map: see `social` in add_country.md.
  const SOCIAL = {
    minIncome: { name: 'zasiłek okresowy', single: 505, couple: 823, couple2: 1646, housing: 'separate', housingSingle: null, from: '2025-01', src: ['https://www.gov.pl/web/rodzina/zasilek-okresowy', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'] },
    unemployment: { name: 'zasiłek dla bezrobotnych', rate: 24, base: 'flat', rateLater: 18, laterFrom: 4, min: null, max: null, atMedian: 1783.9, months: 6, needMonths: 12, needWithin: 18, from: '2026-06', src: ['https://zielonalinia.gov.pl/zasilek-dla-bezrobotnych-wysokosc-swiadczenia-od-czerwca-2026-r/', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'] },
    child: { name: 'świadczenie wychowawcze (800 plus)', one: P.b800, two: 2 * P.b800, tested: false, until: 18, from: '2026-01', src: ['https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'] },
    leave: { motherWeeks: 20, motherPay: 86, fatherWeeks: 2, fatherPay: 86, sharedWeeks: 41, sharedPay: 60, from: '2026-01', src: ['https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en', 'https://api.sejm.gov.pl/eli/acts/DU/2026/854/text.pdf'], fatherReserved: 11 },
    sick: { pay: 69, waitDays: 0, employerWeeks: 4.7, maxWeeks: 26, from: '2026-01', src: ['https://api.sejm.gov.pl/eli/acts/DU/2026/854/text.pdf', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'] },
    pension: { ageMen: 65, ageWomen: 60, floor: 1229, minFull: 1978.49, from: '2026-03', src: ['https://www.zus.pl/baza-wiedzy/skladki-wskazniki-odsetki/wskazniki/emerytury-i-renty', 'https://www.gov.pl/web/rodzina/zasilek-staly', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'] },
    health: { kind: 'insurance' },
    // No recent official source confirms these.
    unsure: [],
  };

  return {
    social: SOCIAL,
    P, SRC, REF_WAGES, POLITICIANS, ROW_DEFS, COMP_KEYS, COMP_COLORS, BASE_TIP,
    currency: 'PLN', nextStep: 500,
    regions: [], sizes: [], minRoles: MIN_ROLES, factors: [12], factorDigits: 0, vatStandard: 23,
    features: { cadre: true, pa: true, partsHint: true },
    communes: false,
    local: null,
    state: { salary: 7000, factor: 12, minRole: 'min', cadre: false, pa: true, commune: '', region: '', local: 0, vatRate: 23, size: '', rent: 'none' },
    benefits: ['zr', 'dm'], rents: RENTS,
    urlFields: { young: ['cadre', 'bool'], zr: ['pa', 'bool'], rent: ['rent', 'str', RENTS], role: ['minRole', 'str', MIN_ROLES] },
    minSalary: role => GOV[role],
    env: s => ({ partner: employee(Math.max(0, Number(s.partnerGross) || 0), isBig(s)) }),
    compute,
    own: (p, plain, env) => {
      const allow = p.regime === 'mp' ? dietaNet() : 0;
      return { net: computeMinister(p.lo, plain, env, p.regime).net + allow, allow };
    },
    segLabels: { zr: 'zrLost', dm: 'dmLost' }, recvLabels: { ir: 'irRefund', zr: 'zrReceived', dm: 'dmReceived' },
    partsHint: x => x.s.children > 0 ? t('partsHint', eur(P.b800 * x.s.children)) : '',
    polNote: p => p.regime === 'mp' ? 'polNote.mp' : 'polNote.minister',
    polTipNote: p => 'polTipNote.' + p.role,
    polSrc: p => t('src.pol.' + (p.role || p.key)),
    polNoteLink: 'reg',
    refKeys: ['er', 'ee', 'nfz', 'ir', 'child', 'zr', 'vat', 'minister', 'freelance', 'notIncl'],
    GAPS: ['zr', 'dm', 'benOut', 'smallAid', 'accident', 'labourFund', 'married', 'annual', 'freelance', 'lumpRate', 'lumpAllowance', 'check', 'y2027', 'wages', 'mpInsurance', 'mpAllow', 'seniority', 'nbp', 'orlen', 'notIncl'],
    tips, breakdown, zones,
    freelance: {
      kinds: KINDS, max: { ryczalt: P.self.lump.max }, hideCadre: true,
      src: { ryczalt: ['lump', 'zus'], liniowy: ['act', 'healthCap', 'zus'], skala: ['act', 'zus'] },
    },
  };
};
