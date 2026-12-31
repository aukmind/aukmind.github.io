// Dutch salary rules for 2026, below AOW age. Loaded by ../index.html?country=nl.
window.TAX_COUNTRY = ({ t, eur, eur2, num, pct, int, vr, esc, link, sources }) => {
  const INF = Infinity;
  const SIZES = ['small', 'big'];
  const MIN_ROLES = ['stas', 'minister', 'pm'];
  const RENTS = ['none', 'low', 'mid', 'high'];

  const P = {
    // Box 1 below AOW age; the first bracket includes the 27.65% national insurance premiums.
    brackets: [[38883, .3575], [78426, .3756], [INF, .495]],
    vv: { rate: .2765, cap: 38883, aow: .179, anw: .001, wlz: .0965 },
    ahk: { max: 3115, from: 29736, taper: .06398 },
    ak: [[11965, 0, .08324], [25845, 996, .31009], [45592, 5300, .0195], [132920, 5685, -.0651]],
    iack: { from: 6239, rate: .1145, max: 3032 },
    // Employer premiums on wages up to the maximum premium wage.
    er: { cap: 79409, awf: .0274, aof: { small: .0627, big: .0763 }, wko: .005, whk: .0152, zvw: .061 },
    zt: { single: 1548, couple: 2952, from: 29736, taper: .1373 },
    kgb: { child: 2580, single: 3416, from: { single: 29736, couple: 39141 }, taper: .076 },
    // Rent allowance a month: the rent up to each limit is covered in full, for 65% and for 40%. It shrinks with yearly income above from.
    ht: { base: { one: 202.52, more: 200.71 }, full: 498.20, part: { small: 713.02, big: 764.14 }, max: 932.93, k: [.65, .4], from: { one: 23425, more: 31500 }, taper: { one: .27, more: .22 } },
    rent: { none: 0, low: 500, mid: 643, high: 932.93 },
    // Bijstand a month after tax, holiday pay included: the norm until June 2026 and the one from July.
    bij: { single: (1401.50 + 1419.46) / 2, couple: (2002.13 + 2027.79) / 2 },
    // Childcare allowance: share of the fee paid for the first and for each other child, from each household income (Kinderopvangtoeslagtabel 2026).
    kot: {
      hours: 110, price: 11.23, max: 96,
      steps: [
        [56413, 95.5, 95.6], [58185, 94.8, 95.6], [59958, 93.9, 95.6], [61896, 92.4, 95.6], [65696, 91.6, 95.2], [69493, 90.5, 94.6], [73293, 88.2, 94.2], [77095, 85.9, 93.9], [80892, 83.7, 93.2],
        [84694, 81.2, 92.7], [88492, 78.9, 92.2], [92292, 76.7, 91.5], [96092, 74.3, 90.9], [99890, 72.1, 90.5], [103695, 69.6, 90.2], [107493, 67.3, 89.5], [111291, 65.1, 89.1], [115091, 62.7,
        88.6], [118964, 60.6, 87.9], [122858, 58.5, 87.4], [126748, 56.4, 87], [130639, 54.2, 86.7], [134528, 52.3, 86], [138421, 50.4, 85.4], [142313, 48.5, 85], [146206, 46.5, 84.4], [150093,
        44.5, 84], [153983, 42.5, 83.3], [157878, 40.5, 82.7], [161767, 38.5, 81.7], [165658, 36.5, 81.4], [169548, 36.5, 80.6], [173441, 36.5, 79.7], [177336, 36.5, 79.1], [181224, 36.5, 78.2],
        [185115, 36.5, 77.7], [189003, 36.5, 76.9], [192897, 36.5, 76.2], [196790, 36.5, 75.5], [200682, 36.5, 74.5], [204572, 36.5, 74], [208459, 36.5, 73.3], [212354, 36.5, 72.5], [216243, 36.5,
        71.8], [220135, 36.5, 71.2], [224027, 36.5, 70.4], [227916, 36.5, 69.6], [231808, 36.5, 69.1], [235698, 36.5, 68.2],
      ],
    },
    // Self-employed: deductions for those who meet the hours criterion, profit exemption, own health contribution.
    fl: { ent: { zzp: 1200, starter: 1200 + 2123 }, mkb: .127, zvw: .0485 },
    minWage: 14.99,
    mpAllow: 3532.82,
  };
  const ROLE_PAY = { pm: 211552.31, minister: 211552.31, stas: 197608.17 };
  const MP_PAY = 145248;
  // Full-time minimum wage at 40 h/week; CPB modal wage and mean wage per FTE (modal ≈ 79% of it), monthly with holiday pay spread out.
  const REF_WAGES = [
    { key: 'min', m: P.minWage * 40 * 52 / 12, year: 2026, color: '--w-min' },
    { key: 'med', m: 48000 / 12.96, year: 2026, color: '--w-med' },
    { key: 'avg', m: 48000 / .79 / 12.96, year: 2026, color: '--w-avg' },
  ];

  const DOC_MIN = 'https://www.rijksoverheid.nl/onderwerpen/beloningen-bestuurders/salaris-minister-staatssecretaris-en-bestuurders-provincies-en-gemeenten';
  const DOC_MP = 'https://salaristabel.nl/salaris/tweede-kamerlid';
  const POLITICIANS = [
    { kind: 'stat', key: 'pm', icon: '⭐', regime: 'pm', lo: ROLE_PAY.pm, hi: ROLE_PAY.pm, url: DOC_MIN },
    { kind: 'stat', key: 'stas', icon: '📎', regime: 'stas', lo: ROLE_PAY.stas, hi: ROLE_PAY.stas, url: DOC_MIN },
    { kind: 'stat', key: 'mp', icon: '🏛️', regime: 'mp', lo: MP_PAY, hi: MP_PAY, url: DOC_MP },
    { kind: 'gov', key: 'wnt', icon: '📏', lo: 262000, hi: 262000, url: DOC_MIN },
    { kind: 'gov', name: 'Olaf Sleijpen', role: 'dnb', lo: 2 * 211632, hi: 2 * 226849, url: 'https://www.dnb.nl/media/rdolo2sg/dnb_jaarverslag-2025_nl.pdf' },
    { kind: 'corp', name: 'Wouter Koolmees', role: 'ns', lo: 479730, hi: 562838, url: 'https://nsannualreport.nl/annual-report-2025/financial-statements/consolidated-financial-statement/3-personnel-costs' },
  ];

  const SRC = {
    rates: 'https://www.belastingdienst.nl/wps/wcm/connect/fisin/fisin2026/belastingberekening',
    credits: 'https://www.belastingdienst.nl/wps/wcm/connect/fisin/fisin2026/heffingskortingen',
    bp2026: 'https://www.eerstekamer.nl/wetsvoorstel/36812_belastingplan_2026',
    premies: 'https://www.belastingdienst.nl/wps/wcm/connect/fisin/fisin2026/premie_volksverzekeringen',
    lonen: 'https://download.belastingdienst.nl/belastingdienst/docs/bijlage-nieuwsbrief-loonheffingen-2026-lh2091b63fd.pdf',
    whk: 'https://www.uwv.nl/assets-kai/files/4b2acadd-fba9-4b73-bf3c-311773371617/gedifferentieerde-premies-wga-en-ziektewet-2026.pdf',
    ent: 'https://www.belastingdienst.nl/wps/wcm/connect/fisin/fisin2026/ondernemersaftrek_en_investeringsaftrek',
    zvw: 'https://www.belastingdienst.nl/wps/wcm/connect/fisin/fisin2026/inkomensafhankelijke_bijdrage_zorgverzekeringswet',
    zt: 'https://www.belastingdienst.nl/wps/wcm/connect/nl/zorgtoeslag/content/hoeveel-zorgtoeslag',
    kgb: 'https://zoek.officielebekendmakingen.nl/stcrt-2025-43553.pdf',
    wml: 'https://www.rijksoverheid.nl/onderwerpen/minimumloon/bedragen-minimumloon/bedragen-minimumloon-2026',
    modaal: 'https://salaristabel.nl/begrippen/modaal-inkomen',
    vat: 'https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/zakelijk/btw/tarieven_en_vrijstellingen/',
    minSal: DOC_MIN,
    mpPay: DOC_MP,
    ht: 'https://www.rijksoverheid.nl/actueel/nieuws/2025/11/25/indexering-inkomensgrenzen-woningcorporaties-maximale-huurprijsgrenzen-en-huurtoeslagparameters-2026',
    htLaw: 'https://wetten-overheid.nl/wet/BWBR0008659/artikel/21',
    aedes: 'https://aedes.nl/huurbeleid-en-betaalbaarheid/woningcorporaties-verhogen-huren-met-36-2026',
    bij: 'https://www.rijksoverheid.nl/onderwerpen/bijstand/vraag-en-antwoord/hoe-hoog-is-mijn-bijstandsuitkering',
    bbz: 'https://www.rijksoverheid.nl/onderwerpen/bijstand-voor-zelfstandigen-bbz/regels-bijstand-voor-zelfstandigen-bbz',
    kot: 'https://www.rijksoverheid.nl/themas/belastingen-uitkeringen-en-toeslagen/kinderopvangtoeslag/bedragen-kinderopvangtoeslag-2026',
  };

  const slices = (x, br) => {
    const out = []; let lo = 0;
    for (const [hi, r] of br) { if (x > lo) out.push({ from: lo, to: Math.min(x, hi), r, amt: (Math.min(x, hi) - lo) * r }); lo = hi; }
    return out;
  };
  const ahkOf = inc => Math.max(0, P.ahk.max - P.ahk.taper * Math.max(0, inc - P.ahk.from));
  function akOf(inc) {
    let lo = 0;
    for (const [hi, base, r] of P.ak) { if (inc < hi) return Math.max(0, base + r * (inc - lo)); lo = hi; }
    return 0;
  }
  const iackOf = inc => inc < P.iack.from ? 0 : Math.min(P.iack.max, P.iack.rate * (inc - P.iack.from));

  // One person's box 1 tax. inc is taxable income, work is what the labour credits look at (a freelancer's profit before deductions).
  // Credits can't exceed the tax; they come off the premium and tax parts pro rata.
  function personTax({ inc, work = inc, ded = 0 }, getsIack) {
    const sl = slices(inc, P.brackets), topFrom = P.brackets[1][0];
    // Business deductions never save more than the second-bracket rate.
    const adj = (P.brackets[2][1] - P.brackets[1][1]) * Math.min(ded, Math.max(0, inc + ded - topFrom));
    const gross = sl.reduce((tot, b) => tot + b.amt, 0) + adj;
    const vvGross = P.vv.rate * Math.min(inc, P.vv.cap);
    const irGross = gross - vvGross;
    const ahk = ahkOf(inc), ak = akOf(work), iack = getsIack ? iackOf(work) : 0;
    const credits = ahk + ak + iack, used = Math.min(credits, gross);
    const vvCredit = Math.min(vvGross, used * P.vv.rate / P.brackets[0][1]);
    return { inc, slices: sl, adj, gross, vvGross, irGross, ahk, ak, iack, credits, used, lost: credits - used,
      vv: vvGross - vvCredit, ir: irGross - (used - vvCredit), tax: gross - used };
  }

  // Each partner is taxed alone; the combination credit goes to the lower earner, or to a single parent.
  function householdTax(mine, partner, kids) {
    if (partner == null) { const me = personTax(mine, kids > 0); return { me, them: null, total: me.tax }; }
    const meLow = (mine.work ?? mine.inc) <= partner;
    const me = personTax(mine, kids > 0 && meLow), them = personTax({ inc: partner }, kids > 0 && !meLow);
    return { me, them, total: me.tax + them.tax };
  }

  // Yearly rent allowance before income is looked at.
  function rentMax(level, n) {
    const h = P.ht, rent = P.rent[level] || 0, part = h.part[n > 2 ? 'big' : 'small'], slice = (lo, hi) => Math.max(0, Math.min(rent, hi) - lo);
    return 12 * (slice(h.base[n > 1 ? 'more' : 'one'], h.full) + h.k[0] * slice(h.full, part) + h.k[1] * slice(part, h.max));
  }

  // Yearly childcare allowance a household loses at this income, compared with the highest one.
  function careLoss(inc, kids) {
    const k = P.kot, [, first, next] = k.steps.reduce((a, b) => inc >= b[0] ? b : a, [0, k.max, k.max]);
    return 12 * k.hours * k.price * ((k.max - first) + (kids - 1) * (k.max - next)) / 100;
  }
  const careOn = s => s.pa && s.care && s.children > 0 && (s.household !== 'joint' || s.partnerGross > 0);

  // Yearly health-care, child and rent allowances for a household's combined income; all children taken as under 12.
  function toeslagen(inc, couple, kids, rent) {
    const zt = Math.max(0, (couple ? P.zt.couple : P.zt.single) - P.zt.taper * Math.max(0, inc - P.zt.from));
    const kgbMax = kids > 0 ? P.kgb.child * kids + (couple ? 0 : P.kgb.single) : 0;
    const kgb = Math.max(0, kgbMax - P.kgb.taper * Math.max(0, inc - P.kgb.from[couple ? 'couple' : 'single']));
    const n = (couple ? 2 : 1) + kids, who = n > 1 ? 'more' : 'one', htMax = rentMax(rent, n);
    const ht = Math.max(0, htMax - P.ht.taper[who] * Math.max(0, inc - P.ht.from[who]));
    return { zt, kgb, kgbMax, ht, htMax, total: zt + kgb + ht };
  }

  // Your share = the household with your pay minus the household without it.
  function incomeTaxes(mine, s, env) {
    const couple = s.household === 'joint', kids = s.children, pG = couple ? env.partner : null;
    const hh = householdTax(mine, pG, kids);
    const wo = couple ? householdTax({ inc: 0 }, pG, kids) : null;
    const tax = hh.total - (wo ? wo.total : 0);
    const vv = hh.me.vv + (hh.them ? hh.them.vv - wo.them.vv : 0);
    let tsl = 0, tsDet = null, tsWo = null, bij = 0, bijDet = null, kot = 0;
    if (s.pa && s.regime !== 'minister') {
      tsDet = toeslagen(mine.inc + (pG || 0), couple, kids, s.rent);
      // As for France's prime d'activité, what an out-of-work household would get isn't counted as taken away by your job.
      tsWo = pG > 0 ? toeslagen(pG, couple, kids, s.rent) : null;
      tsl = tsDet.total - (tsWo ? tsWo.total : 0);
      if (careOn(s)) kot = careLoss(mine.inc + (pG || 0), kids) - careLoss(pG || 0, kids);
      // Bijstand fills take-home pay up to the norm. The self-employed have their own scheme, a loan decided case by case.
      if (s.regime !== 'freelance') {
        const norm = 12 * P.bij[couple ? 'couple' : 'single'], pay = mine.inc + (pG || 0) - hh.total;
        bijDet = { norm, pay, due: Math.max(0, norm - pay), wo: pG > 0 ? Math.max(0, norm - (pG - wo.total)) : 0 };
        bij = bijDet.due - bijDet.wo;
      }
    }
    return { hh, wo, tax, vv, ir: tax - vv, tsl, tsDet, tsWo, bij, bijDet, kot };
  }

  function employerSide(G, size) {
    const base = Math.min(G, P.er.cap), e = P.er;
    const awf = e.awf * base, aof = e.aof[size] * base, wko = e.wko * base, whk = e.whk * base, zvw = e.zvw * base;
    return { base, awf, aof, wko, whk, zvw, er: awf + aof + wko + whk };
  }

  // Ministers and MPs aren't employees: no unemployment or disability premiums, the State pays the Zvw levy.
  function computeMinister(G, s, env, role = s.minRole) {
    const tax = incomeTaxes({ inc: G }, { ...s, regime: 'minister', pa: false }, env);
    const zvw = P.er.zvw * Math.min(G, P.er.cap);
    const net = G - tax.tax;
    const vatShare = s.vatRate / (100 + s.vatRate);
    const vat = s.vat ? Math.max(0, net) * vatShare : 0;
    return { G, cost: G + zvw, net, tax, zvw, role, vatShare, regime: 'minister', u: { m: G / 12 },
      parts: { er: 0, zvw, zf: 0, vv: tax.vv, ir: tax.ir, bij: 0, tsl: 0, kot: 0, vat } };
  }

  // Sole trader: deductions first, then the profit exemption; the health contribution isn't deductible.
  const entOf = s => P.fl.ent[s.fl] || P.fl.ent.zzp;
  function computeFreelance(G, s, env) {
    const ent = Math.min(G, entOf(s)), mkb = P.fl.mkb * (G - ent), inc = G - ent - mkb;
    const tax = incomeTaxes({ inc, work: G, ded: ent + mkb }, s, env);
    const zfBase = Math.min(inc, P.er.cap), zf = P.fl.zvw * zfBase;
    const net = G - zf - tax.tax + tax.tsl - tax.kot;
    const vatShare = s.vatRate / (100 + s.vatRate);
    return { G, cost: G, net, regime: 'freelance', u: { m: G / 12, ent, mkb, inc, zfBase }, tax, vatShare,
      parts: { er: 0, zvw: 0, zf, vv: tax.vv, ir: tax.ir, bij: -tax.bij, tsl: -tax.tsl, kot: tax.kot, vat: s.vat ? Math.max(0, net) * vatShare : 0 } };
  }

  function compute(G, s, env) {
    if (s.regime === 'minister') return computeMinister(G, s, env);
    if (s.regime === 'freelance') return computeFreelance(G, s, env);
    const tax = incomeTaxes({ inc: G }, s, env);
    const emp = employerSide(G, s.size);
    const net = G - tax.tax + tax.bij + tax.tsl - tax.kot;
    const vatShare = s.vatRate / (100 + s.vatRate);
    const vat = s.vat ? Math.max(0, net) * vatShare : 0;
    return { G, cost: G + emp.er + emp.zvw, net, u: { m: G / s.factor }, tax, emp, vatShare,
      parts: { er: emp.er, zvw: emp.zvw, zf: 0, vv: tax.vv, ir: tax.ir, bij: -tax.bij, tsl: -tax.tsl, kot: tax.kot, vat } };
  }

  const COMP_KEYS = ['er', 'zvw', 'zf', 'vv', 'ir', 'bij', 'tsl', 'kot', 'vat'];
  const COMP_COLORS = { er: 'var(--k-er)', zvw: 'var(--k-vm)', zf: 'var(--k-vm)', vv: 'var(--k-ee)', ir: 'var(--k-ir)', bij: 'var(--k-reg)', tsl: 'var(--k-pa)', kot: 'var(--k-com)', vat: 'var(--k-vat)' };
  const ROW_DEFS = [
    { key: 'full', color: 'var(--c-full)', set: ['er', 'zvw', 'zf', 'vv', 'ir', 'bij', 'tsl', 'kot', 'vat'], base: 'cost' },
    { key: 'work', color: 'var(--c-work)', set: ['er', 'zvw', 'zf', 'vv', 'ir', 'bij', 'tsl', 'kot'], base: 'cost' },
    { key: 'employee', color: 'var(--c-emp)', set: ['vv', 'ir', 'bij', 'tsl', 'kot'], base: 'G' },
  ];
  const BASE_TIP = { cost: 'cost', G: 'gross' };

  function tips(x) {
    const s = x.s;
    const row = (label, v) => `<tr><td>${label}</td><td>${eur(v)}</td></tr>`;
    const tot = (label, v) => `<tr class="t"><td>${label}</td><td>${eur(v)}</td></tr>`;
    const pctTot = (r, v) => tot(`${t('total')} ${pct(v / r.G, 2)}`, v);
    const taxTable = (p, label) => `${label ? `<tr><td colspan="2"><b>${label}</b></td></tr>` : ''}
      ${row(t('tip.box1Income'), p.inc)}
      ${p.slices.map(b => row(`${eur(b.from)} – ${eur(b.to)} × ${pct(b.r, 2)}`, b.amt)).join('')}
      ${p.adj > .5 ? row(t('tip.adj', pct(P.brackets[1][1], 2)), p.adj) : ''}
      ${row('− ' + t('bd.ahk'), -Math.min(p.ahk, p.gross))}
      ${p.ak > 0 ? row('− ' + t('bd.ak'), -Math.min(p.ak, Math.max(0, p.gross - p.ahk))) : ''}
      ${p.iack > 0 ? row('− ' + t('bd.iack'), -Math.min(p.iack, Math.max(0, p.gross - p.ahk - p.ak))) : ''}
      ${tot(t('tip.taxPerson'), p.tax)}`;
    const creditTip = (k, body, calc) => r => {
      const me = r && r.tax && r.tax.hh && r.tax.hh.me;
      return `<h4>${t('bd.' + k)}</h4><p>${body}</p>${me ? `<p>${t('tip.yours', eur(calc(me)))}${me.lost > .5 ? ' ' + t('tip.creditLost', eur(me.lost)) : ''}</p>` : ''}${sources('credits')}`;
    };
    const ministerTips = {
      gross: r => `<h4>${t('bd.minGross')}</h4><p>${t('tip.minGross')}</p>${sources('minSal', 'mpPay')}`,
      cost: () => `<h4>${t('bd.stateCost')}</h4><p>${t('tip.stateCost')}</p>`,
      er: () => `<h4>${t('comp.er')}</h4><p>${t('tip.minEr')}</p>`,
      zvw: r => `<h4>${t('comp.zvw')}</h4><p>${t('tip.minZvw')}</p>${r ? `<table>${row(`${pct(P.er.zvw, 2)} × ${eur(Math.min(r.G, P.er.cap))}`, r.parts.zvw)}</table>` : ''}${sources('lonen')}`,
      tsl: () => `<h4>${t('comp.tsl')}</h4><p>${t('tip.minTsl')}</p>`,
    };
    const tipBuilders = {
      ministerRules: () => `<h4>${t('ministerOn')}</h4><p>${t('tip.ministerRules')}</p>${sources('minSal', 'mpPay')}`,
      factor12: () => `<h4>${t('tip.monthsPaid', 12)}</h4><p>${t('tip.f12')}</p>`,
      'factor12.96': () => `<h4>${t('tip.monthsPaid', num(12.96, 2))}</h4><p>${t('tip.f1296')}</p>`,
      'factor13.96': () => `<h4>${t('tip.monthsPaid', num(13.96, 2))}</h4><p>${t('tip.f1396')}</p>`,
      joint: () => `<h4>${t('tip.jointH')}</h4><p>${t('tip.joint')}</p>${sources('credits', 'zt', 'kgb')}`,
      paToggle: () => `<h4>${t('tip.paToggleH')}</h4><p>${t('tip.paToggle')}</p>${sources('bij', 'zt', 'kgb', 'ht')}`,
      rent: () => `<h4>${t('rentLevel')}</h4><p>${t('tip.rent', eur(P.rent.mid), eur(P.ht.max, 2))}</p>${sources('ht', 'aedes')}`,
      care: () => `<h4>${t('opt.care')}</h4><p>${t('tip.care', P.kot.hours, eur(P.kot.price, 2))}</p>${sources('kot')}`,
      kot: r => {
        const at = r ? r.tax.hh.me.inc + (r.tax.hh.them ? r.tax.hh.them.inc : 0) : 0;
        return `<h4>${t('comp.kot')}</h4><p>${t('tip.kot')}</p>${r && r.parts.kot > 0 ? `<table>
          ${row(t('tip.kotMax'), P.kot.max / 100 * 12 * P.kot.hours * P.kot.price * s.children)}
          ${row(t('tip.kotNow'), P.kot.max / 100 * 12 * P.kot.hours * P.kot.price * s.children - careLoss(at, s.children))}
          ${tot(t('tip.kotYours'), r.parts.kot)}</table>` : ''}${sources('kot')}`;
      },
      bij: r => {
        const d = r && r.tax.bijDet;
        return `<h4>${t('comp.bij')}</h4><p>${t('tip.bij')}</p>${d ? `<table>
          ${row(t('tip.bijNorm'), d.norm / 12)}${row('− ' + t('tip.bijPay'), -d.pay / 12)}
          ${tot(t('tip.bijMonth'), d.due / 12)}
          ${d.wo > .5 ? row('− ' + t('tip.tslWithout'), -d.wo / 12) : ''}
          ${tot(t('tip.tslYear'), r.tax.bij)}</table>` : ''}<p class="m">${t('tip.bijM')}</p>${sources('bij')}`;
      },
      size: () => `<h4>${t('employerSize')}</h4><p>${t('tip.size')}</p>${sources('lonen')}`,
      gross: r => `<h4>${t('bd.gross')}</h4><p>${r ? t('tip.grossCalc', eur2(r.u.m), num(s.factor, 2), eur(r.G)) : ''} ${t('tip.gross')}</p>`,
      cost: r => {
        if (!r) return `<h4>${t('tip.costH')}</h4><p>${t('tip.costShort')}</p>`;
        return `<h4>${t('bd.cost')}</h4><table>${row(t('bd.gross'), r.G)}${row(t('comp.er'), r.parts.er)}${row(t('comp.zvw'), r.parts.zvw)}${tot(t('tip.costH'), r.cost)}</table><p class="m">${t('tip.costM')}</p>`;
      },
      er: r => `<h4>${t('comp.er')}</h4><p>${t('tip.er')}</p>${r && r.emp ? `<table>
          ${row(`${t('bd.awf')} ${pct(P.er.awf, 2)} × ${eur(r.emp.base)}`, r.emp.awf)}
          ${row(`${t('bd.aof')} ${pct(P.er.aof[s.size], 2)} × ${eur(r.emp.base)}`, r.emp.aof)}
          ${row(`${t('bd.wko')} ${pct(P.er.wko, 2)} × ${eur(r.emp.base)}`, r.emp.wko)}
          ${row(`${t('bd.whk')} ${pct(P.er.whk, 2)} × ${eur(r.emp.base)}`, r.emp.whk)}
          ${pctTot(r, r.emp.er)}</table>` : ''}${sources('lonen', 'whk')}`,
      awf: () => `<h4>${t('bd.awf')}</h4><p>${t('tip.awf')}</p>${sources('lonen')}`,
      aof: () => `<h4>${t('bd.aof')}</h4><p>${t('tip.aof')}</p>${sources('lonen')}`,
      whk: () => `<h4>${t('bd.whk')}</h4><p>${t('tip.whk')}</p>${sources('whk')}`,
      wko: () => `<h4>${t('bd.wko')}</h4><p>${t('tip.wko')}</p>${sources('lonen')}`,
      zvw: r => `<h4>${t('comp.zvw')}</h4><p>${t('tip.zvw')}</p>${r && r.emp ? `<table>${row(`${pct(P.er.zvw, 2)} × ${eur(r.emp.base)}`, r.emp.zvw)}</table>` : ''}${sources('lonen')}`,
      vv: r => `<h4>${t('comp.vv')}</h4><p>${t('tip.vv')}</p>${r ? `<table>
          ${row(`${pct(P.vv.rate, 2)} × ${eur(Math.min(r.tax.hh.me.inc, P.vv.cap))}`, r.tax.hh.me.vvGross)}
          ${row('− ' + t('tip.vvCredits'), r.tax.hh.me.vv - r.tax.hh.me.vvGross)}
          ${tot(t('youPay'), r.tax.hh.me.vv)}</table>` : ''}<p class="m">${t('tip.vvM')}</p>${sources('premies', 'credits')}`,
      vvGross: r => `<h4>${t('bd.vvGross')}</h4><p>${t('tip.vv')}</p>${sources('premies')}`,
      irGross: () => `<h4>${t('bd.irGross')}</h4><p>${t('tip.irGross')}</p>${sources('rates', 'bp2026')}`,
      ahk: creditTip('ahk', t('tip.ahk'), me => Math.min(me.ahk, me.gross)),
      ak: creditTip('ak', t('tip.ak'), me => me.ak),
      iack: creditTip('iack', t('tip.iack'), me => me.iack),
      ir: r => {
        if (!r) return `<h4>${t('comp.ir')}</h4><p>${t('tip.irShort')}</p>${sources('rates')}`;
        const h = r.tax.hh;
        return `<h4>${t('comp.ir')}</h4><p class="m">${t('tip.irM')}</p><table>
          ${taxTable(h.me, h.them ? t('tip.irYou') : '')}
          ${h.them ? taxTable(h.them, t('tip.irPartner')) : ''}
          ${h.them ? `${tot(t('tip.irHousehold'), h.total)}${row('− ' + t('tip.irWithout'), -r.tax.wo.total)}${tot(t('tip.irYours'), r.tax.tax)}` : ''}
          ${row('− ' + t('comp.vv'), -r.tax.vv)}${tot(t('comp.ir'), r.parts.ir)}
          </table>${sources('rates', 'bp2026')}`;
      },
      tsl: r => {
        const d = r && r.tax && r.tax.tsDet, w = r && r.tax && r.tax.tsWo;
        return `<h4>${t('comp.tsl')}</h4><p>${t('tip.tsl')}</p>${d ? `<table>
          ${row(t('tip.zt'), d.zt)}
          ${d.kgbMax ? row(t('tip.kgb'), d.kgb) : ''}
          ${d.htMax ? row(t('tip.ht'), d.ht) : ''}
          ${w && w.total ? row('− ' + t('tip.tslWithout'), -w.total) : ''}
          ${tot(t('tip.tslYear'), -r.parts.tsl)}</table>` : ''}
          <p class="m">${t('tip.tslM')}</p>${sources('zt', 'kgb', 'ht', 'htLaw')}`;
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
      zf: r => `<h4>${t('comp.zf')}</h4><p>${t('tip.zf', pct(P.fl.zvw, 2), eur(P.er.cap))}</p>${r ? `<table>${tot(`${pct(P.fl.zvw, 2)} × ${eur(r.u.zfBase)}`, r.parts.zf)}</table>` : ''}${sources('zvw')}`,
      ent: () => `<h4>${t('bd.ent')}</h4><p>${t('tip.ent', eur(P.fl.ent.zzp), eur(P.fl.ent.starter - P.fl.ent.zzp))}</p>${sources('ent')}`,
      mkb: r => `<h4>${t('bd.mkb')}</h4><p>${t('tip.mkb', pct(P.fl.mkb, 1))}</p>${r ? `<table>${tot(`${pct(P.fl.mkb, 1)} × ${eur(r.G - r.u.ent)}`, r.u.mkb)}</table>` : ''}${sources('ent')}`,
      taxable: r => `<h4>${t('bd.inc')}</h4><p>${t('tip.inc')}</p>${r ? `<table>${row(t('f.basis.gross'), r.G)}${row('− ' + t('bd.ent'), -r.u.ent)}${row('− ' + t('bd.mkb'), -r.u.mkb)}${tot(t('bd.inc'), r.u.inc)}</table>` : ''}${sources('ent')}`,
      irGross: r => `<h4>${t('bd.irGross')}</h4><p>${t('tip.irGrossFl', pct(P.brackets[1][1], 2), eur(P.brackets[1][0]))}</p>${r && r.tax.hh.me.adj > .5 ? `<table>${row(t('tip.adj', pct(P.brackets[1][1], 2)), r.tax.hh.me.adj)}</table>` : ''}${sources('rates')}`,
      ak: creditTip('ak', t('tip.ak') + ' ' + t('tip.akFl'), me => me.ak),
      net: r => `<h4>${t('f.yourNetSalary')}</h4><p>${t('tip.netFl', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
      yours: r => `<h4>${t('tip.yoursH')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? ` <b>${eur(r.net - r.parts.vat)}</b> (${pct((r.net - r.parts.vat) / r.cost)})` : ''}</p>`,
    };
    return { tipBuilders, ministerTips, freelanceTips };
  }

  function breakdown(r) {
    const p = r.parts, me = r.tax.hh.me, min = r.regime === 'minister', fl = r.regime === 'freelance';
    const L = [{ op: '', k: 'gross', label: t(fl ? 'f.basis.gross' : min ? 'bd.minGross' : 'bd.gross'), v: r.G }];
    if (fl) L.push(
      { op: '−', k: 'zf', label: t('comp.zf'), v: p.zf, tax: p.zf },
      { op: '', k: 'ent', label: t('bd.ent'), v: r.u.ent, cls: 'sub' },
      { op: '', k: 'mkb', label: t('bd.mkb'), v: r.u.mkb, cls: 'sub' },
      { op: '', k: 'taxable', label: t('bd.inc'), v: r.u.inc, cls: 'sub' },
    );
    if (!min && !fl) L.push(
      { op: '+', k: 'awf', label: t('bd.awf'), v: r.emp.awf, tax: r.emp.awf, cls: 'sub' },
      { op: '+', k: 'aof', label: t('bd.aof'), v: r.emp.aof, tax: r.emp.aof, cls: 'sub' },
      { op: '+', k: 'wko', label: t('bd.wko'), v: r.emp.wko, tax: r.emp.wko, cls: 'sub' },
      { op: '+', k: 'whk', label: t('bd.whk'), v: r.emp.whk, tax: r.emp.whk, cls: 'sub' },
    );
    if (!fl) L.push(
      { op: '+', k: 'zvw', label: t('comp.zvw'), v: p.zvw, tax: p.zvw, cls: 'sub' },
      { op: '=', k: 'cost', label: t(min ? 'bd.stateCost' : 'bd.cost'), v: r.cost, cls: 'tot' },
      { op: '', k: 'gross', label: t(min ? 'bd.minGross' : 'bd.gross'), v: r.G },
    );
    // Your own wage tax; for a couple, the difference your pay makes to your partner's credits is added after.
    const credit = (k, v) => v > .5 ? L.push({ op: '+', k, label: t('bd.' + k), v, tax: -v, cls: 'sub' }) : 0;
    L.push(
      { op: '−', k: 'vvGross', label: t('bd.vvGross'), v: me.vvGross, tax: me.vvGross },
      { op: '−', k: 'irGross', label: t('bd.irGross'), v: me.irGross, tax: me.irGross },
    );
    const ahk = Math.min(me.ahk, me.gross), ak = Math.min(me.ak, me.gross - ahk), iack = Math.min(me.iack, me.gross - ahk - ak);
    credit('ahk', ahk); credit('ak', ak); credit('iack', iack);
    const partnerEffect = r.tax.tax - me.tax;
    if (Math.abs(partnerEffect) > .5) L.push({ op: partnerEffect > 0 ? '−' : '+', k: 'ir', label: t('bd.partnerEffect'), v: Math.abs(partnerEffect), tax: partnerEffect, cls: 'sub' });
    if (Math.abs(p.bij) > .5) L.push({ op: p.bij < 0 ? '+' : '−', k: 'bij', label: t('comp.bij'), v: Math.abs(p.bij), tax: p.bij });
    if (Math.abs(p.tsl) > .5) L.push({ op: p.tsl < 0 ? '+' : '−', k: 'tsl', label: t('comp.tsl'), v: Math.abs(p.tsl), tax: p.tsl });
    if (p.kot > .5) L.push({ op: '−', k: 'kot', label: t('comp.kot'), v: p.kot, tax: p.kot });
    L.push({ op: '=', k: 'net', label: t(fl ? 'f.yourNetSalary' : 'bd.net'), v: r.net, cls: 'tot' });
    return L;
  }

  // Thresholds are yearly: the general credit and the allowances look at taxable income, the labour credits at pay or profit.
  function zones(x) {
    const s = x.s, fl = s.regime === 'freelance', k = x.months(), env = x.env();
    const couple = s.household === 'joint', kids = s.children, pG = couple ? env.partner : 0;
    const toG = inc => inc <= 0 ? 0 : fl ? inc / (1 - P.fl.mkb) + entOf(s) : inc;
    const at = (...v) => [v[0] / k, v[v.length - 1] / k];
    const zone = (key, kind, band, ...args) => ({ k: key, kind, band, args });
    const [, akFast, akMax, akEnd] = P.ak.map(b => b[0]), topAt = P.brackets[1][0];
    const taxStart = x.firstMonthly(m => compute(m * k, s, env).tax.hh.me.tax > .5) * k;
    const ts = s.pa ? toeslagen(0, couple, kids, s.rent) : null;
    const careFrom = toG(P.zt.from - pG), careTo = ts ? toG(P.zt.from + ts.zt / P.zt.taper - pG) : 0;
    const kgbFrom = P.kgb.from[couple ? 'couple' : 'single'];
    const kidFrom = toG(kgbFrom - pG), kidTo = ts && ts.kgbMax ? toG(kgbFrom + ts.kgbMax / P.kgb.taper - pG) : 0;
    const care = careTo > careFrom, ahkIn = care && !pG;
    const iackTop = P.iack.from + P.iack.max / P.iack.rate, iackAt = couple ? Math.min(iackTop, pG) : iackTop;
    const bijEnd = s.pa && !fl && compute(12, s, env).tax.bijDet.due > 0 ? x.firstMonthly(m => compute(m * k, s, env).tax.bijDet.due <= 0) * k : 0;
    const who = couple || kids ? 'more' : 'one', rentFrom = toG(P.ht.from[who] - pG), rentTo = ts && ts.htMax ? toG(P.ht.from[who] + ts.htMax / P.ht.taper[who] - pG) : 0;
    const steps = P.kot.steps, careEnd = steps[kids > 1 ? steps.length - 1 : steps.findIndex(b => b[1] === steps[steps.length - 1][1])][0];
    const kotFrom = toG(steps[0][0] - pG), kotTo = careOn(s) ? toG(careEnd - pG) : 0;
    return [
      bijEnd > 0 && zone('bijstand', 'trap', at(0, bijEnd), eur(P.bij[couple ? 'couple' : 'single']), pG > 0, ts.htMax > 0),
      rentTo > rentFrom && zone('rent', 'trap', at(rentFrom, rentTo), eur(ts.htMax / 12), eur(P.ht.from[who]), pct(P.ht.taper[who], 0), couple, pG > 0),
      kotTo > kotFrom && zone('kot', 'trap', at(kotFrom, kotTo), eur(steps[0][0]), P.kot.hours, eur((careLoss(careEnd, kids) - careLoss(pG, kids)) / 12), couple),
      taxStart > bijEnd && zone('taxStart', 'step', at(taxStart), fl, eur(P.ahk.max), kids > 0 && (!couple || pG > taxStart)),
      taxStart < akFast && akFast > bijEnd && zone('akSlow', 'step', at(akFast), eur(akFast), fl),
      care && zone('care', 'trap', at(careFrom, careTo), eur(P.zt.from), pct(P.zt.taper, 1), couple, pG > 0, ahkIn ? pct(P.ahk.taper, 1) : ''),
      !ahkIn && toG(P.ahk.from) > taxStart && zone('ahk', 'step', at(toG(P.ahk.from)), eur(P.ahk.from), pct(P.ahk.taper, 1), eur(topAt)),
      kids > 0 && iackAt > P.iack.from && iackAt > taxStart && zone('iack', 'step', at(iackAt), pct(P.iack.rate, 1), eur(P.iack.max), couple && pG < iackTop),
      kidTo > kidFrom && zone('child', 'trap', at(kidFrom, kidTo), eur(ts.kgbMax), eur(kgbFrom), pct(P.kgb.taper, 1), couple, pG > 0),
      zone('akTaper', 'step', at(akMax), eur(P.ak[3][1]), pct(-P.ak[3][2], 1), eur(akEnd), fl),
      fl ? zone('topFl', 'step', at(topAt), pct(P.brackets[2][1], 1), pct(P.brackets[1][1], 2))
        : !(kotTo > P.er.cap) && zone('top', 'trap', at(topAt, P.er.cap), pct(P.brackets[2][1], 1), eur(P.er.cap)),
      fl && zone('capFl', 'relief', at(toG(topAt), toG(P.er.cap)), eur(topAt), eur(P.er.cap)),
      zone('akEnd', 'relief', at(akEnd), eur(akEnd), pct(P.brackets[2][1], 1), fl),
    ];
  }

  const FACTORS = [12, 12.96, 13.96];
  // Social benefits a month on 1 January 2027, for the compare page and the map: see `social` in add_country.md.
  const SOCIAL = {
    minIncome: { name: 'bijstand', single: 1448.05, couple: 2068.63, couple2: 2068.63, housing: 'separate', housingSingle: 537, from: '2027-01', src: ['https://www.rijksoverheid.nl/onderwerpen/bijstand/vraag-en-antwoord/hoe-hoog-is-mijn-bijstandsuitkering', 'https://www.rijksoverheid.nl/actueel/nieuws/2025/11/25/indexering-inkomensgrenzen-woningcorporaties-maximale-huurprijsgrenzen-en-huurtoeslagparameters-2026', 'https://www.volkshuisvestingnederland.nl/onderwerpen/huren-en-wonen/inkomensgrenzen-huurprijsgrenzen-en-huurtoeslagparameters/huurtoeslagparameters'] },
    unemployment: { name: 'WW-uitkering', rate: 75, base: 'gross', rateLater: 70, laterFrom: 3, min: null, max: 4777, atMedian: 2778, months: 5, needMonths: 6, needWithin: 8, from: '2027-01', src: ['https://www.rijksoverheid.nl/vraag-en-antwoord/ww-uitkering/hoe-kan-ik-de-hoogte-van-mijn-ww-uitkering-berekenen', 'https://www.juridischloket.nl/werk-en-inkomen/werkloosheid-en-bijstand/duur-ww-uitkering/', 'https://www.uwv.nl/nl/maximumdagloon', 'https://www.missoc.org/missoc-database/comparative-tables/', 'https://www.awvn.nl/app/uploads/2026/12/Rekenregels-januari-2027-1.pdf'] },
    child: { name: 'kinderbijslag + kindgebonden budget', one: 278.05, two: 627.79, tested: true, until: 18, from: '2027-01', src: ['https://www.svb.nl/nl/kinderbijslag/bedragen-betaaldagen/bedragen-kinderbijslag', 'https://bieb.knab.nl/knab/bieb/privefinancien/inkomsten-uitgaven/kindgebonden-budget-wanneer-recht-op', 'https://zoek.officielebekendmakingen.nl/stcrt-2026-45674.html', 'https://zoek.officielebekendmakingen.nl/stcrt-2026-43045.html', 'https://www.rijksoverheid.nl/actueel/nieuws/2026/12/16/szw-wat-verandert-er-op-1-januari-2027'] },
    leave: { motherWeeks: 16, motherPay: 100, fatherWeeks: 6, fatherPay: 75, sharedWeeks: 18, sharedPay: 70, from: '2027-01', src: ['https://www.rijksoverheid.nl/themas/werk/geboorteverlof-en-partnerverlof/geboorteverlof-voor-partners', 'https://www.rijksoverheid.nl/themas/werk/geboorteverlof-en-partnerverlof/geboorteverlof-voor-partners/vraag-en-antwoord/zwangerschap-en-geboorte/wanneer-heb-ik-recht-op-betaald-ouderschapsverlof', 'https://www.uwv.nl/nl/maximumdagloon', 'https://www.missoc.org/missoc-database/comparative-tables/'], fatherReserved: 15 },
    sick: { pay: 70, waitDays: 0, employerWeeks: 104, maxWeeks: 104, from: '2026-01', src: ['https://rijksoverheid.nl/onderwerpen/ziekteverzuim-van-het-werk/vraag-en-antwoord/hoeveel-loon-krijg-ik-doorbetaald-als-ik-ziek-ben', 'https://www.missoc.org/missoc-database/comparative-tables/'] },
    pension: { ageMen: 67, ageWomen: 67, floor: 1809.6, minFull: null, from: '2027-01', src: ['https://bieb.knab.nl/knab/bieb/privefinancien/pensioen/aow-dit-zijn-de-regels-en-de-bedragen', 'https://www.svb.nl/nl/aow/bedragen-aow/aow-bedragen'] },
    health: { kind: 'insurance' },
    // No recent official source confirms these.
    unsure: [],
  };

  return {
    social: SOCIAL,
    P, SRC, REF_WAGES,
    GAPS: ['bijstand', 'bijSelf', 'rent', 'care', 'council', 'freelance', 'flInsurance', 'payout', 'kidsUnder12', 'toeslagenTest', 'whkAverage', 'awfLow', 'minWageYear', 'meanWage', 'mpPay', 'politicianExtras', 'dnbPay', 'next2027', 'notIncl'], POLITICIANS, ROW_DEFS, COMP_KEYS, COMP_COLORS, BASE_TIP,
    regions: [], sizes: SIZES, minRoles: MIN_ROLES, factors: FACTORS, factorDigits: 2, vatStandard: 21,
    features: { pa: true }, benefits: ['bij', 'tsl', 'kot'], rents: RENTS,
    options: [{ key: 'care', show: s => s.children > 0 && (s.household !== 'joint' || s.partnerGross > 0) }],
    communes: false,
    local: null,
    state: { salary: 3500, factor: 12.96, minRole: 'minister', pa: true, commune: '', region: '', local: 0, vatRate: 21, size: 'big', fl: 'zzp', rent: 'mid', care: false },
    urlFields: {
      months: ['factor', 'num', FACTORS], ts: ['pa', 'bool'], rent: ['rent', 'str', RENTS], care: ['care', 'bool'], size: ['size', 'str', SIZES], role: ['minRole', 'str', MIN_ROLES],
    },
    minSalary: role => Math.round(ROLE_PAY[role]),
    env: s => ({ partner: s.household === 'joint' ? Math.max(0, Number(s.partnerGross) || 0) : null }),
    compute,
    own: (p, plain, env) => ({ net: computeMinister(p.lo, plain, env, p.regime).net, allow: p.regime === 'mp' ? P.mpAllow : 0 }),
    segLabels: { tsl: 'tslLost', bij: 'bijLost' }, recvLabels: { tsl: 'tslReceived', bij: 'bijReceived' },
    polNote: p => p.regime === 'mp' ? 'polNote.mp' : 'polNote.minister',
    polTipNote: p => 'polTipNote.' + (p.role || p.key),
    polSrc: p => t('src.pol.' + (p.role || p.key)),
    polNoteLink: 'minSal',
    refKeys: ['er', 'ir', 'credits', 'bij', 'tsl', 'fl', 'vat', 'minister', 'notIncl'],
    tips, breakdown, zones,
    freelance: { kinds: ['zzp', 'starter'], src: { zzp: ['ent', 'zvw', 'credits'], starter: ['ent', 'zvw', 'credits'] } },
  };
};
