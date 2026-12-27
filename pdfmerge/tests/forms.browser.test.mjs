// Clicks through Fill form in a real browser. Needs network: the page's libraries come from CDNs.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { yesNoForm, load, stored } from './fixtures.mjs';
import { openApp, closeApp, openPdf, openTool, download } from './browser.mjs';

let page;
before(async () => {
    page = await openApp();
    await openPdf(page, 'form.pdf', await (await yesNoForm()).save());
    await openTool(page, 'Fill form');
    await page.locator('.form-spot').first().waitFor();
});
after(closeApp);

const spots = (label) => page.locator(`.form-spot[aria-label^="${label}"]`);
const checked = (label) => spots(label).evaluateAll(els => els.map(e => e.getAttribute('aria-checked') === 'true' && !!e.querySelector('svg')));

test('Yes and No exclude each other on the page', async () => {
    assert.deepEqual(await checked('insured'), [false, false]);
    assert.deepEqual(await checked('answered'), [false, true]);
    await spots('insured').nth(0).click();
    assert.deepEqual(await checked('insured'), [true, false]);
    await spots('insured').nth(1).click();
    assert.deepEqual(await checked('insured'), [false, true]);
    assert.deepEqual(await checked('answered'), [false, true]);
});

test('the list shows the same answer', async () => {
    await page.getByText('As a list', { exact: true }).click();
    const field = page.locator('.form-field', { hasText: 'insured' });
    await field.locator('.n-checkbox--checked', { hasText: 'No' }).waitFor();
    assert.equal(await field.locator('.n-checkbox--checked').count(), 1);
    await field.locator('.n-checkbox', { hasText: 'Yes' }).click();
    assert.equal((await field.locator('.n-checkbox--checked').innerText()).trim(), 'Yes');
    await field.locator('.n-checkbox', { hasText: 'No' }).click();
});

// Dark pixels inside a box, given as PDF coordinates on the 400 x 800 page.
const ink = (x, y) => page.locator('.stage__img').evaluate(async (img, [x, y]) => {
    await img.decode();
    const canvas = Object.assign(document.createElement('canvas'), { width: img.naturalWidth, height: img.naturalHeight });
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0);
    const s = img.naturalWidth / 400;
    const { data } = ctx.getImageData((x + 4) * s, (800 - y - 16) * s, 12 * s, 12 * s);
    let dark = 0;
    for (let i = 0; i < data.length; i += 4) if (data[i] < 110) dark++;
    return dark;
}, [x, y]);

test('Preview draws the filled form', async () => {
    await page.getByText('On the page', { exact: true }).click();
    await page.locator('.form-spot').first().waitFor();
    await page.evaluate(() => scrollTo(0, 200));
    const top = await page.evaluate(() => scrollY);
    await page.evaluate(() => [...document.querySelectorAll('.n-radio-button')].find(b => b.textContent.trim() === 'Preview').click());
    await page.locator('.form-wait').waitFor();
    await page.locator('.form-wait').waitFor({ state: 'detached' });
    await page.locator('.stage__img').waitFor();
    assert.equal(await page.evaluate(() => scrollY), top, 'the page stays where it was');
    assert.equal(await page.locator('.form-spot').count(), 0);
    assert.equal(await ink(100, 700), 0, 'Yes is empty');
    assert.ok(await ink(160, 700) > 0, 'No is ticked');
});

test('the download holds the clicked answer', async () => {
    const doc = await load((await download(page)).bytes);
    assert.deepEqual(stored(doc, 'insured'), { value: 'No', boxes: ['Off', 'No'] });
    assert.deepEqual(stored(doc, 'answered'), { value: 'No', boxes: ['Off', 'No'] });
});
