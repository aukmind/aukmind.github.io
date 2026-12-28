// The Measure tool on photos: drawn into saved pictures, live in a PDF, and back again.
import { test, before, after, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { serve, launch } from '../../pdfmerge/tests/browser.mjs';
import { load } from '../../pdfmerge/tests/fixtures.mjs';
import { geometryOfPage } from '../../pdfmerge/js/pdf/geometry.js';
import { readMeasures } from '../../shared/measure/pdf.js';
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

async function start(count = 1) {
    page = await (await browser.newContext({ viewport: { width: 1280, height: 900 } })).newPage();
    page.setDefaultTimeout(15000);
    page.errors = [];
    page.on('pageerror', e => page.errors.push(e.message));
    await page.goto(site);
    const bytes = await page.evaluate(async () => {
        const c = new OffscreenCanvas(800, 600), ctx = c.getContext('2d');
        ctx.fillStyle = '#dde';
        ctx.fillRect(0, 0, 800, 600);
        return [...new Uint8Array(await (await c.convertToBlob({ type: 'image/png' })).arrayBuffer())];
    });
    await open(Array.from({ length: count }, (_, i) => ({ name: `p${i + 1}.png`, mimeType: 'image/png', buffer: Buffer.from(bytes) })));
}
async function open(files) {
    const [chooser] = await Promise.all([page.waitForEvent('filechooser'), page.locator('.landing__cta').first().click()]);
    await chooser.setFiles(files);
    await page.waitForFunction(n => document.querySelectorAll('.image-card__img').length === n && !document.querySelector('.image-card__loading'), files.length);
}
const tool = async (label) => {
    await page.locator('.rail__item', { hasText: label }).click();
    if (label === 'Measure') await page.locator('.stage__img').waitFor();
};
const mode = (label) => page.locator(`.palette__btn[title^="${label} ("]`).click();
const button = (name) => page.getByRole('button', { name, exact: true });
const list = () => page.locator('.measure-side__item').evaluateAll(all => all.map(el => `${el.querySelector('span').textContent}: ${el.querySelector('b').textContent}`));
const click = async (...points) => {
    const b = await page.locator('.measure').boundingBox();
    for (const [x, y] of points) await page.mouse.click(b.x + x * b.width, b.y + y * b.height);
};
async function saved(item) {
    const [file] = await Promise.all([page.waitForEvent('download'), (async () => {
        if (!item) return page.locator('.docbar__download button').first().click();
        await page.locator('[title="More ways to save"]').click();
        await page.getByRole('menuitem', { name: item }).click();
    })()]);
    return readFile(await file.path());
}
async function calibrate() {
    await page.locator('.measure-scale-btn').click();
    await button('Draw over it').click();
    await page.locator('.measure-scale').waitFor({ state: 'detached' });
    await click([0.25, 0.9], [0.75, 0.9]);
    await page.getByLabel('Its real length').fill('4 m');
    await page.keyboard.press('Enter');
    await page.locator('.measure-scale-btn', { hasText: /Scale \d/ }).waitFor();
}
const reds = (bytes) => page.evaluate(async (list) => {
    const image = await createImageBitmap(new Blob([new Uint8Array(list)]));
    const ctx = new OffscreenCanvas(image.width, image.height).getContext('2d');
    ctx.drawImage(image, 0, 0);
    const { data } = ctx.getImageData(0, 0, image.width, image.height);
    let n = 0;
    for (let i = 0; i < data.length; i += 4) if (data[i] > data[i + 1] + 100) n++;
    return n;
}, [...bytes]);
const near = (a, b, by) => assert.ok(Math.abs(a - b) <= by, `${a} is not ${b}`);
const number = (text) => parseFloat(text.match(/: ([\d.]+) m²?$/)[1]);

test('measures are drawn into a photo, stay editable after a crop, and undo', async () => {
    await start();
    await tool('Measure');
    await mode('Distance');
    await click([0.1, 0.1], [0.6, 0.1]);
    assert.deepEqual(await list(), ['Distance 1: 400 px']);
    await calibrate();
    await mode('Rectangle');
    await click([0.5, 0.3], [0.75, 0.6]);
    near(number((await list())[1]), 2 * 1.8, 0.03);
    const png = await saved();
    assert.deepEqual([headerSize(png).width, headerSize(png).height], [800, 600]);
    assert.ok(await reds(png) > 500);

    await tool('Crop');
    await page.locator('.stage__img').waitFor();
    await page.locator('.crop__handle--nw').hover();
    const b = await page.locator('.crop').boundingBox();
    await page.mouse.down();
    await page.mouse.move(b.x + b.width * 0.4, b.y + b.height * 0.02, { steps: 4 });
    await page.mouse.up();
    await tool('Measure');
    assert.equal((await list()).length, 2);
    near(number((await list())[1]), 2 * 1.8, 0.03);
    assert.ok(await page.locator('.stage__page').evaluate(el => el.clientWidth / el.clientHeight) < 1.2, 'the photo is cropped');
    await mode('Select');
    await page.locator('.measure-side__item').last().click();
    await page.keyboard.press('Delete');
    assert.equal((await list()).length, 1);
    await page.keyboard.press('Control+z');
    assert.equal((await list()).length, 2);
    await page.evaluate(() => document.activeElement.blur());
    await page.keyboard.press('Control+z');
    await page.keyboard.press('Control+z');
    await page.waitForFunction(() => { const el = document.querySelector('.stage__page'); return !el || el.clientWidth / el.clientHeight > 1.3; });
});

test('one scale for all photos, each with its own measures', async () => {
    await start(2);
    await tool('Measure');
    await calibrate();
    await mode('Distance');
    await click([0.25, 0.5], [0.75, 0.5]);
    await page.locator('.measure-scale-btn').click();
    await button('Use on all 2 photos').click();
    await page.getByText('Same scale on 2 photos').waitFor();
    await page.locator('[title^="Next photo"]').click();
    await page.locator('.measure-side__group', { hasText: 'p1.png' }).waitFor();
    await page.locator('.measure-scale-btn').click();
    await page.locator('.measure-scale').waitFor({ state: 'detached' });
    await mode('Distance');
    await click([0.25, 0.5], [0.5, 0.5]);
    assert.deepEqual((await list()).map(number).map(v => v.toFixed(1)), ['4.0', '2.0']);
});

test('a PDF gets live measures, and they come back from one', async () => {
    await start();
    await tool('Measure');
    await calibrate();
    await mode('Rectangle');
    await click([0.25, 0.3], [0.5, 0.6]);
    await mode('Circle');
    await click([0.5, 0.6], [0.6, 0.6]);
    await mode('Select');
    await click([0.3, 0.4]);
    await page.keyboard.down('Shift');
    await click([0.55, 0.65]);
    await page.keyboard.up('Shift');
    await button('Difference').first().click();
    await page.locator('.measure-side__item', { hasText: 'Difference' }).waitFor();
    const before = (await list()).map(number);
    const pdf = await saved('Make a PDF');
    const doc = await load(pdf);
    const { pages: [{ items, scale }] } = readMeasures(doc, doc.getPages().map(geometryOfPage));
    assert.deepEqual(items.map(m => m.type), ['rectangle', 'circle', 'difference']);
    assert.ok(scale.ratio > 0);

    await page.evaluate(() => { document.querySelector('[title="Close all images"]').click(); });
    await page.locator('.landing__cta').first().waitFor();
    await open([{ name: 'plan.pdf', mimeType: 'application/pdf', buffer: pdf }]);
    assert.equal(await page.evaluate(() => !window.dispatchEvent(new Event('beforeunload', { cancelable: true }))), false, 'nothing to save yet');
    await tool('Measure');
    (await list()).map(number).forEach((v, i) => near(v, before[i], 0.02));
    const picture = await page.evaluate(async () => [...new Uint8Array(await (await fetch(document.querySelector('.stage__img').src)).arrayBuffer())]);
    assert.equal(await reds(picture), 0, 'the picture under them is clean');
});
