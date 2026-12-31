// The map page: what to show, for which places, and the figures behind each colour. Drawing is in draw.js.
const { lang, LANGS, t, has, setCurrency, money, num, pct, setLang, ready } = TaxI18n.create(TAX_STRINGS);
setCurrency('EUR');
const ALL = TaxI18n.COUNTRIES, FLAGS = TaxI18n.FLAGS, COMMON = window.TAX_COMMON;
const E = TaxEngine({ base: '../../', lang, num, pct, strings: false });
const nameOf = cc => { const e = COMMON['country.' + cc]; return e[lang.value] || e.en; };
const ref = k => L => (L.C.REF_WAGES || []).find(w => w.key === k);

const METRICS = { pay: ['net', 'real', 'wedge', 'next', 'cost', 'gross'], inh: ['inh', 'keep'], help: ['minIncome', 'unemployment', 'child', 'leave', 'sick', 'pension'], min: ['spendX', 'grossX', 'taxGap'], vat: ['vat'] };
// 1: more is good for you, -1: more is bad, 0: neither.
const GOOD = { net: 1, real: 1, wedge: -1, next: -1, cost: -1, gross: 1, inh: -1, keep: 1, minIncome: 0, unemployment: 0, child: 0, leave: 0, sick: 0, pension: 0, spendX: -1, grossX: -1, taxGap: -1, vat: -1 };
const BOTH_UNITS = ['net', 'real', 'inh', 'keep', 'minIncome', 'unemployment', 'child', 'pension'];
const ZONE = {
  europe: ['be', 'fr', 'lu', 'pt', 'es', 'ie', 'gb', 'ch', 'dk', 'nl', 'it', 'de', 'fi', 'se', 'pl', 'cz', 'hu', 'at', 'gr', 'sk', 'si', 'hr', 'ro', 'bg', 'ee', 'lv', 'lt', 'cy', 'mt', 'ad', 'ua', 'li', 'no', 'is', 'mc'],
  americas: ['us', 'ca', 'mx', 'br'],
  asia: ['jp', 'kr', 'cn', 'hk', 'in', 'th', 'sg', 'au', 'nz', 'ge', 'ae', 'qa', 'sa'],
  world: ALL,
};
const zoneOf = cc => ['europe', 'americas', 'asia'].find(z => ZONE[z].includes(cc)) || 'europe';

// How a region is chosen in the salary module: its own switch, or a typical town (the capital) where rates are local.
const region = r => ({ region: r }), town = (id, r) => ({ commune: id, region: r }), code = r => ({ commune: r, region: r });
const TOWNS = {
  be: { vl: 'Antwerpen', wal: 'Namur', bru: 'Brussel' },
  ch: { AG: 'Aarau', AI: 'Appenzell', AR: 'Herisau', BE: 'Bern', BL: 'Liestal', BS: 'Basel', FR: 'Fribourg', GE: 'Genève', GL: 'Glarus', GR: 'Chur', JU: 'Delémont', LU: 'Luzern', NE: 'Neuchâtel', NW: 'Stans', OW: 'Sarnen', SG: 'St. Gallen', SH: 'Schaffhausen', SO: 'Solothurn', SZ: 'Schwyz', TG: 'Frauenfeld', TI: 'Bellinzona', UR: 'Altdorf (UR)', VD: 'Lausanne', VS: 'Sion', ZG: 'Zug', ZH: 'Zürich' },
  it: { pie: 'Torino|TO', vda: 'Aosta|AO', lom: 'Milano|MI', bz: 'Bolzano/Bozen|BZ', tn: 'Trento|TN', ven: 'Venezia|VE', fvg: 'Trieste|TS', lig: 'Genova|GE', emr: 'Bologna|BO', tos: 'Firenze|FI', umb: 'Perugia|PG', mar: 'Ancona|AN', laz: 'Roma|RM', abr: "L'Aquila|AQ", mol: 'Campobasso|CB', cam: 'Napoli|NA', pug: 'Bari|BA', bas: 'Potenza|PZ', cal: 'Catanzaro|CZ', sic: 'Palermo|PA', sar: 'Cagliari|CA' },
  pt: { cont: 'Lisboa|Lisboa', mad: 'Funchal|Madeira', acor: 'Ponta Delgada|São Miguel' },
};
const PAY_PLACE = { be: r => town(TOWNS.be[r], r), ch: r => town(TOWNS.ch[r], r), it: r => town(TOWNS.it[r], r), pt: r => town(TOWNS.pt[r], r), es: region, gb: region, at: region, au: region, us: code, ca: code };
// Same for inheritance: the state key that holds the region, and what a place without its own tax is called.
const INH_KEY = { be: 'region', es: 'region', ch: 'canton', us: 'st', ca: 'prov', br: 'st' };
// Regions with a tax system of their own that no module covers.
const OWN_RULES = ['es-pv', 'es-nav', 'es-cm'];

// Everyone inherits money: no home, business, pension or earlier gift, and one heir.
const PLAIN = { home: 0, realEstate: 0, property: 0, movables: 0, gains: 0, rrsp: 0, sup: 0, gifts: 0, bigItems: false, kids: 1, sibs: 1, heirs: 1, what: 'money', kind: 'cash' };
const HEIRS = { child: ['child', 'lineal', 'kids'], partner: ['partner', 'spouse'], sibling: ['sibling', 'siblings', 'other'], other: ['other'] };

const COLORS = {
  light: { scale: ['#3fa08d', '#7cc3b3', '#bfe0d7', '#efe9da', '#f6cfae', '#ee9f7c', '#dd6f52'], plain: ['#dbe5fb', '#bccdf3', '#9db5ea', '#7e9ce0', '#6383d3'] },
  dark: { scale: ['#1f7f6e', '#2b6459', '#33504d', '#434856', '#664a3e', '#8a4b36', '#ad482e'], plain: ['#2e3d5f', '#31497d', '#3957a0', '#4467c0', '#567ad4'] },
};
const cssVar = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
const isDark = () => document.documentElement.dataset.theme === 'dark' || (document.documentElement.dataset.theme !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches);

const app = Vue.createApp({
  setup() {
    let map = null;
    const { reactive, ref: vref, computed, watch, watchEffect, onMounted, nextTick, markRaw } = Vue;
    const q = new URLSearchParams(location.search);
    const pickQ = (k, allowed, d) => allowed.includes(q.get(k)) ? q.get(k) : d;
    const numQ = (k, d) => q.get(k) && Number.isFinite(+q.get(k)) ? Math.max(0, +q.get(k)) : d;
    const nice = v => { if (!(v > 0)) return v; const p = 10 ** (Math.floor(Math.log10(v)) - 1); return Math.round(v / p) * p; };
    const defAmount = per => nice(money.toShown(per === 'month' ? 8000 : 100000)), defShare = () => nice(money.toShown(500000));
    const splitCcs = topic => topic === 'help' ? [] : Object.keys(topic === 'inh' ? INH_KEY : PAY_PLACE);
    const topic0 = pickQ('topic', Object.keys(METRICS), 'pay'), per0 = pickQ('per', ['year', 'month'], 'year');
    const sel = vref(ALL.includes((q.get('sel') || '').split('-')[0]) ? q.get('sel') : '');
    // A country without a zone, as the country pages link here, opens on the zone around it.
    const homeZone = sel.value ? zoneOf(sel.value.split('-')[0]) : 'europe';
    const s = reactive({
      topic: topic0, metric: pickQ('show', METRICS[topic0], METRICS[topic0][0]), unit: pickQ('unit', ['amt', 'pct'], ''),
      zone: pickQ('zone', [...Object.keys(ZONE), ...splitCcs(topic0)], homeZone), regions: pickQ('regions', ['0', '1'], ''),
      status: pickQ('status', ['employee', 'freelance'], 'employee'), pay: pickQ('pay', ['amt', 'min', 'med', 'avg'], 'amt'), who: pickQ('who', ['single', 'couple', 'couple2'], 'single'), young: pickQ('young', ['one', 'two'], 'two'),
      basis: pickQ('basis', ['cost', 'gross'], 'cost'), per: per0, amount: numQ('amount', defAmount(per0)), share: numQ('share', defShare()),
      home: pickQ('household', ['single', 'one', 'two'], 'single'), kids: Math.min(6, numQ('kids', 0)), ben: q.get('benefits') !== '0',
      heir: pickQ('heir', Object.keys(HEIRS), 'child'), vs: pickQ('vs', ALL, 'us'),
    });
    if (!s.unit) s.unit = s.topic === 'inh' ? 'pct' : 'amt';
    const fl = computed(() => s.topic === 'pay' && s.status === 'freelance');
    const refKey = computed(() => s.topic === 'pay' && !fl.value && s.pay !== 'amt' ? s.pay : '');
    const metrics = computed(() => METRICS[s.topic].filter(k => s.topic !== 'pay' || refKey.value || (k !== 'cost' && k !== 'gross') || (!fl.value && k !== s.basis)));
    const metric = computed(() => metrics.value.includes(s.metric) ? s.metric : metrics.value[0]);
    const home = computed(() => s.home);
    // Benefits are always shown per month: many stop before a year is over.
    const period = computed(() => s.topic === 'help' ? 'month' : s.per);
    const kids = computed(() => Math.min(6, Math.max(0, Math.round(Number(s.kids) || 0))));
    const hasUnits = computed(() => BOTH_UNITS.includes(metric.value));
    const oneCountry = computed(() => !ZONE[s.zone]);
    const lastZone = vref(oneCountry.value ? zoneOf(s.zone) : homeZone);
    const regionsFor = cc => splitCcs(s.topic).includes(cc);
    // A minister's pay is national, so that topic isn't split.
    const canSplit = computed(() => s.topic !== 'min' && s.topic !== 'help' && !oneCountry.value);
    const splitAll = computed(() => canSplit.value && (s.regions ? s.regions === '1' : s.topic === 'inh'));
    const isSplit = cc => regionsFor(cc) && s.topic !== 'min' && (cc === s.zone || splitAll.value);
    const byName = list => list.map(cc => ({ cc, name: nameOf(cc) })).sort((a, b) => a.name.localeCompare(b.name, lang.value));
    const allCountries = computed(() => byName(ALL)), splittable = computed(() => s.topic === 'min' ? [] : byName(splitCcs(s.topic)));

    function setTopic(k) {
      s.topic = k; s.metric = METRICS[k][0]; s.unit = k === 'inh' ? 'pct' : 'amt';
      if (oneCountry.value && (k === 'min' || !regionsFor(s.zone))) s.zone = lastZone.value;
      sel.value = '';
    }
    function setZone(z) {
      if (ZONE[s.zone]) lastZone.value = ZONE[z] || s.zone === 'world' || ZONE[s.zone].includes(z) ? s.zone : zoneOf(z);
      else if (!ZONE[z]) lastZone.value = zoneOf(z);
      sel.value = '';
      if (s.zone === z) map && map.show(z, true); else s.zone = z;
    }
    function setPer(p) { if (p !== s.per) { s.amount = Math.round(s.amount * (p === 'year' ? 12 : 1 / 12) * 100) / 100; s.per = p; } }
    watch(money.shown, (now, old) => {
      const f = TaxI18n.fx(1, old || 'EUR', now || 'EUR');
      if (f) { s.amount = nice(s.amount * f); s.share = nice(s.share * f); }
    });

    watchEffect(() => {
      const out = new URLSearchParams(), cur = new URLSearchParams(location.search);
      for (const k of ['lang', 'currency']) if (cur.get(k)) out.set(k, cur.get(k));
      const add = (k, v, d) => { if (v !== d && v !== '') out.set(k, v); };
      add('topic', s.topic, 'pay'); add('show', metric.value, metrics.value[0]); add('zone', s.zone, 'europe'); add('regions', s.regions, '');
      if (hasUnits.value) add('unit', s.unit, s.topic === 'inh' ? 'pct' : 'amt');
      if (s.topic === 'pay') { add('status', s.status, 'employee'); add('pay', s.pay, 'amt'); add('basis', s.basis, 'cost'); add('amount', s.amount, defAmount(s.per)); add('benefits', s.ben ? '1' : '0', '1'); }
      if (s.topic === 'inh') { add('heir', s.heir, 'child'); add('share', s.share, defShare()); } else if (s.topic === 'help') { if (metric.value === 'minIncome') add('who', s.who, 'single'); if (metric.value === 'child') add('young', s.young, 'two'); }
      else if (s.topic !== 'vat') { add('per', s.per, 'year'); add('household', s.home, 'single'); add('kids', kids.value, 0); }
      add('vs', s.vs, 'us'); add('sel', sel.value, '');
      document.title = t('title') + ' 🌍';
      try { history.replaceState(null, '', location.pathname + (out.toString() ? '?' + out : '') + location.hash); } catch (e) {}
    });

    // Modules load one at a time (they share globals), but the browser fetches them all at once.
    const got = reactive({ sal: {}, inh: {} }), failed = vref([]), roles = vref(0);
    const kind = computed(() => s.topic === 'inh' ? 'inh' : 'sal');
    const needed = computed(() => [...new Set([...(oneCountry.value ? [s.zone] : ZONE[s.zone]), s.vs, ...ALL])]);
    const loadedN = computed(() => needed.value.filter(cc => got[kind.value][cc] || failed.value.includes(cc)).length);
    const asked = new Set();
    let queue = Promise.resolve();
    const later = f => (queue = queue.then(f, f));
    async function loadInh(cc) {
      window.TAX_INHERIT = undefined;
      await E.loadScript(`../../${cc}/inheritance.js`);
      const C = window.TAX_INHERIT({ t: k => k, eur: String, pct: String });
      return { cc, C, cur: C.currency || 'EUR' };
    }
    // Countries reach the map in small groups: one redraw each would keep a phone busy for seconds.
    let waiting = [], last = 0;
    function arrive(k, cc, L) {
      waiting.push([k, cc, L]);
      const all = [...asked].filter(x => x.startsWith(k)).length, done = Object.keys(got[k]).length + waiting.length + failed.value.length;
      if (done < all && performance.now() - last < 350) return;
      for (const [a, b, c] of waiting) got[a][b] = markRaw(c);
      waiting = []; last = performance.now();
      return new Promise(ok => setTimeout(ok));
    }
    watch([needed, kind], () => {
      const k = kind.value;
      for (const cc of needed.value) {
        if (asked.has(k + cc)) continue;
        asked.add(k + cc);
        const l = document.createElement('link');
        l.rel = 'preload'; l.as = 'script'; l.href = `../../${cc}/${k === 'inh' ? 'inheritance' : 'salary'}.js`;
        document.head.appendChild(l);
        later(() => (k === 'inh' ? loadInh(cc) : E.loadCountry(cc)).then(L => arrive(k, cc, L), () => { failed.value = [...failed.value, cc]; }));
      }
    }, { immediate: true });

    // Figures. Everything below is in euros per chosen period; `cache` holds what a place gave for the current settings.
    const perF = computed(() => s.per === 'month' ? 12 : 1);
    const cache = new Map();
    const settings = computed(() => JSON.stringify(s.topic === 'inh' ? ['inh', s.share, s.heir, money.shown.value]
      : [s.topic, s.status, s.pay, s.who, s.young, s.basis, s.per, s.amount, home.value, kids.value, s.ben, money.shown.value]));
    watch(settings, () => { if (cache.size > 4000) cache.clear(); });

    function payFigures(L, place) {
      const C = L.C;
      if (fl.value && !C.freelance) return { missing: 'other' };
      const st = E.stateFor(L, { household: home.value, kids: kids.value, ben: s.ben, status: fl.value ? 'freelance' : 'employee' }, place), env = C.env(st);
      let G;
      if (refKey.value) { const w = ref(refKey.value)(L); if (!w) return { missing: refKey.value }; G = w.m * st.factor; }
      else G = E.grossFor(L, st, env, TaxI18n.fx(money.fromShown(Number(s.amount) || 0) * perF.value, 'EUR', L.cur), fl.value ? 'gross' : s.basis, .8);
      if (!(G > 0)) return { missing: 'other' };
      const m = E.measure(L, st, env, G, 'work'), r = m.r, e = v => TaxI18n.fx(v, L.cur, 'EUR') / perF.value;
      return { cost: e(r.cost), gross: e(G), net: e(r.net), real: e(r.net - (r.parts.vat || 0)), ben: e(E.benOf(L, r)), wedge: m.avg, next: m.next, local: G, st };
    }
    // The same figures as the benefits section of the compare page.
    function helpFigures(L) {
      const d = L.C.social, e = v => v == null ? null : TaxI18n.fx(v, L.cur, 'EUR');
      const w = ref('med')(L) || ref('avg')(L), wage = w ? w.m * L.C.state.factor / 12 : 0;
      const at = { minIncome: s.who, unemployment: 'atMedian', child: s.young, pension: 'floor' }, out = { d };
      for (const k in at) { const v = d[k][at[k]]; out[k] = e(v); out[k + 'Pct'] = v == null || !wage ? null : v / wage; out[k + 'At'] = at[k]; }
      out.leave = (d.leave.motherWeeks || 0) + (d.leave.fatherWeeks || 0) + (d.leave.sharedWeeks || 0);
      out.sick = d.sick.pay == null ? null : d.sick.pay / 100;
      return out;
    }
    function minFigures(L) {
      const st = E.stateFor(L, { household: home.value, kids: kids.value, ben: true, status: 'employee' }), m = E.ministerGap(L, st, L.C.env(st));
      if (!m) return { missing: 'other' };
      const e = v => TaxI18n.fx(v, L.cur, 'EUR') / perF.value;
      return { ...m, minG: e(m.minG), medG: e(m.medG), minSpend: e(m.minSpend), medSpend: e(m.medSpend), st };
    }
    function vatFigures(L, place) {
      const st = E.stateFor(L, { household: 'single', kids: 0, ben: true, status: 'employee' }, place);
      return { vat: (Number(st.vatRate) || 0) / 100, st };
    }
    function inhFigures(I, reg) {
      const C = I.C, rels = (C.fields.find(f => f.key === 'rel') || {}).options, st = { ...C.state };
      for (const k in PLAIN) if (k in st) st[k] = PLAIN[k];
      if (rels) { const rel = HEIRS[s.heir].find(r => rels.includes(r)); if (!rel) return { missing: 'heir' }; st.rel = rel; }
      // Brazil's tax ignores the family tie, except a few states' higher rate for siblings and strangers.
      if ('side' in st) st.side = s.heir === 'sibling' || s.heir === 'other';
      const key = INH_KEY[I.cc];
      if (key && reg) { const list = (C.fields.find(f => f.key === key) || {}).options || []; st[key] = list.includes(reg) ? reg : 'none'; }
      const share = money.fromShown(Number(s.share) || 0);
      st.share = TaxI18n.fx(share, 'EUR', I.cur);
      const r = C.compute(st), rate = st.share > 0 ? r.tax / st.share : 0;
      return { share, tax: share * rate, keep: share * (1 - rate), inh: rate, st };
    }
    function figures(cc, reg) {
      const L = got[kind.value][cc];
      if (!L) return null;
      const key = `${cc}|${reg}|${settings.value}`;
      if (cache.has(key)) return cache.get(key);
      const place = reg && PAY_PLACE[cc] ? PAY_PLACE[cc](reg) : {};
      let f;
      try { f = s.topic === 'inh' ? inhFigures(L, reg) : s.topic === 'pay' ? payFigures(L, place) : s.topic === 'help' ? helpFigures(L) : s.topic === 'min' ? minFigures(L) : vatFigures(L, place); }
      catch (e) { console.error(cc, reg, e); f = { missing: 'other' }; }
      cache.set(key, f);
      return f;
    }

    // `x` is already in the display currency.
    const formats = new Map();
    const formatOf = o => {
      const key = lang.value + money.cur() + JSON.stringify(o);
      if (!formats.has(key)) formats.set(key, new Intl.NumberFormat(lang.value === 'nl' ? 'nl-BE' : lang.value === 'en' ? 'en-GB' : 'fr-BE', { style: 'currency', currency: money.cur(), currencyDisplay: 'narrowSymbol', ...o }));
      return formats.get(key);
    };
    const cash = (x, o = { maximumFractionDigits: 0 }) => formatOf(o).formatToParts(Number(x) || 0).map(p => p.type === 'currency' ? TaxI18n.SIGNS[money.cur()] || p.value : p.value).join('');
    // Money on the map is short (53 k €), and exact in the tables.
    const short = (v, d = 0) => {
      const x = money.toShown(v), a = Math.abs(x);
      const o = a >= 1e6 ? { notation: 'compact', maximumFractionDigits: 1 + d } : a >= 1e4 ? { notation: 'compact', maximumFractionDigits: d } : { maximumFractionDigits: 0 };
      return cash(x, o);
    };
    const full = v => cash(money.toShown(v));
    // A small tax isn't no tax: under 1% keeps a decimal.
    const p0 = v => pct(v, v > .0005 && v < .0095 ? 1 : 0), p1 = v => pct(v, 1), times = v => `${num(v, 1)}×`, signed = v => (Math.round(v * 100) > 0 ? '+' : '') + pct(Math.round(v * 100) / 100 || 0, 0);
    // "50 – 54 k €", not "50 k € – 54 k €": what both ends share is written once.
    const range = (a, b) => {
      const tail = x => (x.match(/[^\d]*$/) || [''])[0], head = x => (x.match(/^[^\d-]*/) || [''])[0];
      if (tail(a) && tail(a) === tail(b)) a = a.slice(0, -tail(a).length);
      if (head(a) && head(a) === head(b)) b = b.slice(head(b).length);
      return `${a} – ${b}`;
    };
    const rate = v => pct(v, Math.round(v * 1e4) % 100 ? Math.round(v * 1e4) % 10 ? 2 : 1 : 0);
    const base = f => fl.value || s.basis === 'gross' ? f.gross : f.cost;
    const weeks = v => t('ben.w', num(v, 0));
    const byPct = computed(() => hasUnits.value && s.unit === 'pct');
    // [number the colour follows, how to write it, what goes under it]
    const READ = {
      net: f => byPct.value ? [f.net / base(f), p0, short(f.net)] : [f.net, short, ''],
      real: f => byPct.value ? [f.real / base(f), p0, short(f.real)] : [f.real, short, ''],
      wedge: f => [f.wedge, p0, ''], next: f => [f.next, p0, ''],
      cost: f => [f.cost, short, t('ofGross', signed(f.cost / f.gross - 1))], gross: f => [f.gross, short, t('ofCost', signed(f.gross / f.cost - 1))],
      inh: f => byPct.value ? [f.inh, p0, f.tax > .5 ? t('kept', short(f.keep)) : t('noTax')] : [f.tax, short, f.tax > .5 ? p0(f.inh) : t('noTax')],
      keep: f => byPct.value ? [f.keep / f.share, p0, short(f.keep)] : [f.keep, short, f.tax > .5 ? '' : t('noTax')],
      ...Object.fromEntries(['minIncome', 'unemployment', 'child', 'pension'].map(k => [k, f => byPct.value ? [f[k + 'Pct'], p0, short(f[k])] : [f[k], short, f[k] > .5 && f[k + 'Pct'] ? t('ofMedian', p0(f[k + 'Pct'])) : '']])),
      leave: f => [f.leave, weeks, ''], sick: f => [f.sick, p0, ''],
      spendX: f => [f.spendX, times, ''], grossX: f => [f.grossX, times, ''], taxGap: f => [f.taxGap, signed, ''], vat: f => [f.vat, rate, ''],
    };
    const exactOf = v => { const w = READ_EXACT[metric.value]; return byPct.value ? p1(v) : w ? w(v) : full(v); };
    const READ_EXACT = { wedge: p1, next: p1, leave: v => weeks(v), sick: p1, spendX: times, grossX: times, taxGap: signed, vat: v => rate(v) };

    const G = window.TAX_GEO;
    const regName = id => { const n = G.names[id]; return n ? n[{ en: 0, nl: 1, fr: 2 }[lang.value]] || n[0] : id; };
    const regionIds = G.objects.regions.geometries.map(g => g.id);
    const placeName = (cc, reg) => reg ? regName(`${cc}-${reg}`) : nameOf(cc);
    function unitOf(cc, reg) {
      const id = reg ? `${cc}-${reg}` : cc, own = OWN_RULES.includes(id), f = own ? null : figures(cc, reg);
      const u = { id, cc, region: !!reg, reg, f, flag: reg ? '' : FLAGS[cc], name: placeName(cc, reg).toLocaleUpperCase(lang.value), v: null, big: '', sub: '', own };
      if (f && !f.missing) {
        const [v, write, sub] = READ[metric.value](f);
        if (v != null && Number.isFinite(v)) Object.assign(u, { v, big: write(v), sub, write });
      }
      return u;
    }
    const units = computed(() => {
      const out = [];
      for (const cc of ALL) {
        if (isSplit(cc)) for (const id of regionIds) { if (id.startsWith(cc + '-')) out.push(unitOf(cc, id.slice(cc.length + 1))); }
        else out.push(unitOf(cc, ''));
      }
      return out;
    });

    // The zone sets the colours, the ranking and the extremes; the rest of the world is coloured on the same scale.
    const inZone = u => oneCountry.value ? u.cc === s.zone : ZONE[s.zone].includes(u.cc);
    // Regions share one national salary scale, so their own spread sets the colours. A tax rate is judged against the
    // countries around: 30% stays red even where every region takes 30%.
    const setsColour = u => inZone(u) || (oneCountry.value && s.topic !== 'pay' && ZONE[lastZone.value].includes(u.cc));
    // Colour classes: as many places in each as the figures allow, cut at round numbers.
    const dark = vref(isDark());
    const scale = computed(() => {
      const vals = units.value.filter(u => u.v != null && setsColour(u)).map(u => u.v).sort((a, b) => a - b);
      if (!vals.length) return null;
      const money1 = !byPct.value && !READ_EXACT[metric.value], conv = v => money1 ? money.toShown(v) : v, back = v => money1 ? money.fromShown(v) : v;
      const x = vals.map(conv), dir = GOOD[metric.value], pal = COLORS[dark.value ? 'dark' : 'light'], colors = dir ? (dir > 0 ? [...pal.scale].reverse() : pal.scale) : pal.plain;
      // Many places charge or pay nothing at all: they get a class of their own.
      const eps = money1 ? .5 : 5e-4, zeros = x.filter(v => Math.abs(v) < eps).length, zero = zeros > 1 && x[0] > -eps, rest = zero ? x.filter(v => v >= eps) : x;
      const want = Math.min(colors.length - (zero ? 1 : 0), rest.length < 8 ? new Set(rest.map(v => v.toPrecision(3))).size : Math.ceil(rest.length / 2), dir ? 7 : 5);
      const cuts = [];
      if (rest.length > 1) {
        // The outer tenths don't set how fine the steps are.
        const spread = Math.max(rest[Math.floor((rest.length - 1) * .9)] - rest[Math.ceil((rest.length - 1) * .1)], (rest[rest.length - 1] - rest[0]) / 4);
        const raw = spread / want / 2, p = 10 ** Math.floor(Math.log10(raw || 1)), step = [1, 2, 5, 10].map(m => m * p).find(z => z >= raw);
        const fine = money1 ? step : Math.max(step, metric.value === 'leave' ? 1 : ['spendX', 'grossX'].includes(metric.value) ? .1 : .01);
        cuts.fine = fine;
        for (let i = 1; i < want; i++) { const c = Math.round(d3.quantile(rest, i / want) / fine) * fine; if (c > rest[0] && c <= rest[rest.length - 1] && !(cuts.length && c <= cuts[cuts.length - 1] + fine / 2)) cuts.push(c); }
      }
      // A few close values: cut halfway between them, whatever the number of digits it takes.
      if (!cuts.length && rest.length > 1 && rest[rest.length - 1] - rest[0] > (money1 ? 1 : 1e-3)) { cuts.push((rest[0] + rest[rest.length - 1]) / 2); cuts.fine = 0; }
      const n = (rest.length ? cuts.length + 1 : 0) + (zero ? 1 : 0);
      const colorAt = i => n === 1 ? (zero ? colors[0] : colors[Math.floor(colors.length / 2)]) : colors[Math.round(i * (colors.length - 1) / (n - 1))];
      const digits = cuts.fine < 1000 && rest[rest.length - 1] < 1e6 || cuts.fine < 1e5 && rest[rest.length - 1] >= 1e6 ? 1 : 0, w = v => writeCut(back(v), digits);
      const labels = rest.length ? (cuts.length ? [t('below', w(cuts[0])), ...cuts.slice(1).map((c, i) => range(w(cuts[i]), w(c))), t('above', w(cuts[cuts.length - 1]))] : [`${w(rest[0])}${rest.length > 1 ? ' – ' + w(rest[rest.length - 1]) : ''}`]) : [];
      if (zero) labels.unshift(s.topic === 'help' ? t('noHelp') : t('noTax'));
      const classOf = v => { const y = conv(v); return zero && y < eps ? 0 : d3.bisectRight(cuts, y + 1e-9) + (zero ? 1 : 0); };
      return { digits, classOf, colorAt, classes: labels.map((label, i) => ({ label, color: colorAt(i) })) };
    });
    const writeCut = (v, d) => byPct.value ? p0(v) : { wedge: p0, next: p0, leave: v => weeks(v), sick: p0, spendX: times, grossX: times, taxGap: signed, vat: p0 }[metric.value]?.(v) ?? short(v, d);
    const painted = computed(() => {
      const c = scale.value, ink = dark.value ? '#ffffff' : '#152033';
      return units.value.map(u => u.v == null || !c ? u : { ...u, cls: c.classOf(u.v), fill: c.colorAt(c.classOf(u.v)), ink, big: u.write(u.v, u.write === short ? c.digits : undefined) });
    });
    const splitLabels = computed(() => {
      const out = {};
      for (const cc of ALL.filter(isSplit)) {
        const mine = painted.value.filter(u => u.cc === cc && u.v != null).sort((a, b) => a.v - b.v);
        if (!mine.length) { out[cc] = { id: cc, cc, range: true }; continue; }
        const lo = mine[0], hi = mine[mine.length - 1], mid = mine[mine.length >> 1];
        const big = lo.big === hi.big ? lo.big : range(lo.big, hi.big).replace(/ – /, '–');
        out[cc] = { id: cc, cc, range: true, alone: cc === s.zone, flag: FLAGS[cc], name: nameOf(cc).toLocaleUpperCase(lang.value), big, sub: '', fill: mid.fill, ink: mid.ink };
      }
      return out;
    });

    // Details of a place, for the tooltip and the side card.
    function typical(cc, reg, f) {
      if (s.topic === 'inh') { const k = INH_KEY[cc]; return !reg && k && f.st[k] !== 'none' ? regName(`${cc}-${f.st[k]}`) : ''; }
      if (s.topic === 'min' || s.topic === 'help') return '';
      const c = f.st.commune && got.sal[cc].communes && got.sal[cc].communes.find(x => x.id === f.st.commune);
      if (cc === 'fr') return 'Paris';
      if (c && !['us', 'ca'].includes(cc)) return c.name;
      return !reg && PAY_PLACE[cc] ? regName(`${cc}-${f.st.region}`) : '';
    }
    const per1 = () => ' / ' + t('unit.' + period.value);
    function describe(id) {
      if (!id) return null;
      const [cc, reg = ''] = id.split('-');
      if (!ALL.includes(cc)) return G.names[id] ? { id, flag: '', full: regName(id), rows: [], notes: [t('notCovered')] } : null;
      const u = unitOf(cc, reg), f = u.f, d = { id, cc, flag: FLAGS[cc], full: reg ? `${placeName(cc, reg)}, ${nameOf(cc)}` : nameOf(cc), rows: [], notes: [], href: '', big: u.v == null ? '' : exactOf(u.v), sub: u.sub };
      if (u.own) { d.notes.push(t('ownRules')); return d; }
      if (!f) return d;
      const inside = !reg && splitLabels.value[cc] ? units.value.filter(x => x.cc === cc && x.v != null).sort((a, b) => a.v - b.v) : [];
      if (inside.length) d.notes.push(t('rangeIn', inside.length, exactOf(inside[0].v), exactOf(inside[inside.length - 1].v)));
      if (f.missing) { d.notes.push(t('missing.' + f.missing)); d.href = hrefOf(cc, reg, f); return d; }
      const row = (k, v, o = {}) => d.rows.push({ k, label: t('row.' + k), v, key: k === metric.value, ...o });
      if (s.topic === 'pay') {
        if (fl.value) row('turnover', full(f.gross) + per1()); else { row('cost', full(f.cost) + per1()); row('gross', full(f.gross)); }
        row('net', full(f.net)); if (f.ben > f.net * .005) row('ben', full(f.ben), { sub: true });
        row('real', full(f.real)); row('wedge', p1(f.wedge)); row('next', p1(f.next));
      } else if (s.topic === 'inh') { row('share', full(f.share)); row('tax', full(f.tax)); row('inh', p1(f.inh), { label: t('row.rate') }); row('keep', full(f.keep)); }
      else if (s.topic === 'help') {
        const no = (f.d.unsure || []), un = p => no.includes(p) ? '≈ ' : '', L = got.sal[cc], key = 'social.' + metric.value;
        roles.value;
        for (const k of METRICS.help) {
          const v = f[k];
          row(k, v == null ? '?' : (k === 'leave' ? un('leave.sharedWeeks') + weeks(v) : k === 'sick' ? un('sick.pay') + p0(v) : un(`${k}.${f[k + 'At']}`) + full(v)) + (k === 'minIncome' && v != null ? per1() : ''), { label: t('metric.' + k) });
        }
        if (L.named && L.t(key) !== key) d.notes.push(L.t(key));
      } else if (s.topic === 'min') {
        row('minG', full(f.minG) + per1()); row(f.usedAvg ? 'avgG' : 'medG', full(f.medG)); row('minSpend', full(f.minSpend)); row('medSpend', full(f.medSpend)); row('spendX', times(f.spendX)); row('taxGap', signed(f.taxGap));
        const L = got.sal[cc];
        roles.value;
        if (L.named) d.notes.push(L.t('minRole.' + f.role));
      } else row('vat', READ_EXACT.vat(f.vat));
      const where = typical(cc, reg, f);
      if (where && where !== placeName(cc, reg)) d.notes.push(t('calcFor', where));
      d.href = hrefOf(cc, reg, f);
      return d;
    }
    function hrefOf(cc, reg, f) {
      const p = new URLSearchParams({ lang: lang.value }), L = got[kind.value][cc], fields = Object.entries(L.C.urlFields || {});
      if (money.shown.value) p.set('currency', money.shown.value);
      const param = key => (fields.find(([, [k]]) => k === key) || [])[0];
      if (s.topic === 'inh') {
        if (f.st) { p.set('share', Math.round(f.st.share)); for (const k of ['rel', INH_KEY[cc], ...Object.keys(PLAIN)]) if (k && param(k) && f.st[k] !== undefined && f.st[k] !== L.C.state[k]) p.set(param(k), typeof f.st[k] === 'boolean' ? (f.st[k] ? '1' : '0') : f.st[k]); }
        return `../../${cc}/inheritance/?${p}`;
      }
      if (s.topic === 'help') { p.set('c', cc); p.set('ben', metric.value); return `../?${p}#benefits`; }
      if (s.topic === 'pay' && f.st) {
        p.set('per', 'year'); p.set('salary', Math.round(f.local)); p.set('basis', 'gross');
        if (fl.value) p.set('regime', 'freelance');
        if (!s.ben && param('pa')) p.set(param('pa'), '0');
      }
      if (s.topic === 'min') p.set('regime', 'minister');
      if (f.st && s.topic !== 'vat') { p.set('household', f.st.household); if (f.st.partnerGross) p.set('partner', Math.round(f.st.partnerGross)); if (kids.value) p.set('kids', kids.value); }
      if (reg && f.st) { if (param('commune') && f.st.commune) p.set(param('commune'), f.st.commune); if (param('region')) p.set(param('region'), f.st.region); }
      return `../../${cc}/?${p}`;
    }

    // Headline and the line under it.
    const headline = computed(() => {
      const m = metric.value;
      if (s.topic === 'inh') return t('head.' + m, cash(s.share), t('headHeir.' + s.heir));
      if (s.topic !== 'pay') return t('head.' + m);
      if (refKey.value) return t('headRef.' + m, t('wage.' + refKey.value), !oneCountry.value);
      const a = cash(s.amount) + (s.per === 'month' ? per1() : '');
      const twin = fl.value ? 'headFl.' + m : s.basis === 'cost' ? 'headCost.' + m : '';
      return t(twin && has(twin) ? twin : 'head.' + m, a);
    });
    const subline = computed(() => {
      const where = oneCountry.value ? nameOf(s.zone) : t('zone.' + s.zone), out = [where];
      if (s.topic === 'inh') out.push(t('subInh'));
      else if (s.topic !== 'vat') {
        if (s.topic !== 'min' && !['leave', 'sick'].includes(metric.value)) out.push(t('subPer', t('unit.' + period.value)));
        if (s.topic === 'help') { if (metric.value === 'minIncome') out.push(t('ben.' + s.who).toLowerCase()); if (metric.value === 'child') out.push(t('ben.' + s.young)); }
        else out.push(t('home.' + home.value).toLowerCase(), kids.value ? t('subKids', kids.value) : t('subNoKids'));
        if (s.topic === 'pay' && !s.ben) out.push(t('subNoBen'));
      }
      out.push(t(s.topic === 'help' ? 'rulesHelp' : 'rules'));
      return out.join(' · ');
    });
    const classes = computed(() => scale.value ? scale.value.classes : []);
    const ranked = computed(() => {
      const list = painted.value.filter(u => u.v != null && inZone(u)).sort((a, b) => GOOD[metric.value] < 0 ? a.v - b.v : b.v - a.v), top = Math.max(...list.map(u => Math.abs(u.v)), 1e-9);
      return list.map(u => ({ ...u, flag: FLAGS[u.cc], full: u.region && !oneCountry.value ? `${placeName(u.cc, u.reg)} (${nameOf(u.cc)})` : placeName(u.cc, u.reg), exact: exactOf(u.v), bar: Math.max(0, u.v) / top * 100 }));
    });
    const middle = computed(() => ranked.value.length ? exactOf(d3.median(ranked.value, u => u.v)) : '');
    // The first and last three of the ranking, when nothing is picked.
    const ends = computed(() => ranked.value.length > 7 ? [ranked.value.slice(0, 3), ranked.value.slice(-3)] : []);
    const versus = computed(() => got[kind.value][s.vs] ? unitOf(s.vs, '') : null);
    const picked = computed(() => describe(sel.value));
    watch([sel, () => s.topic, () => loadedN.value], () => {
      const L = got.sal[(sel.value || '').split('-')[0]];
      if (['min', 'help'].includes(s.topic) && L && !L.named) later(() => L.addStrings().then(() => { L.named = true; roles.value++; }, () => {}));
    }, { immediate: true });

    const compareHref = computed(() => { const p = new URLSearchParams({ lang: lang.value }); if (money.shown.value) p.set('currency', money.shown.value); return `../?${p}`; });

    // Drawing. On a phone the details sit on the map itself, which also has a full-screen mode.
    const canvas = vref(null), box = vref(null), moved = vref(false), whole = vref(false), narrow = vref(innerWidth < 760), hoverId = vref(''), hoverAt = vref({});
    let raf = 0;
    const hover = computed(() => describe(hoverId.value));
    const theme = () => ({ sea: cssVar('--surface'), none: cssVar('--sunk'), ink: cssVar('--ink'), muted: cssVar('--muted') });
    function draw() { if (map) map.paint(painted.value, theme(), splitLabels.value); }
    const schedule = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(draw); };
    function fit() {
      if (!map || !box.value) return;
      narrow.value = innerWidth < 760;
      const w = box.value.clientWidth;
      if (w) map.size(w, whole.value ? box.value.clientHeight : Math.round(narrow.value ? Math.min(w * 1.2, innerHeight * .66) : Math.min(w * .86, Math.max(440, innerHeight * .8))));
    }
    const markId = id => map && map.mark(id ? u => u.id === id || u.cc === id : null);
    const markClass = i => map && map.mark(i < 0 ? null : u => u.cls === i);
    const choose = id => { sel.value = sel.value === id ? '' : id; };
    // A country whose regions have their own rules opens on them; anywhere else a click shows the details.
    function pick(id) {
      if (!id.includes('-') && id !== s.zone && regionsFor(id) && s.topic !== 'min') { setZone(id); sel.value = id; }
      else choose(id);
    }
    watch([painted, splitLabels, dark], schedule);
    const sheet = vref(null), open = vref(false);
    const under = () => sheet.value ? sheet.value.offsetHeight : 0;
    let flying = false;
    watch(() => s.zone, z => { flying = true; nextTick(() => { flying = false; map && map.show(z, true, under()); }); });
    watch(sel, id => {
      if (!map) return;
      map.pick(id);
      if (id && (narrow.value || whole.value)) { const still = !flying; nextTick(() => { if (still) map.reveal(id, under()); }); }
    });
    watch(whole, on => {
      document.documentElement.style.overflow = on ? 'hidden' : '';
      nextTick(() => { map.freeWheel(on); fit(); });
    });
    onMounted(() => {
      map = TaxMap(canvas.value, {
        onHover: (id, e) => {
          hoverId.value = id || '';
          if (!id) return;
          const right = e.clientX > innerWidth / 2, low = e.clientY > innerHeight * .55;
          hoverAt.value = { [right ? 'right' : 'left']: (right ? document.documentElement.clientWidth - e.clientX : e.clientX) + 16 + 'px', [low ? 'bottom' : 'top']: (low ? innerHeight - e.clientY : e.clientY) + 12 + 'px' };
        },
        onTap: id => { hoverId.value = ''; if (id && describe(id)) pick(id); else sel.value = ''; },
        onMove: free => { moved.value = free; hoverId.value = ''; },
      });
      fit(); map.show(s.zone); map.pick(sel.value);
      if (sel.value && narrow.value) nextTick(() => map.reveal(sel.value, under()));
      new ResizeObserver(fit).observe(box.value);
      addEventListener('resize', fit);
      addEventListener('keydown', e => { if (e.key === 'Escape' && whole.value) whole.value = false; });
      matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', () => { dark.value = isDark(); });
      // Labels are measured, so they are placed again once the web font is there.
      document.fonts?.ready.then(() => map.fonts());
      schedule();
    });
    const zoomBy = f => map.zoomBy(f), recentre = () => map.show(s.zone, true);
    // Settings fold away on a phone, so the map comes first.
    const more = vref(innerWidth >= 760);

    async function savePng() {
      const blob = await map.picture({ title: headline.value, sub: subline.value, classes: classes.value, legendTitle: t('metric.' + metric.value) + (hasUnits.value || READ_EXACT[metric.value] ? '' : ` (${money.cur()})`), footer: `${t('metricTip.' + metric.value)} ${t('disclaimer')} aukmind.com/tax/compare/map` });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = `tax-map-${s.topic}-${metric.value}-${s.zone}.png`; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    }
    const copied = vref(false);
    async function shareLink() { try { await navigator.clipboard.writeText(location.href); copied.value = true; } catch (e) {} setTimeout(() => { copied.value = false; }, 1800); }

    // Explanations on hover, focus or touch, for every [data-tip].
    const pop = reactive({ on: false, text: '', style: {} });
    onMounted(() => {
      const show = el => {
        const r = el.getBoundingClientRect(), w = 300, up = r.bottom > innerHeight - 140;
        Object.assign(pop, { on: true, text: el.dataset.tip, style: { left: Math.max(8, Math.min(r.left, document.documentElement.clientWidth - w - 8)) + 'px', ...(up ? { bottom: innerHeight - r.top + 6 + 'px' } : { top: r.bottom + 6 + 'px' }) } });
      };
      const of = e => e.target.closest && e.target.closest('[data-tip]');
      document.addEventListener('pointerover', e => { if (e.pointerType === 'touch') return; const el = of(e); el ? show(el) : (pop.on = false); });
      document.addEventListener('focusin', e => { const el = of(e); if (el && el.matches(':focus-visible')) show(el); });
      document.addEventListener('focusout', () => { pop.on = false; });
      addEventListener('scroll', () => { pop.on = false; hoverId.value = ''; }, true);
    });

    return { t, lang, LANGS, setLang, s, sel, fl, ref: refKey, metric, metrics, home, hasUnits, oneCountry, lastZone, canSplit, splittable, splitAll, allCountries, regionsFor, setTopic, setZone, setPer, money, currencyList: money.currencies(), FLAGS, nameOf,
      needed, loadedN, failed, headline, subline, classes, ranked, ends, middle, versus, picked, hover, hoverAt, pop, copied, shareLink, compareHref, savePng, markId, markClass, choose, moved, whole, narrow, more, zoomBy, recentre, canvas, box, sheet, open };
  },
});
app.component('place-card', { props: ['d', 'regions', 'folded', 'metric', 'link'], emits: ['close', 'split', 'unfold'], setup: () => ({ t }), template: `<div class="top"><h3>{{ d.flag }} {{ d.full }}</h3><button class="x" type="button" @click="$emit('close')" :aria-label="t('close')">✕</button></div>
  <div class="vs" v-if="folded && d.big" style="margin:0"><b>{{ d.big }}</b><span class="hint">{{ t('metric.' + metric) }}{{ d.sub ? ' · ' + d.sub : '' }}</span></div>
  <template v-else><facts :rows="d.rows"></facts><p class="hint" v-for="n in d.notes" :key="n" style="margin:6px 0 0">{{ n }}</p></template>
  <div class="acts" v-if="d.href"><button class="btn" type="button" v-if="folded && d.big" @click="$emit('unfold')">{{ t('details') }}</button><a class="btn" :href="d.href">{{ t(link) }}</a><button class="btn" type="button" v-if="regions" @click="$emit('split')">{{ t('seeRegions') }}</button></div>` });
// An amount with its thousands apart: 500 000 and 500 000 000 are easy to mix up without them.
app.component('amount', { props: ['modelValue', 'id'], emits: ['update:modelValue'], setup(p, { emit }) {
  const show = v => new Intl.NumberFormat(lang.value === 'en' ? 'en-GB' : 'fr-FR', { maximumFractionDigits: 2 }).format(Number(v) || 0).replace(/\u202f/g, '\u00a0');
  const typed = e => {
    const el = e.target, after = el.value.slice(el.selectionStart).replace(/\D/g, '').length, v = Number(el.value.replace(/\D/g, '')) || 0;
    emit('update:modelValue', v);
    Vue.nextTick(() => { el.value = show(v); let i = el.value.length; for (let n = after; n > 0 && i > 0; i--) if (/\d/.test(el.value[i - 1])) n--; el.setSelectionRange(i, i); });
  };
  return { show, typed };
}, template: `<input class="num" :id="id" type="text" inputmode="numeric" autocomplete="off" :value="show(modelValue)" @input="typed">` });
app.component('facts', { props: ['rows'], template: `<table class="facts" v-if="rows.length"><tbody><tr v-for="r in rows" :key="r.k" :class="{sub: r.sub, key: r.key}"><td>{{ r.label }}</td><td>{{ r.v }}</td></tr></tbody></table>` });
ready.then(() => app.mount('#app'));
