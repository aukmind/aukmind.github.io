// Public PDF test suites, fetched on demand and never stored here: npm run test:corpora [name ...]
import { existsSync, mkdirSync } from 'node:fs';
import { execFileSync, spawnSync } from 'node:child_process';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Pinned, so a new failure means our code changed.
const SUITES = {
    pdf20: ['https://github.com/pdf-association/pdf20examples', 'c20f2c17bfcc4baab7cfe62e70fae64caf14d5fa'],
    pdfium: ['https://pdfium.googlesource.com/pdfium', '8d9f8aba18d48f3433103eae6851cde525821a26'],
    qpdf: ['https://github.com/qpdf/qpdf', '5ff75f866cd8a23149c78d445920f35d957603f4'],
    pdfjs: ['https://github.com/mozilla/pdf.js', '901028623eabe97a7bd611627200d4a3659de4aa'],
    vera: ['https://github.com/veraPDF/veraPDF-corpus', 'bb75f4f0073d9350dfd058c0162a367e6fadf25e'],
};
const here = path.dirname(fileURLToPath(import.meta.url));
const cache = process.env.PDF_CORPORA || path.join(os.homedir(), '.cache', 'aukmind-pdf-corpora');

function fetchSuite(name) {
    const [url, commit] = SUITES[name];
    const folder = path.join(cache, name);
    const git = (...args) => execFileSync('git', ['-C', folder, ...args], { stdio: ['ignore', 'pipe', 'inherit'] }).toString().trim();
    if (!existsSync(path.join(folder, '.git'))) {
        mkdirSync(folder, { recursive: true });
        git('init', '-q');
        git('remote', 'add', 'origin', url);
        git('sparse-checkout', 'set', '--no-cone', '*.pdf');
    }
    let have = '';
    try { have = git('rev-parse', '-q', '--verify', 'HEAD'); } catch {}
    if (have !== commit) {
        console.log(`Fetching ${name}…`);
        git('fetch', '-q', '--depth', '1', '--filter=blob:none', 'origin', commit);
        git('checkout', '-q', '--detach', commit);
    }
    return folder;
}

const wanted = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(SUITES);
let failed = false;
for (const name of wanted) {
    if (!SUITES[name]) throw new Error(`Unknown suite ${name}: use ${Object.keys(SUITES).join(', ')}`);
    const folder = fetchSuite(name);
    console.log(`\n== ${name}`);
    const jobs = String(Math.max(1, Math.floor(os.availableParallelism() * 0.6)));
    failed = spawnSync(process.execPath, [path.join(here, 'torture.mjs'), folder, '--jobs', jobs, '--known', path.join(here, 'corpora-known.json')], { stdio: 'inherit' }).status !== 0 || failed;
}
process.exitCode = failed ? 1 : 0;
