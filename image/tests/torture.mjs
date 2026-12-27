// Puts every image of a folder through the app: node tests/torture.mjs <folder> [name filter] (JOBS=n: pages at once)
import { readdirSync, existsSync, mkdirSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { serve, serveFiles, launch } from '../../pdfmerge/tests/browser.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const folder = path.resolve(process.argv[2]);
const filter = process.argv[3] || '';
const jobs = Number(process.env.JOBS) || 2; // pages at once; each one decodes with workers of its own
const IMAGE = /\.(jpe?g|png|webp|gif|bmp|avif|hei[cf])$/i;
const LIMIT = 300_000;
const known = JSON.parse(await readFile(path.join(here, 'corpora-known.json'), 'utf8'))[path.basename(folder)] || {};

const files = readdirSync(folder, { recursive: true }).filter(f => IMAGE.test(f) && !f.startsWith('.') && f.includes(filter)).sort();
// HEIC has no decoder in headless Chromium: libheif through Python gives the picture to compare with.
const python = [path.join(here, '../.venv/bin/python'), 'python3'].find(p => spawnSync(p, ['-c', 'import pillow_heif']).status === 0);
const refs = path.join(folder, '.references');
if (python && files.some(f => /\.hei[cf]$/i.test(f))) {
    mkdirSync(refs, { recursive: true });
    spawnSync(python, ['-I', path.join(here, 'heic-reference.py'), folder, refs], { stdio: 'inherit' });
} else if (files.some(f => /\.hei[cf]$/i.test(f))) console.log('No pillow_heif in Python: HEIC colours are not checked');

serveFiles(folder);
const site = await serve();
const browser = await launch();
const open = async () => {
    const page = await browser.newPage();
    await page.goto(new URL('/image/', site).href);
    await page.evaluate(async () => { window.torture = await import('/image/tests/torture-page.js'); });
    return page;
};
const link = (f) => `/__files/${f.split(path.sep).map(encodeURIComponent).join('/')}`;
let bad = 0, expected = 0, refused = 0, next = 0;

async function work() {
    let page = await open();
    while (next < files.length) {
        const f = files[next++];
        const reference = `.references/${f.replaceAll(path.sep, '__')}.png`;
        let timer, result;
        const late = new Promise((_, no) => { timer = setTimeout(() => no(new Error(`no answer in ${LIMIT / 1000} s`)), LIMIT); });
        try {
            result = await Promise.race([page.evaluate(([u, n, r]) => window.torture.run(u, n, r), [link(f), path.basename(f), existsSync(path.join(folder, reference)) ? link(reference) : null]), late]);
        } catch (err) {
            result = { problems: [err.message.split('\n')[0]], notes: [] };
            await page.close().catch(() => {});
            page = await open();
        }
        clearTimeout(timer);
        if (result.notes.some(n => n.startsWith('refused'))) refused++;
        const news = result.problems.filter(p => !(known[f] || []).some(k => p.startsWith(k)));
        expected += result.problems.length - news.length;
        if (news.length) bad++;
        for (const p of news) console.log(`FAIL ${f}\n     ${p}`);
    }
}
await Promise.all(Array.from({ length: Math.min(jobs, files.length) }, work));
console.log(`${files.length} files · ${bad} with problems · ${expected} known problems · ${refused} unreadable everywhere, refused politely`);
await browser.close();
process.exit(bad ? 1 : 0);
