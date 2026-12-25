// Brazilian ITCMD on inheritances for deaths in 2026, by state. Loaded by ../inheritance.html?country=br.
window.TAX_INHERIT = ({ t, eur, pct }) => {
  // Bands [upper limit, rate] on each heir's share, in reais of 2026 (state units converted). Laws and units: itcmd.com.br, checked September to December 2026.
  // whole: the state bills one rate on the whole share. pool: bands apply to the whole estate, the tax is then split.
  const INF = Infinity;
  const TABLES = {
    SP: { b: [[INF, .04]] },
    RJ: { b: [[347228, .04], [496040, .045], [992080, .05], [1488120, .06], [1984160, .07], [INF, .08]], whole: true },
    MG: { b: [[INF, .05]] },
    BA: { b: [[100000, 0], [200000, .04], [300000, .06], [INF, .08]], whole: true },
    PR: { b: [[INF, .04]] },
    RS: { b: [[56652.80, 0], [283264, .03], [849792, .04], [1416320, .05], [INF, .06]], whole: true },
    PE: { b: [[80000, 0], [350000, .02], [550000, .04], [750000, .06], [INF, .08]] },
    CE: { b: [[44091.04, 0], [107078.24, .02], [170065.44, .04], [296039.84, .06], [INF, .08]] },
    PA: { b: [[75232.50, .02], [250775, .03], [752325, .04], [1755425, .05], [INF, .06]] },
    SC: { b: [[20000, .01], [50000, .03], [150000, .05], [INF, .07]] },
    GO: { b: [[25000, .02], [200000, .04], [600000, .06], [INF, .08]] },
    MA: { b: [[300000, .03], [600000, .04], [900000, .05], [1200000, .06], [INF, .07]], whole: true },
    AM: { b: [[2000000, .02], [6000000, .03], [INF, .04]], freeEstate: 1000000 },
    ES: { b: [[INF, .04]] },
    PB: { b: [[125000, .02], [400000, .04], [1000000, .06], [INF, .08]], pool: true },
    RN: { b: [[500000, .03], [1000000, .04], [3000000, .05], [INF, .06]] },
    MT: { b: [[398475, 0], [1062600, .02], [2125200, .04], [4250400, .06], [INF, .08]] },
    AL: { b: [[1000000, .04], [10000000, .06], [INF, .08]], whole: true },
    PI: { b: [[49500, .02], [742500, .04], [INF, .06]], noTaxEstate: 74250 },
    DF: { b: [[1644288.50, .04], [3288577, .05], [INF, .06]] },
    MS: { b: [[INF, .06]], noTaxShare: 100000 },
    SE: { b: [[44065, 0], [213010.21, .03], [1065139.18, .06], [INF, .08]], whole: true },
    RO: { b: [[7716.52, 0], [155575, .02], [767918.19, .03], [INF, .04]], whole: true },
    TO: { b: [[25000, 0], [100000, .02], [500000, .04], [2000000, .06], [INF, .08]], whole: true },
    AC: { b: [[50000, 0], [1500000, .04], [2500000, .05], [3500000, .06], [INF, .07]], pool: true, noTaxEstate: 50000, sideRate: .08 },
    AP: { b: [[25335.50, .02], [253355, .03], [506710, .04], [1013420, .05], [INF, .06]], whole: true, pool: true },
    RR: { b: [[INF, .04]], noTaxShare: 27028.49 },
  };
  const STATES = Object.keys(TABLES);
  const METHODS = ['state', 'lc227'];
  const COLORS = ['child', 'partner', 'sibling', 'nephew', 'relative', 'other', 'grandchild', 'parent', 'step'];
  const SOURCES = [
    ['table', 'https://www.itcmd.com.br/tabela-itcmd-2026'],
    ['lc227', 'https://www.planalto.gov.br/ccivil_03/leis/lcp/Lcp227.htm'],
    ['pwc', 'https://www.pwc.com.br/pt/thinking-about-taxes/tax-intelligence/2026/tax-intelligence-raciocinios-ed-05-ITCMD.pdf'],
    ['sp', 'https://legislacao.fazenda.sp.gov.br/Paginas/lei10705.aspx'],
    ['res9', 'https://legis.senado.leg.br/norma/590017/publicacao/15785996'],
    ['ec132', 'https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc132.htm'],
  ];
  const pos = v => Math.max(0, Number(v) || 0);
  const rates = st => TABLES[st].b.map(x => x[1]);
  const pc = r => pct(r, r * 1000 % 10 ? 1 : 0);
  const twoWays = st => !!(TABLES[st].whole || TABLES[st].pool);
  const usesHeirs = st => !!(TABLES[st].pool || TABLES[st].freeEstate || TABLES[st].noTaxEstate);

  function itcmd(inp, st) {
    const T = TABLES[st], share = pos(inp.share), heirs = usesHeirs(st) ? Math.max(1, pos(inp.heirs)) : 1, estate = share * heirs;
    const law = inp.method !== 'lc227', pool = T.pool && law, x = pool ? estate : share;
    const lines = [{ label: t('inh.line.share'), amt: share }];
    const done = tax => ({ tax, lines, total: share, avg: share > 0 ? tax / share : 0 });
    if (share && (share <= T.noTaxShare || estate <= T.noTaxEstate || estate <= T.freeEstate)) { lines.push({ label: t('line.free'), amt: share, rate: 0, tax: 0 }); return done(0); }
    if (T.sideRate && inp.side) {
      const tax = T.sideRate * share;
      lines.push({ label: t('line.side'), amt: share, rate: T.sideRate, tax });
      return done(tax);
    }
    if (T.whole && law) {
      const rate = T.b.find(([hi]) => x <= hi)[1], tax = rate * share;
      lines.push({ label: t('line.whole', t('st.' + st)), amt: share, rate, tax });
      return done(tax);
    }
    // Amazonas: the first million of the estate is free, split between the heirs.
    const free = T.freeEstate ? T.freeEstate / heirs : 0;
    if (free) lines.push({ label: t('line.free'), amt: free, rate: 0, tax: 0 });
    let lo = free, tax = 0;
    for (const [hi, rate] of T.b) {
      if (x > lo && hi > lo) {
        const amt = (Math.min(x, hi) - lo) * (pool ? share / estate : 1);
        tax += amt * rate;
        lines.push({ label: rate ? t('line.band', pc(rate)) : t('line.free'), amt, rate, tax: amt * rate });
      }
      lo = Math.max(lo, hi);
    }
    return done(tax);
  }

  const chartStates = st => [...new Set([st, 'SP', 'RJ', 'MG', 'AM'])];

  return {
    GAPS: ['source', 'method', 'units', 'reform', 'homes', 'rel', 'gifts', 'abroad'],
    SOURCES, currency: 'BRL', nextStep: 5000,
    state: { share: 500000, st: 'SP', method: 'state', heirs: 1, side: false },
    urlFields: { share: ['share', 'num'], state: ['st', 'str', STATES], method: ['method', 'str', METHODS], heirs: ['heirs', 'num'], side: ['side', 'bool'] },
    moreLabel: 'more',
    fields: [
      { key: 'share', type: 'money', label: 'inh.shareOf', hint: 'shareHint', step: 10000 },
      { key: 'st', type: 'seg', label: 'stateLabel', hint: 'stateHint', options: STATES, optLabel: 'stShort.' },
      { key: 'method', type: 'seg', label: 'methodLabel', hint: 'methodHint', options: METHODS, optLabel: 'method.', show: s => twoWays(s.st) },
      { key: 'heirs', type: 'stepper', label: 'heirsLabel', hint: 'heirsHint', min: 1, max: 20, show: s => usesHeirs(s.st) },
      { key: 'side', type: 'check', label: 'sideLabel', hint: 'sideHint', show: s => !!TABLES[s.st].sideRate },
    ],
    totalLabel: 'totalTax',
    compute: s => itcmd(s, s.st),
    compare: {
      title: 'otherStates', head: 'stateCol',
      rows: s => STATES.map((k, i) => ({ k, label: t('st.' + k), color: `var(--r-${COLORS[i % COLORS.length]})`, me: k === s.st, ...itcmd(s, k) })),
    },
    chart: {
      xMax: 5000000, step: 50000, yMax: 10,
      title: () => t('chartTitle'),
      deps: s => [s.st, s.method, s.heirs, s.side],
      lines: s => chartStates(s.st).map((k, i) => ({ label: t('st.' + k), color: '--r-' + COLORS[i], me: k === s.st,
        f: x => itcmd({ ...s, share: x }, k).avg })),
    },
    ref: () => [
      { h: t('refRatesH'), table: { head: [t('stateCol'), t('refLow'), t('refHigh'), t('refHow')], rows: STATES.map(k => {
        const r = rates(k), lo = Math.min(...r), hi = Math.max(...r);
        return { to: t('st.' + k), cells: [{ r: lo, txt: pc(lo) }, { r: hi, txt: pc(hi) }, { r: 0, txt: t(lo === hi ? 'how.flat' : TABLES[k].whole ? 'how.whole' : 'how.bands') }] };
      }) } },
      { h: t('refRulesH'), list: ['who', 'cap', 'prog', 'spouse', 'base', 'gifts', 'insurance', 'income'].map(k => t('rule.' + k)), note: t('refNote') },
    ],
  };
};
