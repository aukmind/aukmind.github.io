// The app itself, clicked through in headless Chromium: what is on screen is what gets saved, and nothing else.
import { test, before, after, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { serve, launch } from '../../pdfmerge/tests/browser.mjs';
import { fixture } from './fixtures.mjs';
import { headerSize } from '../js/img/size.js';

let site, browser, page;
before(async () => {
    site = new URL('/image/', await serve()).href;
    browser = await launch();
});
after(async () => {
    await browser.close();
    process.exit();
});
afterEach(async () => {
    const { errors } = page;
    await page.context().close();
    assert.deepEqual(errors, []);
});

async function start(options = {}) {
    const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, ...options });
    page = await context.newPage();
    page.setDefaultTimeout(15000);
    page.errors = [];
    page.on('pageerror', e => page.errors.push(e.message));
    await page.goto(site);
}
const phone = { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true };

// A noisy picture (so quality matters) as { name, mimeType, buffer }.
async function photo(name, { width = 800, height = 600, quality = 0.8, type = 'image/jpeg', noise = true } = {}) {
    const bytes = await page.evaluate(async ([w, h, q, t, noise]) => {
        const c = new OffscreenCanvas(w, h), ctx = c.getContext('2d');
        ctx.fillStyle = '#ddd';
        ctx.fillRect(0, 0, w, h);
        if (noise) for (let i = 0; i < 4000; i++) {
            ctx.fillStyle = `hsl(${(i * 47) % 360} 60% 50%)`;
            ctx.fillRect((i * 7919) % w, (i * 104729) % h, 9, 9);
        }
        return [...new Uint8Array(await (await c.convertToBlob({ type: t, quality: q })).arrayBuffer())];
    }, [width, height, quality, type, noise]);
    return { name, mimeType: type, buffer: Buffer.from(bytes) };
}
async function choose(button, files) {
    const [chooser] = await Promise.all([page.waitForEvent('filechooser'), button.click()]);
    await chooser.setFiles(files);
}
async function open(...files) {
    await choose(page.locator('.landing__cta').first(), files);
    await page.waitForFunction(n => document.querySelectorAll('.image-card__img').length === n && !document.querySelector('.image-card__loading'), files.length);
}
const tool = (label) => page.locator('.rail__item', { hasText: label }).click();
const button = (name) => page.getByRole('button', { name, exact: true });
async function saved(click) {
    const [file] = await Promise.all([page.waitForEvent('download'), click()]);
    return { name: file.suggestedFilename(), bytes: await readFile(await file.path()) };
}
const download = () => saved(() => page.locator('.docbar__download button').first().click());
const sizeOf = ({ bytes }) => { const { width, height } = headerSize(bytes); return [width, height]; };
const leaveBlocked = () => page.evaluate(() => !window.dispatchEvent(new Event('beforeunload', { cancelable: true })));
const drag = async (locator, [x0, y0], [x1, y1]) => {
    await page.waitForTimeout(100);
    const b = await locator.boundingBox();
    await page.mouse.move(b.x + x0 * b.width, b.y + y0 * b.height);
    await page.mouse.down();
    await page.mouse.move(b.x + x1 * b.width, b.y + y1 * b.height, { steps: 4 });
    await page.mouse.up();
};
async function pinch(selector) {
    await page.waitForTimeout(300);
    const cdp = await page.context().newCDPSession(page);
    const b = await page.locator(selector).boundingBox();
    const x = b.x + b.width / 2, y = b.y + b.height / 2;
    const send = (type, ...points) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: points.map(([x, y], id) => ({ x, y, id })) });
    await send('touchStart', [x - 20, y]);
    await send('touchMove', [x - 24, y]);
    await send('touchStart', [x - 24, y], [x + 20, y]);
    for (let i = 1; i < 6; i++) await send('touchMove', [x - 24 - i * 8, y], [x + 20 + i * 8, y]);
    await send('touchEnd');
    await page.waitForFunction(() => document.querySelector('.stage__zoom-level').textContent !== '100%');
}
// Bounding box of the pixels a test accepts, as fractions of the picture.
const boundsOf = (bytes, colour) => page.evaluate(async ([bytes, [r, g, b]]) => {
    const image = await createImageBitmap(new Blob([new Uint8Array(bytes)]));
    const c = new OffscreenCanvas(image.width, image.height), ctx = c.getContext('2d');
    ctx.drawImage(image, 0, 0);
    const d = ctx.getImageData(0, 0, c.width, c.height).data;
    let x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1;
    for (let i = 0; i < d.length; i += 4) {
        if (Math.abs(d[i] - r) + Math.abs(d[i + 1] - g) + Math.abs(d[i + 2] - b) > 90) continue;
        const x = (i / 4) % c.width, y = Math.floor(i / 4 / c.width);
        x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
    }
    return [x0 / c.width, y0 / c.height, (x1 + 1) / c.width, (y1 + 1) / c.height];
}, [[...bytes], colour]);
const near = (a, b, by, what) => a.forEach((v, i) => assert.ok(Math.abs(v - b[i]) <= by, `${what}: ${a.map(n => n.toFixed(3))} against ${b.map(n => n.toFixed(3))}`));

test('pinching to zoom leaves nothing on the photo', async () => {
    await start(phone);
    await open(await photo('a.jpg'));
    await tool('Blur');
    await pinch('.blur-layer');
    assert.equal(await page.locator('.blur-box').count(), 0);
    await tool('Annotate');
    for (const mode of ['Text', 'Arrow', 'Draw']) {
        await page.locator(`.palette__btn[title="${mode}"]`).click();
        await page.locator('.stage__zoom-level').click();
        await pinch('.annot');
        assert.equal(await page.locator('.annot__item').count(), 0, mode);
    }
    await tool('Crop');
    const before = await page.locator('.crop__size').textContent();
    await pinch('.crop');
    assert.equal(await page.locator('.crop__size').textContent(), before);
    assert.equal(await leaveBlocked(), false);
});

test('a tap still places a blur box and a text', async () => {
    await start(phone);
    await open(await photo('a.jpg'));
    await tool('Blur');
    await page.locator('.blur-layer').tap();
    assert.equal(await page.locator('.blur-box').count(), 1);
    await tool('Annotate');
    await page.locator('.annot').tap();
    assert.equal(await page.locator('.annot__item').count(), 1);
    await page.waitForFunction(() => document.activeElement.tagName === 'TEXTAREA');
});

test('annotations are saved where they were shown', async () => {
    await start();
    await open(await photo('a.png', { type: 'image/png', noise: false }));
    await tool('Annotate');
    await page.waitForTimeout(300);
    await page.locator('.annot').click({ position: { x: 100, y: 80 } });
    await page.locator('.editor__props textarea').fill('HEH');
    await page.locator('.editor__props .n-slider').first().click({ position: { x: 150, y: 5 } });
    await page.evaluate(() => document.activeElement.blur());
    await page.locator('.annot__svg text').waitFor();
    const shot = await page.locator('.annot').screenshot();
    const { bytes } = await download();
    const red = [225, 29, 72];
    near(await boundsOf(bytes, red), await boundsOf(shot, red), 0.006, 'text');
});

test('a filled box is saved at the size shown', async () => {
    await start();
    await open(await photo('a.png', { type: 'image/png', noise: false }));
    await tool('Annotate');
    await page.locator('.palette__btn', { hasText: 'Box' }).click();
    await page.locator('.inline-switch', { hasText: 'Filled shapes' }).locator('.n-switch').click();
    await page.locator('.editor__props .n-slider').nth(1).click({ position: { x: 150, y: 5 } });
    await drag(page.locator('.annot'), [0.2, 0.2], [0.6, 0.7]);
    await page.locator('.palette__btn', { hasText: 'Select' }).click();
    const shot = await page.locator('.annot').screenshot();
    const { bytes } = await download();
    const red = [225, 29, 72];
    near(await boundsOf(bytes, red), await boundsOf(shot, red), 0.006, 'box');
});

test('Compress never makes a file bigger', async () => {
    await start();
    const file = await photo('a.jpg', { quality: 0.3 });
    await open(file);
    await tool('Compress');
    const { bytes } = await saved(() => button('Compress & save 1 image').click());
    assert.ok(bytes.length <= file.buffer.length + 200, `${file.buffer.length} → ${bytes.length}`);
});

test('a size limit counts the metadata, and leaves files already under it alone', async () => {
    await start();
    const small = await photo('small.jpg', { width: 200, height: 100 });
    await open(await photo('big.jpg', { width: 1600, height: 1200, quality: 0.95 }), small);
    await tool('Compress');
    await page.getByText('File size', { exact: true }).click();
    await page.locator('.size-target input').fill('60');
    await page.locator('.size-target input').press('Enter');
    const files = [];
    page.on('download', async d => files.push({ name: d.suggestedFilename(), bytes: await readFile(await d.path()) }));
    await button('Compress & save 2 images').click();
    await page.getByText(/Saved 2 images/).waitFor();
    await page.waitForTimeout(300);
    const big = files.find(f => f.name === 'big.jpg').bytes, kept = files.find(f => f.name === 'small.jpg').bytes;
    assert.ok(big.length <= 60 * 1024 && big.length > 50 * 1024, `${big.length} bytes`);
    assert.ok(kept.includes(small.buffer.subarray(-500)), 'same pixels, bit for bit');
});

test('an untouched WebP is copied, not encoded again', async () => {
    await start();
    const file = await photo('a.webp', { type: 'image/webp' });
    await open(file);
    assert.ok((await download()).bytes.equals(file.buffer));
});

test('a crop box set but not applied is in the download, as one undo step', async () => {
    await start();
    await open(await photo('a.jpg'));
    await tool('Crop');
    await drag(page.locator('.crop'), [0.01, 0.01], [0.5, 0.5]);
    assert.equal(await leaveBlocked(), true);
    const [w, h] = sizeOf(await download());
    assert.ok(Math.abs(w - 392) < 6 && Math.abs(h - 294) < 6, `${w}×${h}`);
    await button('Undo change').click();
    assert.deepEqual(sizeOf(await download()), [800, 600]);
});

test('looking at Crop changes nothing; a box carried to the next photo waits for its own crop', async () => {
    await start();
    await open(await photo('a.jpg'), await photo('b.jpg'));
    await tool('Crop');
    await drag(page.locator('.crop'), [0.01, 0.01], [0.5, 0.5]);
    await page.locator('.pagenav button').last().click();
    await tool('Convert');
    const sizes = await page.locator('.image-card__meta').allTextContents();
    assert.match(sizes[0], /^39\d×29\d/);
    assert.match(sizes[1], /^800×600/);
});

test('Resize to a longest side leaves smaller photos alone', async () => {
    await start();
    await open(await photo('small.jpg'), await photo('big.jpg', { width: 2400, height: 1200 }));
    await tool('Resize');
    await page.locator('.size-target button', { hasText: '1080' }).click();
    await button('Resize 2 images').click();
    await page.getByText('Resized 1 image').waitFor();
    assert.deepEqual((await page.locator('.image-card__meta').allTextContents()).map(t => t.trim()), ['800×600', '1080×540']);
});

test('coming back to Watermark shows the logo the photo carries', async () => {
    await start();
    await open(await photo('a.jpg'));
    await tool('Watermark');
    await page.locator('.editor__props').getByText('Logo', { exact: true }).click();
    await choose(button('Choose a logo'), [await photo('logo.png', { width: 60, height: 60, type: 'image/png' })]);
    await button('Apply').click();
    await page.getByText('Watermarked 1 image').waitFor();
    await tool('Convert');
    await tool('Watermark');
    await page.locator('.wm-logo').waitFor();
    await button('Change logo').waitFor();
    await tool('Convert');
    await download();
    assert.equal(await leaveBlocked(), false);
});

test('a photo that could not be saved still counts as unsaved', async () => {
    await start();
    await open(await photo('a.jpg'));
    await tool('Resize');
    await page.getByText('Width × height').click();
    await page.getByPlaceholder('Width').fill('20000');
    await page.getByPlaceholder('Height').fill('20000');
    await page.getByPlaceholder('Height').press('Enter');
    await button('Resize 1 image').click();
    await page.locator('.docbar__download button').first().click();
    await page.getByText(/larger than this browser can draw/).waitFor();
    assert.equal(await leaveBlocked(), true);
});

test('HEIC opens and saves as JPG', async () => {
    await start();
    await open({ name: 'grid.heic', mimeType: 'image/heic', buffer: Buffer.from(fixture('grid.heic')) });
    const file = await download();
    assert.equal(file.name, 'grid.jpg');
    assert.deepEqual(sizeOf(file), [100, 120]);
});

test('metadata: XMP dates become Exif dates, and the camera serial is read back', async () => {
    await start();
    const tags = await page.evaluate(async () => {
        const m = await import('/image/js/img/meta.js');
        const c = new OffscreenCanvas(8, 8);
        c.getContext('2d');
        const jpeg = new Uint8Array(await (await c.convertToBlob({ type: 'image/jpeg' })).arrayBuffer());
        const xmp = new TextEncoder().encode('http://ns.adobe.com/xap/1.0/\0<x:xmpmeta xmlns:x="adobe:ns:meta/"><rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"><rdf:Description xmlns:xmp="http://ns.adobe.com/xap/1.0/" xmp:CreateDate="2024-05-31T14:05:00+02:00"/></rdf:RDF></x:xmpmeta>');
        const withExif = m.spliceExif(jpeg, m.buildExif({ BodySerialNumber: 'AB-1' }), 'jpeg');
        const size = xmp.length + 2;
        return (await m.readMeta(new Blob([withExif.slice(0, 2), new Uint8Array([0xff, 0xe1, size >> 8, size & 255]), xmp, withExif.slice(2)]))).tags;
    });
    assert.deepEqual(tags, { CreateDate: '2024:05:31 14:05:00', BodySerialNumber: 'AB-1' });
});

test('a transparent picture named .jpg keeps its transparency on screen once edited', async () => {
    await start();
    const buffer = Buffer.from(await page.evaluate(async () => {
        const c = new OffscreenCanvas(100, 100), ctx = c.getContext('2d');
        ctx.fillStyle = '#e11d48';
        ctx.fillRect(40, 40, 20, 20);
        return [...new Uint8Array(await (await c.convertToBlob()).arrayBuffer())];
    }));
    await open({ name: 'a.jpg', mimeType: 'image/jpeg', buffer });
    const before = await page.locator('.image-card__img').getAttribute('src');
    await tool('Rotate');
    await button('Right').click();
    await page.waitForFunction(src => document.querySelector('.image-card__img').src !== src, before);
    const alpha = await page.evaluate(async () => {
        const b = await createImageBitmap(await (await fetch(document.querySelector('.image-card__img').src)).blob());
        const ctx = new OffscreenCanvas(1, 1).getContext('2d');
        ctx.drawImage(b, 0, 0);
        return ctx.getImageData(0, 0, 1, 1).data[3];
    });
    assert.equal(alpha, 0);
});

test('index.html preloads every module the page starts with, and only those', async () => {
    await start();
    const [listed, loaded] = await page.evaluate(() => [
        [...document.querySelectorAll('link[rel=modulepreload]')].map(l => new URL(l.href).pathname).sort(),
        [...new Set(performance.getEntriesByType('resource').map(r => new URL(r.name)).filter(u => u.origin === location.origin && u.pathname.endsWith('.js')).map(u => u.pathname))].sort(),
    ]);
    const { readFileSync } = await import('node:fs');
    const wanted = new Set();
    const walk = (url) => {
        if (wanted.has(url)) return;
        wanted.add(url);
        const source = readFileSync(new URL(`../..${url}`, import.meta.url), 'utf8');
        for (const [, to] of source.matchAll(/^(?:import|export)\b[^;]*?from '([^']+)'/gm)) walk(new URL(to, `http://x${url}`).pathname);
    };
    walk('/image/js/main.js');
    assert.deepEqual(listed, [...wanted].sort());
    assert.deepEqual(listed.filter(u => !loaded.includes(u)), []);
});

test('two fingers move a zoomed photo', async () => {
    await start(phone);
    await open(await photo('a.jpg'));
    await tool('Blur');
    await pinch('.blur-layer');
    const cdp = await page.context().newCDPSession(page);
    const send = (type, ...points) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: points.map(([x, y], id) => ({ x, y, id })) });
    const at = () => page.evaluate(() => { const el = document.querySelector('.stage__scroll'); return [el.scrollLeft, el.scrollTop]; });
    const b = await page.locator('.stage__scroll').boundingBox();
    const x = b.x + b.width / 2, y = b.y + b.height / 2;
    const [left, top] = await at();
    await send('touchStart', [x - 30, y], [x + 30, y]);
    for (let i = 1; i < 6; i++) {
        await send('touchMove', [x - 30 - i * 10, y - i * 8], [x + 30 - i * 10, y - i * 8]);
        await page.waitForTimeout(40);
    }
    await send('touchEnd');
    const [left2, top2] = await at();
    assert.ok(Math.abs(left2 - left - 50) < 4 && Math.abs(top2 - top - 40) < 4, `moved ${left2 - left}, ${top2 - top}`);
    assert.equal(await page.locator('.blur-box').count(), 0);
});
