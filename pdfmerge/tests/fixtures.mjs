import * as PDFLib from 'pdf-lib';

// The app's modules expect the CDN global.
globalThis.PDFLib = PDFLib;
const { PDFDocument, PDFName, PDFHexString } = PDFLib;
const N = (key) => PDFName.of(key);

function renameState(widget, to) {
    const looks = widget.dict.lookup(N('AP'));
    for (const key of ['N', 'D']) {
        const set = looks.lookup(N(key));
        const from = widget.getOnValue();
        if (!set?.get?.(from) || from === N(to)) continue;
        set.set(N(to), set.get(from));
        if (key === 'D') set.delete(from);
    }
    const normal = looks.lookup(N('N'));
    for (const key of normal.keys()) if (key !== N(to) && key !== N('Off')) normal.delete(key);
    widget.setAppearanceState(N('Off'));
}

// states: the "on" name of each box, left to right.
export function addCheckbox(doc, page, name, states, { y = 700, value = null, labels = null } = {}) {
    const field = doc.getForm().createCheckBox(name);
    states.forEach((_, i) => field.addToPage(page, { x: 100 + i * 60, y, width: 20, height: 20 }));
    field.acroField.getWidgets().forEach((widget, i) => {
        renameState(widget, states[i]);
        if (states[i] === value) widget.setAppearanceState(N(value));
    });
    field.acroField.dict.set(N('V'), N(value ?? 'Off'));
    if (labels) field.acroField.dict.set(N('Opt'), doc.context.obj(labels.map(l => PDFHexString.fromText(l))));
    return field;
}

export async function yesNoForm() {
    const doc = await PDFDocument.create();
    const page = doc.addPage([400, 800]);
    addCheckbox(doc, page, 'insured', ['Yes', 'No'], { y: 700 });
    addCheckbox(doc, page, 'answered', ['Yes', 'No'], { y: 650, value: 'No' });
    addCheckbox(doc, page, 'agree', ['On'], { y: 600 });
    addCheckbox(doc, page, 'copies', ['Yes', 'Yes'], { y: 550 });
    addCheckbox(doc, page, 'labelled', ['0', '1'], { y: 500, labels: ['Oui', 'Non'] });
    const radio = doc.getForm().createRadioGroup('size');
    ['S', 'M', 'L'].forEach((o, i) => radio.addOptionToPage(o, page, { x: 100 + i * 60, y: 450, width: 20, height: 20 }));
    doc.getForm().createTextField('city').addToPage(page, { x: 100, y: 400, width: 150, height: 20 });
    return reopen(doc);
}

export const load = (bytes) => PDFDocument.load(bytes, { updateMetadata: false });
const reopen = async (doc) => load(await doc.save());

// What another reader sees: the field's value and which boxes are drawn on.
export function stored(doc, name) {
    const field = doc.getForm().getField(name).acroField;
    return { value: field.V()?.decodeText?.() ?? null, boxes: field.getWidgets().map(w => w.getAppearanceState()?.decodeText()) };
}

// A dropdown and a one-answer list that store codes and show labels, as government forms do.
export async function countryForm({ value = null } = {}) {
    const doc = await PDFDocument.create();
    const page = doc.addPage([400, 800]);
    const codes = () => doc.context.obj([['BE', 'Belgium'], ['FR', 'France']].map(pair => pair.map(s => PDFHexString.fromText(s))));
    const add = (field, y) => {
        field.addToPage(page, { x: 100, y, width: 150, height: 40 });
        field.acroField.dict.set(N('Opt'), codes());
        if (value) field.acroField.dict.set(N('V'), PDFHexString.fromText(value));
    };
    add(doc.getForm().createDropdown('country'), 700);
    add(doc.getForm().createOptionList('region'), 600);
    return load(await doc.save({ updateFieldAppearances: false }));
}

// Pages told apart by their width: 200, 210, 220...
export async function plainPdf(count, from = 200) {
    const doc = await PDFDocument.create();
    for (let i = 0; i < count; i++) doc.addPage([from + i * 10, 300]).drawText(`Page ${i + 1}`, { x: 20, y: 200, size: 20 });
    return doc.save();
}
export const widths = async (bytes) => (await load(bytes)).getPages().map(p => p.getWidth());

// A file written by hand, broken on purpose: objects = { number: 'body' }, 1 is the catalog.
export function rawPdf(objects) {
    let out = '%PDF-1.7\n';
    const at = {};
    for (const [n, body] of Object.entries(objects)) {
        at[n] = out.length;
        out += `${n} 0 obj\n${body}\nendobj\n`;
    }
    const size = Math.max(...Object.keys(objects).map(Number)) + 1;
    const xref = out.length;
    out += `xref\n0 ${size}\n0000000000 65535 f \n`;
    for (let n = 1; n < size; n++) out += at[n] ? `${String(at[n]).padStart(10, '0')} 00000 n \n` : '0000000000 00000 f \n';
    return Buffer.from(`${out}trailer\n<< /Size ${size} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`, 'latin1');
}
export const stream = (text, dict = '') => `<< /Length ${text.length} ${dict}>>\nstream\n${text}\nendstream`;
