// The app around the tools: nothing the user did may be lost, doubled or saved under another name.
import { test, beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { plainPdf, widths, load, yesNoForm } from './fixtures.mjs';
import { openApp, closeApp, openPdf, addPdf, openTool, download } from './browser.mjs';

let page;
beforeEach(async () => { page = await openApp(); });
afterEach(async () => {
    const { errors } = page;
    await closeApp();
    assert.deepEqual(errors, []);
});

const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', 'base64');
const card = (n) => page.locator('.page-card').nth(n);
const cardButton = async (n, title) => {
    await card(n).hover();
    await card(n).locator(`[title="${title}"]`).click();
};
const toastButton = (name) => page.locator('.busy-toast__action', { hasText: name });
const leaveBlocked = () => page.evaluate(() => !window.dispatchEvent(new Event('beforeunload', { cancelable: true })));

test('pages added while Crop is open can be reached', async () => {
    await openPdf(page, 'a.pdf', await plainPdf(1));
    await openTool(page, 'Crop');
    await addPdf(page, 'b.pdf', await plainPdf(2, 300));
    await page.getByRole('button', { name: 'Crop all 3 pages' }).waitFor();
});

test('a download right after Apply holds the edit once', async () => {
    await openPdf(page, 'a.pdf', await plainPdf(1));
    await openTool(page, 'Edit');
    await page.locator('.palette__btn', { hasText: 'Box' }).click();
    await page.locator('.annot').click({ position: { x: 100, y: 100 } });
    const saved = page.waitForEvent('download');
    await page.evaluate(() => {
        const button = (text) => [...document.querySelectorAll('button')].find(b => b.textContent.trim() === text);
        button('Apply changes').click();
        button('Download').click();
    });
    await saved;
    await page.locator('.docbar__dot').waitFor();
    await page.getByRole('button', { name: 'Undo change' }).click();
    await toastButton('Redo').waitFor();
    assert.equal(await page.locator('.docbar__dot').count(), 0, 'one undo brings the original back');
});

test('undo keeps unapplied answers within reach', async () => {
    await openPdf(page, 'form.pdf', await (await yesNoForm()).save());
    await cardButton(0, 'Rotate');
    await page.getByRole('button', { name: 'Apply changes' }).click();
    await page.locator('.docbar__dot').waitFor();
    await openTool(page, 'Fill form');
    await page.locator('input.form-spot').fill('Ghent');
    await page.getByRole('button', { name: 'Undo change' }).click();
    await toastButton('Redo').click();
    await page.getByText('Redone').waitFor();
    assert.equal(await page.locator('input.form-spot').inputValue(), 'Ghent');
});

test('a renamed document keeps its new name after undo', async () => {
    await openPdf(page, 'a.pdf', await plainPdf(2));
    await cardButton(1, 'Delete');
    await page.getByRole('button', { name: 'Apply changes' }).click();
    await page.locator('.docbar__dot').waitFor();
    await page.locator('.docbar__name').click();
    await page.locator('.docbar__rename input').fill('renamed');
    await page.keyboard.press('Enter');
    await page.locator('.docbar__name', { hasText: 'renamed.pdf' }).waitFor();
    await page.getByRole('button', { name: 'Undo change' }).click();
    await toastButton('Redo').waitFor();
    const file = await download(page);
    assert.equal(file.name, 'renamed.pdf');
    assert.deepEqual(await widths(file.bytes), [200, 210]);
});

test('closing by mistake loses neither the edits nor their undo', async () => {
    await openPdf(page, 'a.pdf', await plainPdf(2));
    await cardButton(0, 'Delete');
    await page.getByTitle('Close the document').click();
    await toastButton('Undo').click();
    await page.getByRole('button', { name: 'Undo change' }).waitFor();
    assert.equal(await leaveBlocked(), true);
    assert.deepEqual(await widths((await download(page)).bytes), [210]);
    assert.equal(await leaveBlocked(), false);
});

test('a rotated blank page is saved the way it is shown', async () => {
    await openPdf(page, 'a.pdf', await plainPdf(1));
    await page.getByRole('button', { name: 'Blank page' }).click();
    await cardButton(1, 'Rotate');
    const doc = await load((await download(page)).bytes);
    assert.deepEqual(doc.getPages().map(p => p.getRotation().angle), [0, 90]);
});

test('keys stay with the open preview', async () => {
    await openPdf(page, 'a.pdf', await plainPdf(3));
    await card(0).click();
    await cardButton(0, 'Preview');
    await page.locator('.viewer__img').waitFor();
    await page.keyboard.press('Delete');
    await page.keyboard.press('Escape');
    await page.locator('.viewer').waitFor({ state: 'hidden' });
    assert.equal(await page.locator('.page-card').count(), 3);
    await page.locator('.n-modal-mask').waitFor({ state: 'detached' });
    await page.keyboard.press('Delete');
    await page.waitForFunction(() => document.querySelectorAll('.page-card').length === 2);
});

test('one unreadable picture does not sink the others', async () => {
    await openPdf(page, 'a.pdf', await plainPdf(1));
    const [chooser] = await Promise.all([page.waitForEvent('filechooser'), page.locator('.fab').click()]);
    await chooser.setFiles([{ name: 'bad.png', mimeType: 'image/png', buffer: Buffer.from('nope') }, { name: 'good.png', mimeType: 'image/png', buffer: PNG }]);
    await page.getByText("Couldn't read bad.png").waitFor();
    await page.waitForFunction(() => document.querySelectorAll('.page-card').length === 2);
});

test('To PDF keeps its pictures while another tool is open', async () => {
    await openPdf(page, 'a.pdf', await plainPdf(1));
    await openTool(page, 'To PDF');
    await page.locator('.image-sources input[type=file]').setInputFiles({ name: 'p.png', mimeType: 'image/png', buffer: PNG });
    await page.locator('.page-card__img--photo').waitFor();
    assert.equal(await leaveBlocked(), true);
    await openTool(page, 'Organize');
    await page.locator('.page-card__img').first().waitFor();
    await openTool(page, 'To PDF');
    await page.locator('.page-card__img--photo').waitFor();
});

test('Compress and Compare run on an edited document', async () => {
    await openPdf(page, 'a.pdf', await plainPdf(3));
    await cardButton(0, 'Delete');
    await openTool(page, 'Compare');
    await page.locator('.diff-summary__del').first().waitFor();
    await openTool(page, 'Compress');
    await page.locator('.security-card').getByRole('button', { name: 'Compress', exact: true }).click();
    await page.locator('.security-card [role=status]').waitFor();
});

test('a link to a tool works on the open page', async () => {
    await openPdf(page, 'a.pdf', await plainPdf(1));
    await page.evaluate(() => { location.hash = '#scan'; });
    await page.getByRole('button', { name: 'Open camera' }).waitFor();
});
