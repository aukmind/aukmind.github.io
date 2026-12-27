import { test } from 'node:test';
import assert from 'node:assert/strict';
import { yesNoForm, countryForm, load, stored } from './fixtures.mjs';

const { readFormFields, fillForm, isChoiceOn, toggleChoice, findInFields } = await import('../js/pdf/forms.js');
const fieldsOf = (doc) => Object.fromEntries(readFormFields(doc).map(f => [f.name, f]));
const lit = (field, value) => field.states.map((_, i) => isChoiceOn(field, value, i));

test('clicking one box of a Yes / No checkbox never lights the other', async () => {
    const { insured } = fieldsOf(await yesNoForm());
    assert.deepEqual(lit(insured, insured.value), [false, false]);
    let value = toggleChoice(insured, insured.value, 0);
    assert.deepEqual(lit(insured, value), [true, false]);
    value = toggleChoice(insured, value, 1);
    assert.deepEqual(lit(insured, value), [false, true]);
    value = toggleChoice(insured, value, 1);
    assert.deepEqual(lit(insured, value), [false, false]);
});

test('an answer already in the file lights its own box', async () => {
    const { answered } = fieldsOf(await yesNoForm());
    assert.deepEqual(lit(answered, answered.value), [false, true]);
});

test('an answer marked only on the box is still read', async () => {
    const doc = await yesNoForm();
    doc.getForm().getField('answered').acroField.dict.delete(globalThis.PDFLib.PDFName.of('V'));
    assert.equal(fieldsOf(doc).answered.value, 'No');
});

test('every choice is saved as clicked, one box on', async () => {
    for (const [name, index] of [['insured', 0], ['insured', 1], ['answered', 0], ['labelled', 0], ['labelled', 1], ['size', 0], ['size', 1], ['size', 2]]) {
        const doc = await yesNoForm();
        const field = fieldsOf(doc)[name];
        const value = toggleChoice(field, null, index);
        const after = await load(await fillForm(doc, { [name]: value }, false));
        assert.deepEqual(stored(after, name), { value, boxes: field.states.map((s, i) => (i === index ? s : 'Off')) }, `${name} ${index}`);
        assert.equal(fieldsOf(after)[name].value, value);
    }
});

test('clearing a choice turns every box off', async () => {
    const after = await load(await fillForm(await yesNoForm(), { answered: null }, false));
    assert.deepEqual(stored(after, 'answered'), { value: 'Off', boxes: ['Off', 'Off'] });
});

test('filling one field leaves the others alone', async () => {
    const after = await load(await fillForm(await yesNoForm(), { insured: 'Yes' }, false));
    assert.deepEqual(stored(after, 'answered'), { value: 'No', boxes: ['Off', 'No'] });
});

test('single and repeated checkboxes still toggle', async () => {
    const doc = await yesNoForm();
    const { agree, copies } = fieldsOf(doc);
    assert.equal(agree.options.length, 1);
    assert.equal(copies.options.length, 1);
    const value = toggleChoice(copies, null, 1);
    assert.deepEqual(lit(copies, value), [true, true]);
    const after = await load(await fillForm(doc, { agree: toggleChoice(agree, null, 0), copies: value }, false));
    assert.deepEqual(stored(after, 'agree').boxes, ['On']);
    assert.deepEqual(stored(after, 'copies').boxes, ['Yes', 'Yes']);
});

test('options use the names the form gives them', async () => {
    const { labelled } = fieldsOf(await yesNoForm());
    assert.deepEqual(labelled.options, [{ value: '0', label: 'Oui' }, { value: '1', label: 'Non' }]);
});

test('locking the fields drops the form and keeps the page', async () => {
    const after = await load(await fillForm(await yesNoForm(), { insured: 'No' }, true));
    assert.equal(after.getForm().getFields().length, 0);
    assert.equal(after.getPageCount(), 1);
});

test('lists read and store the code, and show the label', async () => {
    const { PDFName } = globalThis.PDFLib;
    for (const name of ['country', 'region']) {
        const doc = await countryForm({ value: 'FR' });
        const field = fieldsOf(doc)[name];
        assert.equal(field.type, 'select', 'one answer allowed, one answer offered');
        assert.equal(field.value, 'FR');
        assert.deepEqual(field.options, [{ value: 'BE', label: 'Belgium' }, { value: 'FR', label: 'France' }]);
        const after = await load(await fillForm(doc, { [name]: 'BE' }, false));
        assert.equal(after.getForm().getField(name).acroField.dict.lookup(PDFName.of('V')).decodeText(), 'BE');
        assert.equal(fieldsOf(after)[name].value, 'BE');
    }
});

test('a form that asks viewers to redraw it is drawn in full, then stops asking', async () => {
    const { PDFName, PDFBool } = globalThis.PDFLib;
    const flag = PDFName.of('NeedAppearances');
    const doc = await countryForm({ value: 'FR' });
    doc.getForm().acroForm.dict.set(flag, PDFBool.True);
    const after = await load(await fillForm(doc, { country: 'BE' }, false));
    const form = after.getForm();
    assert.equal(form.acroForm.dict.has(flag), false);
    const { region } = fieldsOf(after);
    assert.equal(region.value, 'FR', 'the untouched answer is kept');
    assert.ok(form.getField('region').acroField.getWidgets()[0].getAppearances()?.normal, 'and drawn');
});

test('Find looks inside answers too', async () => {
    const doc = await countryForm({ value: 'FR' });
    assert.equal(findInFields(doc, 'fran ce').length, 2);
    assert.equal(findInFields(doc, 'Belgium').length, 0);
});
