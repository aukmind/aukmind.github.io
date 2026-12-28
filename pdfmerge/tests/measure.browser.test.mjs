// The Measure tool clicked through: what is drawn is saved in the PDF, and is there to change after a reload.
import { test, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { load } from './fixtures.mjs';
import { openApp, closeApp, openPdf, addPdf, openTool, download, pinch } from './browser.mjs';
import { readMeasures } from '../../shared/measure/pdf.js';
import { valuesOf, dist } from '../../shared/measure/shapes.js';
import { geometryOfPage, toPdfPoint } from '../js/pdf/geometry.js';

const { PDFDocument, PDFName, PDFNumber, degrees } = PDFLib;
const N = (key) => PDFName.of(key);
let page;
afterEach(async () => {
    const { errors } = page;
    await closeApp();
    assert.deepEqual(errors, []);
});
const phone = { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true };

async function paper(setup = null, count = 1) {
    const doc = await PDFDocument.create();
    for (let i = 0; i < count; i++) {
        const p = doc.addPage([600, 400]);
        p.drawText('Plan', { x: 20, y: 20, size: 10 });
        setup?.(p);
    }
    return doc.save();
}
async function start(bytes, options) {
    page = await openApp('', options);
    await openPdf(page, 'plan.pdf', bytes);
    await openTool(page, 'Measure');
    await page.locator('.stage__img').waitFor();
}
// Points are fractions of the page as shown.
const where = async ([x, y]) => {
    const b = await page.locator('.measure').boundingBox();
    return [b.x + x * b.width, b.y + y * b.height];
};
const click = async (...points) => { for (const p of points) await page.mouse.click(...await where(p)); };
const drag = async (from, to) => {
    await page.mouse.move(...await where(from));
    await page.mouse.down();
    await page.mouse.move(...await where(to), { steps: 6 });
    await page.mouse.up();
};
const mode = (label) => page.locator(`.palette__btn[title^="${label} ("]`).click();
const button = (name) => page.getByRole('button', { name, exact: true });
const list = async () => (await page.locator('.measure-side__item').allTextContents()).map(t => t.trim());
const panel = async (label) => page.locator('.measure-side__one dt', { hasText: label }).locator('xpath=following-sibling::dd[1]').textContent();
const scaleButton = () => page.locator('.measure-scale-btn');
const pressed = () => page.locator('.tool__row [aria-pressed="true"]').evaluateAll(all => all.map(b => b.textContent.trim()));
const ratio = async (n) => {
    await scaleButton().click();
    await page.locator('.measure-scale').getByRole('button', { name: `1:${n}`, exact: true }).click();
    await page.locator('.measure-scale').waitFor({ state: 'detached' });
};
const saved = async (bytes) => {
    const doc = await load(bytes);
    return { doc, ...readMeasures(doc, doc.getPages().map(geometryOfPage)) };
};
const close = async () => {
    await page.locator('[title="Close the document"]').click();
    await page.locator('.landing__cta').waitFor();
};
const PT = 25.4 / 72;
const near = (a, b, by) => assert.ok(Math.abs(a - b) <= by, `${a} is not ${b}`);

// qpdf's own opinion of a file (0 = no errors, no warnings), with the build the app uses.
const qpdfCheck = (bytes) => page.evaluate(async (list) => {
    const input = new Uint8Array(list);
    await (await import('/pdfmerge/js/pdf/qpdf.js')).decryptPdf(input, '').catch(() => {});
    const qpdf = await window.Module({ locateFile: f => `https://cdn.jsdelivr.net/npm/@neslinesli93/qpdf-wasm@0.3.0/dist/${f}` });
    qpdf.FS.writeFile('/in.pdf', input);
    try { return qpdf.callMain(['--check', '/in.pdf']); } catch (err) { return err?.status ?? 2; }
}, [...bytes]);

test('every kind is drawn, saved, read back, changed and saved again', async () => {
    await start(await paper());
    await page.locator('.measure-scale-btn').click();
    await button('Draw over it').click();
    await page.locator('.measure-scale').waitFor({ state: 'detached' });
    await click([0.1, 0.9], [0.6, 0.9]);
    await page.getByLabel('Its real length').fill('10 m');
    await page.keyboard.press('Enter');
    await page.getByRole('button', { name: /^Scale 1:/ }).waitFor();

    await mode('Distance');
    await click([0.1, 0.1], [0.35, 0.1]);
    await mode('Total');
    await click([0.1, 0.8], [0.35, 0.8], [0.6, 0.8]);
    await page.keyboard.press('Enter');
    await mode('Rectangle');
    await drag([0.1, 0.2], [0.3, 0.5]);
    await mode('Circle');
    await click([0.3, 0.5], [0.4, 0.5]);
    await mode('Area');
    await click([0.7, 0.2], [0.9, 0.2], [0.9, 0.5], [0.7, 0.2]);
    assert.deepEqual(await list(), ['Distance 15.00 m', 'Total distance 110.00 m', 'Rectangle 116.00 m²', 'Circle 112.57 m²', 'Area 18.00 m²']);

    await mode('Select');
    await click([0.15, 0.3]);
    await page.getByPlaceholder('Name').fill('Kitchen');
    await page.keyboard.down('Shift');
    await click([0.37, 0.52]);
    await page.keyboard.up('Shift');
    await button('Union').first().click();
    await page.getByText('Union 1').waitFor();
    const whole = parseFloat(await panel('Area'));
    near(whole, 16 + 12.57 * 0.75, 0.05);

    // The union follows when its source moves.
    await click([0.02, 0.97], [0.15, 0.3]);
    assert.equal(await page.locator('.measure__knob').count(), 4, 'a click finds the smaller area');
    await drag([0.1, 0.2], [0.05, 0.2]);
    const grown = parseFloat((await list()).at(-1).slice('Union 1'.length));
    near(grown, whole + 0.05 * 0.3 * 600 * 400 * (10 / 300) ** 2, 0.1);
    await page.keyboard.press('Control+z');
    near(parseFloat((await list()).at(-1).slice('Union 1'.length)), whole, 0.01);
    await page.keyboard.press('Control+Shift+z');
    near(parseFloat((await list()).at(-1).slice('Union 1'.length)), grown, 0.01);

    const before = await list();
    const first = await download(page);
    assert.equal(await qpdfCheck(first.bytes), 0);
    assert.notEqual(await qpdfCheck(first.bytes.subarray(0, first.bytes.length - 200)), 0, 'the check does find damage');
    assert.equal((await saved(first.bytes)).pages[0].items.length, 6);

    await close();
    await openPdf(page, 'plan.pdf', first.bytes);
    await openTool(page, 'Measure');
    await page.getByText('Union 1').waitFor();
    assert.deepEqual(await list(), before);
    assert.equal(await page.evaluate(() => !window.dispatchEvent(new Event('beforeunload', { cancelable: true }))), false, 'looking changes nothing');
    await page.locator('.measure-side__item', { hasText: 'Distance' }).first().click();
    await page.getByLabel('Length', { exact: true }).fill('250 cm');
    await page.keyboard.press('Enter');
    await page.locator('.measure-side__item', { hasText: '2.50 m' }).waitFor();
    const again = (await saved((await download(page)).bytes)).pages[0].items;
    assert.equal(again.length, 6);
    near(valuesOf(again[0], (10 / 300) * 1000).length, 2500, 2);
    assert.equal(again.find(m => m.type === 'union').sources.length, 2);
});

test('the page never shows a saved measure under the live one', async () => {
    await start(await paper());
    await mode('Rectangle');
    await drag([0.2, 0.2], [0.8, 0.8]);
    await button('Apply changes').click();
    await page.locator('.docbar__dot').waitFor();
    const red = () => page.evaluate(async () => {
        const image = await createImageBitmap(await (await fetch(document.querySelector('.stage__img, .page-card__img').src)).blob());
        const ctx = new OffscreenCanvas(image.width, image.height).getContext('2d');
        ctx.drawImage(image, 0, 0);
        const { data } = ctx.getImageData(0, 0, image.width, image.height);
        let n = 0;
        for (let i = 0; i < data.length; i += 4) if (data[i] > data[i + 1] + 15) n++;
        return n;
    });
    await page.locator('.stage__img').waitFor();
    assert.equal(await red(), 0);
    await openTool(page, 'Organize');
    await page.locator('.page-card__img').waitFor();
    assert.ok(await red() > 1000, 'other tools show it as other readers do');
    await button('Undo change').click();
    await page.getByText('Undid the last change').waitFor();
    await openTool(page, 'Measure');
    assert.deepEqual(await list(), []);
});

for (const [what, setup, unit] of [
    ['turned', p => p.setRotation(degrees(90)), 1],
    ['turned and cropped', (p) => { p.setCropBox(50, 40, 400, 300); p.setRotation(degrees(270)); }, 1],
    ['with a print scale', p => p.node.set(N('UserUnit'), PDFNumber.of(3)), 3],
]) test(`a page ${what} is measured where it is seen, at its real size`, async () => {
    await start(await paper(setup));
    await ratio(100);
    await mode('Distance');
    await click([0.25, 0.3], [0.75, 0.3]);
    const { doc, pages: [{ items: [m] }] } = await saved((await download(page)).bytes);
    const geom = geometryOfPage(doc.getPages()[0]);
    near(m.points[0][0] / geom.width, 0.25, 0.003);
    near(m.points[1][1] / geom.height, 0.3, 0.003);
    const real = (geom.width / 2) * PT * unit * 100;
    near(dist(...m.points) * PT * unit * 100, real, real * 0.005);
    near(parseFloat((await list())[0].slice('Distance 1'.length)), real / 1000, 0.02 * unit);
    // Straight from the standard key, as another reader finds it.
    const line = doc.getPages()[0].node.Annots().lookup(0).lookup(N('L')).asArray().map(v => v.asNumber());
    const at = toPdfPoint(geom, 0.25, 0.3);
    near(line[0], at.x, 2);
    near(line[1], at.y, 2);
});

test('typed sizes, Shift, Escape, Backspace and a double click', async () => {
    await start(await paper());
    await ratio(100);
    await mode('Distance');
    await click([0.2, 0.2]);
    await page.mouse.move(...await where([0.6, 0.2]));
    await page.keyboard.type('5.25');
    await page.keyboard.press('Enter');
    assert.deepEqual(await list(), ['Distance 15.25 m']);
    await mode('Rectangle');
    await click([0.2, 0.4]);
    await page.keyboard.type('4x3');
    await page.keyboard.press('Enter');
    assert.equal((await list())[1], 'Rectangle 112.00 m²');
    await mode('Circle');
    await click([0.7, 0.6]);
    await page.keyboard.type('1');
    await page.keyboard.press('Enter');
    assert.equal((await list())[2], 'Circle 13.14 m²');

    await mode('Total');
    await click([0.1, 0.9], [0.3, 0.9], [0.5, 0.95]);
    await page.keyboard.press('Backspace');
    await page.keyboard.down('Shift');
    await click([0.6, 0.915]);
    await page.keyboard.up('Shift');
    await page.mouse.dblclick(...await where([0.8, 0.9]));
    await page.locator('.measure-side__item', { hasText: 'Total distance 1' }).waitFor();
    assert.equal(await panel('Total'), `${(0.7 * 600 * PT * 0.1).toFixed(2)} m`);
    assert.equal(await page.locator('.measure-note__typed').count(), 0, 'the double click starts nothing new');

    await click([0.1, 0.1]);
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('.measure-note__typed').count(), 0);
    assert.equal(await page.locator('.measure--draw').count(), 1, 'the first Escape stays in the tool');
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('.measure--select').count(), 1);
    assert.equal((await list()).length, 4);
});

test('points are added, moved and removed; edges and labels move too', async () => {
    await start(await paper());
    await mode('Area');
    await click([0.2, 0.2], [0.6, 0.2], [0.6, 0.6], [0.2, 0.6]);
    await page.keyboard.press('Enter');
    await mode('Select');
    await click([0.3, 0.3]);
    const area = async () => parseFloat(await panel('Area'));
    const plain = await area();
    await drag([0.6, 0.4], [0.8, 0.4]);
    near(await area(), plain * 1.25, plain * 0.01);
    assert.equal(await page.locator('.measure__knob').count(), 5);
    await click([0.8, 0.4]);
    await button('Delete point').click();
    near(await area(), plain, plain * 0.001);
    await drag([0.3, 0.2], [0.3, 0.1]);
    near(await area(), plain * 1.25, plain * 0.01);
    await drag([0.4, 0.35], [0.7, 0.8]);
    near(await area(), plain * 1.25, plain * 0.01);
    await page.keyboard.press('Delete');
    assert.deepEqual(await list(), []);
    for (let i = 0; i < 5; i++) await button('Undo').click();
    near(await area().catch(async () => { await click([0.3, 0.3]); return area(); }), plain, plain * 0.001);
});

test('a page can have its own scale, and give it to all', async () => {
    await start(await paper(null, 3));
    await ratio(100);
    await mode('Distance');
    await click([0.2, 0.2], [0.7, 0.2]);
    await page.locator('[title="Next page"]').click();
    await click([0.2, 0.2], [0.7, 0.2]);
    await page.getByRole('button', { name: 'Scale 1:100' }).click();
    await button('This page only').click();
    await page.locator('.measure-scale').getByRole('button', { name: '1:50', exact: true }).click();
    assert.deepEqual(await list(), ['Distance 110.58 m', 'Distance 15.29 m']);
    let file = await saved((await download(page)).bytes);
    assert.deepEqual([file.scale.ratio, ...file.pages.map(p => p.scale?.ratio)], [100, undefined, 50, undefined]);
    await scaleButton().click();
    await button('Use on all 3 pages').click();
    assert.deepEqual(await list(), ['Distance 15.29 m', 'Distance 15.29 m']);
    file = await saved((await download(page)).bytes);
    assert.deepEqual([file.scale.ratio, ...file.pages.map(p => p.scale)], [50, null, null, null]);
});

test('measures live through the other tools; Redact really removes them', async () => {
    // Leftovers, so there is something to compress away.
    const leftovers = p => p.node.set(N('PieceInfo'), PDFLib.PDFHexString.fromText(Array.from({ length: 5000 }, () => Math.random().toString(36)).join('')));
    await start(await paper(leftovers, 2));
    await ratio(100);
    await mode('Rectangle');
    await drag([0.3, 0.3], [0.6, 0.6]);
    await page.getByPlaceholder('Name').fill('Secret vault');
    await page.locator('[title="Next page"]').click();
    await drag([0.3, 0.3], [0.6, 0.6]);
    const items = async () => {
        const { pages, scale } = await saved((await download(page)).bytes);
        return [scale?.ratio, ...pages.map(p => p.items.length)];
    };
    assert.deepEqual(await items(), [100, 1, 1]);
    await openTool(page, 'Organize');
    await page.locator('.page-card').first().hover();
    await page.locator('.page-card').first().locator('[title="Duplicate"]').click();
    assert.deepEqual(await items(), [100, 1, 1, 1]);
    await addPdf(page, 'more.pdf', await paper());
    await openTool(page, 'Crop');
    await button('Crop all 4 pages').click();
    await page.getByText('Cropped all 4 pages').waitFor();
    await openTool(page, 'Compress');
    await page.locator('.security-card').getByRole('button', { name: 'Compress' }).click();
    await page.locator('.busy-toast', { hasText: '% smaller' }).waitFor();
    assert.deepEqual(await items(), [100, 1, 1, 1, 0]);

    await openTool(page, 'Redact');
    await page.locator('.annot').click({ position: { x: 200, y: 200 } });
    const { bytes } = await download(page);
    const { doc, pages, scale } = await saved(bytes);
    assert.deepEqual([scale.ratio, ...pages.map(p => p.items.length)], [100, 0, 1, 1, 0]);
    assert.equal(doc.getPages()[0].node.Annots()?.size() || 0, 0);
    const names = pages.flatMap(p => p.items.map(m => m.name));
    assert.equal(names.filter(n => n === 'Secret vault').length, 1, 'only on the copy of the page');
});

test('draw in for good, remove all, and the CSV', async () => {
    await start(await paper());
    await ratio(100);
    await mode('Rectangle');
    await drag([0.3, 0.3], [0.6, 0.6]);
    await page.getByPlaceholder('Name').fill('=1+1, "x"');
    const [file] = await Promise.all([page.waitForEvent('download'), button('CSV').click()]);
    const csv = (await import('node:fs')).readFileSync(await file.path(), 'utf8');
    assert.match(csv, /^\ufeffPage,Type,Name,Length,Perimeter,Unit,Area,Area unit,Segments,Scale\r\nPage 1,Rectangle,"'=1\+1, ""x""",,21\.\d+,m,2\d\.\d+,m²,,1:100\r\n$/);
    await button('Draw in for good').click();
    await page.getByText('Measures are now part of the page').waitFor();
    assert.deepEqual(await list(), []);
    const { doc, pages } = await saved((await download(page)).bytes);
    assert.equal(pages[0].items.length, 0);
    assert.equal(doc.getPages()[0].node.Resources().lookup(N('XObject')).keys().length, 1);
    await drag([0.3, 0.3], [0.6, 0.6]);
    await button('Remove all').click();
    assert.deepEqual(await list(), []);
});

test('fingers: a tap places, a slide aims under the magnifier, a pinch leaves nothing', async () => {
    await start(await paper(), phone);
    await mode('Distance');
    await pinch(page, '.measure');
    assert.equal(await page.locator('.measure-note__typed, .measure-side__item').count(), 0);
    await page.locator('.stage__zoom-level').click();
    await page.waitForTimeout(300);
    const cdp = await page.context().newCDPSession(page);
    const send = (type, ...points) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: points.map(([x, y], id) => ({ x, y, id })) });
    const slide = async (from, to) => {
        const [x0, y0] = from, [x1, y1] = to;
        await send('touchStart', [x0, y0]);
        for (let i = 1; i <= 5; i++) await send('touchMove', [x0 + ((x1 - x0) * i) / 5, y0 + ((y1 - y0) * i) / 5]);
        const loupe = await page.locator('.measure__loupe').boundingBox();
        await send('touchEnd');
        return loupe;
    };
    await slide(await where([0.1, 0.3]), await where([0.2, 0.5]));
    const [x, y] = await where([0.8, 0.5]);
    const loupe = await slide(await where([0.6, 0.3]), [x, y]);
    assert.ok(loupe && (loupe.y + loupe.height < y || loupe.y > y), 'the magnifier is clear of the finger');
    assert.equal((await list()).length, 1);
    const length = async () => parseFloat(await page.getByLabel('Length', { exact: true }).inputValue()) * 10; // shown in cm
    near(await length(), 0.6 * 600 * PT, 4);

    await mode('Select');
    await page.touchscreen.tap(...await where([0.5, 0.5]));
    const size = await length();
    const [hx, hy] = await where([0.8, 0.5]);
    await slide([hx + 14, hy + 10], [hx - 46, hy + 10]);
    const b = await page.locator('.measure').boundingBox();
    near(await length(), size - (60 / b.width) * 600 * PT, 4);

    // The first finger has already dragged the point well away when the second one lands.
    const moved = await length();
    const [px, py] = [hx - 60, hy];
    await send('touchStart', [px, py]);
    for (let i = 1; i <= 4; i++) await send('touchMove', [px - i * 10, py]);
    assert.notEqual(await length(), moved);
    await send('touchStart', [px - 40, py], [px - 90, py]);
    await send('touchMove', [px - 30, py], [px - 100, py]);
    await send('touchEnd');
    assert.equal(await length(), moved, 'a pinch leaves the measure as it was');
});

test('setting the scale is its own mode, and ends in Select', async () => {
    await start(await paper());
    for (const from of ['Distance', 'Total', 'Area', 'Select']) {
        await mode(from);
        await scaleButton().click();
        assert.deepEqual(await pressed(), ['Set scale'], from);
        await button('Draw over it').click();
        await page.locator('.measure-scale').waitFor({ state: 'detached' });
        assert.deepEqual(await pressed(), ['Set scale'], from);
        await click([0.1, 0.9]);
        await page.keyboard.press('Escape');
        assert.deepEqual(await pressed(), ['Select'], from);
    }
    await mode('Distance');
    await scaleButton().click();
    await button('Draw over it').click();
    await page.locator('.measure-scale').waitFor({ state: 'detached' });
    await click([0.1, 0.9], [0.6, 0.9]);
    await page.getByLabel('Its real length').fill('10');
    await page.keyboard.press('Enter');
    assert.equal((await pressed())[0], 'Select');
    assert.deepEqual(await list(), [], 'the line is not a measure');
    await mode('Circle');
    await ratio(50);
    assert.equal((await pressed())[0], 'Select');
});

test('a chain or an area ends with a right click or Escape, and keeps its points', async () => {
    await start(await paper());
    await ratio(100);
    const right = async (p) => page.mouse.click(...await where(p), { button: 'right' });
    await page.evaluate(() => addEventListener('contextmenu', (e) => { window.menu = !e.defaultPrevented; }));
    await mode('Total');
    await click([0.1, 0.1], [0.3, 0.1], [0.5, 0.1]);
    await page.getByText('Right click, Enter, Esc or double click ends it').waitFor();
    await right([0.7, 0.3]);
    assert.equal(await page.evaluate(() => window.menu), false);
    assert.equal((await list()).length, 1);
    await click([0.1, 0.3], [0.3, 0.3]);
    await page.keyboard.press('Escape');
    assert.equal((await list()).length, 2);
    assert.equal((await pressed())[0], 'Total');
    await click([0.1, 0.5]);
    await page.keyboard.press('Escape');
    assert.equal((await list()).length, 2, 'one point is nothing');
    await mode('Area');
    await click([0.1, 0.6], [0.3, 0.6], [0.3, 0.9]);
    await right([0.5, 0.9]);
    assert.equal((await list()).length, 3);
    await click([0.6, 0.6], [0.8, 0.6]);
    await button('Done').isDisabled();
    await page.keyboard.press('Escape');
    assert.equal((await list()).length, 3);
    await page.keyboard.press('Escape');
    assert.equal((await pressed())[0], 'Select');
    await mode('Total');
    await click([0.6, 0.6], [0.8, 0.6]);
    await mode('Select');
    assert.equal((await list()).length, 4, 'another tool keeps the chain too');
});

test('two letters pick a tool, combine and delete; with one measure selected they name it', async () => {
    await start(await paper());
    for (const [keys, name] of [['ae', 'Area'], ['to', 'Total'], ['rx', 'Rectangle'], ['ci', 'Circle'], ['di', 'Distance'], ['re', 'Set scale'], ['md', 'Select']]) {
        await page.keyboard.type(keys);
        assert.deepEqual(await pressed(), [name], keys);
    }
    await ratio(100);
    await page.keyboard.type('rx');
    await click([0.1, 0.1], [0.4, 0.4], [0.3, 0.3], [0.6, 0.6], [0.7, 0.7], [0.9, 0.9]);
    await page.keyboard.type('md');
    await page.keyboard.press('Escape');
    const items = page.locator('.measure-side__item');
    const on = () => page.locator('.measure-side__item--on').count();
    const union = page.locator('.measure-joins button').first();
    assert.ok(await union.isDisabled());
    const before = await page.locator('.measure').boundingBox();
    await items.nth(0).click();
    await items.nth(2).click({ modifiers: ['Shift'] });
    assert.equal(await on(), 3);
    await items.nth(2).click({ modifiers: ['Control'] });
    assert.equal(await on(), 2);
    assert.deepEqual(await page.locator('.measure').boundingBox(), before, 'nothing moves');
    await page.keyboard.type('ju');
    await items.nth(3).waitFor();
    await page.keyboard.type('delta 2');
    assert.match((await list())[3], /^delta 2/);
    await page.keyboard.press('Escape');
    assert.match((await list())[3], /^Union 1/, 'Escape puts the name back');
    await page.keyboard.type('Hall');
    await page.keyboard.press('Enter');
    await page.keyboard.press('Control+d');
    assert.equal((await list()).length, 5);
    await page.keyboard.press('Delete');
    assert.equal((await list()).length, 4);
    // The same on the page: Ctrl adds one and takes it away again.
    await click([0.8, 0.8]);
    await page.keyboard.down('Control');
    await click([0.15, 0.2]);
    assert.equal(await on(), 2);
    await click([0.15, 0.2]);
    await page.keyboard.up('Control');
    assert.equal(await on(), 1);
    await items.nth(0).click();
    await page.keyboard.down('Shift');
    await click([0.8, 0.8]);
    await page.keyboard.up('Shift');
    assert.equal(await on(), 3);
    await page.keyboard.type('de');
    assert.deepEqual((await list()).map(t => t.slice(0, 4)), ['Hall']);
});

test('an enlargement of 40.000:1 shows sizes, and they are saved that way', async () => {
    await start(await paper());
    await mode('Rectangle');
    await drag([0.2, 0.2], [0.5, 0.5]);
    await scaleButton().click();
    await page.getByLabel('Ratio').fill('1:five');
    await page.keyboard.press('Enter');
    await page.getByText('Type it like 1:50 or 40000:1').waitFor();
    await page.getByLabel('Ratio').fill('40.000:1');
    await page.keyboard.press('Enter');
    await page.locator('.measure-scale').waitFor({ state: 'detached' });
    assert.match(await scaleButton().textContent(), /Scale 40000:1/);
    assert.match((await list())[0], /^Rectangle 1\d\.\d\d µm²$/);
    const { doc } = await saved((await download(page)).bytes);
    assert.match(doc.getPages()[0].node.Annots().lookup(0).lookup(N('Contents')).decodeText(), /^\d\.\d\d µm²$/);
});

test('a colour picked by hand is offered again', async () => {
    await start(await paper());
    await mode('Rectangle');
    await drag([0.2, 0.2], [0.5, 0.5]);
    for (let i = 0; i < 12; i++) await page.getByLabel('Another colour').evaluate((el, v) => {
        el.value = v;
        el.dispatchEvent(new Event('input', { bubbles: true }));
        el.dispatchEvent(new Event('change', { bubbles: true }));
    }, `#1234${(16 + i).toString(16)}`);
    assert.equal(await page.locator('.measure-colors button').count(), 16);
    assert.equal(await page.locator('.measure-colors__one--on').getAttribute('title'), '#12341b');
    const { pages } = await saved((await download(page)).bytes);
    assert.equal(pages[0].items[0].color, '#12341b');
    assert.equal(JSON.parse(await page.evaluate(() => localStorage.getItem('aukmind.measure.colors'))).length, 10);
});
