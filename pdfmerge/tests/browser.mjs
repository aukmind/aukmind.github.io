import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { existsSync, readdirSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png' };
let server, browser, filesRoot = null;

// Also serves a folder outside the site, under /__files/.
export const serveFiles = (folder) => { filesRoot = folder; };

// Playwright can't download browsers on every distro: fall back to the newest cached headless shell.
export async function launch() {
    if (process.env.CHROMIUM_PATH) return chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
    try {
        return await chromium.launch();
    } catch (err) {
        const cache = path.join(os.homedir(), '.cache/ms-playwright');
        const shells = existsSync(cache) ? readdirSync(cache).filter(d => d.startsWith('chromium_headless_shell-')).sort().reverse() : [];
        for (const dir of shells) for (const sub of readdirSync(path.join(cache, dir))) {
            const executablePath = path.join(cache, dir, sub, 'chrome-headless-shell');
            if (existsSync(executablePath)) return chromium.launch({ executablePath });
        }
        throw err;
    }
}

export async function serve() {
    server = http.createServer(async (req, res) => {
        const url = decodeURIComponent(new URL(req.url, 'http://x').pathname);
        const root = filesRoot && url.startsWith('/__files/') ? filesRoot : ROOT;
        let file = path.join(root, root === ROOT ? url : url.slice('/__files'.length));
        if (file.endsWith('/')) file += 'index.html';
        try {
            if (!file.startsWith(root + path.sep)) throw new Error('outside');
            const body = await readFile(file);
            res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' }).end(body);
        } catch {
            res.writeHead(404).end();
        }
    });
    await new Promise(ok => server.listen(0, '127.0.0.1', ok));
    return `http://127.0.0.1:${server.address().port}/pdfmerge/`;
}

export async function openApp(hash = '') {
    const site = await serve();
    browser = await launch();
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    page.setDefaultTimeout(15000);
    page.errors = [];
    page.on('pageerror', e => page.errors.push(e.message));
    await page.goto(site + hash);
    return page;
}

export async function closeApp() {
    await browser?.close();
    server?.close();
}

async function pick(page, button, files) {
    const [chooser] = await Promise.all([page.waitForEvent('filechooser'), button.click()]);
    await chooser.setFiles(files);
}
const asFile = (name, bytes, mimeType = 'application/pdf') => ({ name, mimeType, buffer: Buffer.from(bytes) });

export async function openPdf(page, name, bytes) {
    await pick(page, page.locator('.landing__cta'), asFile(name, bytes));
    await page.locator('.page-card').first().waitFor();
}
export async function addPdf(page, name, bytes) {
    await pick(page, page.locator('.fab'), asFile(name, bytes));
    await page.getByText(/^\s*Added /).waitFor();
}
export const openTool = (page, label) => page.locator('.rail__item', { hasText: label }).click();

export async function download(page) {
    const [file] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Download', exact: true }).first().click()]);
    return { name: file.suggestedFilename(), bytes: await readFile(await file.path()) };
}
