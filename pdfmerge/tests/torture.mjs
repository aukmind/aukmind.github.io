// Puts every PDF of a folder through the app: node tests/torture.mjs <folder> [--jobs 6] [--out report.json] [--match text] [--known known.json] [--shard 1/4]
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { serve, launch, closeApp, serveFiles } from './browser.mjs';

const args = process.argv.slice(2);
const opt = (name, fallback) => (args.includes(name) ? args[args.indexOf(name) + 1] : fallback);
const root = path.resolve(args[0]);
const LIMIT = 45000; // for each step: heavy files are fine as long as every step ends

const [shard, shards] = opt('--shard', '1/1').split('/').map(Number);
const seen = new Set();
const files = readdirSync(root, { recursive: true })
    .filter(f => /\.pdf$/i.test(f) && !f.startsWith('.git') && f.includes(opt('--match', '')))
    .filter((f) => {
        const hash = createHash('sha1').update(readFileSync(path.join(root, f))).digest('hex');
        return !seen.has(hash) && seen.add(hash);
    })
    .filter((_, i) => i % shards === shard - 1);
serveFiles(root);
const site = await serve();
const report = {};
const queue = [...files];

// A file can hang or kill its page, so each worker has a browser of its own to throw away.
async function fresh() {
    const browser = await launch();
    const page = await browser.newPage();
    await page.addInitScript(() => { window.pdfStuckAfter = 15000; });
    await page.goto(site);
    await page.addScriptTag({ type: 'module', url: '/pdfmerge/tests/torture-page.js' });
    await page.waitForFunction(() => window.tortureReady);
    return { browser, page };
}
async function worker() {
    let { browser, page } = await fresh();
    while (queue.length) {
        const file = queue.shift();
        let at = 'start';
        let since = Date.now();
        let watch;
        const stuck = new Promise((_, reject) => {
            watch = setInterval(() => {
                page.evaluate(() => window.tortureStep).then((s) => { if (s !== at) { at = s; since = Date.now(); } }, () => {});
                if (Date.now() - since > LIMIT) reject(new Error('too slow'));
            }, 500);
        });
        const run = page.evaluate(url => window.torture(url), `/__files/${file.split(path.sep).map(encodeURIComponent).join('/')}`);
        run.catch(() => {});
        try {
            report[file] = await Promise.race([run, stuck]);
        } catch (err) {
            const slow = err.message === 'too slow';
            report[file] = { info: { status: 'stopped' }, problems: { [slow ? 'timeout' : 'crash']: `during ${at}${slow ? '' : `: ${err.message.split('\n')[0].slice(0, 150)}`}` } };
            await Promise.race([browser.close().catch(() => {}), new Promise(ok => setTimeout(ok, 3000))]);
            ({ browser, page } = await fresh());
        }
        clearInterval(watch);
    }
    await browser.close();
}
await Promise.all(Array.from({ length: Number(opt('--jobs', 6)) }, worker));
await closeApp();

// Files that fail for a reason we know and can't fix here: listed as { file: reason }.
const known = opt('--known') ? JSON.parse(readFileSync(opt('--known'), 'utf8'))[path.basename(root)] || {} : {};
const failing = Object.entries(report).filter(([, r]) => Object.keys(r.problems).length);
const bad = failing.filter(([file]) => !known[path.basename(file)]);
const groups = {};
for (const [file, { problems }] of bad) for (const [step, message] of Object.entries(problems)) (groups[`${step}: ${message.replace(/[\d.]+/g, '#').slice(0, 110)}`] ??= []).push(file);
for (const [what, list] of Object.entries(groups).sort((a, b) => b[1].length - a[1].length)) console.log(`${String(list.length).padStart(4)}  ${what}  [${list.slice(0, 3).join(', ')}]`);
const status = {};
for (const { info } of Object.values(report)) { const s = info.refused ? `refused: ${info.refused}` : info.status; status[s] = (status[s] || 0) + 1; }
const cured = Object.keys(report).map(f => path.basename(f)).filter(f => known[f] && !failing.some(([file]) => path.basename(file) === f));
if (cured.length) console.log(`Listed as known but fine now: ${cured.join(', ')}`);
console.log(status, `${files.length} files, ${bad.length} with problems, ${failing.length - bad.length} known`);
if (opt('--out')) writeFileSync(opt('--out'), JSON.stringify(report, null, 1));
process.exitCode = bad.length ? 1 : 0;
