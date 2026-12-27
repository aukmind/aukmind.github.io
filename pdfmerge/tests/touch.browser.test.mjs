// Fingers on the page: a pinch zooms and leaves the document alone, a tap still places things.
import { test, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { plainPdf } from './fixtures.mjs';
import { openApp, closeApp, openPdf, openTool, pinch } from './browser.mjs';

let page;
beforeEach(async () => {
    page = await openApp('', { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
    await openPdf(page, 'a.pdf', await plainPdf(1));
});
afterEach(async () => {
    const { errors } = page;
    await closeApp();
    assert.deepEqual(errors, []);
});

const items = () => page.locator('.annot__el, .annot__lines g').count();
const undo = () => page.locator('.tool__primary button[title^="Undo"]');
const pick = (label) => page.locator(`.palette__btn[title="${label}"]`).click();
const armed = () => page.locator('.palette__btn--on').getAttribute('title');

test('pinching in Redact blacks nothing out', async () => {
    await openTool(page, 'Redact');
    await pinch(page, '.annot');
    assert.equal(await items(), 0);
    assert.ok(await undo().isDisabled(), 'nothing to undo');
    await page.locator('.annot').tap();
    assert.equal(await items(), 1, 'a tap still places a box');
});

test('pinching in Edit adds nothing and keeps the tool ready', async () => {
    await openTool(page, 'Edit');
    for (const label of ['Text', 'Box', 'Line']) {
        await pick(label);
        await pinch(page, '.annot');
        assert.equal(await items(), 0, label);
        assert.equal(await armed(), label);
    }
    assert.ok(await undo().isDisabled(), 'nothing to undo');
    await pick('Text');
    await page.locator('.annot').tap();
    await page.waitForFunction(() => document.activeElement?.classList.contains('annot__editing'));
    assert.equal(await items(), 1);
});

test('a pinch that starts on an item leaves it where it was', async () => {
    await openTool(page, 'Edit');
    await pick('Box');
    await page.locator('.annot').tap();
    const box = page.locator('.annot__el');
    await page.locator('.stage__zoom-level').click();
    const before = await box.getAttribute('style');
    await pinch(page, '.annot__el');
    assert.equal(await items(), 1);
    assert.equal((await box.getAttribute('style')).replace(/border-width.*?;/, ''), before.replace(/border-width.*?;/, ''));
    await undo().click();
    assert.equal(await items(), 0, 'one undo step, for the box itself');
});

test('pinching with a signature in hand does not sign', async () => {
    await openTool(page, 'Sign');
    await pick('Signature');
    const pad = await page.locator('.sigpad__canvas').boundingBox();
    await page.mouse.move(pad.x + 30, pad.y + 40);
    await page.mouse.down();
    await page.mouse.move(pad.x + 120, pad.y + 80, { steps: 5 });
    await page.mouse.up();
    await page.locator('.n-modal, .n-dialog, [role=dialog]').getByRole('button', { name: /use|add|insert|done/i }).first().click();
    await page.locator('.sig-list__item--on').waitFor();
    await pinch(page, '.annot');
    assert.equal(await items(), 0);
    await page.locator('.annot').tap();
    assert.equal(await items(), 1);
});

test('pinching in Crop keeps the crop box', async () => {
    await openTool(page, 'Crop');
    const box = page.locator('.crop__rect');
    await box.waitFor();
    const before = await box.getAttribute('style');
    await pinch(page, '.crop');
    assert.equal(await box.getAttribute('style'), before);
});

test('a zoomed page scrolls inside its frame', async () => {
    for (const [label, layer] of [['Edit', '.annot'], ['Sign', '.annot'], ['Redact', '.annot'], ['Crop', '.crop']]) {
        await openTool(page, label);
        await pinch(page, layer);
        const [frame, content, screen] = await page.evaluate(() => {
            const el = document.querySelector('.stage__scroll');
            return [el.clientWidth, el.scrollWidth, document.documentElement.scrollWidth];
        });
        assert.ok(frame < 390 && content > 500 && screen <= 390, `${label}: frame ${frame}, page ${content}, screen ${screen}`);
    }
});

test('two fingers move a zoomed page', async () => {
    await openTool(page, 'Redact');
    await pinch(page, '.annot');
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
    assert.equal(await page.locator('.annot__el').count(), 0);
});
