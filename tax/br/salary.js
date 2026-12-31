// Brazilian salary rules for income year 2026. Loaded by ../index.html?country=br.
window.TAX_COUNTRY = ({ t, eur, eur2, num, pct, int, vr, esc, link, sources }) => {
  const INF = Infinity;
  const SIZES = ['general', 'simples'];
  const MIN_ROLES = ['min', 'pres'];

  const P = {
    // INSS employee, by slice of the monthly pay (Portaria MPS/MF 13/2026).
    inss: [[1621, .075], [2902.84, .09], [4354.27, .12], [8475.55, .14]],
    // IRPF, Receita Federal tables from January 2026.
    monthly: [[2428.80, 0], [2826.65, .075], [3751.05, .15], [4664.68, .225], [INF, .275]],
    brackets: [[29145.60, 0], [33919.80, .075], [45012.60, .15], [55976.16, .225], [INF, .275]],
    dep: { m: 189.59, y: 2275.08 },
    simp: { m: 607.20, rate: .20, y: 17640 },
    // Lei 15.270/2025: reductions that zero the tax up to R$ 5,000 a month (R$ 60,000 a year), phasing out to R$ 7,350 (R$ 88,200).
    redM: { full: 5000, end: 7350, a: 978.62, b: .133145 },
    redY: { full: 60000, end: 88200, a: 8429.73, b: .095575 },
    er: { inss: .20, rat: .02, third: .058, fgts: .08 },
    // Salário-família, per child under 14, for monthly pay up to the limit.
    sf: { quota: 67.54, limit: 1980.38 },
    // Abono salarial paid in 2026: one minimum wage for average monthly pay up to the limit.
    ab: { limit: 2765.93 },
    // Bolsa Família since October 2026 (Decreto 13.120), a month: per person, at least `least` per home, and per child aged 7 to 17.
    // In full up to `full` of income per person, `part` of it up to `max` (regra de proteção).
    bf: { person: 164, least: 691, child: 58, full: 218, max: 706, part: .5 },
    // Minimum tax (Lei 15.270/2025, art. 16-A): 0 to 10% between the two yearly incomes.
    minTax: { from: 600000, to: 1200000, rate: .1 },
    // Simples Nacional: [turnover, rate, deduction]. Above 3.6M the municipal ISS is paid on its own.
    sn: {
      iii: [[180000, .06, 0], [360000, .112, 9360], [720000, .135, 17640], [1800000, .16, 35640], [3600000, .21, 125640], [4800000, .33, 648000]],
      v: [[180000, .155, 0], [360000, .18, 4500], [720000, .195, 9900], [1800000, .205, 17100], [3600000, .23, 62100], [4800000, .305, 540000]],
      factorR: .28, issFrom: 3600000, iss: .05, max: 4800000,
    },
    ci: { pro: .11, auto: .20 },
    mei: { max: 81000, inss: .05, iss: 5, exempt: .32 },
  };
  const MIN_WAGE = 1621, CEIL = P.inss[P.inss.length - 1][0];

  const REF_WAGES = [
    { key: 'min', m: MIN_WAGE, year: 2026, color: '--w-min' },
    { key: 'avg', m: 3420, year: 2026, color: '--w-avg' },
  ];

  // Federal pay since February 2025: deputies, senators, President, Vice-President and ministers alike, 13 times a year.
  const FED = 46366.19;
  const GOV = { pres: FED * 13, min: FED * 13 };
  const DOC_DEP = 'https://www.camara.leg.br/deputados/160541';
  const DOC_DL = 'https://www12.senado.leg.br/noticias/materias/2022/12/21/aprovado-aumento-na-remuneracao-dos-ministros-do-stf-de-membros-da-dpu-e-da-pgr';
  const POLITICIANS = [
    { kind: 'stat', key: 'pres', icon: '⭐', lo: GOV.pres, hi: GOV.pres, url: DOC_DL },
    { kind: 'stat', key: 'min', icon: '💼', lo: GOV.min, hi: GOV.min, url: DOC_DL },
    { kind: 'stat', key: 'mp', icon: '🏛️', lo: FED * 13, hi: FED * 13, url: DOC_DEP },
  ];

  const SRC = {
    irpf: 'https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/tabelas/2026',
    lei: 'https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/lei/L15270.htm',
    inss: 'https://www.gov.br/inss/pt-br/direitos-e-deveres/inscricao-e-contribuicao/tabela-de-contribuicao-mensal',
    sf: 'https://www.gov.br/inss/pt-br/direitos-e-deveres/salario-familia/valor-limite-para-direito-ao-salario-familia',
    ab: 'https://www.gov.br/trabalho-e-emprego/pt-br/servicos/trabalhador/abono-salarial',
    bf: 'https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/decreto/D13120.htm',
    bfRule: 'https://www.gov.br/mds/pt-br/acoes-e-programas/bolsa-familia/arquivos/06_live_junho_2026.pdf',
    pwc: 'https://taxsummaries.pwc.com/brazil/individual/other-taxes',
    l8212: 'https://www.planalto.gov.br/ccivil_03/leis/l8212cons.htm',
    fgts: 'https://www.planalto.gov.br/ccivil_03/leis/l8036consol.htm',
    simples: 'https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp123.htm',
    ibge: 'https://ftp.ibge.gov.br/Trabalho_e_Rendimento/Pesquisa_Nacional_por_Amostra_de_Domicilios_continua/Mensal/Quadro_Sintetico/2026/pnadc_202610_quadroSintetico.pdf',
    irCheck: 'https://www.contabilizei.com.br/contabilidade-online/irpf/',
    snTables: 'https://valorfinal.com.br/tabela-fator-r',
    snDiv: 'https://www.portaltributario.com.br/tributario/irrf-lucros-dividendos-simples-nacional.htm',
    mei: 'https://www.gov.br/memp/pt-br/teto-do-mei',
    meiNew: 'https://crcma.org.br/noticias/sancionada-lei-que-amplia-limite-de-faturamento-do-mei',
    reform: 'https://www.planalto.gov.br/ccivil_03/leis/lcp/lcp214.htm',
    depPay: DOC_DEP,
    govPay: DOC_DL,
  };

  const slices = (x, br) => { let tax = 0, lo = 0; for (const [hi, r] of br) { if (x > lo) tax += (Math.min(x, hi) - lo) * r; lo = hi; } return tax; };
  const inss = m => slices(Math.max(0, m), P.inss);
  const reduction = (income, R, tax) => income <= R.full ? tax : Math.min(tax, Math.max(0, R.a - R.b * income));

  // The yearly return on taxable income R: legal deductions or the flat 20%, whichever is higher.
  function annual(R, inssY, deps) {
    const legal = inssY + deps * P.dep.y;
    const simp = Math.min(P.simp.rate * R, P.simp.y);
    const base = Math.max(0, R - Math.max(legal, simp));
    const gross = slices(base, P.brackets);
    const redY = reduction(R, P.redY, gross);
    return { legal, simp, useSimp: simp > legal, base, gross, redY, irY: gross - redY };
  }

  // Employee income: 12 months (one with the vacation third), then the 13th, taxed alone at source.
  function employee(G, factor) {
    const m = G > 0 ? G / factor : 0;
    const thirteenth = factor >= 13 ? m : 0;
    const vac = Math.max(0, G - 12 * m - thirteenth);
    const inssY = 11 * inss(m) + inss(m + vac), inss13 = inss(thirteenth);
    return { G, m, thirteenth, vac, R: 12 * m + vac, inssY, inss13, inss: inssY + inss13, total: G };
  }
  function thirteenthTax(p, deps) {
    const x = p.thirteenth || 0;
    const base13 = Math.max(0, x - Math.max((p.inss13 || 0) + deps * P.dep.m, x > 0 ? P.simp.m : 0));
    const gross13 = slices(base13, P.monthly);
    return { base13, ir13: gross13 - reduction(x, P.redM, gross13) };
  }
  const minimumTax = (total, ir) => {
    const { from, to, rate } = P.minTax;
    return Math.max(0, Math.min(1, Math.max(0, (total - from) / (to - from))) * rate * total - ir);
  };
  function alone(p, deps) {
    const a = annual(p.R, p.inssY, deps), b = thirteenthTax(p, deps), ir = a.irY + b.ir13;
    return { ...p, ...a, ...b, deps, ir, im: minimumTax(p.total, ir) };
  }

  // Cheapest way to file: apart with the children split, or one joint return. A partner without income is a dependant.
  function household(me, partner, kids) {
    if (!partner) { const u = alone(me, kids); return { u, ir: u.ir, im: u.im, total: u.ir + u.im }; }
    if (!(partner.total > 0)) { const u = alone(me, kids + 1); return { u, ir: u.ir, im: u.im, total: u.ir + u.im }; }
    if (!(me.total > 0)) { const v = alone(partner, kids + 1); return { u: alone(me, 0), ir: v.ir, im: v.im, total: v.ir + v.im }; }
    let best = null;
    for (let k = 0; k <= kids; k++) {
      const u = alone(me, k), v = alone(partner, kids - k), ir = u.ir + v.ir, im = u.im + v.im;
      if (!best || ir + im < best.total - .005) best = { u, ir, im, total: ir + im };
    }
    const j = annual(me.R + partner.R, me.inssY + partner.inssY, kids + 1);
    const ir = j.irY + thirteenthTax(me, kids).ir13 + thirteenthTax(partner, 0).ir13, im = minimumTax(me.total + partner.total, ir);
    return ir + im < best.total - .005 ? { u: best.u, ir, im, total: ir + im, jointReturn: true } : best;
  }

  // Your tax = the household with you − the household without you.
  function settle(me, s, partner) {
    const kids = s.children || 0;
    const h = household(me, partner, kids), rest = partner && partner.total > 0 ? household(employee(0, 12), partner, kids) : { ir: 0, im: 0 };
    return { u: h.u, ir: h.ir - rest.ir, im: h.im - rest.im, total: h.total - rest.ir - rest.im, jointReturn: !!h.jointReturn };
  }
  const partnerOf = (s, env, factor) => s.household === 'joint' ? employee(env.partnerG, factor) : null;

  // Bolsa Família with your pay minus without it. A home without any other pay isn't compared with living on aid.
  function bolsa(s, mine, partner) {
    if (!s.pa || !s.bolsa) return null;
    const b = P.bf, kids = s.children || 0, n = (partner ? 2 : 1) + kids, other = partner ? partner.m : 0;
    const full = Math.max(b.person * n, b.least) + b.child * kids;
    const due = income => income / n <= b.full + 1e-6 ? full : income / n <= b.max + 1e-6 ? b.part * full : 0;
    const paid = due(mine + other), without = other > 0 ? due(other) : 0;
    return { n, full, income: mine + other, each: (mine + other) / n, paid, without, year: 12 * (paid - without) };
  }

  function simples(annex, G) {
    const row = P.sn[annex].find(b => G <= b[0]) || P.sn[annex][5];
    const iss = G > P.sn.issFrom ? P.sn.iss * G : 0;
    return { rate: row[1], ded: row[2], iss, das: Math.max(0, G * row[1] - row[2]) + iss };
  }

  function computeFreelance(G, s, env) {
    const partner = partnerOf(s, env, 13.33), kind = s.fl;
    const done = (income, das, extra) => {
      const r = settle({ thirteenth: 0, inss13: 0, ...income }, s, partner);
      return { ...r, das, ee: income.inss, burden: das + income.inss + r.total, extra };
    };
    let r;
    if (kind === 'mei') {
      const fee = P.mei.inss * MIN_WAGE * 12, R = (1 - P.mei.exempt) * G;
      r = done({ G, m: G / 12, R, inssY: fee, inss: fee, total: G }, P.mei.iss * 12, { exempt: G - R });
    } else if (kind === 'autonomo') {
      const fee = P.ci.auto * Math.min(G, CEIL * 12);
      r = done({ G, m: G / 12, R: G, inssY: fee, inss: fee, total: G }, 0, {});
    } else {
      const own = (annex, want) => {
        const d = simples(annex, G), pay = Math.min(G - d.das, want), fee = P.ci.pro * Math.min(pay, CEIL * 12);
        return done({ G, m: G / 12, R: pay, inssY: fee, inss: fee, total: G - d.das }, d.das, { ...d, annex, pay, div: G - d.das - pay });
      };
      const min = MIN_WAGE * 12;
      r = own('iii', Math.max(P.sn.factorR * G, min));
      if (P.sn.factorR * G > min) { const v = own('v', min); if (v.burden < r.burden) r = v; }
    }
    const bf = bolsa(s, r.u.total / 12, partner), aid = bf ? bf.year : 0;
    const net = G - r.burden + aid;
    const vat = s.vat ? Math.max(0, net) * s.vatRate / (100 + s.vatRate) : 0;
    return { G, cost: G, net, u: { ...r.u, kind, ...r.extra }, ir: r.ir, joint: !!partner, jointReturn: r.jointReturn, sf: 0, bf, er: 0, fgts: 0, regime: 'freelance',
      parts: { er: 0, das: r.das, ee: r.ee, ir: r.ir, im: r.im, fam: 0, ab: 0, bf: -aid, fgts: 0, vat } };
  }

  function compute(G, s, env) {
    if (s.regime === 'freelance') return computeFreelance(G, s, env);
    const minister = s.regime === 'minister';
    const { u, ir, im, jointReturn } = settle(employee(G, s.factor), s, partnerOf(s, env, s.factor));
    const kids = s.children || 0;
    const pays = !!s.pa && !minister;
    const sf = pays && u.m > 0 && u.m <= P.sf.limit ? kids * P.sf.quota * 12 : 0;
    const ab = pays && u.m > 0 && u.m <= P.ab.limit ? MIN_WAGE : 0;
    const bf = pays ? bolsa(s, u.m, partnerOf(s, env, s.factor)) : null, aid = bf ? bf.year : 0;
    const erRate = minister ? P.er.inss : s.size === 'simples' ? 0 : P.er.inss + P.er.rat + P.er.third;
    const er = erRate * G;
    const fgts = minister ? 0 : P.er.fgts * G;
    const net = G - u.inss - ir - im + sf + ab + aid;
    const vat = s.vat ? Math.max(0, net) * s.vatRate / (100 + s.vatRate) : 0;
    return { G, cost: G + er + fgts, net, u, ir, joint: s.household === 'joint', jointReturn, sf, bf, er, erRate, fgts, regime: minister ? 'minister' : undefined,
      parts: { er, das: 0, ee: u.inss, ir, im, fam: -sf, ab: -ab, bf: -aid, fgts, vat } };
  }

  // FGTS goes into the employee's own account, so it's shown but never counted as tax.
  const COMP_KEYS = ['er', 'das', 'ee', 'ir', 'im', 'fam', 'ab', 'bf', 'fgts', 'vat'];
  const COMP_COLORS = { er: 'var(--k-er)', das: 'var(--k-reg)', ee: 'var(--k-ee)', ir: 'var(--k-ir)', im: 'var(--k-com)', fam: 'var(--k-pa)', ab: 'var(--k-csg)', bf: 'var(--k-fed)', fgts: 'var(--k-vm)', vat: 'var(--k-vat)' };
  const ROW_DEFS = [
    { key: 'full', color: 'var(--c-full)', set: ['er', 'das', 'ee', 'ir', 'im', 'fam', 'ab', 'bf', 'vat'], base: 'cost' },
    { key: 'work', color: 'var(--c-work)', set: ['er', 'das', 'ee', 'ir', 'im', 'fam', 'ab', 'bf'], base: 'cost' },
    { key: 'employee', color: 'var(--c-emp)', set: ['ee', 'ir', 'im', 'fam', 'ab', 'bf'], base: 'G' },
  ];
  const BASE_TIP = { cost: 'cost', G: 'gross' };

  const FL_SRC = { simples: ['simples', 'snTables'], autonomo: ['inss', 'irpf'], mei: ['mei', 'meiNew', 'inss'] };
  const pc = v => vr(Math.round(v * 1e4) / 100) + '%';

  function tips(x) {
    const s = x.s;
    const row = (label, v) => `<tr><td>${label}</td><td>${eur(v)}</td></tr>`;
    const tot = (label, v) => `<tr class="t"><td>${label}</td><td>${eur(v)}</td></tr>`;
    const jointRow = r => r.joint && Math.abs(r.ir - r.u.ir) > .5 ? row(t(r.jointReturn ? 'tip.irReturn' : 'tip.irJoint'), r.ir - r.u.ir) : '';
    const tipBuilders = {
      ministerRules: () => `<h4>${t('ministerOn')}</h4><p>${t('tip.ministerRules', eur(FED))}</p>${sources('depPay', 'govPay')}`,
      factor12: () => `<h4>${t('tip.monthsPaid', 12)}</h4><p>${t('tip.f12')}</p>`,
      factor13: () => `<h4>${t('tip.monthsPaid', 13)}</h4><p>${t('tip.f13')}</p>`,
      'factor13.33': () => `<h4>${t('tip.monthsPaid', num(13.33, 2))}</h4><p>${t('tip.f1333')}</p>`,
      joint: () => `<h4>${t('tip.jointH')}</h4><p>${t('tip.joint')}</p>${sources('irpf')}`,
      size: () => `<h4>${t('employerSize')}</h4><p>${t('tip.size')}</p>${sources('simples', 'l8212')}`,
      gross: r => `<h4>${t('bd.gross')}</h4><p>${r ? t('tip.grossCalc', eur(r.u.m), num(s.factor, 2), eur(r.G)) : ''} ${t('tip.gross')}</p>`,
      cost: r => {
        if (!r) return `<h4>${t('tip.costH')}</h4><p>${t('tip.costShort')}</p>`;
        return `<h4>${t('bd.cost')}</h4><table>${row(t('bd.gross'), r.G)}${row(t('comp.er'), r.er)}${row(t('comp.fgts'), r.fgts)}${tot(t('tip.costH'), r.cost)}</table><p class="m">${t('tip.costM')}</p>`;
      },
      er: r => `<h4>${t('comp.er')}</h4><p>${t('tip.er')}</p>${r && r.er ? `<table>${tot(`${pct(r.erRate, 1)} × ${eur(r.G)}`, r.er)}</table>` : ''}${sources('l8212', 'pwc')}`,
      fgts: r => `<h4>${t('comp.fgts')}</h4><p>${t('tip.fgts')}</p>${r && r.fgts ? `<table>${tot(`8% × ${eur(r.G)}`, r.fgts)}</table>` : ''}${sources('fgts')}`,
      ee: r => `<h4>${t('comp.ee')}</h4><p>${t('tip.ee')}</p>${r ? `<table>
        ${row(t('tip.inssMonths'), r.u.inssY)}${r.u.inss13 ? row(t('tip.inss13'), r.u.inss13) : ''}${tot(t('comp.ee'), r.u.inss)}</table>` : ''}${sources('inss')}`,
      deduct: r => `<h4>${t('bd.deduct')}</h4><p>${t('tip.deduct')}</p>${r ? `<table>
        ${row(t('tip.legal', r.u.deps), r.u.legal)}${row(t('tip.simp'), r.u.simp)}</table>` : ''}${sources('irpf')}`,
      taxable: r => `<h4>${t('bd.taxable')}</h4><p>${t('tip.taxable', r ? ` = <b>${eur(r.u.base)}</b>` : '')}</p>`,
      ir: r => `<h4>${t('comp.ir')}</h4><p>${t('tip.ir')}</p>${r ? `<table>
        ${row(t('tip.irTable'), r.u.gross)}${r.u.redY ? row('− ' + t('tip.red'), -r.u.redY) : ''}${row(t('tip.irYear'), r.u.irY)}
        ${r.u.thirteenth ? row(t('tip.ir13', eur(r.u.base13)), r.u.ir13) : ''}
        ${jointRow(r)}
        ${tot(t('comp.ir'), r.ir)}</table>` : ''}${sources('irpf', 'lei', 'irCheck')}`,
      fam: r => `<h4>${t('comp.fam')}</h4><p>${t('tip.fam', eur(P.sf.quota), eur(P.sf.limit))}</p>${r && r.sf ? `<table>${tot(`${s.children} × ${eur(P.sf.quota)} × 12`, r.sf)}</table>` : ''}${sources('sf')}`,
      paToggle: () => `<h4>${t('includePa')}</h4><p>${t('tip.paToggle')}</p>${sources('sf', 'ab', 'bf')}`,
      ab: r => `<h4>${t('comp.ab')}</h4><p>${t('tip.ab', eur(MIN_WAGE), eur(P.ab.limit))}</p>${r && r.parts.ab ? `<table>${tot(t('tip.perYear'), -r.parts.ab)}</table>` : ''}${sources('ab')}`,
      bolsa: () => `<h4>${t('comp.bf')}</h4><p>${t('tip.bolsa', eur(P.bf.full), eur(P.bf.max), pct(P.bf.part, 0))}</p>${sources('bf', 'bfRule')}`,
      bf: r => {
        const b = r && r.bf;
        return `<h4>${t('comp.bf')}</h4><p>${t('tip.bf', eur(P.bf.full), eur(P.bf.max), pct(P.bf.part, 0))}</p>${b ? `<table>
          ${row(t('tip.bfFull', b.n), b.full)}${row(t('tip.bfEach'), b.each)}${tot(t('tip.bfPaid'), b.paid)}
          ${b.without ? row('− ' + t('tip.bfWithout'), -b.without) : ''}${tot(t('tip.bfYear'), b.year)}</table>` : ''}${sources('bf', 'bfRule')}`;
      },
      vat: r => `<h4>${t('tip.vatH')}</h4>
        <p>${t('tip.vat1', vr(s.vatRate) + '%', eur(1000), eur(1000 + s.vatRate * 10), eur(s.vatRate * 10))}</p>
        <p>${t('tip.vat2', vr(s.vatRate), vr(100 + s.vatRate), pct(x.vatShare(), 2))}</p>
        ${r ? `<p>${t('tip.vat3', eur(r.net), pct(x.vatShare(), 2), eur(r.parts.vat))}</p>` : ''}
        <p class="m">${t('tip.vatM')}</p>${sources('reform')}`,
      net: r => `<h4>${t('bd.net')}</h4><p>${t('tip.net', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('yourNetPay')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? t('tip.yoursCalc', eur(r.net - r.parts.vat), pct((r.net - r.parts.vat) / r.cost)) : ''}</p>`,
    };
    const fl = s.fl, flSrc = FL_SRC[fl];
    const freelanceTips = {
      cost: () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`,
      gross: () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`,
      das: r => `<h4>${t('comp.das')}</h4><p>${t('f.tip.das', fl)}</p>${r ? `<table>${fl === 'mei' ? tot(`12 × ${eur(P.mei.iss)}`, r.parts.das)
        : row(`${pc(r.u.rate)} × ${eur(r.G)}`, r.u.rate * r.G) + (r.u.ded ? row('− ' + t('f.tip.dasDed'), -r.u.ded) : '') + (r.u.iss ? row(t('f.tip.dasIss', pc(P.sn.iss)), r.u.iss) : '') + tot(t('f.tip.dasTot', r.u.annex === 'v' ? 'V' : 'III'), r.parts.das)}</table>` : ''}${sources(...flSrc)}`,
      ee: r => `<h4>${t('comp.ee')}</h4><p>${t('f.tip.ee', fl, eur2(CEIL))}</p>${r ? `<table>${fl === 'mei' ? tot(`12 × ${pc(P.mei.inss)} × ${eur(MIN_WAGE)}`, r.parts.ee)
        : tot(`12 × ${pc(fl === 'autonomo' ? P.ci.auto : P.ci.pro)} × ${eur(r.parts.ee / 12 / (fl === 'autonomo' ? P.ci.auto : P.ci.pro))}`, r.parts.ee)}</table>` : ''}${sources('inss')}`,
      pay: r => `<h4>${t('bd.pay')}</h4><p>${t('f.tip.pay', pc(P.sn.factorR), eur(MIN_WAGE), r ? r.u.annex : 'iii')}</p>${sources('simples', 'snTables')}`,
      div: () => `<h4>${t('bd.div')}</h4><p>${t('f.tip.div')}</p>${sources('simples', 'snDiv')}`,
      meiFree: () => `<h4>${t('bd.meiFree')}</h4><p>${t('f.tip.meiFree', pc(P.mei.exempt))}</p>${sources('simples')}`,
      deduct: r => `<h4>${t('bd.deduct')}</h4><p>${t('f.tip.deduct')}</p>${r ? `<table>
        ${row(t('tip.legal', r.u.deps), r.u.legal)}${row(t('tip.simp'), r.u.simp)}</table>` : ''}${sources('irpf')}`,
      taxable: r => `<h4>${t('f.bd.taxable')}</h4><p>${t('f.tip.taxable', fl)}${r ? ` <b>${eur(r.u.base)}</b>` : ''}</p>${sources('irpf')}`,
      ir: r => `<h4>${t('comp.ir')}</h4><p>${t('f.tip.ir', fl)}</p>${r ? `<table>
        ${row(t('tip.irTable'), r.u.gross)}${r.u.redY ? row('− ' + t('tip.red'), -r.u.redY) : ''}${jointRow(r)}${tot(t('comp.ir'), r.ir)}</table>` : ''}${sources('irpf', 'lei')}`,
      im: r => `<h4>${t('comp.im')}</h4><p>${t('f.tip.im', eur(P.minTax.from), eur(P.minTax.to), pc(P.minTax.rate))}</p>${r ? `<table>${row(t('f.tip.imTotal'), r.u.total)}${tot(t('comp.im'), r.parts.im)}</table>` : ''}${sources('lei', 'snDiv')}`,
      net: r => `<h4>${t('f.yourNetSalary')}</h4><p>${t('f.tip.net', fl)}${r ? ` <b>${eur(r.net)}</b>` : ''}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('f.yourNetSalary')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? ` <b>${eur(r.net - r.parts.vat)}</b> (${pct((r.net - r.parts.vat) / r.cost)})` : ''}</p>`,
    };
    return { tipBuilders, ministerTips: {}, freelanceTips };
  }

  function breakdown(r) {
    const p = r.parts, u = r.u;
    const aid = ['ab', 'bf'].filter(k => Math.abs(p[k]) > .5).map(k => ({ op: p[k] < 0 ? '+' : '−', k, label: t('comp.' + k), v: Math.abs(p[k]), tax: p[k] }));
    if (r.regime === 'freelance') {
      const sn = u.kind === 'simples', mei = u.kind === 'mei';
      return [
        { op: '', k: 'gross', label: t('f.basis.gross'), v: r.G },
        (sn || mei) && { op: '−', k: 'das', label: t('comp.das'), v: p.das, tax: p.das },
        sn && { op: '', k: 'pay', label: t('bd.pay'), v: u.pay, cls: 'sub' },
        sn && { op: '', k: 'div', label: t('bd.div'), v: u.div, cls: 'sub' },
        { op: '−', k: 'ee', label: t('comp.ee'), v: p.ee, tax: p.ee },
        mei && { op: '', k: 'meiFree', label: t('bd.meiFree'), v: u.exempt, cls: 'sub' },
        { op: '', k: 'deduct', label: u.useSimp ? t('bd.simp') : t('bd.legal'), v: Math.max(u.legal, u.simp), cls: 'sub' },
        { op: '', k: 'taxable', label: t('f.bd.taxable'), v: u.base, cls: 'sub' },
        { op: '−', k: 'ir', label: t('comp.ir'), v: p.ir, tax: p.ir },
        p.im > 0 && { op: '−', k: 'im', label: t('comp.im'), v: p.im, tax: p.im },
        ...aid,
        { op: '=', k: 'net', label: t('f.yourNetSalary'), v: r.net, cls: 'tot' },
      ].filter(Boolean);
    }
    const L = [{ op: '', k: 'gross', label: t('bd.gross'), v: r.G }];
    if (p.er > 0) L.push({ op: '+', k: 'er', label: t('comp.er'), v: p.er, tax: p.er, cls: 'sub' });
    if (p.fgts > 0) L.push({ op: '+', k: 'fgts', label: t('comp.fgts'), v: p.fgts, cls: 'sub' });
    L.push(
      { op: '=', k: 'cost', label: t('bd.cost'), v: r.cost, cls: 'tot' },
      { op: '', k: 'gross', label: t('bd.gross'), v: r.G },
      { op: '−', k: 'ee', label: t('comp.ee'), v: p.ee, tax: p.ee },
      { op: '', k: 'deduct', label: r.u.useSimp ? t('bd.simp') : t('bd.legal'), v: Math.max(r.u.legal, r.u.simp), cls: 'sub' },
      { op: '', k: 'taxable', label: t('bd.taxable'), v: r.u.base, cls: 'sub' },
      { op: '−', k: 'ir', label: t('comp.ir'), v: p.ir, tax: p.ir },
    );
    if (r.sf > 0) L.push({ op: '+', k: 'fam', label: t('comp.fam'), v: r.sf, tax: p.fam });
    L.push(...aid, { op: '=', k: 'net', label: t('bd.net'), v: r.net, cls: 'tot' });
    return L;
  }

  function zones(x) {
    const s = x.s, env = x.env(), fl = s.regime === 'freelance' ? s.fl : '';
    const at = m => compute(m * x.months(), s, env);
    const b = s.regime !== 'minister' && at(1).bf, two = b && s.household === 'joint' && s.partnerGross > 0;
    const over = each => at(.01).bf.each > each ? null : x.firstMonthly(m => at(m).bf.each > each, 0, P.sn.max / 12);
    const half = b && over(P.bf.full), gone = b && over(P.bf.max), bfArgs = b && [eur(b.full * P.bf.part), eur(P.bf.full), eur(P.bf.max), b.n, two];
    const bf = [
      half && gone - half > 600 && { k: 'bfHalf', kind: 'cliff', band: [half, half], args: bfArgs },
      gone && { k: 'bfEnd', kind: 'cliff', band: [gone, gone], args: bfArgs },
    ];
    if (fl === 'mei') return bf;
    const start = x.firstMonthly(m => at(m).ir > 1, 0, P.sn.issFrom / 12);
    if (fl === 'simples') {
      const [b1, , b3, b4] = P.sn.iii.map(b => b[0] / 12), all = MIN_WAGE / (1 - P.sn.iii[0][1]), floor = MIN_WAGE / P.sn.factorR, ceil = CEIL / P.sn.factorR, iss = P.sn.issFrom / 12;
      const m0 = x.firstMonthly(m => at(m).parts.im > 1), m1 = x.firstMonthly(m => at(m).u.total >= P.minTax.to);
      const das = i => pc(P.sn.iii[i][1]);
      return [
        ...bf,
        { k: 'proMin', kind: 'relief', band: [all, all], args: [eur(MIN_WAGE), pc(P.ci.pro)] },
        { k: 'proLabore', kind: 'step', band: [floor, floor], args: [eur(MIN_WAGE), pc(P.sn.factorR), pc(P.ci.pro)] },
        { k: 'das2', kind: 'step', band: [b1, b1], args: [eur(P.sn.iii[0][0]), das(0), das(1)] },
        start && { k: 'snIr', kind: 'step', band: [start, start], args: [pc(P.sn.factorR), eur(P.redY.full), eur(ceil)] },
        { k: 'das4', kind: 'step', band: [b3, b3], args: [eur(P.sn.iii[2][0]), das(2), das(3)] },
        m0 && m1 > m0 && { k: 'minTax', kind: 'trap', band: [m0, m1], args: [eur(P.minTax.from), eur(P.minTax.to), pc(P.minTax.rate)] },
        { k: 'das5', kind: 'step', band: [b4, b4], args: [eur(P.sn.iii[3][0]), das(3), das(4)] },
        { k: 'iss', kind: 'cliff', band: [iss, iss], args: [eur(P.sn.issFrom), pc(P.sn.iss)] },
      ];
    }
    const months = fl || s.factor < 13 ? 12 : s.factor - 1;
    const end = Math.max(P.redY.end / months, !fl && s.factor >= 13 ? P.redM.end : 0);
    const pays = !fl && s.pa && s.regime !== 'minister';
    return [
      ...bf,
      pays && { k: 'ab', kind: 'cliff', band: [P.ab.limit, P.ab.limit], args: [eur(MIN_WAGE), eur(P.ab.limit)] },
      pays && s.children > 0 && { k: 'fam', kind: 'cliff', band: [P.sf.limit, P.sf.limit], args: [eur2(P.sf.limit), eur2(P.sf.quota * s.children), s.children] },
      start && start < end && { k: 'fade', kind: 'trap', band: [start, end], args: [eur(P.redY.full), eur(P.redY.end), fl || s.factor < 13] },
      { k: 'ceil', kind: 'relief', band: [CEIL, CEIL], args: [eur2(CEIL), pc(fl ? P.ci.auto : P.inss[3][1]), fl] },
    ];
  }

  // Social benefits a month on 1 January 2027, for the compare page and the map: see `social` in add_country.md.
  const SOCIAL = {
    minIncome: { name: 'Bolsa Família', single: P.bf.least, couple: P.bf.least, couple2: 922, housing: 'none', housingSingle: null, from: '2026-10', src: ['https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/decreto/D13120.htm'] },
    unemployment: { name: 'seguro-desemprego', rate: 80, base: 'gross', rateLater: null, laterFrom: null, min: 1743, max: 2518.65, atMedian: 2376.65, months: 5, needMonths: 12, needWithin: 18, from: '2027-01', src: ['https://agenciagov.ebc.com.br/noticias/202601/mte-reajusta-valores-do-beneficio-seguro-desemprego', 'https://www.gov.br/trabalho-e-emprego/pt-br/servicos/trabalhador/seguro-desemprego/seguro-desemprego-formal', 'https://www.planalto.gov.br/ccivil_03/leis/l8036consol.htm', 'https://www.cnnbrasil.com.br/economia/governo-publica-decreto-e-novo-salario-minimo-passara-a-valer-a-partir-de-1o-de-janeiro-de-2027/'] },
    child: { name: 'salário-família', one: 0, two: 0, tested: true, until: 14, from: '2026-01', src: ['https://www.gov.br/inss/pt-br/direitos-e-deveres/salario-familia/valor-limite-para-direito-ao-salario-familia', 'https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/decreto/D13120.htm'] },
    leave: { motherWeeks: 17.1, motherPay: 100, fatherWeeks: 1.4, fatherPay: 100, sharedWeeks: 0, sharedPay: 0, fatherReserved: 1.4, from: '2027-01', src: ['https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2026/lei/L15371.htm', 'https://www12.senado.leg.br/noticias/materias/2026/04/01/sancionado-o-aumento-gradual-da-licenca-paternidade', 'https://www.planalto.gov.br/ccivil_03/leis/l8213cons.htm'] },
    sick: { pay: 95.5, waitDays: 0, employerWeeks: 2.1, maxWeeks: null, from: '2026-01', src: ['https://www.planalto.gov.br/ccivil_03/leis/l8213cons.htm', 'https://www.gov.br/inss/pt-br/direitos-e-deveres/inscricao-e-contribuicao/tabela-de-contribuicao-mensal'] },
    pension: { ageMen: 65, ageWomen: 62, floor: 1743, minFull: 1743, from: '2027-01', src: ['https://www.gov.br/inss/pt-br/direitos-e-deveres/aposentadorias/aposentadoria-por-idade-urbana', 'https://www.gov.br/pt-br/servicos/solicitar-beneficio-assistencial-ao-idoso', 'https://www.planalto.gov.br/ccivil_03/leis/l8213cons.htm', 'https://www.gov.br/inss/pt-br/direitos-e-deveres/inscricao-e-contribuicao/tabela-de-contribuicao-mensal', 'https://www.cnnbrasil.com.br/economia/governo-publica-decreto-e-novo-salario-minimo-passara-a-valer-a-partir-de-1o-de-janeiro-de-2027/'] },
    health: { kind: 'tax' },
    // No recent official source confirms these.
    unsure: [],
  };

  return {
    social: SOCIAL,
    GAPS: ['flMemory', 'check', 'rat', 'third', 'simples', 'couple', 'snDiv', 'snOut', 'auto', 'mei', 'consumption', 'pol', 'polCost', 'median', 'next', 'ab', 'bf', 'bfTime', 'bfAge', 'notIncl'],
    P, SRC, REF_WAGES, POLITICIANS, ROW_DEFS, COMP_KEYS, COMP_COLORS, BASE_TIP,
    currency: 'BRL', nextStep: 500,
    regions: [], sizes: SIZES, minRoles: MIN_ROLES, factors: [12, 13, 13.33], factorDigits: 2, vatStandard: 28,
    benefits: ['fam', 'ab', 'bf'], options: [{ key: 'bolsa' }],
    features: { pa: true },
    communes: false,
    local: null,
    state: { salary: 4000, factor: 13.33, minRole: 'pres', commune: '', region: '', local: 0, vatRate: 28, size: 'general', pa: true, bolsa: false },
    urlFields: { months: ['factor', 'num', [12, 13, 13.33]], employer: ['size', 'str', SIZES], role: ['minRole', 'str', MIN_ROLES], benefits: ['pa', 'bool'], bolsa: ['bolsa', 'bool'] },
    minSalary: role => GOV[role],
    env: s => ({ partnerG: Math.max(0, Number(s.partnerGross) || 0) }),
    compute,
    own: (p, plain, env) => ({ net: compute(p.lo, plain, env).net, allow: 0 }),
    segLabels: { fam: 'famLost', ab: 'abLost', bf: 'bfLost' }, recvLabels: { fam: 'famReceived', ab: 'abReceived', bf: 'bfReceived' },
    polNote: () => 'polNote.stat',
    polTipNote: p => 'polTipNote.' + (p.role || p.key),
    polSrc: p => t('src.pol.' + (p.role || p.key)),
    polNoteLink: 'depPay',
    refKeys: ['er', 'ee', 'ir', 'red', 'fam', 'vat', 'fl', 'minister', 'notIncl'],
    tips, breakdown, zones,
    freelance: { kinds: ['simples', 'autonomo', 'mei'], max: { simples: P.sn.max, mei: P.mei.max }, taxKeys: ['das', 'im'], src: FL_SRC },
  };
};
