// Headless checks for the tax pages: node tax/tests/run.js [cc ...] [compare] [--only salary|inheritance] [--jobs n] [--shots]
// Serves the repo itself, so no other server is needed. Exit code 1 on any failure.
// The compare page and the gross/net/cost switch run with a full run, or when `compare` is named.
const http = require('http');
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '../..');
const TAX = path.join(ROOT, 'tax');
const args = process.argv.slice(2);
const flag = n => args.includes(n);
const opt = n => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : null; };
const only = opt('--only');
const SHOTS = flag('--shots') && path.join(__dirname, 'shots');
const LANGS = ['en', 'nl', 'fr'];
// camelCase keys the shells ask for (polAllow, vmNotDue): one showing up as text means its string is missing.
const SHELL_KEYS = [...new Set(['index.html', 'inheritance.html', 'i18n.js'].flatMap(f =>
  [...fs.readFileSync(path.join(TAX, f), 'utf8').matchAll(/\bt\(\s*['"`]([a-z]+[A-Z][\w]*)['"`]/g)].map(m => m[1])))];
const RAW_KEY = /\b(?:ref|tip|src|region|size|pol|inh|refWage|country|bd|unit|min|allow|rel)\.[a-zA-Z]\w*/;

const allCountries = () => {
  const src = fs.readFileSync(path.join(TAX, 'i18n.js'), 'utf8');
  return JSON.parse(src.match(/const COUNTRIES = (\[[^\]]*\])/)[1].replace(/'/g, '"'));
};
const named = args.filter((a, i) => !a.startsWith('--') && args[i - 1] !== '--only' && args[i - 1] !== '--jobs');
const EXTRAS = named.includes('compare') || (!named.length && !only);
const picked = named.filter(a => a !== 'compare' && a !== 'map');
const countries = picked.length ? picked : named.length ? [] : allCountries().filter(cc => fs.existsSync(path.join(TAX, cc, 'salary.js')));

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png' };
function serve() {
  const server = http.createServer((req, res) => {
    let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    let f = path.join(ROOT, p);
    if (!f.startsWith(ROOT)) { res.writeHead(403); return res.end(); }
    if (fs.existsSync(f) && fs.statSync(f).isDirectory()) {
      if (!p.endsWith('/')) { res.writeHead(301, { Location: p + '/' + (req.url.split('?')[1] ? '?' + req.url.split('?')[1] : '') }); return res.end(); }
      f = path.join(f, 'index.html');
    }
    fs.readFile(f, (err, buf) => {
      if (err) { res.writeHead(404); return res.end(); }
      res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' });
      res.end(buf);
    });
  });
  return new Promise(ok => server.listen(0, '127.0.0.1', () => ok(server)));
}

// Playwright can't download browsers on every distro: fall back to the newest cached headless shell.
async function launch() {
  if (process.env.CHROMIUM_PATH) return chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
  try { return await chromium.launch(); } catch (e) {
    const cache = path.join(require('os').homedir(), '.cache/ms-playwright');
    const shells = fs.existsSync(cache) ? fs.readdirSync(cache).filter(d => d.startsWith('chromium_headless_shell-')).sort().reverse() : [];
    for (const d of shells) {
      for (const sub of fs.readdirSync(path.join(cache, d))) {
        const exe = path.join(cache, d, sub, 'chrome-headless-shell');
        if (fs.existsSync(exe)) return chromium.launch({ executablePath: exe });
      }
    }
    throw e;
  }
}

const results = [];
const fail = (cc, what, msg) => results.push({ cc, what, ok: false, msg });
const pass = (cc, what) => results.push({ cc, what, ok: true });

// Opens a wrapper URL in a fresh context (saved language leaks otherwise) and returns the framed page.
async function open(browser, url, { retries = 2 } = {}) {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push('pageerror: ' + e.message));
  page.on('console', m => { if (m.type() === 'error' && !/ERR_NETWORK_CHANGED|ERR_CONNECTION|favicon/.test(m.text())) errors.push('console: ' + m.text()); });
  try {
    await page.goto(url, { waitUntil: 'load', timeout: 30000 });
    const frame = await waitFrame(page);
    await frame.waitForSelector('h1', { timeout: 20000 });
    await page.waitForTimeout(600);
    // A CDN script (Vue, Chart.js) that failed quietly is a load failure too, not a page bug.
    if (errors.some(e => /(Chart|Vue) is not defined/.test(e))) throw new Error('CDN script missing: ' + errors[0]);
    return { ctx, page, frame, errors };
  } catch (e) {
    await ctx.close();
    if (retries > 0) return open(browser, url, { retries: retries - 1 });
    throw e;
  }
}
async function waitFrame(page) {
  for (let i = 0; i < 300; i++) {
    const f = page.frames().find(f => f !== page.mainFrame() && f.url().includes('country='));
    if (f) return f;
    await page.waitForTimeout(100);
  }
  throw new Error('no framed page');
}

// Text and tooltip checks shared by both pages.
async function checkContent(frame) {
  return frame.evaluate(async ([RAW, KEYS]) => {
    const RAW_KEY = new RegExp(RAW);
    const CAMEL = new RegExp(`\\b(${KEYS.join('|')})\\b`);
    const bad = [];
    const scan = (where, txt) => {
      if (/\bNaN\b|\bundefined\b|\bnull\b|Infinity/.test(txt)) bad.push(`${where}: ${txt.match(/.{0,40}(NaN|undefined|null|Infinity).{0,20}/)?.[0]}`);
      const m = txt.match(RAW_KEY) || txt.match(CAMEL); if (m) bad.push(`${where}: raw key ${m[0]}`);
    };
    scan('page', document.body.innerText);
    const tips = [...document.querySelectorAll('*')].filter(el => el._tipKey);
    for (const el of tips) {
      el.dispatchEvent(new Event('mouseenter'));
      await new Promise(r => setTimeout(r, 15));
      const tip = document.querySelector('.tip');
      if (tip) scan(`tip ${el._tipKey}`, tip.innerText);
      el.dispatchEvent(new Event('mouseleave'));
    }
    for (const b of document.querySelectorAll('.big b, .tiles b')) if (b.scrollWidth > b.clientWidth + 1) bad.push(`overflow: ${b.innerText}`);
    return { bad, tips: tips.length };
  }, [RAW_KEY.source, SHELL_KEYS]);
}

async function salary(browser, base, cc) {
  const W = `${base}/tax/${cc}/`;
  // Reference wages and the step come from the module itself, so cases scale with the currency.
  const probe = await open(browser, W + '?lang=en');
  const meta = await probe.frame.evaluate(() => {
    const id = x => x;
    const C = window.TAX_COUNTRY({ t: id, eur: String, eur2: String, num: String, pct: String, int: String, vr: String, esc: String, link: id, sources: () => '' });
    const ref = k => (C.REF_WAGES.find(r => r.key === k) || {}).m;
    return { step: C.nextStep || 100, min: ref('min'), med: ref('med') || ref('avg'), roles: C.minRoles || [], def: C.state.salary };
  });
  await probe.ctx.close();
  const med = Math.round((meta.med || 30 * meta.step) / meta.step) * meta.step;
  const cases = [
    ...LANGS.map(l => [`default ${l}`, `?lang=${l}`]),
    meta.min && ['minimum wage', `?lang=en&salary=${Math.round(meta.min)}`],
    ['high salary', `?lang=en&salary=${med * 10}`],
    ['couple with children', `?lang=en&salary=${med}&household=joint&partner=${med * 12}&kids=2`],
    ['couple one income', `?lang=en&salary=${med}&household=joint`],
    ['freelance', `?lang=en&regime=freelance&salary=${med}`],
    ['freelance nl', `?lang=nl&regime=freelance&salary=${med}`],
    ['minister', `?lang=en&regime=minister`],
    ['minister fr', `?lang=fr&regime=minister`],
  ].filter(Boolean);
  for (const [name, q] of cases) {
    const what = `salary ${name}`;
    try {
      const o = await open(browser, W + q);
      const c = await checkContent(o.frame);
      const rows = await o.frame.evaluate(() => document.querySelectorAll('table tbody tr').length);
      const problems = [...o.errors, ...c.bad, ...(rows ? [] : ['no table rows'])];
      if (SHOTS) await o.page.screenshot({ path: path.join(SHOTS, `${cc}-salary-${name.replace(/\W+/g, '_')}.png`), fullPage: true });
      problems.length ? fail(cc, what, problems.slice(0, 5).join(' | ')) : pass(cc, what);
      await o.ctx.close();
    } catch (e) { fail(cc, what, e.message.split('\n')[0]); }
  }

  // URL round trip: the value survives, and editing reaches the wrapper's address bar.
  try {
    // The page leaves defaults out of the URL, so neither value may be the default.
    const pick = x => x === meta.def ? x + meta.step : x;
    const v = pick(med + meta.step), v2 = pick(v + meta.step);
    const o = await open(browser, `${W}?lang=en&salary=${v}`);
    const got = await o.frame.$eval('#salary', el => +el.value);
    await o.frame.fill('#salary', String(v2));
    await o.page.waitForTimeout(500);
    const url = o.page.url();
    const ok = got === v && url.includes(`salary=${v2}`) && url.includes(`/tax/${cc}/`);
    ok && !o.errors.length ? pass(cc, 'url round trip') : fail(cc, 'url round trip', `loaded ${got}, wrapper ${url} ${o.errors.join(' | ')}`);
    await o.ctx.close();
  } catch (e) { fail(cc, 'url round trip', e.message.split('\n')[0]); }

  // Old links redirect to the wrapper.
  try {
    const ctx = await browser.newContext(); const p = await ctx.newPage();
    await p.goto(`${base}/tax/index.html?country=${cc}&lang=en`, { waitUntil: 'load' });
    await p.waitForURL(u => u.pathname.endsWith(`/tax/${cc}/`), { timeout: 10000 });
    pass(cc, 'old link redirect');
    await ctx.close();
  } catch (e) { fail(cc, 'old link redirect', e.message.split('\n')[0]); }
}

async function inheritance(browser, base, cc) {
  const W = `${base}/tax/${cc}/inheritance/`;
  for (const l of LANGS) {
    const what = `inheritance ${l}`;
    try {
      const o = await open(browser, `${W}?lang=${l}`);
      const problems = [...(await checkContent(o.frame)).bad];
      // Every option button in the inputs: relationships, regions, switches. An option can hide others.
      const n = await o.frame.evaluate(() => document.querySelectorAll('aside .seg button').length);
      for (let i = 0; i < n; i++) {
        await o.frame.evaluate(i => document.querySelectorAll('aside .seg button')[i]?.click(), i);
        await o.page.waitForTimeout(80);
        const bad = await o.frame.evaluate(() => /\bNaN\b|\bundefined\b|Infinity/.test(document.querySelector('main').innerText));
        if (bad) problems.push(`NaN/undefined after option ${i}`);
      }
      if (SHOTS) await o.page.screenshot({ path: path.join(SHOTS, `${cc}-inheritance-${l}.png`), fullPage: true });
      problems.push(...o.errors);
      problems.length ? fail(cc, what, problems.slice(0, 5).join(' | ')) : pass(cc, `${what} (${n} options)`);
      await o.ctx.close();
    } catch (e) { fail(cc, what, e.message.split('\n')[0]); }
  }
}

// The gross/net/cost switch rewrites the amount and keeps the choice in the wrapper's URL.
async function basisSwitch(browser, base, cc) {
  const what = 'basis switch';
  try {
    const o = await open(browser, `${base}/tax/${cc}/?lang=en&salary=3000`);
    const val = () => o.frame.$eval('#salary', el => +el.value);
    const pick = async b => {
      await o.frame.click(`.seg.basis button:nth-child(${['cost', 'gross', 'net'].indexOf(b) + 1})`);
      await o.page.waitForTimeout(400);
      return { v: await val(), url: o.page.url() };
    };
    const g0 = await val();
    const net = await pick('net'), cost = await pick('cost'), back = await pick('gross');
    const problems = [...o.errors];
    if (!net.url.includes('basis=net')) problems.push(`net: URL ${net.url}`);
    if (!(net.v > 0 && net.v < g0)) problems.push(`net: ${g0} became ${net.v}`);
    if (!cost.url.includes('basis=cost')) problems.push(`cost: URL ${cost.url}`);
    if (!(cost.v > g0)) problems.push(`cost: ${g0} became ${cost.v}`);
    // A param the visitor touched stays in the URL, even back at its default.
    if (!back.url.includes('basis=gross')) problems.push(`gross: URL ${back.url}`);
    if (Math.abs(back.v - g0) > 1) problems.push(`gross: ${g0} came back as ${back.v}`);
    problems.length ? fail(cc, what, problems.slice(0, 5).join(' | ')) : pass(cc, what);
    await o.ctx.close();
  } catch (e) { fail(cc, what, e.message.split('\n')[0]); }
}

// The compare page isn't framed: it loads each country's salary module itself, one after the other.
async function comparePage(browser, base) {
  const CC = ['be', 'fr', 'gb', 'us', 'jp'];
  const what = 'compare page';
  const attempt = async () => {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', e => errors.push('pageerror: ' + e.message));
    page.on('console', m => { if (m.type() === 'error' && !/ERR_NETWORK_CHANGED|ERR_CONNECTION|favicon/.test(m.text())) errors.push('console: ' + m.text()); });
    try {
      await page.goto(`${base}/tax/compare/?lang=en&c=${CC.join(',')}`, { waitUntil: 'load', timeout: 30000 });
      await page.waitForFunction(n => document.querySelector('table.cmp').querySelectorAll('tbody tr').length === n || document.querySelector('.warn'), CC.length, { timeout: 30000 });
      await page.waitForTimeout(600);
      return { ctx, page, errors };
    } catch (e) { await ctx.close(); throw e; }
  };
  try {
    let o;
    try { o = await attempt(); } catch (e) { o = await attempt(); }
    const c = await checkContent(o.page.mainFrame());
    const info = await o.page.evaluate(() => ({
      rows: document.querySelector('table.cmp').querySelectorAll('tbody tr').length,
      warn: document.querySelector('.warn')?.innerText,
      tableNaN: /\bNaN\b|Infinity/.test(document.querySelector('table.cmp').innerText),
      charts: [...document.querySelectorAll('canvas')].map(cv => ({ w: cv.width, sets: window.Chart?.getChart(cv)?.data.datasets.length || 0 })),
    }));
    const problems = [...o.errors, ...c.bad];
    if (info.warn) problems.push(info.warn);
    if (info.rows !== CC.length) problems.push(`${info.rows} table rows, expected ${CC.length}`);
    if (info.tableNaN) problems.push('NaN in table');
    if (info.charts.length < 2) problems.push(`${info.charts.length} canvases`);
    // The line charts draw one series per country; the bar and dot charts group them differently.
    for (const [i, ch] of info.charts.entries()) if (!ch.w) problems.push(`chart ${i + 1}: no width`);
    if (info.charts.filter(ch => ch.sets >= CC.length).length < 2) problems.push(`fewer than 2 charts with a series per country: ${info.charts.map(ch => ch.sets).join(', ')}`);
    if (SHOTS) await o.page.screenshot({ path: path.join(SHOTS, 'compare.png'), fullPage: true });
    // The benefits section: each topic lists every country, and an opened one shows a source.
    for (let i = 0, n = await o.page.locator('.ben-topics button').count(); i < n; i++) {
      await o.page.locator('.ben-topics button').nth(i).click();
      if (await o.page.locator('.ben-list li').count() !== CC.length) problems.push(`benefits topic ${i}: rows missing`);
      await o.page.locator('.ben-row').first().click();
      const more = await o.page.locator('.ben-more').innerText(), links = await o.page.locator('.ben-more a').count();
      if (!more.trim() || (i < n - 1 && !links)) problems.push(`benefits topic ${i}: no details or source`);
      problems.push(...(await checkContent(o.page.mainFrame())).bad.map(b => `benefits topic ${i}: ${b}`));
    }
    // At an employer-cost reference, every country's cost column lands on the typed amount.
    await o.page.goto(`${base}/tax/compare/?lang=en&c=${CC.join(',')}&basis=cost&amount=5000`, { waitUntil: 'load', timeout: 30000 });
    await o.page.waitForFunction(n => document.querySelector('table.cmp').querySelectorAll('tbody tr').length === n, CC.length, { timeout: 30000 });
    await o.page.waitForTimeout(600);
    const costs = await o.page.evaluate(() => [...document.querySelector('table.cmp').querySelectorAll('tbody tr')].map(tr => +tr.cells[1].innerText.replace(/[^\d]/g, '')));
    if (!costs.every(v => Math.abs(v - 5000) <= 1)) problems.push(`basis=cost: cost column ${costs.join(', ')}, expected 5000`);
    problems.length ? fail('compare', what, problems.slice(0, 5).join(' | ')) : pass('compare', what);
    await o.ctx.close();
  } catch (e) { fail('compare', what, e.message.split('\n')[0]); }
}

// file:// has no server: the wrapper must still frame the page without errors.
async function fileUrl(browser, cc) {
  for (const page of ['', 'inheritance/']) {
    const what = `file:// ${page || 'salary'}`;
    try {
      const o = await open(browser, 'file://' + path.join(TAX, cc, page, 'index.html'));
      o.errors.length ? fail(cc, what, o.errors.join(' | ')) : pass(cc, what);
      await o.ctx.close();
    } catch (e) { fail(cc, what, e.message.split('\n')[0]); }
  }
}

// The map: every topic and figure draws without errors or raw keys, and what a place shows is what its own page shows.
async function mapPage(browser, base) {
  const URL0 = `${base}/tax/compare/map/`;
  const load = async q => {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } }), page = await ctx.newPage(), errors = [];
    page.on('pageerror', e => errors.push('pageerror: ' + e.message));
    page.on('console', m => { if (m.type() === 'error' && !/ERR_NETWORK_CHANGED|ERR_CONNECTION|favicon/.test(m.text())) errors.push('console: ' + m.text()); });
    await page.goto(URL0 + q, { waitUntil: 'load', timeout: 30000 });
    await page.waitForFunction(() => document.querySelector('.rank') && !document.querySelector('.busy'), null, { timeout: 40000 });
    await page.waitForTimeout(250);
    return { ctx, page, errors };
  };
  const views = async () => {
    const o = await load('?lang=en'), bad = [];
    for (const lang of LANGS) {
      await o.page.click(`.lang button[lang=${lang}]`);
      for (let i = 0, all = await o.page.locator('.topics button').count(); i < all; i++) {
        await o.page.locator('.topics button').nth(i).click();
        await o.page.waitForFunction(() => !document.querySelector('.busy'), null, { timeout: 40000 });
        const n = await o.page.locator('.panel .seg').nth(1).locator('button[data-tip]').count();
        for (let k = 0; k < Math.max(1, n); k++) {
          if (n) await o.page.locator('.panel .seg').nth(1).locator('button').nth(k).click();
          await o.page.waitForTimeout(120);
          const c = await checkContent(o.page.mainFrame()), where = `${lang} topic ${i} figure ${k}`;
          const seen = await o.page.evaluate(() => ({ rows: document.querySelectorAll('.rank tbody tr').length, labels: +document.querySelector('.map-box canvas').dataset.labels, legend: document.querySelectorAll('.legend button').length }));
          bad.push(...c.bad.map(b => `${where}: ${b}`));
          if (seen.rows < 20 || seen.labels < 20 || seen.legend < 3) bad.push(`${where}: ${JSON.stringify(seen)}`);
        }
      }
    }
    bad.push(...o.errors);
    bad.length ? fail('map', 'map views', bad.slice(0, 5).join(' | ')) : pass('map', 'map views');
    await o.ctx.close();
  };
  // [what, URL, the figure to find on the country's page]
  const same = async (what, q, label) => {
    const o = await load(q), list = [], bad = [...o.errors];
    const rows = o.page.locator('.rank tbody tr'), n = await rows.count();
    for (let i = 0; i < n; i++) {
      await rows.nth(i).click();
      list.push(await o.page.evaluate(l => { const c = document.querySelector('.card'); return { name: c.querySelector('h3').innerText, href: c.querySelector('a').href, v: [...c.querySelectorAll('.facts tr')].find(r => r.cells[0].innerText === l)?.cells[1].innerText.replace(/[^\d]/g, '') }; }, label));
      await rows.nth(i).click();
    }
    await o.ctx.close();
    const queue = [...list];
    await Promise.all(Array.from({ length: 5 }, async () => {
      for (let u; (u = queue.shift());) {
        try {
          const p = await open(browser, u.href + '&currency=EUR');
          const found = await p.frame.waitForFunction(v => document.body.innerText.match(/\d[\d\s.,\u00a0\u202f]*/g).some(x => Math.abs(+x.trim().replace(/[.,]\d{1,2}$/, '').replace(/[^\d]/g, '') - v) <= 2), +u.v, { timeout: 4000 }).then(() => true, () => false);
          if (!found) bad.push(`${u.name}: ${u.v} not on ${u.href.replace(base, '')}`);
          await p.ctx.close();
        } catch (e) { bad.push(`${u.name}: ${e.message.split('\n')[0]}`); }
      }
    }));
    bad.length ? fail('map', what, `${bad.length}/${n} differ: ` + bad.slice(0, opt('--jobs') ? 60 : 6).join(' | ')) : pass('map', `${what} (${n} places)`);
  };
  // A click on a country with regional rules opens its regions, and the button on the map goes back.
  const clicks = async () => {
    const o = await load('?lang=en&topic=inh&regions=0'), bad = o.errors, zone = () => new URL(o.page.url()).searchParams.get('zone') || 'europe';
    const at = (lon, lat) => o.page.evaluate(([a, b]) => { const c = document.querySelector('canvas'), z = c.__zoom, r = c.getBoundingClientRect(), p = d3.geoMercator().scale(1000 / (2 * Math.PI)).translate([500, 500]).rotate([-11, 0])([a, b]); return [r.x + p[0] * z.k + z.x, r.y + p[1] * z.k + z.y]; }, [lon, lat]);
    await o.page.locator('.map-box').scrollIntoViewIfNeeded();
    await o.page.mouse.click(...await at(4.4, 50.2));
    await o.page.waitForTimeout(900);
    if (zone() !== 'be' || await o.page.locator('.rank tbody tr').count() !== 3) bad.push(`clicking Belgium shows zone ${zone()}`);
    await o.page.mouse.click(...await at(5, 50.3));
    await o.page.waitForTimeout(200);
    if (!/Wallonia/.test(await o.page.locator('.card h3').first().innerText())) bad.push('clicking Wallonia does not show it');
    // 86,625 up to 500,000, then 30%, less 3% of the 12,500 that is free: worked out by hand from the law's table.
    await o.page.fill('#amt', '500000000');
    await o.page.waitForTimeout(200);
    const tax = (await o.page.locator('.card .facts').first().innerText()).match(/Tax\s+€([\d,]+)/);
    if (!tax || tax[1] !== '149,936,250') bad.push(`500 million in Wallonia: tax ${tax && tax[1]}`);
    if (await o.page.inputValue('#amt') !== '500,000,000') bad.push('amount not grouped: ' + await o.page.inputValue('#amt'));
    await o.page.click('.back');
    await o.page.waitForTimeout(900);
    if (zone() !== 'europe') bad.push('back button stays on ' + zone());
    bad.length ? fail('map', 'map clicks', bad.join(' | ')) : pass('map', 'map clicks');
    await o.ctx.close();
  };
  // A phone, coming from Belgium's page: opens on Europe with Belgium picked, a finger moves the map, a tap picks another place.
  const phone = async () => {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }), page = await ctx.newPage(), bad = [];
    page.on('pageerror', e => bad.push('pageerror: ' + e.message));
    await page.goto(URL0 + '?lang=en&sel=be', { waitUntil: 'load', timeout: 30000 });
    await page.waitForFunction(() => document.querySelector('.rank') && !document.querySelector('.busy'), null, { timeout: 40000 });
    const title = () => page.locator('.sheet h3').innerText({ timeout: 3000 }).catch(() => '');
    if (!/Belgium/.test(await title())) bad.push('Belgium not picked');
    if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)) bad.push('page wider than the phone');
    await page.locator('.map-box').scrollIntoViewIfNeeded();
    const cdp = await ctx.newCDPSession(page), r = await page.locator('canvas').boundingBox(), y = r.y + 90;
    const touch = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts });
    const view = () => page.evaluate(() => { const z = document.querySelector('canvas').__zoom; return [z.x, z.k]; });
    const v0 = await view();
    await touch('touchStart', [{ x: r.x + 200, y }]);
    for (let i = 1; i <= 8; i++) await touch('touchMove', [{ x: r.x + 200 - i * 10, y }]);
    await touch('touchEnd', []);
    const v1 = await view();
    if (Math.abs(v1[0] - v0[0] + 80) > 25) bad.push(`dragged ${v1[0] - v0[0]} px instead of -80`);
    await touch('touchStart', [{ x: r.x + 150, y, id: 0 }, { x: r.x + 190, y, id: 1 }]);
    for (let i = 1; i <= 8; i++) await touch('touchMove', [{ x: r.x + 150 - i * 5, y, id: 0 }, { x: r.x + 190 + i * 5, y, id: 1 }]);
    await touch('touchEnd', []);
    if (!((await view())[1] > v1[1] * 1.8)) bad.push('pinch did not zoom');
    await page.locator('.zoom button').last().tap();
    await page.waitForTimeout(900);
    const pt = await page.evaluate(() => { const z = document.querySelector('canvas').__zoom, p = d3.geoMercator().scale(1000 / (2 * Math.PI)).translate([500, 500]).rotate([-11, 0])([26, 63.5]); return [p[0] * z.k + z.x, p[1] * z.k + z.y]; });
    const q = await page.locator('canvas').boundingBox();
    await page.touchscreen.tap(q.x + pt[0], q.y + pt[1]);
    await page.waitForTimeout(300);
    if (!/Finland/.test(await title())) bad.push(`tapped Finland, got '${await title()}'`);
    bad.length ? fail('map', 'map on a phone', bad.join(' | ')) : pass('map', 'map on a phone');
    await ctx.close();
  };
  const all = [['map = pages, pay', '?lang=en&zone=world', 'Take-home pay'], ['map = pages, inheritance', '?lang=en&topic=inh&zone=world&heir=other&regions=0', 'Kept'],
    ...['be', 'ch', 'es', 'ca'].map(z => [`map = pages, pay ${z}`, `?lang=en&zone=${z}&basis=gross&amount=60000`, 'Take-home pay']),
    ...['be', 'es'].map(z => [`map = pages, inheritance ${z}`, `?lang=en&topic=inh&zone=${z}&heir=sibling`, 'Kept'])];
  await Promise.all([views(), phone(), clicks(), (async () => { for (const a of all) await same(...a); })()].map(p => p.catch(e => fail('map', 'map', e.message.split('\n')[0]))));
}

(async () => {
  if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
  const server = await serve();
  const base = `http://127.0.0.1:${server.address().port}`;
  const browser = await launch();
  const queue = [...countries];
  const worker = async () => {
    for (let cc; (cc = queue.shift());) {
      // One country that won't load must not stop the others.
      if (only !== 'inheritance') await salary(browser, base, cc).catch(e => fail(cc, 'salary', e.message.split('\n')[0]));
      if (only !== 'salary') await inheritance(browser, base, cc);
      if (!only) await fileUrl(browser, cc);
      const mine = results.filter(r => r.cc === cc);
      console.log(`${cc}: ${mine.filter(r => r.ok).length}/${mine.length} ok`);
      for (const r of mine.filter(r => !r.ok)) console.log(`  FAIL ${r.what}: ${r.msg}`);
    }
  };
  await Promise.all(Array.from({ length: Math.min(+opt('--jobs') || 4, countries.length) }, worker));
  if (EXTRAS || named.includes('map')) {
    await mapPage(browser, base);
    for (const r of results.filter(r => r.cc === 'map')) console.log(`${r.ok ? 'ok  ' : 'FAIL'} ${r.what}${r.ok ? '' : ': ' + r.msg}`);
  }
  if (EXTRAS) {
    await comparePage(browser, base);
    for (const cc of ['be', 'gb']) await basisSwitch(browser, base, cc);
    for (const r of results.filter(r => r.what === 'compare page' || r.what === 'basis switch')) console.log(`${r.ok ? 'ok  ' : 'FAIL'} ${r.cc} ${r.what}${r.ok ? '' : ': ' + r.msg}`);
  }
  await browser.close();
  server.close();
  const bad = results.filter(r => !r.ok).length;
  console.log(`\n${results.length - bad}/${results.length} checks passed across ${countries.length} countries${EXTRAS ? ' and the compare page' : ''}`);
  process.exit(bad ? 1 : 0);
})();
