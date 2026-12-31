// Loads the countries' salary modules side by side and works out their figures. Shared by the compare page and the map.
// `base` is the path to tax/; without `strings`, country texts (a role's name) come back as keys.
window.TaxEngine = ({ base, lang, num, pct, strings = true }) => {
  // France's list is 900 kB and its default town already has its rate in the module's own state.
  const HEAVY = ['fr'];
  const MIN_KEYS = ['minister', 'min', 'cabinet', 'sec', 'minOut', 'tech', 'dsec'];
  // A full minister where the country has one; otherwise the role its page opens with.
  const ministerRole = C => MIN_KEYS.find(k => (C.minRoles || []).includes(k)) || C.state.minRole;
  const loadScript = src => new Promise((ok, fail) => {
    const el = document.createElement('script');
    el.src = src; el.onload = ok; el.onerror = () => fail(new Error(src));
    document.head.appendChild(el);
  });

  // Country modules write to shared globals, so they load one at a time.
  const loaded = {};
  async function loadCountry(cc) {
    if (loaded[cc]) return loaded[cc];
    window.TAX_STRINGS = undefined; window.TAX_COUNTRY = undefined; window.COMMUNES = undefined;
    if (strings) await loadScript(`${base}${cc}/salary.strings.js`);
    const dict = { ...window.TAX_COMMON, ...window.TAX_STRINGS };
    await loadScript(`${base}${cc}/salary.js`);
    const factory = window.TAX_COUNTRY;
    const tc = (key, ...args) => { const e = dict[key]; if (!e) return key; const v = e[lang.value] ?? e.en; return typeof v === 'function' ? v(...args) : v; };
    const id = x => x;
    const C = factory({ t: tc, eur: v => String(Math.round(v)), eur2: String, num, pct, int: String, vr: String, esc: id, link: id, sources: () => '' });
    let communes = null;
    // Only the default town's rate is used, so countries without one skip the list.
    if (C.communes !== false && C.state.commune && !HEAVY.includes(cc)) {
      try { await loadScript(`${base}${cc}/communes.js`); communes = C.parseCommunes(window.COMMUNES || []); } catch (e) { communes = null; }
    }
    const addStrings = async () => {
      window.TAX_STRINGS = undefined;
      await loadScript(`${base}${cc}/salary.strings.js`);
      Object.assign(dict, window.TAX_STRINGS);
    };
    return (loaded[cc] = { cc, C, t: tc, communes, addStrings, cur: C.currency || 'EUR', step: C.nextStep || 100 });
  }

  // The country page's own starting point, with this page's household on top. `place` picks another town or region.
  function stateFor(L, o, place = {}) {
    const C = L.C;
    const s = { period: 'year', basis: 'gross', regime: 'employee', household: o.household, partnerGross: 0, children: o.kids, vat: true,
      show: { full: true, work: true, employee: true, power: true }, lines: 'both', ...C.state, ...place };
    s.household = o.household === 'single' ? 'single' : 'joint'; s.children = o.kids;
    // The second income is the country's own middle salary.
    const ref = k => (C.REF_WAGES || []).find(w => w.key === k), mid = ref('med') || ref('avg') || ref('min');
    s.partnerGross = o.household === 'two' && mid ? mid.m * s.factor : 0;
    if (C.features && C.features.pa) s.pa = s.pa && o.ben;
    if (o.status === 'freelance') { s.regime = 'freelance'; s.fl = C.freelance.kinds[0]; s.factor = 12; }
    if (C.features && C.features.under3 && s.under3 > s.children) s.under3 = s.children;
    const c = L.communes && L.communes.find(x => x.id === s.commune);
    if (c) { s.local = c.rate; s.region = c.region; }
    if (typeof C.vatStandard === 'function') s.vatRate = C.vatStandard(s.region);
    else if (C.vatStandard != null) s.vatRate = C.vatStandard;
    return s;
  }

  const sumSet = (r, set) => set.reduce((tot, k) => tot + (r.parts[k] || 0), 0);
  const powerOf = r => r.cost > 0 ? (r.net - (r.parts.vat || 0)) / r.cost : 0;
  function measure(L, s, env, G, scope) {
    const C = L.C, r = C.compute(G, s, env);
    const b = C.compute(G + L.step * 12, s, env);
    const def = C.ROW_DEFS.find(d => d.key === scope) || C.ROW_DEFS[0];
    const base = r[def.base], dBase = b[def.base] - base;
    return {
      r, avg: base > 0 ? sumSet(r, def.set) / base : 0,
      next: dBase > 0 ? (sumSet(b, def.set) - sumSet(r, def.set)) / dBase : 0,
      power: powerOf(r),
    };
  }
  const benOf = (L, r) => (L.C.benefits || []).reduce((a, k) => a - (r.parts[k] || 0), 0);
  // Gross that gives `amount` net or cost, by bisection around a guessed gross/amount ratio.
  function grossFor(L, s, env, amount, basis, ratio = 1) {
    if (basis === 'gross' || amount <= 0) return amount;
    const f = G => L.C.compute(G, s, env)[basis];
    let lo = amount * ratio * 0.97, hi = amount * ratio * 1.03;
    for (let k = 0; k < 40 && f(lo) > amount; k++) lo /= 1.5;
    for (let k = 0; k < 40 && f(hi) < amount; k++) hi *= 1.5;
    for (let k = 0; k < 50 && hi - lo > amount * 2e-6; k++) { const mid = (lo + hi) / 2; if (f(mid) < amount) lo = mid; else hi = mid; }
    return hi;
  }

  // A minister against the median worker, each under their own rules, in local money a year.
  function ministerGap(L, st, env) {
    const C = L.C, role = ministerRole(C), spend = r => r.net - (r.parts.vat || 0);
    const minG = C.minSalary ? C.minSalary(role) : 0;
    const ref = (C.REF_WAGES || []).find(w => w.key === 'med') || (C.REF_WAGES || []).find(w => w.key === 'avg');
    if (!(minG > 0) || !ref) return null;
    const medG = ref.m * st.factor, rMed = C.compute(medG, st, env);
    const sm = { ...st, regime: 'minister', period: 'year', salary: minG, minRole: role };
    const rMin = C.compute(minG, sm, C.env(sm));
    // What an employer pays for an ordinary employee to take home the minister's net.
    const empCost = C.compute(grossFor(L, st, env, rMin.net, 'net'), st, env).cost;
    const medSpend = spend(rMed), minSpend = spend(rMin);
    if (!(medSpend > 0)) return null;
    return { role, usedAvg: ref.key === 'avg', medG, minG, medSpend, minSpend, grossX: minG / medG, spendX: minSpend / medSpend,
      minNet: rMin.net, minCost: rMin.cost, empCost, taxGap: rMin.cost > 0 ? empCost / rMin.cost - 1 : 0 };
  }

  return { loadScript, loadCountry, stateFor, sumSet, measure, benOf, grossFor, ministerRole, ministerGap };
};
