// Portuguese salary rules for income year 2026. Loaded by ../index.html?country=pt.
window.TAX_COUNTRY = ({ t, eur, eur2, num, pct, int, vr, esc, link, sources }) => {
  const REGIONS = ['cont', 'mad', 'acor'];
  // The employer-size row carries the IRS Jovem year instead: Portuguese contributions don't depend on firm size.
  const SIZES = ['none', 'y1', 'y2', 'y5', 'y8'];
  const MIN_ROLES = ['se', 'minister', 'pm'];
  const IAS = 537.13;
  const INF = Infinity;
  const LIMITS = [8342, 12587, 17838, 23089, 29397, 43090, 46566, 86634, INF];
  const table = rates => LIMITS.map((hi, i) => [hi, rates[i]]);

  const P = {
    ias: IAS, rmmg: 920,
    ss: { ee: .11, er: .2375 },
    // Art. 68 as amended by DL 212/2026 of 4 November, for all 2026 income.
    brackets: table([.122, .152, .207, .236, .306, .346, .431, .446, .48]),
    // Madeira's own table (DLR 17/2026/M); the Azores take 30% off the national rates.
    mad: table([.0854, .1064, .1449, .1652, .2142, .2422, .3017, .3122, .336]),
    acorCut: .3,
    de: 8.54 * IAS,
    mex: { ref: 12880, b: 2.6, c: 1.35, k: 3.6, excl: 2.2 * 14 * IAS },
    dep: { base: 600, under3: 126, young: 300 },
    dgf: { std: 250, parent: 335 },
    solid: [[80000, 0], [250000, .025], [INF, .05]],
    jovem: { none: 0, y1: 1, y2: .75, y5: .5, y8: .25, cap: 55 * IAS },
    munMax: .05,
    // Trabalhador independente, professional services under the regime simplificado (CIRS art. 31).
    ti: { rate: .214, relevant: .7, ceil: 12 * IAS * 12, min: 20 * 12, coef: .75, benefitCoef: .7, ssFree: .1, proof: .15 },
    abono: { lim: [.5, 1, 1.7, 2.5].map(k => k * 14 * IAS), u3: [190.98, 161.65, 132.07, 88.43], older: [75.13, 75.13, 54.35, 0], single: .5,
      // Extra for a child under 3 in a home with two children, or with more.
      u3Two: [64.96, 57.64, 54.35, 39.28], u3More: [106.96, 92.32, 85.76, 55.70] },
    // Garantia para a infância: tops the abono up to this much a month per child.
    child: { top: 1528 / 12, lim: .35 * 14 * IAS },
    // Rendimento social de inserção. A right to less than 5% of the base amount is paid at 5%.
    rsi: { base: 247.56, adult: .7, child: .5, counted: .8, min: .05 },
  };
  const bracketsFor = region => region === 'mad' ? P.mad : region === 'acor' ? P.brackets.map(([hi, r]) => [hi, r * (1 - P.acorCut)]) : P.brackets;

  // Monthly gross, full-time, paid 14 times: minimum wage 2026, INE mean 2025 (12 × 1 694 € ÷ 14), Quadros de Pessoal median 2024 (mainland).
  const REF_WAGES = [
    { key: 'min', m: 920, year: 2026, color: '--w-min' },
    { key: 'med', m: 1191, year: 2024, color: '--w-med' },
    { key: 'avg', m: 1452, year: 2025, color: '--w-avg' },
  ];

  // Lei 4/85: every office is a share of the President's base salary, plus a representation allowance.
  const PR_BASE = 8550.10;
  const ROLE = { pm: [.75, .40], minister: [.65, .40], se: [.60, .35], mp: [.50, .10], par: [.80, .40], pr: [1, .40] };
  const yearly = role => { const [k, rep] = ROLE[role]; return PR_BASE * k * (14 + 12 * rep); };
  const DOC_POL = 'https://www.dgaep.gov.pt/upload/estruturas_regimes/TRU/remuneracoes_pr-e-pm-1990-a2026.pdf';
  const DOC_SHARES = 'https://simula.pt/noticias/cargos-politicos-salarios-2026/';
  const POLITICIANS = [
    { kind: 'stat', key: 'pm', icon: '⭐', regime: 'pm', lo: yearly('pm'), hi: yearly('pm'), url: DOC_POL },
    { kind: 'stat', key: 'minister', icon: '💼', regime: 'minister', lo: yearly('minister'), hi: yearly('minister'), url: DOC_SHARES },
    { kind: 'stat', key: 'se', icon: '📎', regime: 'se', lo: yearly('se'), hi: yearly('se'), url: DOC_SHARES },
    { kind: 'stat', key: 'mp', icon: '🏛️', regime: 'mp', lo: yearly('mp'), hi: yearly('mp'), url: DOC_SHARES },
    { kind: 'gov', key: 'pr', icon: '🔔', lo: yearly('pr'), hi: yearly('pr'), url: DOC_POL },
    { kind: 'gov', key: 'par', icon: '🔔', lo: yearly('par'), hi: yearly('par'), url: DOC_SHARES },
    { kind: 'gov', name: 'Álvaro Santos Pereira', role: 'bdp', lo: 19915.57 * 14, hi: 19915.57 * 14, url: 'https://postal.pt/nacional/governador-banco-portugal-ganha-quase-20-000-euros-mes-mas-so-tem-este-valor-conta/' },
    { kind: 'corp', name: 'Paulo Macedo', role: 'cgd', lo: 433000, hi: 966000, url: 'https://www.essential-business.pt/2026/04/17/13-bankers-in-portugal-earn-over-e1-million/' },
  ];

  const SRC = {
    cut: 'https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/legislacao/diplomas_legislativos/Documents/decreto-lei-212-2026.pdf',
    solid: 'https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/cirs_rep/Pages/irs68a.aspx',
    mex: 'https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/cirs_rep/Pages/irs70.aspx',
    mexSim: 'https://simula.pt/simuladores/simulador_minimo_existencia',
    de: 'https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/cirs_rep/Pages/irs25.aspx',
    dep: 'https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/cirs_rep/Pages/irs78a.aspx',
    jovem: 'https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/cirs_rep/Pages/irs12b.aspx',
    joint: 'https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/cirs_rep/Pages/irs69.aspx',
    mun: 'https://www.portaldasfinancas.gov.pt/pt/consultarTaxasIRSMunicipiosForm.action',
    munCaop: 'https://ogcapi.dgterritorio.gov.pt/collections/municipios',
    mad: 'https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/legislacao/outros_diplomas/Documents/decreto-legislativo-regional-17-2026-m.pdf',
    acor: 'https://www.occ.pt/sites/default/files/public/2025-12/OE202631dez_v2.pdf',
    tsu: 'https://www.santander.pt/salto/taxa-social-unica',
    simp: 'https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/cirs_rep/Pages/irs31.aspx',
    simpLimit: 'https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/cirs_rep/Pages/irs28.aspx',
    ssTi: 'https://simula.pt/simuladores/simulador_recibos_verdes',
    ssTiGuide: 'https://www.seg-social.pt/ptss/pssd/documento/cmc1xyfxz00dekl2ynxz676sw',
    fgct: 'https://simula.pt/simuladores/simulador_custo_de_funcionario',
    rmmg: 'https://www.sabado.pt/dinheiro/detalhe/subida-do-salario-minimo-para-920-euros-em-2026-publicada-em-diario-da-republica',
    ias: 'https://apcmc.pt/legislacao/ias-para-2026-fixado-em-e-53713/',
    portaria: 'https://diariodarepublica.pt/dr/detalhe/portaria/60-2026-1038101444',
    abonoLaw: 'https://cite.gov.pt/documents/14333/163987/DL_70_2010_atual_alt_L15_2011_DL113_2011_DL133_2012_DL_90_2017.pdf/c6987bfe-0002-49cf-aab9-c35becf9b3e8',
    rsi: 'https://diariodarepublica.pt/dr/detalhe/portaria/71-2026-1049254415',
    rsiSim: 'https://simula.pt/simuladores/simulador_rsi',
    abonoSs: 'https://www.seg-social.pt/ptss/pssd/documento/cmc1z745z00j4kl2yl81nyy2v',
    ine: 'https://portugal.gov.pt/gc25/comunicacao/noticias/salarios-reais-cresceram-32-em-2025',
    median: 'https://simula.pt/simuladores/simulador_salario_medio',
    politicalPay: DOC_POL,
    politicalShares: DOC_SHARES,
    politicalCuts: 'https://eco.sapo.pt/2025/01/22/salario-de-marcelo-sobe-650-euros-e-montenegro-ganha-mais-500-com-fim-dos-cortes-ordenados-ainda-sao-baixos-dizem-peritos/',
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

  // Mínimo de existência (art. 70): taken off taxable income, shrinking 2.60 € per gross euro, then 1.35 €.
  function mexAbat(rb, ds) {
    const m = P.mex, t1 = P.brackets[0][1], lim1 = P.brackets[0][0], X = P.dgf.std / t1;
    const L = m.ref + (lim1 - X) / m.k;
    const a = rb <= m.ref ? m.ref - (ds + X) : rb <= L ? m.ref - m.b * (rb - m.ref) - (ds + X) : L - lim1 - m.c * (rb - L) - ds;
    return Math.max(0, Math.min(a, rb - ds));
  }

  function employeeSide(G, jov = 'none') {
    const ee = P.ss.ee * G;
    const exempt = Math.min(P.jovem[jov] * G, P.jovem.cap);
    const taxedGross = G - exempt;
    const de = Math.min(taxedGross, Math.max(P.de, ee));
    const abat = G > 0 ? mexAbat(G, de) : 0;
    const base = Math.max(0, taxedGross - de), tot = Math.max(0, G - de);
    return { G, m: 0, ee, exempt, taxedGross, de, abat, base, tot, rc: Math.max(0, base - abat), net0: G - ee };
  }

  // The part of social security above 10% of turnover is deductible; without proven expenses, part of the 25% flat deduction is added back.
  // IRS Jovem comes off the turnover first, so the rest only applies to the taxed share.
  function freelanceSide(G, jov = 'none') {
    const T = P.ti, relevant = Math.min(G * T.relevant, T.ceil);
    const sf = Math.min(G, Math.max(relevant * T.rate, G > 0 ? T.min : 0));
    const exempt = Math.min(P.jovem[jov] * G, P.jovem.cap), taxedGross = G - exempt, part = G > 0 ? taxedGross / G : 0;
    const flat = (1 - T.coef) * taxedGross, ssx = part * Math.min(T.coef * G, Math.max(0, sf - T.ssFree * G)), ds = flat + ssx;
    const proven = Math.max(P.de, part * sf - ssx), addBack = Math.max(0, T.proof * taxedGross - proven);
    const abat = G > 0 ? mexAbat(G, ds) : 0, base = taxedGross - ds + addBack;
    return { G, m: G / 12, sf, relevant, flat, ssx, proven, addBack, exempt, taxedGross, de: ds, abat, base, tot: base + exempt, rc: Math.max(0, base - abat), benefitPay: T.benefitCoef * G };
  }

  // The +126 € for a child under 3 and the +300 € for a second child can't be combined (art. 78-A n.º 4).
  const depAmount = (kids, u3) => {
    const later = Math.min(u3, Math.max(0, kids - 1));
    return kids * P.dep.base + later * P.dep.young + (u3 - later) * P.dep.under3;
  };

  // One tax return: a single earner, one spouse filing separately, or a couple filing jointly (quotient 2).
  function returnTax(units, { joint, depShare, singleParent, region, local, kids, u3 }) {
    const q = joint ? 2 : 1;
    const excluded = units.reduce((tot, u) => tot + u.G, 0) > P.mex.excl * units.length;
    const rc = units.reduce((tot, u) => tot + Math.max(0, u.base - (excluded ? 0 : u.abat)), 0);
    const rt = units.reduce((tot, u) => tot + Math.max(0, u.tot - (excluded ? 0 : u.abat)), 0);
    const br = bracketsFor(region);
    // IRS Jovem: exempt pay still sets the rate (art. 22 n.º 4).
    const coleta = rt > 0 ? q * progressive(rt / q, br) * rc / rt : 0;
    const solid = q * progressive(rc / q, P.solid);
    const deps = depShare * depAmount(kids, u3);
    const dgf = (singleParent ? P.dgf.parent : P.dgf.std) * units.length;
    const ded = Math.min(coleta, deps + dgf);
    const liq = coleta - ded;
    return { q, rc, rt, coleta, solid, deps, dgf, ded, liq, excluded, state: (1 - P.munMax) * liq + solid, mun: local / 100 * liq, paid: (1 - P.munMax + local / 100) * liq + solid };
  }

  // The couple picks whichever is cheaper, joint or separate; your share = the household with your pay − without it.
  function householdTax(u, s, env) {
    const kids = s.children, u3 = Math.min(s.under3 || 0, kids), base = { region: s.region, local: s.local, kids, u3 };
    if (s.household !== 'joint') {
      const r = returnTax([u], { ...base, joint: false, depShare: 1, singleParent: kids > 0 });
      return { mode: 'single', ...r };
    }
    const pu = env.partner;
    const joint = returnTax([u, pu], { ...base, joint: true, depShare: 1, singleParent: false });
    const a = returnTax([u], { ...base, joint: false, depShare: .5, singleParent: false });
    const b = returnTax([pu], { ...base, joint: false, depShare: .5, singleParent: false });
    const sep = { state: a.state + b.state, mun: a.mun + b.mun, paid: a.paid + b.paid, liq: a.liq + b.liq, solid: a.solid + b.solid, a, b };
    return joint.paid <= sep.paid ? { mode: 'joint', ...joint, joint, sep } : { mode: 'sep', ...sep, joint, sep };
  }

  // Monthly abono de família per household, with the garantia para a infância; the youngest are the under-3s.
  function abono(income, kids, u3, single) {
    if (!kids) return { m: 0, top: 0, esc: null, ref: 0 };
    const ref = income / (kids + 1), A = P.abono;
    const esc = A.lim.findIndex(l => ref <= l);
    if (esc < 0) return { m: 0, top: 0, esc: 4, ref };
    const k = single ? 1 + A.single : 1, older = A.older[esc] * k;
    const young = (A.u3[esc] + (kids > 2 ? A.u3More[esc] : kids > 1 ? A.u3Two[esc] : 0)) * k;
    const top = ref <= P.child.lim ? u3 * Math.max(0, P.child.top - young) + (kids - u3) * Math.max(0, P.child.top - older) : 0;
    return { m: u3 * young + (kids - u3) * older + top, top, esc, ref };
  }

  // Monthly rendimento social de inserção. Income tax isn't taken off the pay that counts.
  function rsi(people, couple, kids) {
    const R = P.rsi, need = R.base * (1 + (couple ? R.adult : 0) + R.child * kids);
    const counted = people.reduce((tot, u) => tot + (u.benefitPay ?? R.counted * (u.G - u.ee)), 0) / 12;
    return { need, counted, m: need > counted ? Math.max(need - counted, R.min * R.base) : 0 };
  }

  // The abono counts the RSI as income, not the other way round.
  function benefits(people, couple, kids, u3) {
    const r = rsi(people, couple, kids), pay = people.reduce((tot, u) => tot + (u.benefitPay ?? u.G), 0);
    return { rsi: r, ab: abono(pay + 12 * r.m, kids, u3, !couple) };
  }

  function incomeTaxes(u, s, env) {
    const couple = s.household === 'joint', zero = employeeSide(0);
    const hh = householdTax(u, s, env);
    const without = couple ? householdTax(zero, s, env) : null;
    const state = hh.state - (without ? without.state : 0), mun = hh.mun - (without ? without.mun : 0);
    let ab = 0, rs = 0, benDet = null, benWo = null;
    if (s.pa && s.regime !== 'minister') {
      const kids = s.children, u3 = Math.min(s.under3 || 0, kids), paid = couple && env.partner.G > 0;
      benDet = benefits(paid ? [u, env.partner] : [u], couple, kids, u3);
      // Help for a household without any pay isn't counted as something your job takes away.
      if (paid) benWo = benefits([env.partner], couple, kids, u3);
      ab = 12 * (benDet.ab.m - (benWo ? benWo.ab.m : 0));
      rs = 12 * (benDet.rsi.m - (benWo ? benWo.rsi.m : 0));
    }
    return { hh, without, state, mun, ab, rs, benDet, benWo };
  }

  // Ministers and MPs: a share of the President's base × 14 plus a representation allowance × 12, taxed as pay;
  // social security only on the base.
  function computeOffice(G, s, env, role) {
    const [, rep] = ROLE[role];
    const payBase = G / (14 + 12 * rep) * 14;
    const ee = P.ss.ee * payBase, er = P.ss.er * payBase;
    const de = Math.min(G, Math.max(P.de, ee)), taxable = Math.max(0, G - de);
    const u = { ...employeeSide(G), ee, de, abat: 0, base: taxable, tot: taxable, rc: taxable, role, payBase, rep: G - payBase };
    const tax = incomeTaxes(u, { ...s, regime: 'minister' }, env);
    const net = G - ee - tax.state - tax.mun;
    const vatShare = s.vatRate / (100 + s.vatRate);
    const vat = s.vat ? Math.max(0, net) * vatShare : 0;
    return { G, cost: G + er, net, u, tax, vatShare, regime: 'minister', parts: { er, ee, sf: 0, ir: tax.state, com: tax.mun, rsi: 0, ab: 0, vat } };
  }

  function computeFreelance(G, s, env) {
    const u = freelanceSide(G, s.size), tax = incomeTaxes(u, s, env);
    const net = G - u.sf - tax.state - tax.mun + tax.rs + tax.ab, vatShare = s.vatRate / (100 + s.vatRate);
    const vat = s.vat ? Math.max(0, net) * vatShare : 0;
    return { G, cost: G, net, u, tax, vatShare, regime: 'freelance', parts: { er: 0, ee: 0, sf: u.sf, ir: tax.state, com: tax.mun, rsi: -tax.rs, ab: -tax.ab, vat } };
  }

  function compute(G, s, env) {
    if (s.regime === 'freelance') return computeFreelance(G, s, env);
    if (s.regime === 'minister') return computeOffice(G, s, env, s.minRole);
    const u = employeeSide(G, s.size);
    u.m = G / s.factor;
    const tax = incomeTaxes(u, s, env);
    const er = P.ss.er * G;
    const net = G - u.ee - tax.state - tax.mun + tax.rs + tax.ab;
    const vatShare = s.vatRate / (100 + s.vatRate);
    const vat = s.vat ? Math.max(0, net) * vatShare : 0;
    return { G, cost: G + er, net, u, tax, vatShare, parts: { er, ee: u.ee, sf: 0, ir: tax.state, com: tax.mun, rsi: -tax.rs, ab: -tax.ab, vat } };
  }

  const COMP_KEYS = ['er', 'ee', 'sf', 'ir', 'com', 'rsi', 'ab', 'vat'];
  const COMP_COLORS = { er: 'var(--k-er)', ee: 'var(--k-ee)', sf: 'var(--k-ee)', ir: 'var(--k-ir)', com: 'var(--k-com)', rsi: 'var(--k-reg)', ab: 'var(--k-pa)', vat: 'var(--k-vat)' };
  const ROW_DEFS = [
    { key: 'full', color: 'var(--c-full)', set: ['er', 'ee', 'sf', 'ir', 'com', 'rsi', 'ab', 'vat'], base: 'cost' },
    { key: 'work', color: 'var(--c-work)', set: ['er', 'ee', 'sf', 'ir', 'com', 'rsi', 'ab'], base: 'cost' },
    { key: 'employee', color: 'var(--c-emp)', set: ['ee', 'ir', 'com', 'rsi', 'ab'], base: 'G' },
  ];
  const BASE_TIP = { cost: 'cost', G: 'gross' };

  function tips(x) {
    const s = x.s;
    const brTable = (amount, br) => bracketRows(amount, br).map(b => `<tr><td>${eur(b.from)} – ${eur(b.to)} × ${pct(b.r, b.r * 1000 % 10 ? 2 : 1)}</td><td>${eur(b.amt)}</td></tr>`).join('');
    const returnRows = (h, label) => `
      <tr class="t"><td>${label}</td><td></td></tr>
      <tr><td>${t('tip.irRc', num(h.q))}</td><td>${eur(h.rc)}</td></tr>
      ${brTable(h.rt / h.q, bracketsFor(s.region))}
      <tr><td>${t('tip.irColeta')}${h.rt > h.rc + 1 ? ' ' + t('tip.irJovemRate') : ''}</td><td>${eur(h.coleta)}</td></tr>
      ${h.deps > 0 ? `<tr><td>− ${t('tip.irDeps')}</td><td>−${eur(Math.min(h.deps, h.coleta))}</td></tr>` : ''}
      <tr><td>− ${t('tip.irDgf')}</td><td>−${eur(h.ded - Math.min(h.deps, h.coleta))}</td></tr>
      <tr><td>${t('tip.irLiq')}</td><td>${eur(h.liq)}</td></tr>
      ${h.solid > 0 ? `<tr><td>+ ${t('tip.irSolid')}</td><td>${eur(h.solid)}</td></tr>` : ''}`;
    const ministerTips = {
      gross: r => `<h4>${t('bd.minGross')}</h4><p>${t('tip.minGross')}</p>${r ? `<table>
        <tr><td>${t('tip.minBase')}</td><td>${eur(r.u.payBase)}</td></tr>
        <tr><td>${t('tip.minRep')}</td><td>${eur(r.u.rep)}</td></tr>
        <tr class="t"><td>${t('total')}</td><td>${eur(r.G)}</td></tr></table>` : ''}${sources('politicalPay', 'politicalShares', 'politicalCuts')}`,
      cost: () => `<h4>${t('bd.stateCost')}</h4><p>${t('tip.stateCost')}</p>`,
      er: r => `<h4>${t('bd.minEr')}</h4><p>${t('tip.minEr')}</p>${r ? `<p><b>${eur(r.parts.er)}</b>${t('aYear')}</p>` : ''}${sources('tsu')}`,
      ee: r => `<h4>${t('bd.minEe')}</h4><p>${t('tip.minEe')}</p>${r ? `<p><b>${eur(r.parts.ee)}</b>${t('aYear')}</p>` : ''}${sources('tsu')}`,
      ab: () => `<h4>${t('comp.ab')}</h4><p>${t('tip.minAb')}</p>`,
    };
    const tipBuilders = {
      ministerRules: () => `<h4>${t('ministerOn')}</h4><p>${t('tip.ministerRules')}</p>${sources('politicalPay', 'politicalShares', 'politicalCuts')}`,
      factor14: () => `<h4>${t('tip.monthsPaid', 14)}</h4><p>${t('tip.f14')}</p>`,
      factor12: () => `<h4>${t('tip.monthsPaid', 12)}</h4><p>${t('tip.f12')}</p>`,
      joint: () => `<h4>${t('tip.jointH')}</h4><p>${t('tip.joint')}</p>${sources('joint')}`,
      paToggle: () => `<h4>${t('includePa')}</h4><p>${t('tip.paToggle')}</p>${sources('portaria', 'abonoSs', 'rsi', 'rsiSim')}`,
      rsi: r => {
        const d = r && r.tax.benDet, o = d && r.tax.benWo;
        return `<h4>${t('comp.rsi')}</h4><p>${t('tip.rsi')}</p>${d ? `<table>
          <tr><td>${t('tip.rsiNeed')}</td><td>${eur2(d.rsi.need)}</td></tr>
          <tr><td>${t('tip.rsiCounted')}</td><td>${eur2(d.rsi.counted)}</td></tr>
          <tr class="t"><td>${t('tip.rsiMonth')}</td><td>${eur2(d.rsi.m)}</td></tr>
          ${o && o.rsi.m ? `<tr><td>− ${t('tip.rsiWithout')}</td><td>−${eur2(o.rsi.m)}</td></tr>` : ''}
          <tr class="t"><td>${t('tip.abYear')}</td><td>${eur(-r.parts.rsi)}</td></tr></table>` : ''}
          <p class="m">${t('tip.rsiM')}</p>${sources('rsi', 'abonoLaw', 'rsiSim')}`;
      },
      reg: () => `<h4>${t('region')}</h4><p>${t('tip.reg')}</p>${sources('mad', 'acor')}`,
      munRule: () => `<h4>${t('comp.com')}</h4><p>${t('tip.mun')}</p>${sources('mun')}`,
      size: () => `<h4>${t('employerSize')}</h4><p>${t('tip.jovem', eur(P.jovem.cap))}</p>${sources('jovem')}`,
      gross: r => `<h4>${t('bd.gross')}</h4><p>${r ? t('tip.grossCalc', eur2(r.u.m), s.factor, eur(r.G)) : ''} ${t('tip.gross')}</p>`,
      cost: r => {
        if (!r) return `<h4>${t('tip.costH')}</h4><p>${t('tip.costShort')}</p>`;
        return `<h4>${t('bd.cost')}</h4><table>
          <tr><td>${t('bd.gross')}</td><td>${eur(r.G)}</td></tr>
          <tr><td>${t('comp.er')}</td><td>${eur(r.parts.er)}</td></tr>
          <tr class="t"><td>${t('tip.costH')}</td><td>${eur(r.cost)}</td></tr></table>
          <p class="m">${t('tip.costM')}</p>`;
      },
      er: r => `<h4>${t('comp.er')}</h4><p>${t('tip.er')}</p>${r ? `<p>23,75% × ${eur(r.G)} = <b>${eur(r.parts.er)}</b></p>` : ''}<p class="m">${t('tip.erM')}</p>${sources('tsu', 'fgct')}`,
      ee: r => `<h4>${t('comp.ee')}</h4><p>${t('tip.ee')}</p>${r ? `<p>11% × ${eur(r.G)} = <b>${eur(r.parts.ee)}</b></p>` : ''}${sources('tsu')}`,
      jovem: r => `<h4>${t('bd.jovem')}</h4><p>${t('tip.jovem', eur(P.jovem.cap))}</p>${r ? `<p>${pct(P.jovem[s.size], 0)} × ${eur(r.G)}${r.u.exempt >= P.jovem.cap - .5 ? ' (' + t('tip.capped') + ')' : ''} = <b>${eur(r.u.exempt)}</b></p>` : ''}${sources('jovem')}`,
      de: r => `<h4>${t('bd.de')}</h4><p>${t('tip.de', eur(P.de))}</p>${r ? `<p><b>${eur(r.u.de)}</b></p>` : ''}${sources('de')}`,
      mex: r => `<h4>${t('bd.mex')}</h4><p>${t('tip.mex', eur(P.mex.ref), eur(P.mex.excl), eur(mexEnd(s)))}</p>${r ? `<p><b>${eur(r.u.abat)}</b>${r.tax.hh.excluded ? ' · ' + t('tip.mexExcl') : ''}</p>` : ''}${sources('mex', 'mexSim')}`,
      rc: r => `<h4>${t('bd.rc')}</h4><p>${t('tip.rc', r ? ` = <b>${eur(r.u.rc)}</b>` : '')}</p>`,
      ir: r => {
        if (!r) return `<h4>${t('comp.ir')}</h4><p>${t('tip.irShort')}</p><p class="m">${t('tip.irM')}</p>${sources('cut', 'solid')}`;
        const h = r.tax.hh;
        let body;
        if (h.mode === 'single') body = returnRows(h, t('tip.irReturn'));
        else if (h.mode === 'joint') body = returnRows(h, t('tip.irJoint', eur(h.sep.paid)));
        else body = returnRows(h.a, t('tip.irSepYou', eur(h.joint.paid))) + returnRows(h.b, t('tip.irSepPartner'));
        return `<h4>${t('comp.ir')}</h4><p class="m">${t('tip.irM')}</p><table>${body}
          <tr class="t"><td>${t('tip.irState')}</td><td>${eur(h.state)}</td></tr>
          ${r.tax.without ? `<tr><td>− ${t('tip.irWithout')}</td><td>−${eur(r.tax.without.state)}</td></tr><tr class="t"><td>${t('tip.irYours')}</td><td>${eur(r.parts.ir)}</td></tr>` : ''}
          </table>${sources('cut', 'solid', 'dep', 'joint')}`;
      },
      com: r => `<h4>${t('comp.com')}</h4><p>${t('tip.mun')}</p>
        ${r ? `<p>${t('tip.munCalc', num(s.local, 2) + '%', eur(r.tax.hh.liq), eur(r.parts.com), num(5 - s.local, 2) + '%')}</p>` : ''}
        <p class="m">${t('tip.munM')}</p>${sources('mun', 'munCaop')}`,
      ab: r => {
        const d = r && r.tax.benDet && r.tax.benDet.ab, o = d && r.tax.benWo;
        return `<h4>${t('comp.ab')}</h4><p>${t('tip.ab')}</p>${d && s.children ? `<table>
          <tr><td>${t('tip.abRef')}</td><td>${eur(d.ref)}</td></tr>
          <tr><td>${t('tip.abEsc')}</td><td>${d.esc != null && d.esc < 4 ? d.esc + 1 : '5'}</td></tr>
          ${d.top > .5 ? `<tr><td>${t('tip.abTop')}</td><td>${eur2(d.top)}</td></tr>` : ''}
          <tr class="t"><td>${t('tip.abMonth')}</td><td>${eur2(d.m)}</td></tr>
          ${o ? `<tr><td>− ${t('tip.abWithout')}</td><td>−${eur2(o.ab.m)}</td></tr>` : ''}
          <tr class="t"><td>${t('tip.abYear')}</td><td>${eur(-r.parts.ab)}</td></tr></table>` : ''}
          <p class="m">${t('tip.abM')}</p>${sources('portaria', 'abonoSs', 'abonoLaw')}`;
      },
      vat: r => `<h4>${t('tip.vatH')}</h4>
        <p>${t('tip.vat1', vr(s.vatRate) + '%', eur(100), eur(100 + s.vatRate, 2), eur(s.vatRate, 2))}</p>
        <p>${t('tip.vat2', vr(s.vatRate), vr(100 + s.vatRate), pct(x.vatShare(), 2))}</p>
        ${r ? `<p>${t('tip.vat3', eur(r.net), pct(x.vatShare(), 2), eur(r.parts.vat))}</p>` : ''}
        <p class="m">${t('tip.vatM')}</p>`,
      net: r => `<h4>${t('bd.net')}</h4><p>${t('tip.net', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('yourNetPay')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? t('tip.yoursCalc', eur(r.net - r.parts.vat), pct((r.net - r.parts.vat) / r.cost)) : ''}</p>`,
    };
    const freelanceTips = {
      cost: () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`,
      gross: () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`,
      sf: r => `<h4>${t('comp.sf')}</h4><p>${t('tip.sf', eur(P.ti.ceil / 12))}</p>${r ? `<table>
        <tr><td>${t('tip.sfBase')}${r.u.relevant >= P.ti.ceil ? ' (' + t('tip.capped') + ')' : ''}</td><td>${eur(r.u.relevant)}</td></tr>
        <tr class="t"><td>${pct(P.ti.rate, 1)} × ${eur(r.u.relevant)}</td><td>${eur(r.parts.sf)}</td></tr></table>` : ''}${sources('ssTi', 'ssTiGuide')}`,
      flat: r => `<h4>${t('bd.flat')}</h4><p>${t('tip.flat')}</p>${r ? `<p>25% × ${eur(r.u.taxedGross)} = <b>${eur(r.u.flat)}</b></p>` : ''}${sources('simp', 'simpLimit')}`,
      ssx: r => `<h4>${t('bd.ssx')}</h4><p>${t('tip.ssx')}</p>${r ? `<p>${r.u.exempt > 0 ? '' : `${eur(r.parts.sf)} − 10% × ${eur(r.G)} = `}<b>${eur(r.u.ssx)}</b></p>` : ''}${sources('simp')}`,
      addBack: r => `<h4>${t('bd.addBack')}</h4><p>${t('tip.addBack', eur(P.de))}</p>${r ? `<p>15% × ${eur(r.u.taxedGross)} − ${eur(r.u.proven)} = <b>${eur(r.u.addBack)}</b></p>` : ''}${sources('simp')}`,
      rc: r => `<h4>${t('bd.rc')}</h4><p>${t('tip.rcFl', r ? ` = <b>${eur(r.u.rc)}</b>` : '')}</p>${sources('simp')}`,
      net: r => `<h4>${t('f.yourNetSalary')}</h4><p>${t('tip.netFl', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
    };
    return { tipBuilders, ministerTips, freelanceTips };
  }

  function breakdown(r, x) {
    const s = x.s, p = r.parts, u = r.u, c = x.commune(), office = r.regime === 'minister', fl = r.regime === 'freelance';
    const L = fl ? [
      { op: '', k: 'gross', label: t('f.basis.gross'), v: r.G },
      { op: '−', k: 'sf', label: t('comp.sf'), v: p.sf, tax: p.sf },
      ...(u.exempt > 0 ? [{ op: '−', k: 'jovem', label: t('bd.jovem'), v: u.exempt, cls: 'sub' }] : []),
      { op: '−', k: 'flat', label: t('bd.flat'), v: u.flat, cls: 'sub' },
      ...(u.ssx > .5 ? [{ op: '−', k: 'ssx', label: t('bd.ssx'), v: u.ssx, cls: 'sub' }] : []),
      ...(u.addBack > .5 ? [{ op: '+', k: 'addBack', label: t('bd.addBack'), v: u.addBack, cls: 'sub' }] : []),
    ] : [
      { op: '', k: 'gross', label: t(office ? 'bd.minGross' : 'bd.gross'), v: r.G },
      { op: '+', k: 'er', label: t(office ? 'bd.minEr' : 'comp.er'), v: p.er, tax: p.er, cls: 'sub' },
      { op: '=', k: 'cost', label: t(office ? 'bd.stateCost' : 'bd.cost'), v: r.cost, cls: 'tot' },
      { op: '', k: 'gross', label: t(office ? 'bd.minGross' : 'bd.gross'), v: r.G },
      { op: '−', k: 'ee', label: t(office ? 'bd.minEe' : 'comp.ee'), v: p.ee, tax: p.ee },
    ];
    if (u.exempt > 0 && !fl) L.push({ op: '−', k: 'jovem', label: t('bd.jovem'), v: u.exempt, cls: 'sub' });
    if (!fl) L.push({ op: '−', k: 'de', label: t('bd.de'), v: u.de, cls: 'sub' });
    if (u.abat > 0 && !r.tax.hh.excluded) L.push({ op: '−', k: 'mex', label: t('bd.mex'), v: u.abat, cls: 'sub' });
    L.push(
      { op: '=', k: 'rc', label: t('bd.rc'), v: r.tax.hh.excluded ? u.base : u.rc, cls: 'sub' },
      { op: '−', k: 'ir', label: t('comp.ir'), v: p.ir, tax: p.ir },
      { op: '−', k: 'com', label: `${t('comp.com')} (${num(s.local, 2)}%${c ? ', ' + c.name : ''})`, v: p.com, tax: p.com },
    );
    if (Math.abs(p.rsi) > .5) L.push({ op: p.rsi < 0 ? '+' : '−', k: 'rsi', label: t('comp.rsi'), v: Math.abs(p.rsi), tax: p.rsi });
    if (Math.abs(p.ab) > .5) L.push({ op: p.ab < 0 ? '+' : '−', k: 'ab', label: t('comp.ab'), v: Math.abs(p.ab), tax: p.ab });
    L.push({ op: '=', k: 'net', label: t(fl ? 'f.yourNetSalary' : 'bd.net'), v: r.net, cls: 'tot' });
    return L;
  }

  // Yearly gross where the mínimo de existência runs out.
  function mexEnd(s) {
    const side = G => s.regime === 'freelance' ? freelanceSide(G, s.size) : employeeSide(G, s.size);
    let lo = P.mex.ref, hi = 2 * P.mex.ref;
    for (let i = 0; i < 40; i++) { const mid = (lo + hi) / 2; if (side(mid).abat > 0 && (s.household === 'joint' || mid < P.mex.excl)) lo = mid; else hi = mid; }
    return hi;
  }

  function zones(x) {
    const s = x.s, env = x.env(), yr = x.months(), fl = s.regime === 'freelance', couple = s.household === 'joint', step = 100;
    const at = (m, st = s) => compute(m * yr, st, env), noAb = { ...s, pa: false };
    const lost = r => r.cost - r.net;
    const next = (m, st) => { const a = at(Math.max(1, m), st), b = at(Math.max(1, m) + step, st); return (lost(b) - lost(a)) / (b.cost - a.cost); };
    // A legal threshold can leave no trace in some households, regions or IRS Jovem years.
    const seen = z => {
      const st = /^(ab|rsi|top)/.test(z.k) ? s : noAb;
      const [m0, m1] = z.band, before = next(m0 - 1.5 * step, st), after = next(m1 + .15 * step, st), all = [after];
      for (let k = 0; k <= 10; k++) all.push(next(m0 + (m1 - m0) * k / 10, st));
      return Math.max(...all.map(v => Math.abs(v - before))) >= .02;
    };
    const first = test => x.firstMonthly(m => test(at(m), m));
    const point = (k, m, ...args) => m && { k, kind: 'step', band: [m, m], args };

    const start = first(r => r.parts.ir + r.parts.com > .5);
    const ref = P.mex.ref / yr, end = Math.max(ref, mexEnd(s) / yr);
    const shrink = start && start < end - step / 2 && [Math.max(start, ref), end];
    const list = [
      shrink && { k: 'mex', kind: 'trap', band: shrink, args: [eur(P.mex.ref), vr(1 + P.mex.b), vr(1 + P.mex.c), fl] },
      (!shrink || start < ref - step) && point('taxStart', start, couple && env.partner.G > 0),
    ];

    // The rate follows taxable income per person, halved in a joint return and with IRS Jovem pay included.
    const perHead = r => r.tax.hh.mode === 'sep' ? r.tax.hh.a.rt : r.tax.hh.rt / r.tax.hh.q;
    const solidHead = r => r.tax.hh.mode === 'sep' ? r.tax.hh.a.rc : r.tax.hh.rc / r.tax.hh.q;
    const br = bracketsFor(s.region);
    for (const [k, i] of [['b5', 4], ['b7', 6]]) list.push(point(k, first(r => perHead(r) > LIMITS[i - 1]), eur(LIMITS[i - 1]), pct(br[i - 1][1]), pct(br[i][1]), couple));
    const sol = first(r => solidHead(r) > P.solid[0][0]), last = first(r => perHead(r) > LIMITS[7]);
    if (sol && last) list.push({ k: 'high', kind: 'step', band: [Math.min(sol, last), Math.max(sol, last)], args: [eur(P.solid[0][0]), eur(LIMITS[7]), pct(br[8][1]), couple] });

    // Past this total, a joint return cancels the partner's mínimo de existência.
    if (couple && env.partner.abat > 0) {
      const m = (2 * P.mex.excl - env.partner.G) / yr;
      list.push({ k: 'shared', kind: 'cliff', band: [m, m], args: [eur(2 * P.mex.excl)] });
      const back = x.firstMonthly(v => at(v).tax.hh.mode === 'joint', Math.max(0, m) + step);
      if (back > m + 1.5 * step && next(back - step, noAb) - next(back, noAb) >= .06) list.push({ k: 'rejoin', kind: 'relief', band: [back, back], args: [] });
    }

    if (fl) {
      const jov = P.jovem[s.size], gross = v => Math.min(jov < 1 ? v / (1 - jov) : Infinity, v + P.jovem.cap);
      const from = gross(P.de / P.ti.proof) / yr, to = gross(P.de / P.ti.ssFree) / yr, ceil = P.ti.ceil / P.ti.relevant / yr;
      list.push({ k: 'proof', kind: 'step', band: [from, to], args: [eur(P.de)] }, { k: 'ssCeil', kind: 'relief', band: [ceil, ceil], args: [eur(P.ti.ceil / 12)] });
    }
    if (P.jovem[s.size]) {
      // In year 1 the standard deduction still covers what comes right after the cap.
      const y1 = !fl && P.jovem[s.size] === 1, limit = (P.jovem.cap / P.jovem[s.size] + (y1 ? P.de : 0)) / yr;
      // Tax credits can hide the first euros past the cap.
      const calm = next(limit - 1.5 * step, noAb);
      let m = limit;
      while (m < limit + 5 * step && next(m, noAb) - calm < .03) m += step / 4;
      if (!start || Math.abs(m - start) > 2 * step) list.push(point('jovemCap', m, eur(P.jovem.cap), y1));
    }

    if (s.pa) {
      const ben = m => at(m).tax.benDet, one = ben(1), two = couple && env.partner.G > 0;
      const rsiEnd = one.rsi.m > 0 && first(r => r.tax.benDet.rsi.m <= 0);
      if (rsiEnd) list.push({ k: 'rsi', kind: 'trap', band: [1, rsiEnd], args: [eur(one.rsi.need), num(P.rsi.counted, 2), num(P.ti.benefitCoef, 2), two, fl] });
      // Just before the drop, so that the next raise crosses it.
      const drop = test => { const m = s.children && !test({ tax: { benDet: one } }) && first(test); return m ? m - .01 : null; };
      const less = m => eur(ben(m).ab.m - ben(m + 1).ab.m), left = m => ben(m + 1).ab.m ? eur(ben(m + 1).ab.m) : null;
      const top = one.ab.top > 1 && drop(r => r.tax.benDet.ab.ref > P.child.lim);
      if (top) list.push({ k: 'top', kind: 'cliff', band: [top, top], args: [eur(P.child.lim), less(top), eur(P.child.top)] });
      P.abono.lim.forEach((lim, i) => {
        const m = drop(r => r.tax.benDet.ab.esc > i);
        if (m && ben(m).ab.m - ben(m + 1).ab.m > 1) list.push({ k: 'ab' + (i + 1), kind: 'cliff', band: [m, m], args: [eur(lim), less(m), left(m)] });
      });
    }
    return list.filter(z => z && seen(z));
  }

  // Social benefits a month on 1 January 2027, for the compare page and the map: see `social` in add_country.md.
  const SOCIAL = {
    minIncome: { name: 'prestação social única (PSU)', single: 268.57, couple: 456.56, couple2: 725.13, housing: 'none', housingSingle: null, from: '2026-12', src: ['https://files.diariodarepublica.pt/1s/2026/08/15600/0001100041.pdf', 'https://portugal.gov.pt/gc25/comunicacao/noticias/prestacao-social-unica-aumenta-valor-de-referencia-e-reune-13-apoios-sociais', 'https://www.gov.pt/noticias/prestacao-social-unica-reune-13-apoios-sociais-a-partir-de-31-de-dezembro'] },
    unemployment: { name: 'subsídio de desemprego', rate: 65, base: 'gross', rateLater: null, laterFrom: null, min: 617.7, max: 1342.83, atMedian: 821, months: 19.5, needMonths: 12, needWithin: 24, from: '2026-01', src: ['https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en', 'https://at.madeira.gov.pt/ficheiros/Despacho-233-A-2026.pdf'] },
    child: { name: 'abono de família', one: 59.33, two: 150.26, tested: true, until: 16, from: '2026-01', src: ['https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'] },
    leave: { motherWeeks: 6, motherPay: 100, fatherWeeks: 6, fatherPay: 100, sharedWeeks: 45.7, sharedPay: 66, from: '2027-01', src: ['https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en', 'https://www.gov.pt/guias/licencas-de-parentalidade', 'https://europesimple.com/portugal/pt/news/2026-12-30-parental-leave-extension-law/', 'https://www.tofadvogados.com/post/a-lei-n-%C2%BA-71-c-2026-de-30-de-dezembro-e-o-alargamento-da-licen%C3%A7a-parental-inicial-e-a-jornada-cont'], fatherReserved: 23.3 },
    sick: { pay: 49.5, waitDays: 3, employerWeeks: 0, maxWeeks: 156, from: '2026-01', src: ['https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'] },
    pension: { ageMen: 66.92, ageWomen: 66.92, floor: 670, minFull: 512.77, from: '2027-01', src: ['https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en', 'https://www.cgd.pt/Site/Saldo-Positivo/protecao/Pages/complemento-solidario-para-idosos.aspx', 'https://www.dn.pt/sociedade/idade-de-acesso-reforma-passa-mesmo-para-os-66-anos-e-11-meses-em-2027', 'https://portugal.gov.pt/gc25/comunicacao/noticias/complemento-solidario-para-idosos-aumenta-50-euros-a-partir-de-janeiro'] },
    health: { kind: 'tax' },
    // No recent official source confirms these.
    unsure: ['unemployment.atMedian'],
  };

  return {
    social: SOCIAL,
    GAPS: ['next', 'freelance', 'flStart', 'flSocial', 'flClient', 'azores', 'fgct', 'familyExp', 'abono', 'abonoYear', 'garantia', 'rsi', 'rsiNew', 'benOut', 'benOther', 'municipal', 'wages', 'repAllowance', 'publicPay', 'notIncl'],
    P, SRC, REF_WAGES, POLITICIANS, ROW_DEFS, COMP_KEYS, COMP_COLORS, BASE_TIP,
    regions: REGIONS, sizes: SIZES, minRoles: MIN_ROLES, factors: [14, 12], factorDigits: 0, vatStandard: r => ({ mad: 22, acor: 16 })[r] ?? 23,
    benefits: ['rsi', 'ab'],
    features: { under3: true, pa: true },
    state: { salary: 1500, factor: 14, minRole: 'minister', under3: 0, pa: true, commune: 'Lisboa|Lisboa', region: 'cont', local: 0, vatRate: 23, size: 'none' },
    urlFields: {
      months: ['factor', 'num', [14, 12]], under3: ['under3', 'num'], abono: ['pa', 'bool'],
      commune: ['commune', 'str'], region: ['region', 'str', REGIONS], mun: ['local', 'num'],
      jovem: ['size', 'str', SIZES], role: ['minRole', 'str', MIN_ROLES],
    },
    local: { label: 'munLabel', tip: 'munRule', digits: 2, step: .05, range: () => [0, 5], notDue: () => false, hideInMinister: false },
    parseCommunes: list => list.map(([name, rate, sub, region]) => ({ name, rate, sub, region, id: name + '|' + sub })),
    communeLabel: c => `${c.name} (${c.sub})`,
    communeTag: c => `${num(c.rate, 2)}%`,
    communeHint: c => `${t('region.' + c.region)} · ${t('munShort')} ${num(c.rate, 2)}%`,
    minSalary: role => Math.round(yearly(role)),
    env: s => ({ partner: employeeSide(Math.max(0, s.partnerGross || 0)) }),
    compute,
    own: (p, plain, env) => ({ net: computeOffice(p.lo, plain, env, p.regime).net, allow: 0 }),
    segLabels: { rsi: 'rsiLost', ab: 'abLost' }, recvLabels: { rsi: 'rsiReceived', ab: 'abReceived' },
    polNote: p => 'polNote.' + p.regime,
    polTipNote: p => 'polTipNote.' + (p.role || p.key),
    polSrc: p => t('src.pol.' + (p.role || p.key)),
    polNoteLink: 'politicalPay',
    refKeys: ['ss', 'freelance', 'taxable', 'mex', 'deductions', 'mun', 'regions', 'abono', 'rsi', 'vat', 'minister', 'notIncl'],
    tips, breakdown, zones,
    freelance: { kinds: ['simp'], keepSizes: true, max: { simp: 200000 }, src: { simp: ['simp', 'simpLimit', 'ssTi'] } },
  };
};
