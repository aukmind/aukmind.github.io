// Slovak salary rules for income year 2026. Loaded by ../index.html?country=sk.
window.TAX_COUNTRY = ({ t, eur, eur2, num, pct, int, vr, esc, link, sources }) => {
  const INF = Infinity;
  const MIN_ROLES = ['mp', 'minister', 'pm'];
  const SIZES = ['spouse', 'me', 'none'];
  const FL_KINDS = ['pausal', 'dph', 'new'];

  const P = {
    zm: 284.13,
    cap: 16764 * 12,
    // Rates on the tax base, after the allowances.
    brackets: [[43983.32, .19], [60349.21, .25], [75010.32, .30], [INF, .35]],
    nczd: { full: 5966.73, upTo: 26083.13, k: 14661.11 },
    spouse: { full: 5455.30, k: 20116.40, upTo: 43983.32 },
    bonus: { u15: 1200, u18: 600, from: 27432, caps: [.29, .36, .43, .50, .57, .64] },
    ee: { soc: .094, hlth: .05 },
    er: { soc: .244, acc: .008, hlth: .11 },
    official: .10,
    // Self-employed (SZČO): both insurances are due on the profit before contributions ÷ 1.486.
    fl: {
      rate: .15, maxLow: 100000, share: .6, maxExp: 20000, vatFree: 50000, k: 1.486,
      soc: .3315, funds: [.18, .06, .0475, .044], socMin: 914.40 * 12, hlth: .16, hlthMin: 762 * 12,
      micro: 396.24 * 12, microFrom: 2876.90, fullFrom: 9144, newMonths: 6,
    },
  };
  const MIN_WAGE = 915;
  // Pomoc v hmotnej núdzi, monthly: amounts of 2026, living minimum since July 2026. Housing is for 1, 2, 3, 4 and 5+ people.
  const HELP = {
    basic: { single: [89.70, 170.60, 249.10], couple: [155.90, 233.20, 314.40] }, many: 5,
    job: 183.30, child: 25.10, housing: [100.60, 170.80, 216.70, 262.70, 308.40], counted: .75,
    living: { first: 295.22, second: 205.96, child: 134.80 },
  };

  // Monthly gross: minimum wage 2026, ŠÚ SR mean for 2025. No recent median was reachable.
  const REF_WAGES = [
    { key: 'min', m: MIN_WAGE, year: 2026, color: '--w-min' },
    { key: 'avg', m: 1620, year: 2025, color: '--w-avg' },
  ];

  // 2026: MPs keep their 2025 pay, the debt brake keeps ministers at the 2021 level, the President gets 4 × (3 × 1,620 − 5%).
  // Government allowances are 4.5 and 3.1 × the 2025 average wage.
  const ROLE = {
    pm: { m: 4590 + 746.87, allow: 7290 },
    minister: { m: 4590, allow: 5022 },
    mp: { m: 4115, allow: 3201 },
    president: { m: 18468, allow: 1327.76 },
  };
  const DOC_PAY = 'https://static.slov-lex.sk/static/SK/ZZ/1993/120/20260515.html';
  const MP_PAY = 'https://spravy.stvr.sk/spravy-po-minute/plat-poslancov-ostava-rovnaky-zarabaju-vyse-6800-eur/';
  const GOV_PAY = 'https://www.noviny.sk/slovensko/1183250-hnutie-slovensko-plat-prezidenta-pellegriniho-ma-stupnut-nad-20-tisic-eur';
  const ALLOW_PAY = 'https://www.teraz.sk/ekonomika/i-matovic-premierovi-stupne-plat-zo/772711-clanok.html';
  const POLITICIANS = [
    { kind: 'stat', key: 'pm', icon: '⭐', regime: 'pm', lo: ROLE.pm.m * 12, hi: ROLE.pm.m * 12, url: GOV_PAY },
    { kind: 'stat', key: 'minister', icon: '💼', regime: 'minister', lo: ROLE.minister.m * 12, hi: ROLE.minister.m * 12, url: ALLOW_PAY },
    { kind: 'stat', key: 'mp', icon: '🏛️', regime: 'mp', lo: ROLE.mp.m * 12, hi: ROLE.mp.m * 12, url: MP_PAY },
    { kind: 'gov', name: 'Peter Pellegrini', role: 'president', regime: 'president', lo: ROLE.president.m * 12, hi: ROLE.president.m * 12, url: DOC_PAY },
  ];

  const SRC = {
    rates: 'https://podpora.financnasprava.sk/081400-Sadzba-dane-z-pr%C3%ADjmov-fyzickej-osoby-za-rok-2026',
    payroll: 'https://www.forvismazars.com/sk/sk/postrehy/publikacie-a-podujatia/newslettre/payroll-alert-konsolidacia-2026-mzdove-dopady',
    odvody: 'https://www.podnikajte.sk/socialne-a-zdravotne-odvody/odvody-zamestnanca-zamestnavatela-od-2026',
    bonus: 'https://podpora.financnasprava.sk/549090-Da%C5%88ov%C3%BD-bonus-na-vy%C5%BEivovan%C3%A9-die%C5%A5a-v-roku-2026',
    official: 'https://podpora.financnasprava.sk/365340-Osobitn%C3%A1-sadzba-dane',
    wages: 'https://www.podnikajte.sk/zamestnanci-a-hr/priemerna-mesacna-mzda-2025-vyska-dosledky',
    vat: 'https://www.financnasprava.sk/sk/podnikatelia/dane/dan-z-pridanej-hodnoty',
    polPay: DOC_PAY,
    mpPay: MP_PAY,
    govAllow: ALLOW_PAY,
    brake: 'https://www.teraz.sk/ekonomika/uv-sr-z-dovodu-vysokeho-verejneho-d/660476-clanok.html',
    taxLaw: 'https://static.slov-lex.sk/static/SK/ZZ/2003/595/20260101.html',
    hlthLaw: 'https://static.slov-lex.sk/static/SK/ZZ/2004/580/20260101.html',
    flSoc: 'https://employment.gov.sk/sk/socialne-poistenie-dochodkovy-system/socialne-poistenie/najvyznamnejsie-zmeny-socialnom-poisteni/zmeny-od-1-jula-2026.html',
    flBoth: 'https://podnikajte.sk/socialne-a-zdravotne-odvody/odvody-szco-zivnostnikov-od-1-1-2026',
    helpLaw: 'https://static.slov-lex.sk/static/SK/ZZ/2013/417/20260101.html',
    helpSums: 'https://static.slov-lex.sk/pdf/SK/ZZ/2025/365/ZZ_2025_365_20260101.pdf',
    energy: 'https://static.slov-lex.sk/pdf/SK/ZZ/2025/353/ZZ_2025_353_20261201.pdf',
    flExp: 'https://www.podnikajte.sk/dan-z-prijmov/pausalne-vydavky-v-roku-2026',
  };

  const employee = G => {
    const soc = P.ee.soc * Math.min(G, P.cap), hlth = P.ee.hlth * G;
    return { G, soc, hlth, ins: soc + hlth, base: G - soc - hlth, own: G - soc - hlth };
  };
  // A steady year: last year's profit, which sets social insurance, equals this year's.
  const freelancer = (G, kind) => {
    const F = P.fl, exp = kind === 'dph' ? 0 : Math.min(F.share * G, F.maxExp), ref = (G - exp) / F.k;
    const socBase = kind === 'new' ? F.micro * F.newMonths / 12 : G <= F.microFrom ? 0 : G <= F.fullFrom ? F.micro : Math.min(Math.max(ref, F.socMin), P.cap);
    const hlthBase = Math.max(ref, F.hlthMin), soc = F.soc * socBase, hlth = F.hlth * hlthBase;
    return { G, kind, exp, ref, socBase, hlthBase, soc, hlth, ins: soc + hlth, base: Math.max(0, G - exp - soc - hlth), own: Math.max(0, G - soc - hlth), low: G <= F.maxLow };
  };
  const employerSide = G => {
    const soc = P.er.soc * Math.min(G, P.cap), acc = P.er.acc * G, hlth = P.er.hlth * G;
    return { soc, acc, hlth, er: soc + acc + hlth };
  };

  const rawTax = tb => {
    let lo = 0, tax = 0;
    for (const [hi, r] of P.brackets) { tax += r * Math.max(0, Math.min(tb, hi) - lo); lo = hi; }
    return tax;
  };
  const payerAllowance = base => base <= P.nczd.upTo ? P.nczd.full : Math.max(0, P.nczd.k - base / 3);
  const spouseAllowance = (base, inc) => Math.max(0, (base <= P.spouse.upTo ? P.spouse.full : P.spouse.k - base / 3) - inc);

  // Each child's bonus loses a tenth of the base above 1.5 average wages, then the total is capped at a share of the base.
  function childBonus(base, n15, n17) {
    const n = n15 + n17;
    if (!n || base <= 0) return 0;
    const cut = Math.max(0, base - P.bonus.from) / 10;
    const sum = n15 * Math.max(0, P.bonus.u15 - cut) + n17 * Math.max(0, P.bonus.u18 - cut);
    return Math.min(sum, P.bonus.caps[Math.min(n, 6) - 1] * base);
  }
  // One parent claims all the children, alone or with the other parent's base added (section 33(8)): the best of the three.
  function bestBonus(a, b, n15, n17) {
    return [['me', a], ['them', b], ['both', a + b]].map(([by, base]) => ({ by, base, v: childBonus(base, n15, n17) }))
      .reduce((x, y) => y.v > x.v + 1e-6 ? y : x);
  }

  function personTax(p, spouse) {
    const base = p.base;
    const payer = Math.min(base, payerAllowance(base));
    const sp = spouse ? Math.min(base - payer, spouseAllowance(base, spouse.own)) : 0;
    const tb = Math.max(0, base - payer - sp);
    return { G: p.G, base, payer, sp, tb, low: p.low, pre: p.low ? P.fl.rate * tb : rawTax(tb) };
  }

  function householdTax(mine, partner, n15, n17, size) {
    const me = personTax(mine, size === 'spouse' ? partner : null);
    const them = partner ? personTax(partner, size === 'me' ? mine : null) : null;
    const best = bestBonus(mine.base, partner ? partner.base : 0, n15, n17);
    return { me, them, pre: me.pre + (them ? them.pre : 0), by: best.by, bonus: best.v };
  }

  // Insurers round each fund's share down to the cent.
  const cents = (base, rates) => eur2(rates.reduce((sum, x) => sum + Math.floor(base / 12 * x * 100 + 1e-6), 0) / 100);

  const none = { G: 0, soc: 0, hlth: 0, ins: 0, base: 0, own: 0 };

  // Your share = the household with your pay minus the household without it.
  function incomeTaxes(u, s, env) {
    const couple = s.household === 'joint', pu = couple ? env.partner : null;
    const older = Math.min(s.under3 || 0, s.children), young = Math.max(0, s.children - older);
    const hh = householdTax(u, pu, young, older, s.size);
    const wo = pu ? householdTax(none, pu, young, older, s.size) : null;
    const ir = hh.pre - (wo ? wo.pre : 0);
    const kids = -(hh.bonus - (wo ? wo.bonus : 0));
    return { hh, wo, ir, kids };
  }

  // Monthly help for a household of employees whose pay is too low to live on.
  function socialHelp(people, tax, couple, kids) {
    const H = HELP, L = H.living, n = (couple ? 2 : 1) + kids;
    const need = H.basic[couple ? 'couple' : 'single'][kids >= H.many ? 2 : kids ? 1 : 0] + kids * H.child + H.housing[Math.min(n, 5) - 1];
    const jobs = H.job * people.filter(p => p.G / 12 > MIN_WAGE - .005).length;
    const living = L.first + (couple ? L.second : 0) + kids * L.child;
    const counted = H.counted * (people.reduce((a, p) => a + p.own, 0) - tax) / 12;
    return { need, jobs, living, counted, total: counted < living ? Math.max(0, need + jobs - counted) : 0 };
  }
  // What the household would get if nobody worked isn't counted as taken away by the job.
  function helpShare(u, s, env, tax) {
    if (!s.pa || s.regime !== 'employee') return { help: 0, det: null, without: 0 };
    const couple = s.household === 'joint', pu = couple && env.partner.G > 0 ? env.partner : null;
    const det = socialHelp(pu ? [u, pu] : [u], tax.hh.pre, couple, s.children);
    const without = pu ? socialHelp([pu], tax.wo.pre, couple, s.children).total : 0;
    return { help: 12 * (det.total - without), det, without };
  }

  function computeFreelance(G, s, env) {
    const u = freelancer(G, s.fl);
    u.m = G / 12;
    const tax = incomeTaxes(u, s, env), net = G - u.ins - tax.ir - tax.kids;
    const vatShare = s.vatRate / (100 + s.vatRate);
    return { G, cost: G, net, u, tax, vatShare, regime: 'freelance',
      parts: { er: 0, ee: 0, sf: u.soc, hf: u.hlth, ir: tax.ir, pol: 0, kids: tax.kids, help: 0, vat: s.vat ? Math.max(0, net) * vatShare : 0 } };
  }

  function compute(G, s, env) {
    if (s.regime === 'freelance') return computeFreelance(G, s, env);
    const u = employee(G);
    u.m = G / s.factor;
    const tax = incomeTaxes(u, s, env);
    const emp = employerSide(G);
    const min = s.regime === 'minister';
    const pol = min ? P.official * G : 0;
    Object.assign(tax, helpShare(u, s, env, tax));
    const net = G - u.ins - tax.ir - tax.kids - pol + tax.help;
    const vatShare = s.vatRate / (100 + s.vatRate);
    const vat = s.vat ? Math.max(0, net) * vatShare : 0;
    return { G, cost: G + emp.er, net, u, tax, emp, vatShare, regime: min ? 'minister' : undefined,
      parts: { er: emp.er, ee: u.ins, sf: 0, hf: 0, ir: tax.ir, pol, kids: tax.kids, help: -tax.help, vat } };
  }

  const COMP_KEYS = ['er', 'ee', 'sf', 'hf', 'ir', 'pol', 'kids', 'help', 'vat'];
  const COMP_COLORS = { er: 'var(--k-er)', ee: 'var(--k-ee)', sf: 'var(--k-ee)', hf: 'var(--k-er)', ir: 'var(--k-ir)', pol: 'var(--k-csg)', kids: 'var(--k-reg)', help: 'var(--k-pa)', vat: 'var(--k-vat)' };
  const ROW_DEFS = [
    { key: 'full', color: 'var(--c-full)', set: ['er', 'ee', 'sf', 'hf', 'ir', 'pol', 'kids', 'help', 'vat'], base: 'cost' },
    { key: 'work', color: 'var(--c-work)', set: ['er', 'ee', 'sf', 'hf', 'ir', 'pol', 'kids', 'help'], base: 'cost' },
    { key: 'employee', color: 'var(--c-emp)', set: ['ee', 'ir', 'pol', 'kids', 'help'], base: 'G' },
  ];
  const BASE_TIP = { cost: 'cost', G: 'gross' };

  function tips(x) {
    const s = x.s;
    const row = (label, v) => `<tr><td>${label}</td><td>${eur(v)}</td></tr>`;
    const tot = (label, v) => `<tr class="t"><td>${label}</td><td>${eur(v)}</td></tr>`;
    const capped = G => Math.min(G, P.cap);
    const bands = tb => {
      let lo = 0;
      return P.brackets.map(([hi, r]) => {
        const part = Math.max(0, Math.min(tb, hi) - lo); lo = hi;
        return part > 0 ? row(`${pct(r, 0)} × ${eur(part)}`, r * part) : '';
      }).join('');
    };
    const irTable = (p, label) => `${label ? `<tr><td colspan="2"><b>${label}</b></td></tr>` : ''}
      ${row(t('bd.taxable'), p.base)}
      ${row('− ' + t('bd.nczd'), -p.payer)}
      ${p.sp > 0 ? row('− ' + t('bd.spouse'), -p.sp) : ''}
      ${p.low ? row(`${pct(P.fl.rate, 0)} × ${eur(p.tb)}`, p.pre) : bands(p.tb)}
      ${tot(t('tip.irPre'), p.pre)}`;
    const ministerTips = {
      gross: r => `<h4>${t('bd.minGross')}</h4><p>${t('tip.minGross', eur(ROLE[s.minRole].allow * 12))}</p>${sources('polPay', 'mpPay', 'govAllow')}`,
      cost: () => `<h4>${t('bd.stateCost')}</h4><p>${t('tip.stateCost')}</p>`,
    };
    const tipBuilders = {
      ministerRules: () => `<h4>${t('ministerOn')}</h4><p>${t('tip.ministerRules')}</p>${sources('polPay', 'mpPay', 'brake', 'govAllow', 'official')}`,
      factor12: () => `<h4>${t('tip.monthsPaid', 12)}</h4><p>${t('tip.f12')}</p>`,
      joint: () => `<h4>${t('tip.jointH')}</h4><p>${t('tip.joint', eur(P.spouse.full))}</p>${sources('taxLaw', 'bonus')}`,
      size: () => `<h4>${t('employerSize')}</h4><p>${t('tip.size', eur(P.spouse.full), eur(P.spouse.upTo))}</p>${sources('taxLaw', 'payroll')}`,
      gross: r => `<h4>${t('bd.gross')}</h4><p>${r ? t('tip.grossCalc', eur2(r.u.m), s.factor, eur(r.G)) : ''} ${t('tip.gross')}</p>`,
      cost: r => {
        if (!r) return `<h4>${t('tip.costH')}</h4><p>${t('tip.costShort')}</p>`;
        return `<h4>${t('bd.cost')}</h4><table>${row(t('bd.gross'), r.G)}${row(t('comp.er'), r.parts.er)}${tot(t('tip.costH'), r.cost)}</table><p class="m">${t('tip.costM')}</p>`;
      },
      er: r => `<h4>${t('comp.er')}</h4><p>${t('tip.er', eur(P.cap / 12))}</p>${r ? `<table>
          ${row(`${t('bd.erSoc')} ${pct(P.er.soc, 1)} × ${eur(capped(r.G))}`, r.emp.soc)}
          ${row(`${t('bd.erAcc')} ${pct(P.er.acc, 1)} × ${eur(r.G)}`, r.emp.acc)}
          ${row(`${t('bd.erHlth')} ${pct(P.er.hlth, 0)} × ${eur(r.G)}`, r.emp.hlth)}
          ${tot(`${t('total')} ${pct(r.parts.er / r.G, 1)}`, r.parts.er)}</table>` : ''}${sources('odvody')}`,
      erSoc: () => `<h4>${t('bd.erSoc')}</h4><p>${t('tip.erSoc', eur(P.cap / 12))}</p>${sources('odvody')}`,
      erAcc: () => `<h4>${t('bd.erAcc')}</h4><p>${t('tip.erAcc')}</p>${sources('odvody')}`,
      erHlth: () => `<h4>${t('bd.erHlth')}</h4><p>${t('tip.erHlth')}</p>${sources('odvody')}`,
      ee: r => `<h4>${t('comp.ee')}</h4><p>${t('tip.ee', eur(P.cap / 12))}</p>${r ? `<table>
          ${row(`${t('bd.eeSoc')} ${pct(P.ee.soc, 1)} × ${eur(capped(r.G))}`, r.u.soc)}
          ${row(`${t('bd.eeHlth')} ${pct(P.ee.hlth, 0)} × ${eur(r.G)}`, r.u.hlth)}
          ${tot(t('youPay'), r.u.ins)}</table>` : ''}${sources('odvody')}`,
      eeSoc: () => `<h4>${t('bd.eeSoc')}</h4><p>${t('tip.eeSoc', eur(P.cap / 12))}</p>${sources('odvody')}`,
      eeHlth: () => `<h4>${t('bd.eeHlth')}</h4><p>${t('tip.eeHlth')}</p>${sources('payroll')}`,
      taxable: () => `<h4>${t('bd.taxable')}</h4><p>${t('tip.taxable')}</p>`,
      nczd: () => `<h4>${t('bd.nczd')}</h4><p>${t('tip.nczd', eur(P.nczd.full), eur(P.nczd.upTo), eur(P.spouse.upTo))}</p>${sources('taxLaw', 'payroll')}`,
      spouse: () => `<h4>${t('bd.spouse')}</h4><p>${t('tip.size', eur(P.spouse.full), eur(P.spouse.upTo))}</p>${sources('taxLaw', 'payroll')}`,
      ir: r => {
        if (!r) return `<h4>${t('comp.ir')}</h4><p>${t('tip.irShort')}</p>${sources('rates', 'payroll')}`;
        const h = r.tax.hh;
        return `<h4>${t('comp.ir')}</h4><p class="m">${t('tip.irM')}</p><table>
          ${irTable(h.me, h.them ? t('tip.irYou') : '')}
          ${h.them ? irTable(h.them, t('tip.irPartner')) : ''}
          ${h.them ? `${tot(t('tip.irHousehold'), h.pre)}${row('− ' + t('tip.irWithout'), -r.tax.wo.pre)}${tot(t('tip.irYours'), r.parts.ir)}` : ''}
          </table>${sources('rates', 'payroll')}`;
      },
      pol: r => `<h4>${t('comp.pol')}</h4><p>${t('tip.pol')}</p>${r && r.parts.pol ? `<table>${row(`${pct(P.official, 0)} × ${eur(r.G)}`, r.parts.pol)}</table>` : ''}${sources('official')}`,
      kids: r => {
        const h = r && r.tax.hh;
        return `<h4>${t('comp.kids')}</h4><p>${t('tip.kids', eur(P.bonus.u15 / 12), eur(P.bonus.u18 / 12), eur(P.bonus.from))}</p>${h && s.children ? `<table>
          ${row(t('tip.kidsBy.' + h.by), h.bonus)}
          ${h.them ? row('− ' + t('tip.kidsWithout'), -r.tax.wo.bonus) : ''}
          ${tot(t('tip.irYours'), -r.parts.kids)}</table>` : ''}${sources('bonus', 'taxLaw')}`;
      },
      paToggle: () => `<h4>${t('comp.help')}</h4><p>${t('tip.paToggle')}</p>${sources('helpLaw')}`,
      help: r => {
        const d = r && r.tax.det;
        return `<h4>${t('comp.help')}</h4><p>${t('tip.help', pct(HELP.counted, 0), eur(HELP.job))}</p>${d ? `<table>
          ${row(t('tip.helpNeed'), d.need)}${d.jobs ? row('+ ' + t('tip.helpJob'), d.jobs) : ''}${row('− ' + t('tip.helpCounted', pct(HELP.counted, 0)), -d.counted)}
          ${tot(t('tip.helpMonth'), d.total)}
          ${r.tax.without ? row('− ' + t('tip.helpWithout'), -r.tax.without) : ''}
          ${tot(t('tip.irYours'), -r.parts.help)}</table>${d.counted >= d.living && d.need + d.jobs > d.counted ? `<p class="m">${t('tip.helpOver', eur(d.living))}</p>` : ''}` : ''}<p class="m">${t('tip.helpM')}</p>${sources('helpLaw', 'helpSums')}`;
      },
      vat: r => `<h4>${t('tip.vatH')}</h4>
        <p>${t('tip.vat1', vr(s.vatRate) + '%', eur(100), eur(100 + s.vatRate, 2), eur(s.vatRate, 2))}</p>
        <p>${t('tip.vat2', vr(s.vatRate), vr(100 + s.vatRate), pct(x.vatShare(), 2))}</p>
        ${r ? `<p>${t('tip.vat3', eur(r.net), pct(x.vatShare(), 2), eur(r.parts.vat))}</p>` : ''}
        <p class="m">${t('tip.vatM')}</p>${sources('vat')}`,
      net: r => `<h4>${t('bd.net')}</h4><p>${t('tip.net', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('yourNetPay')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? t('tip.yoursCalc', eur(r.net - r.parts.vat), pct((r.net - r.parts.vat) / r.cost)) : ''}</p>`,
    };
    const F = P.fl;
    const freelanceTips = {
      cost: () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`,
      gross: () => `<h4>${t('f.basis.gross')}</h4><p>${t('f.basisTip.gross')}</p>`,
      exp: () => `<h4>${t('bd.exp')}</h4><p>${t('tip.exp', pct(F.share, 0), eur(F.maxExp), eur(F.maxExp / F.share))}</p>${sources('taxLaw', 'flExp')}`,
      sf: r => `<h4>${t('comp.sf')}</h4><p>${t(s.fl === 'new' ? 'tip.sfNew' : 'tip.sf', pct(F.soc, 2), cents(F.socMin, F.funds), cents(F.micro, F.funds), eur(F.fullFrom), eur(F.microFrom))}</p>${r ? `<table>
          ${row(t('tip.flProfit'), r.u.G - r.u.exp)}
          ${row(t('tip.flBase'), r.u.socBase)}
          ${tot(`${pct(F.soc, 2)} × ${eur(r.u.socBase)}`, r.parts.sf)}</table>` : ''}${sources('flSoc', 'flBoth')}`,
      hf: r => `<h4>${t('comp.hf')}</h4><p>${t('tip.hf', pct(F.hlth, 0), cents(F.hlthMin, [F.hlth]))}</p>${r ? `<table>
          ${row(t('tip.flProfit'), r.u.G - r.u.exp)}
          ${row(t('tip.flBase'), r.u.hlthBase)}
          ${tot(`${pct(F.hlth, 0)} × ${eur(r.u.hlthBase)}`, r.parts.hf)}</table>` : ''}${sources('hlthLaw', 'flBoth')}`,
      taxable: r => `<h4>${t('bd.flTaxable')}</h4><p>${t('tip.flTaxable')}</p>${r ? `<table>${row(t('f.basis.gross'), r.G)}${r.u.exp ? row('− ' + t('bd.exp'), -r.u.exp) : ''}${row('− ' + t('comp.sf'), -r.u.soc)}${row('− ' + t('comp.hf'), -r.u.hlth)}${tot(t('bd.flTaxable'), r.u.base)}</table>` : ''}${sources('taxLaw')}`,
      ir: r => r ? tipBuilders.ir(r).replace(t('tip.irM'), t('tip.flIr', pct(F.rate, 0), eur(F.maxLow))) : `<h4>${t('comp.ir')}</h4><p>${t('tip.flIr', pct(F.rate, 0), eur(F.maxLow))}</p>${sources('taxLaw')}`,
      net: r => `<h4>${t('f.yourNetSalary')}</h4><p>${t('tip.flNet', r ? t('tip.netCalc', eur(r.net), eur(r.net / 12)) : '')}</p>`,
      yours: r => `<h4>${s.vat ? t('tip.yoursH') : t('f.yourNetPay')}</h4><p>${s.vat ? t('tip.yoursVat') : t('tip.yoursNoVat')}${r ? ` <b>${eur(r.net - r.parts.vat)}</b> (${pct((r.net - r.parts.vat) / r.cost)})` : ''}</p>`,
    };
    return { tipBuilders, ministerTips, freelanceTips };
  }

  function breakdown(r, x) {
    const p = r.parts, min = r.regime === 'minister', me = r.tax.hh.me;
    const tail = L => {
      if (me.sp > 0) L.push({ op: '', k: 'spouse', label: t('bd.spouse'), v: me.sp, cls: 'sub' });
      L.push({ op: p.ir < 0 ? '+' : '−', k: 'ir', label: t('comp.ir'), v: Math.abs(p.ir), tax: p.ir });
      if (p.pol > .5) L.push({ op: '−', k: 'pol', label: t('comp.pol'), v: p.pol, tax: p.pol });
      if (Math.abs(p.kids) > .5) L.push({ op: p.kids < 0 ? '+' : '−', k: 'kids', label: t(p.kids < 0 ? 'kidsReceived' : 'kidsLost'), v: Math.abs(p.kids), tax: p.kids });
      if (Math.abs(p.help) > .5) L.push({ op: p.help < 0 ? '+' : '−', k: 'help', label: t(p.help < 0 ? 'helpReceived' : 'helpLost'), v: Math.abs(p.help), tax: p.help });
      L.push({ op: '=', k: 'net', label: t(r.regime === 'freelance' ? 'f.yourNetSalary' : 'bd.net'), v: r.net, cls: 'tot' });
      return L;
    };
    if (r.regime === 'freelance') return tail([
      { op: '', k: 'gross', label: t('f.basis.gross'), v: r.G },
      { op: '−', k: 'sf', label: t('comp.sf'), v: p.sf, tax: p.sf },
      { op: '−', k: 'hf', label: t('comp.hf'), v: p.hf, tax: p.hf },
      ...(r.u.exp ? [{ op: '', k: 'exp', label: t('bd.exp'), v: r.u.exp, cls: 'sub' }] : []),
      { op: '', k: 'taxable', label: t('bd.flTaxable'), v: me.base, cls: 'sub' },
      { op: '', k: 'nczd', label: t('bd.nczd'), v: me.payer, cls: 'sub' },
    ]);
    const L = tail([
      { op: '', k: 'gross', label: t(min ? 'bd.minGross' : 'bd.gross'), v: r.G },
      { op: '+', k: 'erSoc', label: t('bd.erSoc'), v: r.emp.soc, tax: r.emp.soc, cls: 'sub' },
      { op: '+', k: 'erAcc', label: t('bd.erAcc'), v: r.emp.acc, tax: r.emp.acc, cls: 'sub' },
      { op: '+', k: 'erHlth', label: t('bd.erHlth'), v: r.emp.hlth, tax: r.emp.hlth, cls: 'sub' },
      { op: '=', k: 'cost', label: t(min ? 'bd.stateCost' : 'bd.cost'), v: r.cost, cls: 'tot' },
      { op: '', k: 'gross', label: t(min ? 'bd.minGross' : 'bd.gross'), v: r.G },
      { op: '−', k: 'eeSoc', label: t('bd.eeSoc'), v: r.u.soc, tax: r.u.soc },
      { op: '−', k: 'eeHlth', label: t('bd.eeHlth'), v: r.u.hlth, tax: r.u.hlth },
      { op: '', k: 'taxable', label: t('bd.taxable'), v: me.base, cls: 'sub' },
      { op: '', k: 'nczd', label: t('bd.nczd'), v: me.payer, cls: 'sub' },
    ]);
    if (min) L.push({ op: '+', k: 'allow', label: t('bd.allow'), v: ROLE[x.s.minRole].allow * 12, cls: 'sub' });
    return L;
  }

  function zones(x) {
    const s = x.s, k = x.months(), F = P.fl, fl = s.regime === 'freelance', flat = fl && s.fl !== 'dph';
    const partner = s.household === 'joint' ? x.env().partner : null;
    const person = G => fl ? freelancer(G, s.fl) : employee(G);
    const solve = (test, lo, hi) => {
      for (let i = 0; i < 60; i++) { const mid = (lo + hi) / 2; if (test(mid)) hi = mid; else lo = mid; }
      return hi;
    };
    const LO = fl && s.fl !== 'new' ? F.fullFrom + 1 : 0, atBase = b => solve(G => person(G).base >= b, LO, 1e6);
    const at = (key, kind, y0, y1, ...args) => ({ k: key, kind, band: [y0 / k, y1 / k], args });
    const point = (key, kind, y, ...args) => at(key, kind, y, y, ...args);
    const claims = partner && s.size === 'spouse' && partner.own < P.spouse.full;

    const start = solve(G => personTax(person(G), claims ? partner : null).tb > 0, LO, 1e6);
    const older = Math.min(s.under3 || 0, s.children), young = s.children - older, pb = partner ? partner.base : 0;
    const bonus = b => bestBonus(b, pb, young, older).v, top = bonus(P.bonus.from), alone = bonus(0), last = bonus(1e6);
    const full = top > alone + 1 && solve(b => bonus(b) >= top - .01, 0, P.bonus.from);
    const gone = top > last + 1 && solve(b => bonus(b) <= last + .01, P.bonus.from, 1e5);
    // A freelancer above the 15% limit has a cliff there; brackets below that turnover don't apply.
    const maxTurnover = flat ? F.vatFree : INF, limit = fl ? F.maxLow : 0;
    const bracket = (key, i) => { const G = atBase(P.brackets[i][0]); return G > limit && G < maxTurnover && point(key, 'step', G, eur(P.brackets[i][0]), pct(P.brackets[i][1], 0), pct(P.brackets[i + 1][1], 0)); };
    const taper = [atBase(P.nczd.upTo), atBase(P.spouse.upTo)], spouse = [taper[1], atBase((P.spouse.k - (partner ? partner.own : 0)) * 3)];
    const joined = !fl && claims && spouse[1] > atBase(P.brackets[1][0]) - 12 * 50;
    const mine = partner && s.size === 'me' && partner.base < P.spouse.k * 3 ? spouseAllowance(partner.base, 0) : 0;
    const got = m => compute(m * k, s, x.env()).tax.det.total, helped = [];
    if (s.pa && !fl) {
      const W = MIN_WAGE, rise = got(W) - got(W - .01);
      const stretch = (key, from, to) => {
        if (got(from) < 1) return;
        const end = x.firstMonthly(m => got(m) <= 0, from, to) || to, drop = end < to ? got(end - .01) : 0;
        if (end > from + 20) helped.push({ k: key, kind: 'trap', band: [from, end], args: [pct(HELP.counted, 0), eur(got(from)), !!partner && partner.G > 0, end < to] });
        if (drop > 5) helped.push({ k: 'helpLimit', kind: 'cliff', band: [end, end], args: [eur(drop), pct(HELP.counted, 0), eur(compute(end * k, s, x.env()).tax.det.living)] });
      };
      stretch('helpLow', .01, W - .01);
      if (rise > 5) helped.push({ k: 'helpJob', kind: 'relief', band: [W, W], args: [eur(rise), eur(W), eur(HELP.job)] });
      stretch('help', W, 5000);
    }
    return [
      ...helped,
      mine > 0 && partner.base > payerAllowance(partner.base) && at('myAllowance', 'trap', 0, solve(G => person(G).own >= mine, 0, 1e6), eur(mine)),
      fl && s.fl !== 'new' && point('micro', 'cliff', F.microFrom, eur(F.microFrom), cents(F.micro, F.funds)),
      fl && s.fl !== 'new' && point('fullSoc', 'cliff', F.fullFrom, eur(F.fullFrom), cents(F.micro, F.funds), cents(F.socMin, F.funds)),
      full && flat && pb === 0 && point('bonusStart', 'relief', solve(G => person(G).base > 0, LO, 1e6), pct(P.bonus.caps[Math.min(s.children, 6) - 1], 0)),
      full && point('bonusFull', 'step', atBase(full), s.children, eur(top), pct(P.bonus.caps[Math.min(s.children, 6) - 1], 0), !!partner && pb > 0),
      point('taxStart', 'step', start, eur(P.nczd.full), !!claims, fl, pct(fl ? F.rate : P.brackets[0][1], 0)),
      flat && point('expCap', 'step', F.maxExp / F.share, eur(F.maxExp), pct(F.share, 0)),
      fl && at('minEnds', 'step', solve(G => person(G).ref >= F.hlthMin, 0, 1e6), solve(G => person(G).ref >= (s.fl === 'new' ? F.hlthMin : F.socMin), 0, 1e6), s.fl === 'new', pct(F.hlth, 0), pct(F.soc, 2)),
      gone && atBase(gone) < maxTurnover && at('bonusTaper', 'trap', atBase(P.bonus.from), atBase(gone), s.children, eur(P.bonus.from), last > 1),
      taper[1] < maxTurnover && at('taper', fl ? 'trap' : 'step', ...taper, eur(P.nczd.full), eur(P.nczd.upTo), eur(P.spouse.upTo), fl, !!claims),
      claims && spouse[1] < maxTurnover && at('spouseTaper', 'trap', ...spouse, eur(P.spouse.full), eur(P.spouse.upTo), fl, joined),
      fl && !flat && point('limit15', 'cliff', F.maxLow, eur(F.maxLow), pct(F.rate, 0), pct(P.brackets[0][1], 0), pct(P.brackets[3][1], 0)),
      !joined && bracket('r30', 1), bracket('r35', 2),
      !flat && point('cap', 'relief', fl ? P.cap * F.k : P.cap, eur(P.cap / 12), fl),
    ];
  }

  // Social benefits a month on 1 January 2027, for the compare page and the map: see `social` in add_country.md.
  const SOCIAL = {
    minIncome: { name: 'pomoc v hmotnej núdzi', single: 93.2, couple: 162, couple2: 294.5, housing: 'separate', housingSingle: 104.5, from: '2027-01', src: ['https://static.slov-lex.sk/pdf/SK/ZZ/2025/365/ZZ_2025_365_20260101.pdf', 'https://static.slov-lex.sk/static/SK/ZZ/2013/417/20260101.html', 'https://static.slov-lex.sk/pdf/SK/ZZ/2026/309/ZZ_2026_309_20270101.pdf'] },
    unemployment: { name: 'dávka v nezamestnanosti', rate: 50, base: 'gross', rateLater: 40, laterFrom: 4, min: null, max: 1620, atMedian: 810, months: 6, needMonths: 24, needWithin: 48, from: '2026-07', src: ['https://www.podnikajte.sk/socialne-a-zdravotne-odvody/davka-v-nezamestnanosti-od-1-7-2026', 'https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'] },
    child: { name: 'prídavok na dieťa', one: 60, two: 120, tested: false, until: 26, from: '2027-01', src: ['https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en', 'https://www.podnikajte.sk/socialne-a-zdravotne-odvody/rodinne-pridavky-2027-kolko-dostanu-rodicia-kto-ma-narok'] },
    leave: { motherWeeks: 34, motherPay: 75, fatherWeeks: 2, fatherPay: 75, sharedWeeks: 128, sharedPay: 41, from: '2027-01', src: ['https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en', 'https://www.employment.gov.sk/sk/rodina-socialna-pomoc/podpora-rodinam-detmi/penazna-pomoc/rodicovsky-prispevok/', 'https://www.podnikajte.sk/socialne-a-zdravotne-odvody/materske-v-roku-2026', 'https://www.podnikajte.sk/socialne-a-zdravotne-odvody/otcovske-v-roku-2027-narok-vyska', 'https://www.podnikajte.sk/socialne-a-zdravotne-odvody/davky-prispevky-pre-rodicov-2027-sumy-podmienky-naroku'], fatherReserved: 28 },
    sick: { pay: 52, waitDays: 0, employerWeeks: 2, maxWeeks: 52, from: '2026-01', src: ['https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en'] },
    pension: { ageMen: 63.5, ageWomen: 63.5, floor: 188.5, minFull: 503.4, from: '2027-01', src: ['https://employment-social-affairs.ec.europa.eu/policies-and-activities/moving-working-europe/eu-social-security-coordination/eu-mutual-information-system-social-protection-missoc_en', 'https://static.slov-lex.sk/pdf/SK/ZZ/2025/365/ZZ_2025_365_20260101.pdf', 'https://static.slov-lex.sk/static/SK/ZZ/2013/417/20260101.html', 'https://www.podnikajte.sk/osobne-financie/minimalny-dochodok-2027', 'https://static.slov-lex.sk/pdf/SK/ZZ/2026/309/ZZ_2026_309_20270101.pdf', 'https://www.startitup.sk/stat-zverejnil-nove-minimalne-dochodky-na-rok-2027-zisti-kolko-dostanes-po-30-ci-40-rokoch-prace/'] },
    health: { kind: 'insurance' },
    // No recent official source confirms these.
    unsure: [],
  };

  return {
    social: SOCIAL,
    GAPS: ['govPay', 'govAllow', 'pres', 'wages', 'spouse', 'flSteady', 'flVat', 'flSro', 'next', 'sick', 'help', 'helpSelf', 'energy', 'benOut', 'notIncl'],
    benefits: ['help'],
    P, HELP, SRC, REF_WAGES, POLITICIANS, ROW_DEFS, COMP_KEYS, COMP_COLORS, BASE_TIP,
    currency: 'EUR', nextStep: 100,
    regions: [], sizes: SIZES, minRoles: MIN_ROLES, factors: [12], factorDigits: 0, vatStandard: 23,
    features: { under3: true, pa: true },
    communes: false,
    local: null,
    state: { salary: 1800, factor: 12, minRole: 'minister', under3: 0, commune: '', region: '', local: 0, vatRate: 23, size: 'spouse', fl: 'pausal', pa: true },
    urlFields: { older: ['under3', 'num'], benefits: ['pa', 'bool'], spouse: ['size', 'str', SIZES], role: ['minRole', 'str', MIN_ROLES] },
    minSalary: role => ROLE[role].m * 12,
    env: s => ({ partner: employee(Math.max(0, Number(s.partnerGross) || 0)) }),
    compute,
    own: (p, plain, env) => ({ net: compute(p.lo, { ...plain, regime: 'minister' }, env).net, allow: ROLE[p.regime].allow * 12 }),
    segLabels: { kids: 'kidsLost', help: 'helpLost' }, recvLabels: { kids: 'kidsReceived', help: 'helpReceived' },
    polNote: p => 'polNote.' + p.regime,
    polTipNote: p => 'polTipNote.' + p.role,
    polSrc: p => t('src.pol.' + (p.role || p.key)),
    polNoteLink: 'polPay',
    refKeys: ['er', 'ee', 'ir', 'kids', 'help', 'vat', 'fl', 'minister', 'notIncl'],
    tips, breakdown, zones,
    freelance: {
      kinds: FL_KINDS, keepSizes: true, max: { pausal: P.fl.vatFree, new: P.fl.vatFree },
      src: { pausal: ['flBoth', 'flSoc', 'flExp', 'taxLaw'], dph: ['flBoth', 'flSoc', 'taxLaw'], new: ['flSoc', 'flBoth', 'flExp'] },
    },
  };
};
