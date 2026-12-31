// Czech salary rules for income year 2026. Loaded by ../index.html?country=cz.
window.TAX_COUNTRY = ({ t, eur, eur2, num, pct, int, vr, esc, link, sources }) => {
  const INF = Infinity;
  const MIN_ROLES = ['mp', 'minister', 'pm'];
  // Olomouc for 'own' and 'mid', Most for 'low', Prague for 'top'.
  const RENTS = ['own', 'low', 'mid', 'top'];

  const P = {
    avg: 48967,
    maxBase: 2350416,
    top: 1762812,
    low: .15, high: .23,
    // Reference table: rates on gross pay.
    brackets: [[1762812, .15], [INF, .23]],
    payer: 30840,
    spouse: { amount: 24840, limit: 68000 },
    kids: [15204, 22320, 27840],
    bonusMin: 134400,
    ee: { soc: .071, hlth: .045 },
    er: { soc: .248, hlth: .09 },
    // Self-employed, main activity. The social minimum is 35% of the average wage for all of 2026 (law in force since July).
    fl: {
      flat: .6, flatMax: 1200000, socShare: .55, hlthShare: .5, soc: .292, hlth: .135,
      socMin: 17139 * 12, hlthMin: 24483.5 * 12,
      band: { max: 1500000, soc: 5756 * 12, hlth: 3306 * 12, tax: 100 * 12 },
    },
    // Superdávka, monthly, rules of October to December 2026. Housing costs are for 1, 2, 3, 4 and 5+ people.
    sd: {
      min: { single: 5500, first: 5000, next: 3750, child: 3050, under6: 2480 },
      live: { to: 1.43, share: .7 }, home: { share: .3, extra: .1, from: 2 },
      kid: { low: 500, full: 1000, from: 3, to: 4 }, work: { share: .4, from: 1.6, cut: .3 },
      support: [2500, 1000], avg: 47500, selfFloor: .8,
      energy: [2300, 2800, 3300, 3800, 4300], loneEnergy: 1.4,
      rent: { own: [3520, 4465, 5200, 5310, 5405], low: [7181, 8892, 9838, 10560, 10920], mid: [9680, 11990, 13600, 13710, 13770], top: [13380, 16190, 18570, 19710, 19820] },
      loneRent: { own: [4610, 5670, 6590, 6870, 6880], low: [9403, 11382, 12676, 13370, 13978], mid: [12310, 14770, 16762, 17370, 17380], top: [16810, 19770, 22794, 24370, 24880] },
    },
  };
  const MIN_WAGE = 22400;
  const FL_KINDS = ['vydaje', 'pausal'];

  // Monthly gross: minimum wage 2026, ČSÚ median (Q4 2025, the last one published) and mean (Q3 2026).
  const REF_WAGES = [
    { key: 'min', m: MIN_WAGE, year: 2026, color: '--w-min' },
    { key: 'med', m: 45523, year: 2025, color: '--w-med' },
    { key: 'avg', m: 50463, year: 2026, color: '--w-avg' },
  ];

  // Monthly salary and tax-free expense allowance from 1 January 2026. Only the highest salary is paid.
  const ROLE = {
    pm: { m: 308700, allow: 39400 },
    minister: { m: 219300, allow: 32000 },
    mp: { m: 115000, allow: 17100 },
  };
  const DOC_PAY = 'https://www.e15.cz/platy-politiku-2026';
  const POLITICIANS = [
    { kind: 'stat', key: 'pm', icon: '⭐', regime: 'pm', lo: ROLE.pm.m * 12, hi: ROLE.pm.m * 12, url: DOC_PAY },
    { kind: 'stat', key: 'minister', icon: '💼', regime: 'minister', lo: ROLE.minister.m * 12, hi: ROLE.minister.m * 12, url: DOC_PAY },
    { kind: 'stat', key: 'mp', icon: '🏛️', regime: 'mp', lo: ROLE.mp.m * 12, hi: ROLE.mp.m * 12, url: DOC_PAY },
    { kind: 'gov', name: 'Petr Pavel', role: 'president', lo: 383200 * 12, hi: 383200 * 12, url: DOC_PAY },
    { kind: 'gov', name: 'Aleš Michl', role: 'cnb', lo: 782463 * 12, hi: 782463 * 12, url: 'https://www.seznamzpravy.cz/clanek/ekonomika-finance-guverner-cnb-ales-michl-bere-vic-nez-sef-fedu-302957' },
    { kind: 'corp', name: 'Daniel Beneš', role: 'cez', lo: 53000000, hi: 53000000, url: 'https://www.seznamzpravy.cz/clanek/ekonomika-finance-reditele-cez-si-mezirocne-pohorsili-vloni-vydelali-191-milionu-305140' },
  ];

  const SRC = {
    limits: 'https://www.forvismazars.com/cz/cs/prehledy/newslettery/newslettery-ze-mzdove-oblasti/payroll-newslettery-2026/payroll-newsletter-archiv-2026/zmeny-ve-mzdovych-limitech-a-sazbach-od-roku-2026',
    cssz: 'https://www.cssz.gov.cz/web/cz/-/prehled-nejdulezitejsich-udaju-pro-socialni-zabezpeceni-v-roce-2026',
    credits: 'https://portal.pohoda.cz/dane-ucetnictvi-mzdy/mzdy-a-prace/danove-zvyhodneni-na-deti-a-slevy-na-dani-v-roce-2026/',
    minWage: 'https://mpsv.gov.cz/minimalni-mzda',
    wages: 'https://csu.gov.cz/rychle-informace/prumerne-mzdy-3-ctvrtleti-2026',
    median: 'https://csu.gov.cz/rychle-informace/prumerne-mzdy-4-ctvrtleti-2025',
    vat: 'https://www.financnisprava.gov.cz/cs/dane/dane/dan-z-pridane-hodnoty',
    polPay: DOC_PAY,
    taxLaw: 'https://www.zakonyprolidi.cz/cs/1992-586',
    socLaw: 'https://www.zakonyprolidi.cz/cs/1992-589',
    hlthLaw: 'https://www.zakonyprolidi.cz/cs/1992-592',
    flSoc: 'https://www.cssz.gov.cz/web/cz/-/informace-pro-osvc-o-zmene-pojistneho-na-duchodove-pojisteni-od-1-7-2026',
    pausal: 'https://www.e15.cz/pausalni-dan-2027',
    flCalc: 'https://www.e15.cz/kalkulacka-vypocet-cisteho-zisku-osvc',
    sdLaw: 'https://www.zakonyprolidi.cz/cs/2025-151',
    sdGuide: 'https://www.ochrance.cz/letaky/superdavka/superdavka.pdf',
    sdRent: 'https://www.zakonyprolidi.cz/cs/2026-169',
    sdMin: 'https://www.zakonyprolidi.cz/cs/2006-110',
  };

  // Health insurance is due on at least the minimum wage: the employee pays both shares of the gap.
  const employee = G => {
    const soc = P.ee.soc * Math.min(G, P.maxBase), own = P.ee.hlth * G;
    const top = Math.min(G - soc - own, (P.ee.hlth + P.er.hlth) * Math.max(0, MIN_WAGE * 12 - G));
    return { G, base: G, soc, hlth: own + top, top, ins: soc + own + top };
  };

  // Contributions can't take more than the turnover here: a very small one would really mean a loss.
  function freelancer(G, kind) {
    const F = P.fl;
    if (kind === 'pausal') {
      const soc = Math.min(G, F.band.soc), hlth = Math.min(G - soc, F.band.hlth);
      return { G, kind, base: 0, exp: 0, soc, hlth, ins: soc + hlth, flatTax: Math.min(G - soc - hlth, F.band.tax) };
    }
    const exp = Math.min(F.flat * G, F.flatMax), base = G - exp;
    const socBase = Math.min(P.maxBase, Math.max(F.socMin, F.socShare * base)), hlthBase = Math.max(F.hlthMin, F.hlthShare * base);
    const soc = Math.min(G, F.soc * socBase), hlth = Math.min(G - soc, F.hlth * hlthBase);
    return { G, kind, base, exp, socBase, hlthBase, soc, hlth, ins: soc + hlth };
  }
  const employerSide = G => {
    const soc = P.er.soc * Math.min(G, P.maxBase), hlth = P.er.hlth * G;
    return { soc, hlth, er: soc + hlth };
  };

  // Tax before credits. An employee's base is gross pay (no super-gross since 2021).
  const rawTax = b => P.low * Math.min(b, P.top) + P.high * Math.max(0, b - P.top);

  // One taxpayer: credits, then the child credit, which becomes a bonus past zero tax if they earned 6x the minimum wage.
  // The flat-rate tax (paušální daň) replaces all of that by a fixed amount, without any credit.
  function personTax(p, spouseCredit, kidCredit) {
    const { G, base } = p;
    if (p.kind === 'pausal') return { G, base, flat: true, raw: p.flatTax, credits: 0, spouseCredit: false, pre: p.flatTax, kidCredit, kidsUsed: 0, canBonus: false, tax: p.flatTax };
    const raw = rawTax(base);
    const credits = P.payer + (spouseCredit ? P.spouse.amount : 0);
    const pre = Math.max(0, raw - credits);
    const canBonus = G >= P.bonusMin;
    const kidsUsed = canBonus ? kidCredit : Math.min(kidCredit, pre);
    return { G, base, raw, credits, spouseCredit, pre, kidCredit, kidsUsed, canBonus, tax: pre - kidsUsed };
  }

  const kidAmounts = n => Array.from({ length: n }, (_, i) => P.kids[Math.min(i, 2)]);

  // A couple can split the children between them; the household keeps the split with the lowest total.
  function householdTax(mine, partner, kids, under3) {
    const amounts = kidAmounts(kids);
    const total = amounts.reduce((a, b) => a + b, 0);
    if (!partner) {
      const me = personTax(mine, false, total);
      return { me, them: null, total: me.tax, pre: me.pre, kidsMine: total };
    }
    const spMe = under3 > 0 && partner.G <= P.spouse.limit;
    const spThem = under3 > 0 && mine.G <= P.spouse.limit;
    const n3 = Math.max(0, kids - 2);
    let best = null;
    for (const a of kids >= 1 ? [0, 1] : [0]) for (const b of kids >= 2 ? [0, 1] : [0]) for (let c = 0; c <= n3; c++) {
      const kidsMine = a * P.kids[0] + b * P.kids[1] + c * P.kids[2];
      const me = personTax(mine, spMe, kidsMine), them = personTax(partner, spThem, total - kidsMine);
      const sum = me.tax + them.tax;
      if (!best || sum < best.total - 1e-9) best = { me, them, total: sum, pre: me.pre + them.pre, kidsMine };
    }
    return best;
  }

  const none = { G: 0, base: 0 };

  // Your share = the household with your pay minus the household without it.
  function incomeTaxes(u, s, env) {
    const couple = s.household === 'joint', pu = couple ? env.partner : null;
    const hh = householdTax(u, pu, s.children, s.under3);
    const wo = couple ? householdTax(none, pu, s.children, s.under3) : null;
    const preWo = wo ? wo.pre : 0, totWo = wo ? wo.total : 0;
    const ir = hh.pre - preWo;
    const kids = (hh.total - hh.pre) - (totWo - preWo);
    return { hh, wo, ir, kids };
  }

  // The household's monthly superdávka. The tax bonus for children isn't in the income the law lists, so the tax counts from zero up.
  function superdavka(people, s) {
    const D = P.sd, couple = s.household === 'joint', kids = s.children, lone = !couple && kids > 0;
    const small = Math.min(s.under3, kids), n = Math.min(5, (couple ? 2 : 1) + kids) - 1;
    const min = couple || kids ? D.min.first + (couple ? D.min.next : 0) + small * D.min.under6 + (kids - small) * D.min.child : D.min.single;
    const support = lone ? D.support[0] + D.support[1] * (kids - 1) : 0;
    let pay = 0, work = 0;
    for (const { u, tax } of people) {
      const own = Math.max(0, u.base - u.ins - Math.max(0, tax.tax)) / 12, flat = u.kind === 'pausal';
      pay += flat ? D.avg : u.kind ? Math.max(D.selfFloor * D.avg, own) : own;
      work += flat ? D.avg : own;
    }
    const y = pay + support, r = y / min;
    const costs = (lone ? D.loneRent : D.rent)[s.rent][n] + D.energy[n] * (lone ? D.loneEnergy : 1);
    const home = Math.max(0, costs - D.home.share * y - D.home.extra * Math.max(0, y - D.home.from * min));
    const live = r <= D.live.to ? Math.max(0, min - D.live.share * y) : 0;
    const kid = kids * (r <= D.live.to && !lone ? D.kid.low : D.kid.full * Math.max(0, Math.min(1, (D.kid.to - r) / (D.kid.to - D.kid.from))));
    const over = Math.max(0, y - D.work.from * min);
    const job = home + live + kid > 0 ? Math.max(0, D.work.share * Math.max(0, work - over) - D.work.cut * over) : 0;
    return { min, y, r, support, costs, home, live, kid, job, total: home + live + kid + job };
  }

  // What the household would get if nobody worked isn't counted as taken away by the job.
  function benefitShare(u, s, env, tax) {
    if (!s.pa || s.regime === 'minister') return { ben: 0, det: null, without: 0 };
    const pu = s.household === 'joint' && env.partner.G > 0 ? env.partner : null;
    const det = superdavka([{ u, tax: tax.hh.me }, ...(pu ? [{ u: pu, tax: tax.hh.them }] : [])], s);
    const detWo = pu ? superdavka([{ u: pu, tax: tax.wo.them }], s) : null, without = detWo ? detWo.total : 0;
    return { ben: 12 * (det.total - without), det, detWo, without };
  }

  function compute(G, s, env) {
    const fl = s.regime === 'freelance';
    const u = fl ? freelancer(G, s.fl) : employee(G);
    u.m = G / (fl ? 12 : s.factor);
    const tax = incomeTaxes(u, s, env);
    const emp = fl ? { soc: 0, hlth: 0, er: 0 } : employerSide(G);
    Object.assign(tax, benefitShare(u, s, env, tax));
    const net = G - u.ins - tax.ir - tax.kids + tax.ben;
    const vatShare = s.vatRate / (100 + s.vatRate);
    const vat = s.vat ? Math.max(0, net) * vatShare : 0;
    return { G, cost: G + emp.er, net, u, tax, emp, vatShare, regime: s.regime === 'employee' ? undefined : s.regime,
      parts: { er: emp.er, ee: fl ? 0 : u.ins, sf: fl ? u.soc : 0, sh: fl ? u.hlth : 0, ir: tax.ir, kids: tax.kids, ben: -tax.ben, vat } };
  }

  const COMP_KEYS = ['er', 'ee', 'sf', 'sh', 'ir', 'kids', 'ben', 'vat'];
  const COMP_COLORS = { er: 'var(--k-er)', ee: 'var(--k-ee)', sf: 'var(--k-ee)', sh: 'var(--k-csg)', ir: 'var(--k-ir)', kids: 'var(--k-reg)', ben: 'var(--k-pa)', vat: 'var(--k-vat)' };
  const ROW_DEFS = [
    { key: 'full', color: 'var(--c-full)', set: ['er', 'ee', 'sf', 'sh', 'ir', 'kids', 'ben', 'vat'], base: 'cost' },
    { key: 'work', color: 'var(--c-work)', set: ['er', 'ee', 'sf', 'sh', 'ir', 'kids', 'ben'], base: 'cost' },
    { key: 'employee', color: 'var(--c-emp)', set: ['ee', 'ir', 'kids', 'ben'], base: 'G' },
  ];
  const BASE_TIP = { cost: 'cost', G: 'gross' };

  function tips(x) {
    const s = x.s;
    const row = (label, v) => `<tr><td>${label}</td><td>${eur(v)}</td></tr>`;
    const tot = (label, v) => `<tr class="t"><td>${label}</td><td>${eur(v)}</td></tr>`;
    const capped = G => Math.min(G, P.maxBase);
    const irTable = (p, label) => `${label ? `<tr><td colspan="2"><b>${label}</b></td></tr>` : ''}
      ${p.flat ? tot(t('tip.irFlat'), p.pre) : irRows(p)}`;
    const irRows = p => `${row(`${pct(P.low, 0)} × ${eur(Math.min(p.base, P.top))}`, P.low * Math.min(p.base, P.top))}
      ${p.base > P.top ? row(`${pct(P.high, 0)} × ${eur(p.base - P.top)}`, P.high * (p.base - P.top)) : ''}
      ${row('− ' + t('bd.payer'), -Math.min(p.raw, P.payer))}
      ${p.spouseCredit ? row('− ' + t('bd.spouse'), -Math.min(Math.max(0, p.raw - P.payer), P.spouse.amount)) : ''}
      ${tot(t('tip.irPre'), p.pre)}`;
    const ministerTips = {
      gross: r => `<h4>${t('bd.minGross')}</h4><p>${t('tip.minGross', eur(ROLE[s.minRole].allow * 12))}</p>${sources('polPay')}`,
      cost: () => `<h4>${t('bd.stateCost')}</h4><p>${t('tip.stateCost')}</p>`,
    };
    const tipBuilders = {
      ministerRules: () => `<h4>${t('ministerOn')}</h4><p>${t('tip.ministerRules')}</p>${sources('polPay')}`,
      factor12: () => `<h4>${t('tip.monthsPaid', 12)}</h4><p>${t('tip.f12')}</p>`,
      joint: () => `<h4>${t('tip.jointH')}</h4><p>${t('tip.joint', eur(P.spouse.amount), eur(P.spouse.limit))}</p>${sources('credits')}`,
      gross: r => `<h4>${t('bd.gross')}</h4><p>${r ? t('tip.grossCalc', eur2(r.u.m), s.factor, eur(r.G)) : ''} ${t('tip.gross')}</p>`,
      cost: r => {
        if (!r) return `<h4>${t('tip.costH')}</h4><p>${t('tip.costShort')}</p>`;
        return `<h4>${t('bd.cost')}</h4><table>${row(t('bd.gross'), r.G)}${row(t('comp.er'), r.parts.er)}${tot(t('tip.costH'), r.cost)}</table><p class="m">${t('tip.costM')}</p>`;
      },
      er: r => `<h4>${t('comp.er')}</h4><p>${t('tip.er', eur(P.maxBase))}</p>${r ? `<table>
          ${row(`${t('bd.erSoc')} ${pct(P.er.soc, 1)} × ${eur(capped(r.G))}`, r.emp.soc)}
          ${row(`${t('bd.erHlth')} ${pct(P.er.hlth, 0)} × ${eur(r.G)}`, r.emp.hlth)}
          ${tot(`${t('total')} ${pct(r.parts.er / r.G, 2)}`, r.parts.er)}</table>` : ''}${sources('cssz', 'limits')}`,
      erSoc: r => `<h4>${t('bd.erSoc')}</h4><p>${t('tip.erSoc', eur(P.maxBase))}</p>${sources('cssz')}`,
      erHlth: r => `<h4>${t('bd.erHlth')}</h4><p>${t('tip.erHlth')}</p>${sources('limits')}`,
      ee: r => `<h4>${t('comp.ee')}</h4><p>${t('tip.ee', eur(P.maxBase))}</p>${r ? `<table>
          ${row(`${t('bd.eeSoc')} ${pct(P.ee.soc, 1)} × ${eur(capped(r.G))}`, r.u.soc)}
          ${row(`${t('bd.eeHlth')} ${pct(P.ee.hlth, 1)} × ${eur(r.G)}`, r.u.hlth - r.u.top)}
          ${r.u.top > .5 ? row(t('bd.eeTop'), r.u.top) : ''}
          ${tot(t('youPay'), r.u.ins)}</table>` : ''}${sources('cssz', 'limits')}`,
      eeSoc: r => `<h4>${t('bd.eeSoc')}</h4><p>${t('tip.eeSoc', eur(P.maxBase))}</p>${sources('cssz')}`,
      eeHlth: r => `<h4>${t('bd.eeHlth')}</h4><p>${t('tip.eeHlth')}</p>${sources('limits')}`,
      eeTop: r => `<h4>${t('bd.eeTop')}</h4><p>${t('tip.eeTop', eur(MIN_WAGE), pct(P.ee.hlth + P.er.hlth, 1))}</p>${sources('hlthLaw')}`,
      taxable: r => `<h4>${t('bd.taxable')}</h4><p>${t('tip.taxable')}</p>`,
      payer: () => `<h4>${t('bd.payer')}</h4><p>${t('tip.payer', eur(P.payer))}</p>${sources('credits')}`,
      spouse: () => `<h4>${t('bd.spouse')}</h4><p>${t('tip.spouse', eur(P.spouse.amount), eur(P.spouse.limit))}</p>${sources('credits', 'taxLaw')}`,
      ir: r => {
        if (!r) return `<h4>${t('comp.ir')}</h4><p>${t('tip.irShort', eur(P.top))}</p>${sources('limits', 'credits')}`;
        const h = r.tax.hh;
        return `<h4>${t('comp.ir')}</h4><p class="m">${t('tip.irM', eur(P.top))}</p><table>
          ${irTable(h.me, h.them ? t('tip.irYou') : '')}
          ${h.them ? irTable(h.them, t('tip.irPartner')) : ''}
          ${h.them ? `${tot(t('tip.irHousehold'), h.pre)}${row('− ' + t('tip.irWithout'), -r.tax.wo.pre)}${tot(t('tip.irYours'), r.parts.ir)}` : ''}
          </table>${sources('limits', 'credits')}`;
      },
      kids: r => {
        const h = r && r.tax.hh;
        const all = kidAmounts(s.children).reduce((a, b) => a + b, 0);
        return `<h4>${t('comp.kids')}</h4><p>${t('tip.kids', eur(P.kids[0]), eur(P.kids[1]), eur(P.kids[2]), eur(P.bonusMin))}</p>${h && s.children ? `<table>
          ${row(t('tip.kidsAll', s.children), all)}
          ${h.them ? row(t('tip.kidsMine'), h.kidsMine) : ''}
          ${row(t('tip.kidsUsedMe'), h.me.kidsUsed)}
          ${h.them ? row(t('tip.kidsUsedThem'), h.them.kidsUsed) : ''}
          ${h.them ? row('− ' + t('tip.kidsWithout'), -(r.tax.wo.pre - r.tax.wo.total)) : ''}
          ${tot(t('tip.irYours'), -r.parts.kids)}</table>
          ${h.me.kidCredit > h.me.kidsUsed + .5 ? `<p class="m">${t('tip.kidsLostNote', eur(P.bonusMin))}</p>` : ''}` : ''}${sources('credits')}`;
      },
      paToggle: () => `<h4>${t('comp.ben')}</h4><p>${t('tip.paToggle')}</p>${sources('sdLaw', 'sdGuide')}`,
      rent: () => {
        const d = superdavka([], s), lone = s.household !== 'joint' && s.children > 0;
        return `<h4>${t('rentLevel')}</h4><p>${t('tip.rent', eur(d.costs), s.rent === 'own', lone)}</p>${sources('sdRent', 'sdGuide')}`;
      },
      ben: r => {
        const d = r && r.tax.det;
        return `<h4>${t('comp.ben')}</h4><p>${t('tip.ben')}</p>${d ? `<table>
          ${row(t('tip.benMin'), d.min)}${row(t('tip.benIncome'), d.y)}${d.support ? row(t('tip.benSupport'), d.support) : ''}
          ${['home', 'live', 'kid', 'job'].filter(k => d[k] > .5).map(k => row('+ ' + t('ben.' + k), d[k])).join('')}
          ${tot(t('tip.benMonth'), d.total)}
          ${r.tax.without ? row('− ' + t('tip.benWithout'), -r.tax.without) : ''}
          ${tot(t('tip.benYear'), -r.parts.ben)}</table>` : ''}<p class="m">${t('tip.benM')}</p>${sources('sdLaw', 'sdGuide', 'sdRent', 'sdMin')}`;
      },
      vat: r => `<h4>${t('tip.vatH')}</h4>
        <p>${t('tip.vat1', vr(s.vatRate) + '%', eur(100), eur(100 + s.vatRate, 2), eur(s.vatRate, 2))}</p>
        <p>${t('tip.vat2', vr(s.vatRate), vr(100 + s.vatRate), pct(x.vatShare(), 2))}</p>
        ${r ? `<p>${t('tip.vat3', eur(r.net), pct(x.vatShare(), 2), eur(r.parts.vat))}</p>` : ''}
        <p class="m">${t('tip.vatM')}</p>${sources('vat')}`,
      net: r => `<h4>${t('bd.net')}</h4><p>${t('tip.net', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('yourNetPay')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? t('tip.yoursCalc', eur(r.net - r.parts.vat), pct((r.net - r.parts.vat) / r.cost)) : ''}</p>`,
    };
    const F = P.fl, pausal = s.fl === 'pausal';
    const freelanceTips = {
      cost: () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`,
      gross: () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`,
      exp: () => `<h4>${t('bd.exp')}</h4><p>${t('tip.exp', pct(F.flat, 0), eur(F.flatMax), eur(F.flatMax / F.flat))}</p>${sources('taxLaw')}`,
      taxable: r => `<h4>${t('bd.flTaxable')}</h4><p>${t('tip.flTaxable')}</p>${r ? `<table>${row(t('f.basis.gross'), r.G)}${row('− ' + t('bd.exp'), -r.u.exp)}${tot(t('bd.flTaxable'), r.u.base)}</table>` : ''}${sources('taxLaw')}`,
      sf: r => pausal ? `<h4>${t('comp.sf')}</h4><p>${t('tip.sfPausal', eur(F.band.soc / 12))}</p>${sources('pausal')}`
        : `<h4>${t('comp.sf')}</h4><p>${t('tip.sf', pct(F.soc, 1), pct(F.socShare, 0), eur(Math.ceil(F.soc * F.socMin / 12)), eur(P.maxBase))}</p>${r ? `<table>${row(t(r.u.socBase <= F.socMin ? 'tip.minBase' : 'tip.insBase'), r.u.socBase)}${tot(`${pct(F.soc, 1)} × ${eur(r.u.socBase)}`, r.parts.sf)}</table>` : ''}${sources('flSoc', 'socLaw')}`,
      sh: r => pausal ? `<h4>${t('comp.sh')}</h4><p>${t('tip.shPausal', eur(F.band.hlth / 12))}</p>${sources('pausal')}`
        : `<h4>${t('comp.sh')}</h4><p>${t('tip.sh', pct(F.hlth, 1), pct(F.hlthShare, 0), eur(Math.ceil(F.hlth * F.hlthMin / 12)))}</p>${r ? `<table>${row(t(r.u.hlthBase <= F.hlthMin ? 'tip.minBase' : 'tip.insBase'), r.u.hlthBase)}${tot(`${pct(F.hlth, 1)} × ${eur(r.u.hlthBase)}`, r.parts.sh)}</table>` : ''}${sources('hlthLaw')}`,
      ir: r => {
        if (!pausal && r) return tipBuilders.ir(r).replace(t('tip.irM', eur(P.top)), t('tip.flIrM', eur(P.top)));
        if (!pausal) return `<h4>${t('comp.ir')}</h4><p>${t('tip.flIrM', eur(P.top))}</p>${sources('taxLaw')}`;
        const h = r && r.tax.hh;
        return `<h4>${t('comp.ir')}</h4><p>${t('tip.irPausal', eur(F.band.tax / 12))}</p>${h && h.them ? `<table>${irTable(h.me, t('tip.irYou'))}${irTable(h.them, t('tip.irPartner'))}${tot(t('tip.irHousehold'), h.pre)}${row('− ' + t('tip.irWithout'), -r.tax.wo.pre)}${tot(t('tip.irYours'), r.parts.ir)}</table>` : ''}${sources('pausal')}`;
      },
      net: r => `<h4>${t('f.yourNetSalary')}</h4><p>${t('tip.flNet', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('f.yourNetPay')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? ` <b>${eur(r.net - r.parts.vat)}</b> (${pct((r.net - r.parts.vat) / r.cost)})` : ''}</p>`,
    };
    return { tipBuilders, ministerTips, freelanceTips };
  }

  function breakdown(r, x) {
    const p = r.parts, min = r.regime === 'minister', me = r.tax.hh.me;
    if (r.regime === 'freelance') {
      const flat = r.u.kind === 'pausal', B = [{ op: '', k: 'gross', label: t('f.basis.gross'), v: r.G }];
      if (!flat) B.push(
        { op: '', k: 'exp', label: t('bd.exp'), v: r.u.exp, cls: 'sub' },
        { op: '', k: 'taxable', label: t('bd.flTaxable'), v: r.u.base, cls: 'sub' },
      );
      B.push(
        { op: '−', k: 'sf', label: t('comp.sf'), v: p.sf, tax: p.sf },
        { op: '−', k: 'sh', label: t('comp.sh'), v: p.sh, tax: p.sh },
      );
      if (!flat) B.push({ op: '', k: 'payer', label: t('bd.payer'), v: Math.min(me.raw, P.payer), cls: 'sub' });
      if (me.spouseCredit) B.push({ op: '', k: 'spouse', label: t('bd.spouse'), v: Math.min(Math.max(0, me.raw - P.payer), P.spouse.amount), cls: 'sub' });
      B.push({ op: p.ir < 0 ? '+' : '−', k: 'ir', label: t('comp.ir'), v: Math.abs(p.ir), tax: p.ir });
      if (Math.abs(p.kids) > .5) B.push({ op: p.kids < 0 ? '+' : '−', k: 'kids', label: t(p.kids < 0 ? 'kidsReceived' : 'kidsLost'), v: Math.abs(p.kids), tax: p.kids });
      if (Math.abs(p.ben) > .5) B.push({ op: p.ben < 0 ? '+' : '−', k: 'ben', label: t(p.ben < 0 ? 'benReceived' : 'benLost'), v: Math.abs(p.ben), tax: p.ben });
      B.push({ op: '=', k: 'net', label: t('f.yourNetSalary'), v: r.net, cls: 'tot' });
      return B;
    }
    const L = [
      { op: '', k: 'gross', label: t(min ? 'bd.minGross' : 'bd.gross'), v: r.G },
      { op: '+', k: 'erSoc', label: t('bd.erSoc'), v: r.emp.soc, tax: r.emp.soc, cls: 'sub' },
      { op: '+', k: 'erHlth', label: t('bd.erHlth'), v: r.emp.hlth, tax: r.emp.hlth, cls: 'sub' },
      { op: '=', k: 'cost', label: t(min ? 'bd.stateCost' : 'bd.cost'), v: r.cost, cls: 'tot' },
      { op: '', k: 'gross', label: t(min ? 'bd.minGross' : 'bd.gross'), v: r.G },
      { op: '−', k: 'eeSoc', label: t('bd.eeSoc'), v: r.u.soc, tax: r.u.soc },
      { op: '−', k: 'eeHlth', label: t('bd.eeHlth'), v: r.u.hlth - r.u.top, tax: r.u.hlth - r.u.top },
      ...(r.u.top > .5 ? [{ op: '−', k: 'eeTop', label: t('bd.eeTop'), v: r.u.top, tax: r.u.top }] : []),
      { op: '', k: 'taxable', label: t('bd.taxable'), v: r.G, cls: 'sub' },
      { op: '', k: 'payer', label: t('bd.payer'), v: Math.min(me.raw, P.payer), cls: 'sub' },
    ];
    if (me.spouseCredit) L.push({ op: '', k: 'spouse', label: t('bd.spouse'), v: Math.min(Math.max(0, me.raw - P.payer), P.spouse.amount), cls: 'sub' });
    L.push({ op: p.ir < 0 ? '+' : '−', k: 'ir', label: t('comp.ir'), v: Math.abs(p.ir), tax: p.ir });
    if (Math.abs(p.kids) > .5) L.push({ op: p.kids < 0 ? '+' : '−', k: 'kids', label: t(p.kids < 0 ? 'kidsReceived' : 'kidsLost'), v: Math.abs(p.kids), tax: p.kids });
    if (Math.abs(p.ben) > .5) L.push({ op: p.ben < 0 ? '+' : '−', k: 'ben', label: t(p.ben < 0 ? 'benReceived' : 'benLost'), v: Math.abs(p.ben), tax: p.ben });
    L.push({ op: '=', k: 'net', label: t('bd.net'), v: r.net, cls: 'tot' });
    if (min) L.push({ op: '+', k: 'allow', label: t('bd.allow'), v: ROLE[x.s.minRole].allow * 12, cls: 'sub' });
    return L;
  }

  const STEP = 2500;
  // Work tax on the next step of monthly pay, as the chart draws it.
  const nextStepAt = at => m => {
    const a = at(Math.max(1, m)), b = at(Math.max(1, m) + STEP);
    return 1 - (b.net - a.net) / (b.cost - a.cost);
  };

  function zones(x) {
    const s = x.s, k = x.months(), F = P.fl, fl = s.regime === 'freelance', pausal = fl && s.fl === 'pausal';
    const pt = (key, kind, year, ...args) => ({ k: key, kind, band: [year / k, year / k], args });
    const partner = s.household === 'joint' ? x.env().partner : null, small = s.under3 > 0;
    const credits = P.payer + (partner && small && partner.G <= P.spouse.limit ? P.spouse.amount : 0);
    const lost = partner && small ? Math.min(P.spouse.amount, Math.max(0, rawTax(partner.base) - P.payer)) : 0;
    const flMin = pausal ? F.band.soc + F.band.hlth + F.band.tax : F.soc * F.socMin + F.hlth * F.hlthMin;
    const own = 1 - F.flat, atBase = b => b / own <= F.flatMax / F.flat ? b / own : b + F.flatMax;
    const start = credits / P.low, bonus = P.bonusMin / k;
    const D = P.sd, det = m => compute(m * k, s, x.env()).tax.det, when = test => x.firstMonthly(m => test(det(m)));
    let live = null, grow = null, fade = null, gone = [], parts = {}, kidUp = 0, cliff = 0;
    if (s.pa && !pausal && det(1).total > 0) {
      const first = det(1), up = when(d => d.r > D.live.to), end = when(d => d.total <= 0), top = when(d => d.r > D.work.from);
      if (first.live > 0) live = [1, when(d => d.live <= 0)];
      if (first.r < D.live.to && s.children && partner) kidUp = up;
      // A freelancer is counted at a fixed minimum first, so only the work part moves, and it moves up.
      const floor = fl ? when(d => d.y > first.y + 1) : 0;
      if (fl && det(floor).job > first.job + 100) grow = [x.firstMonthly(m => det(m).job > first.job + 1, 0, floor), floor];
      fade = [Math.max(.01, top, floor), end];
      for (const p of ['job', 'kid', 'home']) parts[p] = det(fade[0] + 1)[p] > 1;
      gone = ['job', 'kid', 'home'].map(p => [p, parts[p] && when(d => d[p] <= 0 && d.r > D.work.from)]).filter(([, m]) => m && m > fade[0] + 1000 && m < end - 1000)
        .sort((a, b) => a[1] - b[1]).map(([p, m]) => [p, x.fmtM(m, 500) + x.perUnit()]);
      cliff = det(end - 1).total - det(end + 1).total;
    }
    // Benefits can hide a small step, or turn it around.
    const step = nextStepAt(m => compute(m * k, s, x.env())), up = m => step(m + .1 * STEP) - step(m - 1.5 * STEP) > .015;
    return [
      live && { k: 'live', kind: 'trap', band: live, args: [pct(D.live.share, 0), pct(D.home.share, 0), pct(D.work.share, 0)] },
      kidUp && { k: 'kidUp', kind: 'relief', band: [kidUp, kidUp], args: [eur(D.kid.low), eur(D.kid.full), eur(D.kid.low * s.children)] },
      grow && { k: 'grow', kind: 'relief', band: grow, args: [eur(D.selfFloor * D.avg), pct(D.work.share, 0)] },
      fade && { k: 'fade', kind: 'trap', band: fade, args: [parts, partner && partner.G > 0, s.rent === 'own', pct(D.home.share, 0), pct(D.home.share + D.home.extra, 0), gone] },
      cliff > 100 && { k: 'jobLost', kind: 'cliff', band: [fade[1], fade[1]], args: [eur(cliff)] },
      lost > 1 && pt('spouseLost', 'cliff', P.spouse.limit, eur(lost), eur(P.spouse.limit)),
      s.children > 0 && !pausal && !(partner && partner.G >= P.bonusMin) && { k: 'bonus', kind: 'relief', band: [bonus - 2500, bonus], args: [eur(kidAmounts(s.children).reduce((a, b) => a + b, 0)), eur(P.bonusMin), fl] },
      fl && pt(pausal ? 'flatFee' : 'flMin', 'relief', flMin, eur(pausal ? flMin / 12 : Math.ceil(F.soc * F.socMin / 12) + Math.ceil(F.hlth * F.hlthMin / 12))),
      !fl && up(MIN_WAGE) && pt('healthMin', 'step', MIN_WAGE * 12, eur(MIN_WAGE), pct(P.ee.hlth + P.er.hlth, 1)),
      !pausal && up((fl ? atBase(start) : start) / k) && pt('taxStart', 'step', fl ? atBase(start) : start, eur(credits), credits > P.payer, fl, pct(P.low, 0)),
      fl && !pausal && pt('socMin', 'step', atBase(F.socMin / F.socShare), eur(Math.ceil(F.soc * F.socMin / 12)), pct(F.soc, 1), pct(F.socShare, 0)),
      fl && !pausal && pt('hlthMin', 'step', atBase(F.hlthMin / F.hlthShare), eur(Math.ceil(F.hlth * F.hlthMin / 12)), pct(F.hlth, 1), pct(F.hlthShare, 0)),
      fl && !pausal && pt('expCap', 'step', F.flatMax / F.flat, eur(F.flatMax), pct(F.flat, 0)),
      !pausal && pt('top', 'step', fl ? atBase(P.top) : P.top, eur(P.top), pct(P.low, 0), pct(P.high, 0), fl),
      !pausal && pt('cap', 'relief', fl ? atBase(P.maxBase / F.socShare) : P.maxBase, eur(P.maxBase), fl),
    ];
  }

  // Social benefits a month on 1 January 2027, for the compare page and the map: see `social` in add_country.md.
  const SOCIAL = {
    minIncome: { name: 'dávka státní sociální pomoci (superdávka)', single: P.sd.min.single, couple: 8750, couple2: 14280, housing: 'separate', housingSingle: 13809, from: '2027-01', src: ['https://www.epravo.cz/_dataPublic/sbirky/2026/Sb_2026_284_PZZ.pdf', 'https://www.zakonyprolidi.cz/cs/2025-151', 'https://www.zakonyprolidi.cz/cs/2006-110'] },
    unemployment: { name: 'podpora v nezaměstnanosti', rate: 80, base: 'net', rateLater: 50, laterFrom: 3, min: null, max: 40307, atMedian: 28780, months: 5, needMonths: 12, needWithin: 24, from: '2027-01', src: ['https://www.novinky.cz/clanek/ekonomika-zmeny-2027-podpory-v-nezamestnanosti-prekroci-40-tisic-pak-je-ceka-prudky-pad-40614899', 'https://mpsv.gov.cz/prehledne-zmeny-z-gesce-mpsv-od-1-ledna-2027-vyssi-rodicovsky-prispevek-rust-duchodu-i-minimalni-mzdy', 'https://mpsv.gov.cz/zmeny-v-podpore-v-nezamestnanosti-posili-jistotu-lidi-pri-hledani-prace-a-prispeji-k-rustu-mezd', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'] },
    child: { name: 'bonus na dítě (superdávka)', one: 683, two: 2000, tested: true, until: 26, from: '2026-10', src: ['https://www.zakonyprolidi.cz/cs/2025-151', 'https://www.zakonyprolidi.cz/cs/2006-110'] },
    leave: { motherWeeks: 28, motherPay: 70, fatherWeeks: 2, fatherPay: 70, sharedWeeks: 134, sharedPay: 28, from: '2027-01', src: ['https://mpsv.gov.cz/prehledne-zmeny-z-gesce-mpsv-od-1-ledna-2027-vyssi-rodicovsky-prispevek-rust-duchodu-i-minimalni-mzdy', 'https://www.cssz.gov.cz/-/prehled-nejdulezitejsich-udaju-pro-socialni-zabezpeceni-v-roce-2027', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en', 'https://mpsv.gov.cz/nemocenske-pojisteni'], fatherReserved: 2 },
    sick: { pay: 54, waitDays: 0, employerWeeks: 2, maxWeeks: 54, from: '2027-01', src: ['https://www.cssz.gov.cz/-/prehled-nejdulezitejsich-udaju-pro-socialni-zabezpeceni-v-roce-2027', 'https://mpsv.gov.cz/nemocenske-pojisteni', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'] },
    pension: { ageMen: 64.5, ageWomen: 64.5, floor: P.sd.min.single, minFull: 10340, from: '2027-01', src: ['https://www.cssz.gov.cz/-/prehled-nejdulezitejsich-udaju-pro-socialni-zabezpeceni-v-roce-2027', 'https://zpravy.kurzy.cz/879393-kdo-pujde-do-duchodu-v-roce-2027-prehled-rocniku-a-kalkulacka-duchodoveho-veku/', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en', 'https://www.zakonyprolidi.cz/cs/2025-151'] },
    health: { kind: 'insurance' },
    // No recent official source confirms these.
    unsure: ['child.one', 'child.two', 'unemployment.max', 'unemployment.atMedian'],
  };

  return {
    social: SOCIAL,
    P, SRC, REF_WAGES, POLITICIANS, ROW_DEFS, COMP_KEYS, COMP_COLORS, BASE_TIP,
    benParts: r => ({ ben: r.tax && r.tax.det && [r.tax.det, r.tax.detWo, 12, { home: t('benName.home'), live: t('benName.live'), kid: t('benName.kid'), job: t('benName.job') }] }),
    GAPS: ['next', 'median', 'healthMin', 'flScope', 'flBand', 'flLow', 'spouseIncome', 'married', 'kidsSplit', 'ztpp', 'benSimple', 'benHome', 'benLone', 'benBonus', 'benRules', 'benSelf', 'benOut', 'cnb', 'cez', 'polIns', 'notIncl'],
    benefits: ['ben'], rents: RENTS,
    currency: 'CZK', nextStep: STEP,
    regions: [], sizes: [], minRoles: MIN_ROLES, factors: [12], factorDigits: 0, vatStandard: 21,
    features: { under3: true, pa: true },
    communes: false,
    local: null,
    state: { salary: 50000, factor: 12, minRole: 'minister', under3: 0, commune: '', region: '', local: 0, vatRate: 21, size: '', pa: true, rent: 'mid' },
    urlFields: { under3: ['under3', 'num'], benefits: ['pa', 'bool'], rent: ['rent', 'str', RENTS], role: ['minRole', 'str', MIN_ROLES] },
    minSalary: role => ROLE[role].m * 12,
    env: s => ({ partner: employee(Math.max(0, Number(s.partnerGross) || 0)) }),
    compute,
    own: (p, plain, env) => ({ net: compute(p.lo, { ...plain, regime: 'minister' }, env).net, allow: ROLE[p.regime].allow * 12 }),
    segLabels: { kids: 'kidsLost', ben: 'benLost' }, recvLabels: { kids: 'kidsReceived', ben: 'benReceived' },
    polNote: p => 'polNote.' + p.regime,
    polTipNote: p => 'polTipNote.' + p.role,
    polSrc: p => t('src.pol.' + (p.role || p.key)),
    polNoteLink: 'polPay',
    refKeys: ['er', 'ee', 'ir', 'kids', 'ben', 'vat', 'fl', 'minister', 'notIncl'],
    tips, breakdown, zones,
    freelance: { kinds: FL_KINDS, max: { pausal: P.fl.band.max }, src: { vydaje: ['taxLaw', 'flSoc', 'hlthLaw', 'flCalc'], pausal: ['pausal', 'taxLaw'] } },
  };
};
