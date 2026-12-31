// Hungarian salary rules for income year 2026. Loaded by ../index.html?country=hu.
window.TAX_COUNTRY = ({ t, eur, eur2, num, pct, int, vr, esc, link, sources }) => {
  const INF = Infinity;
  const REGIONS = ['none', 'u25', 'mother'];
  const WED = ['no', 'wed'];
  const MIN_ROLES = ['ss', 'min', 'minMp', 'pm'];

  const P = {
    szja: .15, tb: .185, szocho: .13,
    // Under-25 exemption: July 2025 average gross, per month.
    u25: 715765,
    // First-marriage allowance: tax base reduction a month, for the couple.
    wed: 33335,
    // Családi kedvezmény: monthly tax-base reduction per child, by number of children.
    fam: [0, 133340, 266660, 440000],
    brackets: [[INF, .15]],
    // Átalányadó: share of turnover that counts as income, and the lowest monthly contribution base (guaranteed minimum wage).
    flIncome: .55, flMin: 373200,
    // Local business tax: fixed base per turnover band, the whole turnover above the last one.
    hipa: { rate: .02, bands: [[12e6, 2.5e6], [18e6, 6e6], [25e6, 8.5e6]] },
  };
  const MIN_WAGE = 322800;
  const FL_FREE = MIN_WAGE * 6, FL_MAX = MIN_WAGE * 120;
  const AVG_2025 = 727496;

  const REF_WAGES = [
    { key: 'min', m: MIN_WAGE, year: 2026, color: '--w-min' },
    { key: 'med', m: 620300, year: 2026, color: '--w-med' },
    { key: 'avg', m: 745900, year: 2026, color: '--w-avg' },
  ];

  // Monthly gross since the 2026 cuts: MP base = 1.8 × the 2025 average wage, the PM gets 1.91 × that on top.
  const MP = Math.round(1.8 * AVG_2025);
  const MONTHLY = { pm: MP + Math.round(1.91 * MP), minMp: 2000000 + MP, min: 3500000, ss: 3000000, mp: MP };
  const GOV = Object.fromEntries(Object.entries(MONTHLY).map(([k, v]) => [k, v * 12]));
  const CAP = Math.round(4.94 * AVG_2025);
  const DOC_GOV = 'https://telex.hu/belfold/2026/09/19/kormanytagok-miniszterek-allamtitkarok-fizetes-csokkentes-magyar-peter-auto';
  const DOC_PM = 'https://index.hu/belfold/2026/09/11/megye-varmegye-kormanymegbizott-foispan-miniszterelnoki-illetmeny-valasztokeruletek-torveny-magyar-kozlony/';
  const DOC_MP = 'https://www.vg.hu/vilaggazdasag-magyar-gazdasag/2026/06/kepviselo-fizetes-csokkentes-politikus-parlament';
  const POLITICIANS = [
    { kind: 'stat', key: 'pm', icon: '⭐', lo: GOV.pm, hi: GOV.pm, url: DOC_PM },
    { kind: 'stat', key: 'min', icon: '💼', lo: GOV.min, hi: GOV.min, url: DOC_GOV },
    { kind: 'stat', key: 'minMp', icon: '📎', lo: GOV.minMp, hi: GOV.minMp, url: DOC_GOV },
    { kind: 'stat', key: 'ss', icon: '🖇️', lo: GOV.ss, hi: GOV.ss, url: DOC_GOV },
    { kind: 'stat', key: 'mp', icon: '🏛️', lo: GOV.mp, hi: GOV.mp, url: DOC_MP },
    { kind: 'gov', name: 'Varga Mihály', role: 'mnb', lo: 6854000 * 12, hi: 6854000 * 12, url: 'https://mfor.hu/cikkek/kozelet/varga-mihaly-fizetese-csaknem-megduplazodik-.html' },
    { kind: 'gov', name: 'Orbán Viktor', role: 'pmOld', lo: 8075206 * 12, hi: 8075206 * 12, url: 'https://www.penzcentrum.hu/karrier/20260405/ennyi-orban-viktor-fizetese-2026-ban-ekkora-osszeget-keres-a-magyar-miniszterelnok-havonta-1196346' },
    { kind: 'corp', key: 'cap', icon: '🏢', lo: CAP * 12, hi: CAP * 12 * 1.2, url: 'https://telex.hu/gazdasag/2026/08/19/magas-kozepes-alacsony-komplexitasu-allami-cegek-szabalyozes-dijazas-magyar-kozlony' },
  ];

  const SRC = {
    childHelp: 'https://njt.jog.gov.hu/jogszabaly/1997-31-00-00',
    szja: 'https://nav.gov.hu/ado/szja',
    tb: 'https://adozona.hu/2026_os_adovaltozasok/Tarsadalombiztositasi_kozterhek_es_minimali_5904FK',
    szocho: 'https://tudastar.novitax.hu/szocialis-hozzajarulasi-ado-2026/',
    fam: 'https://www.bdo.hu/hu-hu/aktualitasok-blog/blog/csaladi-kedvezmenyek-2026',
    famJar: 'https://nav.gov.hu/sajtoszoba/hirek/Az_szja-mentesseg_mellett_is_jar_a_csaladi_kedvezmeny',
    u25: 'https://nav.gov.hu/ado/szja/25-ev-alatti-fiatalok-kedvezmenye',
    mothers: 'https://nav.gov.hu/sajtoszoba/hirek/Januartol_a_40_ev_alatti_ketgyerekes_anyak_is_csatlakoznak_az_szja-mentesseghez',
    mothers30: 'https://adozona.hu/szja_ekho_kulonado/Anyak_szjamentessege__januartol_nem_adoznak_FSEZIN',
    minWage: 'https://net.jogtar.hu/jogszabaly?docid=a2500426.kor',
    ksh: 'https://www.ksh.hu/gyorstajekoztatok/ker/ker2610.html',
    wed: 'https://nav.gov.hu/ado/szja/szja-kedvezmenyek/elso-hazasok-kedvezmenye',
    atalany: 'https://nav.gov.hu/ado/szja/Kedvezo_valtozasok_az_atalanyadozasban',
    atalanyBook: 'https://nav.gov.hu/pfile/file?path=%2Fugyfeliranytu%2Fnezzen-utana%2Finf_fuz%2F2026%2F100.-az-egyeni-vallalkozok-atalanyadozasanak-alapveto-szabalyai-2026.-01.-14',
    hipa: 'https://njt.jog.gov.hu/jogszabaly/1990-100-00-00',
    vat: 'https://nav.gov.hu/ado/afa',
    govPay: DOC_GOV,
    pmPay: DOC_PM,
    mpPay: DOC_MP,
    law27: 'https://njt.jog.gov.hu/jogszabaly/2026-77-00-00',
  };

  const famBase = kids => kids > 0 ? kids * P.fam[Math.min(kids, 3)] * 12 : 0;
  const famValue = kids => P.szja * famBase(kids);

  const exemptPart = (income, exemption) => exemption === 'mother' ? income : exemption === 'u25' ? Math.min(income, P.u25 * 12) : 0;

  // One person's SZJA and TB before the allowances; tbRoom is the TB the family allowance can wipe out.
  function person(G, exemption = 'none') {
    const exempt = exemptPart(G, exemption), base = G - exempt, tb = P.tb * G;
    return { G, exempt, base, szja: P.szja * base, tb, tbRoom: tb };
  }

  // The first-marriage allowance comes first, off SZJA only. Then the family allowance comes off SZJA, then TB.
  // A couple may split both however suits them best.
  function allowances(me, partner, s) {
    const value = famValue(s.children);
    const wed = partner && s.size === 'wed' && s.regime !== 'minister' ? P.szja * P.wed * 12 : 0;
    const used = ps => {
      const szja = ps.reduce((a, p) => a + p.szja, 0), w = Math.min(wed, szja);
      const room = szja - w + ps.reduce((a, p) => a + p.tbRoom, 0);
      return { w, room, fam: Math.min(value, room) };
    };
    const all = used(partner ? [me, partner] : [me]), wo = used(partner ? [partner] : []);
    return { value, used: all.fam, usedWo: wo.fam, mine: all.fam - wo.fam, room: all.room, roomWo: wo.room, wed: all.w - wo.w };
  }

  function hipaOf(G) {
    const band = P.hipa.bands.find(b => G <= b[0]);
    return P.hipa.rate * (band ? Math.min(G, band[1]) : G);
  }

  function computeFreelance(G, s, partner) {
    const income = P.flIncome * G, taxed = Math.max(0, income - FL_FREE), min = P.flMin * 12;
    const exempt = exemptPart(taxed, s.region), base = taxed - exempt;
    const hipa = hipaOf(G), contribBase = Math.max(min, taxed);
    // On a tiny turnover the minimum contributions would exceed it: stop at zero left.
    const k = Math.min(1, (G - hipa) / ((P.tb + P.szocho) * contribBase));
    const tb = P.tb * contribBase * k, sz = P.szocho * contribBase * k;
    const u = { m: G / 12, G, income, taxed, free: Math.min(FL_FREE, income), exempt, base, contribBase, szja: P.szja * base, tb, tbRoom: P.tb * Math.min(contribBase, income) * k };
    const fam = allowances(u, partner, s), ir = u.szja - fam.wed;
    const net = G - hipa - sz - tb - ir + fam.mine, vatShare = s.vatRate / (100 + s.vatRate);
    return { G, cost: G, net, u, fam, vatShare, regime: 'freelance',
      parts: { er: 0, sz, ee: tb, hipa, ir, fam: -fam.mine, vat: s.vat ? Math.max(0, net) * vatShare : 0 } };
  }

  function compute(G, s, env) {
    const partner = s.household === 'joint' ? env.partner : null;
    if (s.regime === 'freelance') return computeFreelance(G, s, partner);
    const u = person(G, s.region);
    u.m = G / s.factor;
    const fam = allowances(u, partner, s), ir = u.szja - fam.wed;
    const er = P.szocho * G;
    const net = G - ir - u.tb + fam.mine;
    const vatShare = s.vatRate / (100 + s.vatRate);
    const vat = s.vat ? Math.max(0, net) * vatShare : 0;
    return { G, cost: G + er, net, u, fam, er, vatShare,
      parts: { er, sz: 0, ee: u.tb, hipa: 0, ir, fam: -fam.mine, vat } };
  }

  const COMP_KEYS = ['er', 'sz', 'ee', 'hipa', 'ir', 'fam', 'vat'];
  const COMP_COLORS = { er: 'var(--k-er)', sz: 'var(--k-er)', ee: 'var(--k-ee)', hipa: 'var(--k-csg)', ir: 'var(--k-ir)', fam: 'var(--k-pa)', vat: 'var(--k-vat)' };
  const ROW_DEFS = [
    { key: 'full', color: 'var(--c-full)', set: ['er', 'sz', 'ee', 'hipa', 'ir', 'fam', 'vat'], base: 'cost' },
    { key: 'work', color: 'var(--c-work)', set: ['er', 'sz', 'ee', 'hipa', 'ir', 'fam'], base: 'cost' },
    { key: 'employee', color: 'var(--c-emp)', set: ['ee', 'ir', 'fam'], base: 'G' },
  ];
  const BASE_TIP = { cost: 'cost', G: 'gross' };

  function tips(x) {
    const s = x.s;
    const row = (label, v) => `<tr><td>${label}</td><td>${eur(v)}</td></tr>`;
    const tot = (label, v) => `<tr class="t"><td>${label}</td><td>${eur(v)}</td></tr>`;
    const irRows = r => r.fam.wed > .5
      ? row(`15% × ${eur(r.u.base)}`, r.u.szja) + row('− ' + t('tip.wedUsed'), -r.fam.wed) + tot(t('comp.ir'), r.parts.ir)
      : tot(`15% × ${eur(r.u.base)}`, r.u.szja);
    const tipBuilders = {
      ministerRules: () => `<h4>${t('ministerOn')}</h4><p>${t('tip.ministerRules')}</p>${sources('pmPay', 'govPay', 'mpPay')}`,
      factor12: () => `<h4>${t('tip.monthsPaid', 12)}</h4><p>${t('tip.f12')}</p>`,
      joint: () => `<h4>${t('tip.jointH')}</h4><p>${t('tip.joint')}</p>${sources('fam', 'famJar', 'wed')}`,
      size: () => `<h4>${t('employerSize')}</h4><p>${t('tip.size', eur(P.szja * P.wed))}</p>${sources('wed')}`,
      reg: () => `<h4>${t('region')}</h4><p>${t('tip.reg', eur(P.u25))}</p>${sources('u25', 'mothers', 'mothers30')}`,
      gross: r => `<h4>${t('bd.gross')}</h4><p>${r ? t('tip.grossCalc', eur(r.u.m), s.factor, eur(r.G)) : ''} ${t('tip.gross')}</p>`,
      cost: r => {
        if (!r) return `<h4>${t('tip.costH')}</h4><p>${t('tip.costShort')}</p>`;
        return `<h4>${t('bd.cost')}</h4><table>${row(t('bd.gross'), r.G)}${row(t('comp.er'), r.parts.er)}${tot(t('tip.costH'), r.cost)}</table><p class="m">${t('tip.costM')}</p>`;
      },
      er: r => `<h4>${t('comp.er')}</h4><p>${t('tip.er')}</p>${r ? `<table>${tot(`13% × ${eur(r.G)}`, r.er)}</table>` : ''}${sources('szocho')}`,
      ee: r => `<h4>${t('comp.ee')}</h4><p>${t('tip.ee')}</p>${r ? `<table>${tot(`18.5% × ${eur(r.G)}`, r.u.tb)}</table>` : ''}${sources('tb')}`,
      exempt: r => `<h4>${t('bd.exempt')}</h4><p>${t('tip.reg', eur(P.u25))}</p>${r ? `<p>−${eur(r.u.exempt)}</p>` : ''}${sources('u25', 'mothers')}`,
      taxable: r => `<h4>${t('bd.taxableHu')}</h4><p>${t('tip.taxable', r ? ` = <b>${eur(r.u.base)}</b>` : '')}</p>`,
      ir: r => `<h4>${t('comp.ir')}</h4><p>${t('tip.ir')}</p>${r ? `<table>${row(t('bd.taxableHu'), r.u.base)}${irRows(r)}</table>` : ''}${sources('szja')}`,
      fam: r => {
        const f = r && r.fam;
        return `<h4>${t('comp.fam')}</h4><p>${t('tip.fam')}</p>${f && f.value ? `<table>
          ${row(t('tip.famBase', s.children), famBase(s.children))}
          ${row(t('tip.famValue'), f.value)}
          ${tot(t('tip.famUsed'), f.used)}
          ${f.usedWo ? row('− ' + t('tip.famWithout'), -f.usedWo) : ''}
          ${tot(t('tip.famYours'), f.mine)}</table>` : ''}<p class="m">${t('tip.famM')}</p>${sources('fam', 'famJar')}`;
      },
      vat: r => `<h4>${t('tip.vatH')}</h4>
        <p>${t('tip.vat1', vr(s.vatRate) + '%', eur(1000), eur(1000 + s.vatRate * 10), eur(s.vatRate * 10))}</p>
        <p>${t('tip.vat2', vr(s.vatRate), vr(100 + s.vatRate), pct(x.vatShare(), 2))}</p>
        ${r ? `<p>${t('tip.vat3', eur(r.net), pct(x.vatShare(), 2), eur(r.parts.vat))}</p>` : ''}
        <p class="m">${t('tip.vatM')}</p>${sources('vat')}`,
      net: r => `<h4>${t('bd.net')}</h4><p>${t('tip.net', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('yourNetPay')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? t('tip.yoursCalc', eur(r.net - r.parts.vat), pct((r.net - r.parts.vat) / r.cost)) : ''}</p>`,
    };
    const freelanceTips = {
      cost: () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`,
      gross: () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`,
      hipa: r => `<h4>${t('comp.hipa')}</h4><p>${t('tip.hipa')}</p>${r ? `<table>${tot(`2% × ${eur(r.parts.hipa / P.hipa.rate)}`, r.parts.hipa)}</table>` : ''}${sources('hipa')}`,
      income: r => `<h4>${t('bd.flIncome')}</h4><p>${t('tip.flIncome')}</p>${r ? `<table>${tot(`55% × ${eur(r.G)}`, r.u.income)}</table>` : ''}${sources('atalany', 'atalanyBook')}`,
      free: r => `<h4>${t('bd.flFree')}</h4><p>${t('tip.flFree', eur(FL_FREE))}</p>${r ? `<table>${tot(t('bd.flFree'), r.u.free)}</table>` : ''}${sources('atalany')}`,
      sz: r => `<h4>${t('comp.sz')}</h4><p>${t('tip.sz', eur(P.flMin))}</p>${r ? `<table>${row(t('tip.flBase'), r.u.contribBase)}${tot(`13% × ${eur(r.u.contribBase)}`, r.parts.sz)}</table>` : ''}${sources('atalanyBook')}`,
      ee: r => `<h4>${t('comp.ee')}</h4><p>${t('tip.flTb', eur(P.flMin))}</p>${r ? `<table>${row(t('tip.flBase'), r.u.contribBase)}${tot(`18.5% × ${eur(r.u.contribBase)}`, r.parts.ee)}</table>` : ''}${sources('atalanyBook')}`,
      exempt: r => `<h4>${t('bd.exempt')}</h4><p>${t('tip.flReg', eur(P.u25))}</p>${r ? `<p>−${eur(r.u.exempt)}</p>` : ''}${sources('u25', 'mothers', 'atalanyBook')}`,
      reg: () => `<h4>${t('region')}</h4><p>${t('tip.flReg', eur(P.u25))}</p>${sources('u25', 'mothers', 'atalanyBook')}`,
      taxable: r => `<h4>${t('bd.taxableHu')}</h4><p>${t('tip.flTaxable')}${r ? ` <b>${eur(r.u.base)}</b>` : ''}</p>${sources('atalany')}`,
      ir: r => `<h4>${t('comp.ir')}</h4><p>${t('tip.flIr')}</p>${r ? `<table>${row(t('bd.taxableHu'), r.u.base)}${irRows(r)}</table>` : ''}${sources('szja', 'atalany')}`,
      net: r => `<h4>${t('f.yourNetSalary')}</h4><p>${t('tip.flNet')}${r ? ` <b>${eur(r.net)}</b>` : ''}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('f.yourNetPay')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? ` <b>${eur(r.net - r.parts.vat)}</b> (${pct((r.net - r.parts.vat) / r.cost)})` : ''}</p>`,
    };
    return { tipBuilders, ministerTips: {}, freelanceTips };
  }

  function breakdown(r) {
    const p = r.parts;
    if (r.regime === 'freelance') return [
      { op: '', k: 'gross', label: t('f.basis.gross'), v: r.G },
      { op: '−', k: 'hipa', label: t('comp.hipa'), v: p.hipa, tax: p.hipa },
      { op: '−', k: 'sz', label: t('comp.sz'), v: p.sz, tax: p.sz },
      { op: '−', k: 'ee', label: t('comp.ee'), v: p.ee, tax: p.ee },
      { op: '', k: 'income', label: t('bd.flIncome'), v: r.u.income, cls: 'sub' },
      { op: '', k: 'free', label: t('bd.flFree'), v: r.u.free, cls: 'sub' },
      ...(r.u.exempt > 0 ? [{ op: '', k: 'exempt', label: t('bd.exempt'), v: r.u.exempt, cls: 'sub' }] : []),
      { op: '', k: 'taxable', label: t('bd.taxableHu'), v: r.u.base, cls: 'sub' },
      { op: '−', k: 'ir', label: t('comp.ir'), v: p.ir, tax: p.ir },
      ...(Math.abs(p.fam) > .5 ? [{ op: '+', k: 'fam', label: t('comp.fam'), v: -p.fam, tax: p.fam }] : []),
      { op: '=', k: 'net', label: t('f.yourNetSalary'), v: r.net, cls: 'tot' },
    ];
    const L = [
      { op: '', k: 'gross', label: t('bd.gross'), v: r.G },
      { op: '+', k: 'er', label: t('comp.er'), v: p.er, tax: p.er, cls: 'sub' },
      { op: '=', k: 'cost', label: t('bd.cost'), v: r.cost, cls: 'tot' },
      { op: '', k: 'gross', label: t('bd.gross'), v: r.G },
      { op: '−', k: 'ee', label: t('comp.ee'), v: p.ee, tax: p.ee },
    ];
    if (r.u.exempt > 0) L.push({ op: '', k: 'exempt', label: t('bd.exempt'), v: r.u.exempt, cls: 'sub' });
    L.push(
      { op: '', k: 'taxable', label: t('bd.taxableHu'), v: r.u.base, cls: 'sub' },
      { op: '−', k: 'ir', label: t('comp.ir'), v: p.ir, tax: p.ir },
    );
    if (Math.abs(p.fam) > .5) L.push({ op: '+', k: 'fam', label: t('comp.fam'), v: -p.fam, tax: p.fam });
    L.push({ op: '=', k: 'net', label: t('bd.net'), v: r.net, cls: 'tot' });
    return L;
  }

  function zones(x) {
    const s = x.s, fl = s.regime === 'freelance', env = x.env(), months = x.months();
    const at = m => compute(m * months, s, env), probe = at(1).fam;
    // Where the family allowance is used up; a partner who already uses all of it leaves nothing to explain.
    const famEnd = probe.value > 0 && probe.roomWo < probe.value ? x.firstMonthly(m => at(m).fam.room >= probe.value) : null;
    const irStart = s.region !== 'mother' && (fl || s.region === 'u25') ? x.firstMonthly(m => at(m).parts.ir > 1) : null;
    const turnover = income => income / P.flIncome / months;
    const minIncome = turnover(P.flMin * 12);
    return [
      famEnd && { k: 'famEnd', kind: 'step', band: [famEnd, famEnd], args: [eur(probe.value / 12), fl] },
      irStart && !(famEnd > irStart) && (s.region === 'u25'
        ? { k: 'u25', kind: 'step', band: [irStart, irStart], args: [eur(P.u25), fl] }
        : { k: 'irStart', kind: 'step', band: [irStart, irStart], args: [eur(FL_FREE)] }),
      fl && famEnd > minIncome && { k: 'famTb', kind: 'step', band: [minIncome, minIncome], args: [eur(P.flMin)] },
      fl && { k: 'contrib', kind: 'step', band: [turnover(P.flMin * 12 + FL_FREE), turnover(P.flMin * 12 + FL_FREE)], args: [eur(P.flMin), eur((P.tb + P.szocho) * P.flMin)] },
      ...(fl ? P.hipa.bands.map(([top], i) => ({ k: 'hipa' + (i + 1), kind: 'cliff', band: [top / months, top / months], args: [eur(top), eur(hipaOf(top)), eur(hipaOf(top + 1))] })) : []),
    ];
  }

  // Social benefits a month on 1 January 2027, for the compare page and the map: see `social` in add_country.md.
  const SOCIAL = {
    minIncome: { name: 'foglalkoztatást helyettesítő támogatás (FHT)', single: 22800, couple: 22800, couple2: 22800, housing: 'none', housingSingle: null, from: '2026-01', src: ['https://kormanyhivatalok.hu/sites/default/files/2026-02/mennyi-is-2026-ban.pdf', 'https://njt.jog.gov.hu/jogszabaly/1993-3-00-00', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'] },
    unemployment: { name: 'álláskeresési járadék', rate: 60, base: 'gross', rateLater: null, laterFrom: null, min: null, max: 347000, atMedian: 347000, months: 3, needMonths: 12, needWithin: 36, from: '2027-01', src: ['https://kormanyhivatalok.hu/sites/default/files/2026-02/mennyi-is-2026-ban.pdf', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en', 'https://www.portfolio.hu/gazdasag/20261228/megjelent-a-szabaly-itt-van-minden-a-2027-es-minimalberrol-es-garantalt-berminimumrol-886013'] },
    child: { name: 'családi pótlék', one: 24400, two: 53200, tested: false, until: 20, from: '2027-01', src: ['https://kormanyhivatalok.hu/sites/default/files/2026-02/mennyi-is-2026-ban.pdf', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en', 'https://njt.jog.gov.hu/jogszabaly/2026-77-00-00'] },
    leave: { motherWeeks: 24, motherPay: 100, fatherWeeks: 2, fatherPay: 70, sharedWeeks: 84, sharedPay: 70, from: '2027-01', src: ['https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en', 'https://kormanyhivatalok.hu/sites/default/files/2026-02/mennyi-is-2026-ban.pdf', 'https://www.portfolio.hu/gazdasag/20261228/megjelent-a-szabaly-itt-van-minden-a-2027-es-minimalberrol-es-garantalt-berminimumrol-886013'], fatherReserved: 2 },
    sick: { pay: 67, waitDays: 0, employerWeeks: 3, maxWeeks: 55, from: '2027-01', src: ['https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en', 'https://kormanyhivatalok.hu/sites/default/files/2026-02/mennyi-is-2026-ban.pdf', 'https://www.portfolio.hu/gazdasag/20261228/megjelent-a-szabaly-itt-van-minden-a-2027-es-minimalberrol-es-garantalt-berminimumrol-886013'] },
    pension: { ageMen: 65, ageWomen: 65, floor: 88000, minFull: 120000, from: '2027-01', src: ['https://kormanyhivatalok.hu/sites/default/files/2026-02/mennyi-is-2026-ban.pdf', 'https://njt.jog.gov.hu/jogszabaly/1993-3-00-00', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en', 'https://njt.jog.gov.hu/jogszabaly/2026-78-00-00'] },
    health: { kind: 'insurance' },
    // No recent official source confirms these.
    unsure: [],
  };

  return {
    social: SOCIAL,
    P, SRC, REF_WAGES, POLITICIANS, ROW_DEFS, COMP_KEYS, COMP_COLORS, BASE_TIP,
    currency: 'HUF', nextStep: 40000,
    regions: REGIONS, sizes: WED, minRoles: MIN_ROLES, factors: [12], factorDigits: 0, vatStandard: 27,
    noBenefits: 'lowHelp',
    features: {},
    communes: false,
    local: null,
    state: { salary: 600000, factor: 12, minRole: 'pm', commune: '', region: 'none', local: 0, vatRate: 27, size: 'no' },
    urlFields: { exempt: ['region', 'str', REGIONS], wed: ['size', 'str', WED], role: ['minRole', 'str', MIN_ROLES] },
    minSalary: role => GOV[role],
    env: s => ({ partner: person(Math.max(0, Number(s.partnerGross) || 0)) }),
    compute,
    own: (p, plain, env) => ({ net: compute(p.lo, plain, env).net, allow: 0 }),
    segLabels: { fam: 'famLost' }, recvLabels: { fam: 'famReceived' },
    polNote: () => 'polNote.stat',
    polTipNote: p => 'polTipNote.' + (p.role || p.key),
    polSrc: p => t('src.pol.' + (p.role || p.key)),
    polNoteLink: 'govPay',
    refKeys: ['er', 'ee', 'ir', 'exempt', 'fam', 'freelance', 'vat', 'minister', 'notIncl'],
    tips, breakdown, zones,
    freelance: { kinds: ['atalany'], keepSizes: true, max: { atalany: FL_MAX }, src: { atalany: ['atalany', 'atalanyBook', 'hipa'] }, taxKeys: ['hipa'] },
    GAPS: ['next27', 'famSplit', 'partner', 'wed', 'flMin', 'flExpenses', 'hipa', 'flChamber', 'rounding', 'median', 'noSimulator', 'polTax', 'lowHelp', 'fullYear', 'minPay', 'mnb', 'pmOld', 'stateCap', 'notIncl'],
  };
};
