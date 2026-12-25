// Saudi Arabia: no inheritance or estate tax. Loaded by ../inheritance.html?country=sa.
window.TAX_INHERIT = ({ t, eur, pct }) => {
  const RELS = ['partner', 'child', 'parent', 'sibling', 'other'];
  const COLORS = { partner: 'partner', child: 'child', parent: 'parent', sibling: 'sibling', other: 'other' };
  const SOURCES = [
    ['noTax', 'https://taxsummaries.pwc.com/saudi-arabia/individual/other-taxes'],
    ['rett', 'https://zatca.gov.sa/en/HelpCenter/guidelines/Documents/Detailed-Guideline-for-RETT-In-accordance-with-provision-of-RETT-Law-and-its-Implementing-Regulations.pdf'],
  ];
  const pos = v => Math.max(0, Number(v) || 0);

  function inheritanceTax(inp, rel) {
    const share = pos(inp.share);
    const lines = [
      { label: t('inh.line.share'), amt: share },
      { label: t('line.none'), amt: share, rate: 0, tax: 0 },
      { label: t('who.' + rel), cls: 'sub' },
    ];
    if (inp.property) lines.push({ label: t('line.rett'), cls: 'sub' });
    return { tax: 0, lines, total: share, avg: 0 };
  }

  return {
    GAPS: ['rett', 'shares', 'fees', 'abroad'],
    SOURCES, currency: 'SAR', nextStep: 400,
    state: { share: 1000000, rel: 'child', property: false },
    urlFields: { share: ['share', 'num'], rel: ['rel', 'str', RELS], property: ['property', 'bool'] },
    moreLabel: 'more',
    fields: [
      { key: 'share', type: 'money', label: 'inh.shareOf', step: 50000 },
      { key: 'rel', type: 'segCol', label: 'inh.youAre', options: RELS, optLabel: 'rel.' },
      { key: 'property', type: 'check', label: 'propertyLabel', hint: 'propertyHint', more: true },
    ],
    totalLabel: 'totalTax',
    compute: s => inheritanceTax(s, s.rel),
    compare: {
      title: 'otherRels', head: 'relation',
      rows: s => RELS.map(k => ({ k, label: t('rel.' + k), color: `var(--r-${COLORS[k]})`, me: k === s.rel, ...inheritanceTax(s, k) })),
    },
    chart: {
      xMax: 10000000, step: 100000, yMax: 10,
      title: () => t('chartTitle'),
      deps: s => [s.rel],
      lines: s => RELS.map(k => ({ label: t('rel.' + k), color: '--r-' + COLORS[k], me: k === s.rel, f: x => inheritanceTax({ ...s, share: x }, k).avg })),
    },
    ref: () => [
      { h: t('refNoneH'), list: ['noTax', 'sharia', 'will', 'property', 'zakat', 'abroad'].map(k => t('ref.' + k)), note: t('refNote') },
    ],
  };
};
