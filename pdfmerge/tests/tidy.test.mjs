// Broken files met in the public corpora (see corpora.mjs), boiled down to a few objects each.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { rawPdf, stream, load, stored } from './fixtures.mjs';

const { tidy } = await import('../js/pdf/tidy.js');
const { geometryOfPage } = await import('../js/pdf/geometry.js');
const { rearrange, appendPages } = await import('../js/pdf/structure.js');
const { readFormFields, fillForm, toggleChoice } = await import('../js/pdf/forms.js');
const { PDFName, PDFRef, PDFDocument } = globalThis.PDFLib;
const N = (key) => PDFName.of(key);

const PAGES = '<< /Type /Pages /Count 1 /Kids [3 0 R] >>';
const page = (more = '') => `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 200 300] ${more} >>`;
const pdf = (more, catalog = '') => rawPdf({ 1: `<< /Type /Catalog /Pages 2 0 R ${catalog} >>`, 2: PAGES, 3: page(), ...more });
const open = async (bytes) => {
    const doc = await load(bytes);
    const changed = tidy(doc);
    return { doc, changed };
};
const sizes = (doc) => doc.getPages().map((p) => { const g = geometryOfPage(p); return [g.width, g.height]; });

test('a healthy file is left alone', async () => {
    const { changed } = await open(pdf({ 4: stream('q Q'), 3: page('/Contents 4 0 R /Resources << >>') }));
    assert.equal(changed, false);
});

test('a page without a size gets the one viewers assume', async () => {
    const { doc } = await open(pdf({ 3: '<< /Type /Page /Parent 2 0 R >>' }));
    assert.deepEqual(sizes(doc), [[612, 792]]);
});

test('odd rotations are ignored', async () => {
    const { doc } = await open(pdf({ 3: page('/Rotate 45') }));
    assert.equal(doc.getPage(0).getRotation().angle, 0);
});

test('a wrong page count, a missing type and a wrong parent are put right', async () => {
    const { doc, changed } = await open(pdf({ 2: '<< /Type /Pages /Count 9 /Kids [3 0 R 4 0 R] /MediaBox [0 0 50 60] >>', 4: '<< /Parent 8 0 R >>' }));
    assert.equal(changed, true);
    assert.deepEqual(sizes(doc), [[200, 300], [50, 60]]);
    assert.equal(doc.catalog.Pages().Count().asNumber(), 2);
});

test('a page tree that contains itself ends', async () => {
    const { doc } = await open(pdf({ 2: '<< /Type /Pages /Count 2 /Parent 2 0 R /Kids [2 0 R 3 0 R] >>' }));
    assert.equal(doc.getPageCount(), 1);
});

test('the same page listed twice becomes two pages', async () => {
    const { doc } = await open(pdf({ 2: '<< /Type /Pages /Count 2 /Kids [3 0 R 3 0 R] >>' }));
    const [a, b] = doc.getPages();
    a.setWidth(77);
    assert.notEqual(a.ref, b.ref);
    assert.equal(b.getWidth(), 200);
});

test('contents, resources and annotations of the wrong kind do not stop an edit', async () => {
    const { doc } = await open(pdf({ 3: page('/Contents 4 0 R /Resources [] /Annots [null 9 0 R 5]'), 4: '<< /Nope 1 >>' }));
    doc.getPage(0).drawText('hello');
    assert.equal((await load(await doc.save())).getPageCount(), 1);
});

test('a drawing that contains itself is cut loose', async () => {
    const form = (inner) => stream('/X Do', `/Type /XObject /Subtype /Form /BBox [0 0 9 9] /Resources << /XObject << /X ${inner} 0 R >> >> `);
    const { doc } = await open(pdf({ 3: page('/Resources << /XObject << /X 4 0 R >> >>'), 4: form(5), 5: form(4) }));
    const inner = doc.context.lookup(PDFRef.of(5)).dict.lookup(N('Resources')).lookup(N('XObject'));
    assert.equal(inner.get(N('X')), undefined);
    assert.ok(doc.getPage(0).node.Resources().lookup(N('XObject')).get(N('X')));
});

test('a font named with a space survives saving', async () => {
    const { doc } = await open(pdf({
        3: page('/Resources << /Font << /F1 4 0 R >> >>'),
        4: '<< /Type /Font /Subtype /Type0 /BaseFont /AAAA+Arial,Unicode MS /DescendantFonts [5 0 R] >>', 5: '<< /Type /Font /W [1 2] >>',
    }));
    rearrange(doc, [{ index: 0 }]);
    assert.equal(doc.context.lookup(PDFRef.of(4)).lookup(N('BaseFont')).decodeText(), 'AAAA+Arial,Unicode MS');
    assert.ok(doc.context.lookup(PDFRef.of(5)));
});

test('what an unreadable object mentions is kept', async () => {
    const { doc } = await open(pdf({ 3: page('/Resources << /Font << /F1 4 0 R >> >>'), 4: '<< /Type /Font /Broken ) /Next 5 0 R >>', 5: '<< /Kept true >>' }));
    rearrange(doc, [{ index: 0 }]);
    assert.ok(doc.context.lookup(PDFRef.of(5)));
});

test('a font only the parent names is still found after pages move', async () => {
    const { doc } = await open(pdf({ 2: '<< /Type /Pages /Count 1 /Kids [3 0 R] /Resources << /Font << /F1 4 0 R >> >> >>', 3: page('/Resources << /XObject << >> >>'), 4: '<< /Type /Font /Subtype /Type1 /BaseFont /Times-Roman >>' }));
    rearrange(doc, [{ index: 0 }]);
    assert.ok(doc.getPage(0).node.Resources().lookup(N('Font')).lookup(N('F1')));
});

test('layers hidden in an added file stay hidden', async () => {
    const layered = (state) => pdf({ 3: page('/Resources << /Properties << /L 4 0 R >> >>'), 4: '<< /Type /OCG /Name (secret) >>' }, `/OCProperties << /OCGs [4 0 R] /D << ${state} >> >>`);
    for (const [mine, theirs] of [['/ON [4 0 R]', '/OFF [4 0 R]'], ['/ON [4 0 R]', '/BaseState /OFF']]) {
        const { doc } = await open(layered(mine));
        await appendPages(doc, (await open(layered(theirs))).doc);
        const saved = await load(await doc.save());
        const layerOf = (i) => saved.getPage(i).node.Resources().lookup(N('Properties')).get(N('L'));
        const off = saved.catalog.lookup(N('OCProperties')).lookup(N('D')).lookup(N('OFF')).asArray();
        assert.deepEqual([off.includes(layerOf(0)), off.includes(layerOf(1))], [false, true]);
    }
    const plain = await PDFDocument.create();
    plain.addPage();
    await appendPages(plain, (await open(layered('/OFF [4 0 R]'))).doc);
    assert.equal(plain.catalog.lookup(N('OCProperties')).lookup(N('D')).lookup(N('OFF')).size(), 1);
});

const box = (state, more = '') => `<< /Type /Annot /Subtype /Widget /Rect [10 10 20 20] /AS /Off /AP << /N << /${state} 9 0 R /Off 9 0 R >> >> ${more} >>`;
const LOOK = stream('', '/Type /XObject /Subtype /Form /BBox [0 0 10 10] ');

test('radio buttons half of which carry a name still exclude each other', async () => {
    const { doc } = await open(pdf({
        3: page('/Annots [5 0 R 6 0 R]'), 4: '<< /T (r) /FT /Btn /Ff 49152 /Kids [5 0 R 6 0 R] >>', 9: LOOK,
        5: box('1', '/FT /Btn /Parent 4 0 R /T (one)'), 6: box('2', '/FT /Btn /Parent 4 0 R'),
    }, '/AcroForm << /Fields [4 0 R] >>'));
    const [field, ...rest] = readFormFields(doc);
    assert.equal(rest.length, 0);
    assert.deepEqual(field.states, ['1', '2']);
    const after = await load(await fillForm(doc, { r: toggleChoice(field, null, 1) }, false));
    assert.deepEqual(stored(after, 'r'), { value: '2', boxes: ['Off', '2'] });
});

test('two fields of one name share one answer', async () => {
    const text = '<< /Type /Annot /Subtype /Widget /FT /Tx /T (name) /Rect [10 10 90 30] >>';
    const { doc } = await open(pdf({ 3: page('/Annots [4 0 R 5 0 R]'), 4: text, 5: text }, '/AcroForm << /Fields [4 0 R 5 0 R] >>'));
    const [field, ...rest] = readFormFields(doc);
    assert.equal(rest.length, 0);
    assert.deepEqual(field.places.map(p => p.index), [0, 1]);
    const after = await load(await fillForm(doc, { name: 'Ada' }, false));
    assert.deepEqual(after.getForm().getFields().map(f => f.getText()), ['Ada', 'Ada']);
});

test('one bad field does not cost the others', async () => {
    const { doc } = await open(pdf({
        3: page('/Annots [4 0 R]'), 4: '<< /Type /Annot /Subtype /Widget /FT /Tx /T (good) /Rect [10 10 90 30] /Parent 99 0 R >>',
        5: '<< /Subtype /Link >>', 6: '<< /FT /Tx /T (nowhere) >>', 7: '<< /Kids [5 0 R] >>',
    }, '/AcroForm << /Fields [null 5 0 R [] 7 0 R 6 0 R 4 0 R] >>'));
    assert.deepEqual(readFormFields(doc).filter(f => f.places.length).map(f => f.name), ['good']);
    const after = await load(await fillForm(doc, { good: 'yes', nowhere: 'too' }, false));
    assert.equal(after.getForm().getTextField('good').getText(), 'yes');
});

test('an answer far down a list box is drawn, and the list is stored whole', async () => {
    const doc = await PDFDocument.create();
    const list = doc.getForm().createOptionList('list');
    list.addOptions(Array.from({ length: 30 }, (_, i) => `Item ${i + 1}`));
    list.addToPage(doc.addPage([200, 200]), { x: 10, y: 10, width: 100, height: 40 });
    const after = await load(await fillForm(doc, { list: 'Item 25' }, false));
    const field = after.getForm().getOptionList('list');
    assert.equal(field.getOptions().length, 30);
    assert.deepEqual(field.getSelected(), ['Item 25']);
    assert.equal(field.acroField.dict.lookup(N('TI')).asNumber(), 24);
});

test('locking a form keeps its answers above a drawn background', async () => {
    const square = `<< /Type /Annot /Subtype /Square /Rect [0 0 90 90] /AP << /N 9 0 R >> >>`;
    const { doc } = await open(pdf({
        3: page('/Annots [5 0 R 4 0 R 6 0 R]'), 4: '<< /Type /Annot /Subtype /Widget /FT /Tx /T (t) /Rect [10 10 80 30] >>',
        5: square, 6: square.replace('0 0 90 90', '100 100 150 150'), 9: LOOK,
    }, '/AcroForm << /Fields [4 0 R] >>'));
    const after = await load(await fillForm(doc, { t: 'Hi' }, true));
    const left = after.getPage(0).node.Annots().asArray().map(ref => after.context.lookup(ref));
    assert.deepEqual(left.map(a => a.lookup(N('Rect')).asRectangle().x), [100], 'only the square under the field is drawn in');
    assert.equal(after.getPage(0).node.Resources().lookup(N('XObject')).keys().length, 2);
});

test('a page scale is read, and odd ones ignored', async () => {
    const unit = async (value) => geometryOfPage((await open(pdf({ 3: page(`/UserUnit ${value}`) }))).doc.getPage(0)).userUnit;
    assert.deepEqual([await unit(2.5), await unit(0), await unit('/No')], [2.5, 1, 1]);
});
