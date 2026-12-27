// Public image test sets, fetched on demand and never stored here: npm run test:corpora [name ...]
import { existsSync, mkdirSync } from 'node:fs';
import { execFileSync, spawnSync } from 'node:child_process';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ALL = ['*.jpg', '*.JPG', '*.jpeg', '*.png', '*.webp', '*.gif', '*.bmp', '*.avif', '*.heic', '*.HEIC', '*.heif', '*.svg'];
// Pinned, so a new failure means our code changed.
const SUITES = {
    exif: ['https://github.com/ianare/exif-samples', '5332a9cf0220e9c6c93f88a187daa90808051e10'],
    orientation: ['https://github.com/recurser/exif-orientation-examples', '219294e144531b0c01247913cb58b6f5531b5081'],
    heif: ['https://github.com/nokiatech/heif_conformance', '6ff1e33481d325296d8a787432453ef3fa91f591'],
    exifr: ['https://github.com/MikeKovarik/exifr', '6cbf6e921688faf7723e1f2e0b9e672d1f0aa21c', ['/test/fixtures/*']],
    webp: ['https://github.com/webmproject/libwebp-test-data', '06ddd96e276c2c638a72d39d3c0f340afd61978c'],
    png: ['https://github.com/lunapaint/pngsuite', '8cd768dd0d0063195174d0d01cacbd5a7d1e5605'],
    imagers: ['https://github.com/image-rs/image', '343be884276c8b4be19c261745ca9e378cbb1a94', ['/tests/images/**']],
};
const here = path.dirname(fileURLToPath(import.meta.url));
const cache = process.env.IMAGE_CORPORA || path.join(os.homedir(), '.cache', 'aukmind-image-corpora');

function fetchSuite(name) {
    const [url, commit, patterns = ALL] = SUITES[name];
    const folder = path.join(cache, name);
    const git = (...args) => execFileSync('git', ['-C', folder, ...args], { stdio: ['ignore', 'pipe', 'inherit'] }).toString().trim();
    if (!existsSync(path.join(folder, '.git'))) {
        mkdirSync(folder, { recursive: true });
        git('init', '-q');
        git('remote', 'add', 'origin', url);
        git('sparse-checkout', 'set', '--no-cone', ...patterns);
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
    failed = spawnSync(process.execPath, [path.join(here, 'torture.mjs'), folder], { stdio: 'inherit' }).status !== 0 || failed;
}
process.exitCode = failed ? 1 : 0;
