import { geometryOfPage, toDisplayRect } from './geometry.js';
import { dropUnreachable } from './structure.js';

const {
    PDFName, PDFDict, PDFArray, PDFStream, PDFRef, PDFBool, PDFTextField, PDFCheckBox, PDFDropdown, PDFOptionList, PDFRadioGroup,
    pushGraphicsState, popGraphicsState, concatTransformationMatrix, drawObject,
} = PDFLib;
const N = (key) => PDFName.of(key);

// Annotation flags Hidden (2) and NoView (32): fields a form uses for its own sums, never shown.
const isHidden = (dict) => !!((dict.lookup(N('F'))?.asNumber?.() || 0) & 34);

function describe(field) {
    const base = { name: field.getName(), readOnly: field.isReadOnly() };
    if (field instanceof PDFTextField) return { ...base, type: 'text', value: field.getText() || '', multiline: field.isMultiline(), maxLength: field.getMaxLength(), password: field.isPassword() };
    if (field instanceof PDFCheckBox) return { ...base, type: 'checkbox', value: field.isChecked() };
    if (field instanceof PDFDropdown) return { ...base, type: 'select', options: field.getOptions(), value: field.getSelected()[0] ?? null };
    if (field instanceof PDFOptionList) return { ...base, type: 'multiselect', options: field.getOptions(), value: field.getSelected() };
    if (field instanceof PDFRadioGroup) return { ...base, type: 'radio', options: field.getOptions(), value: field.getSelected() ?? null };
    return { ...base, type: 'unsupported' };
}

// Every field with where it shows: places = [{ page, rect, index }], rect normalized as displayed, index = the widget's
// number (a radio button's option). One unreadable field (rich text, odd widgets) is skipped, not the whole form.
export function readFormFields(doc) {
    const pageOf = new Map();
    const pages = doc.getPages();
    const geometries = pages.map(geometryOfPage);
    pages.forEach((page, i) => page.node.Annots()?.asArray().forEach(ref => pageOf.set(doc.context.lookup(ref), i)));
    return doc.getForm().getFields().map((field) => {
        try {
            const places = field.acroField.getWidgets().flatMap(({ dict }, index) => {
                const page = pageOf.get(dict);
                const box = dict.lookup(N('Rect'));
                if (page === undefined || !(box instanceof PDFArray) || isHidden(dict)) return [];
                return [{ page: page + 1, index, rect: toDisplayRect(geometries[page], box.asRectangle()) }];
            });
            const label = field.acroField.dict.lookup(N('TU'))?.decodeText?.();
            return { ...describe(field), label, places };
        } catch (err) {
            console.warn('Unreadable form field', err);
            return { name: field.getName(), type: 'unsupported', places: [] };
        }
    });
}

// Draws each visible field's look onto its page and drops the form. (pdf-lib's own flatten also draws hidden fields,
// and gives up on fields whose page it can't find.)
export function flattenForm(doc) {
    for (const page of doc.getPages()) {
        const annots = page.node.Annots();
        if (!annots) continue;
        const draw = [];
        for (let i = annots.size() - 1; i >= 0; i--) {
            const widget = annots.lookup(i);
            if (!(widget instanceof PDFDict) || widget.lookup(N('Subtype')) !== N('Widget')) continue;
            annots.remove(i);
            if (!isHidden(widget)) draw.unshift(widget);
        }
        for (const widget of draw) drawAppearance(page, widget);
    }
    doc.catalog.delete(N('AcroForm'));
}

function drawAppearance(page, widget) {
    const { context } = page.doc;
    const looks = widget.lookup(N('AP'));
    let ref = looks instanceof PDFDict ? looks.get(N('N')) : null;
    let look = context.lookup(ref);
    if (look instanceof PDFDict) {
        // Checkboxes and radios: one look per state.
        const state = widget.lookup(N('AS'));
        ref = state instanceof PDFName ? look.get(state) : null;
        look = context.lookup(ref);
    }
    const rect = widget.lookup(N('Rect'));
    if (!(look instanceof PDFStream) || !(ref instanceof PDFRef) || !(rect instanceof PDFArray)) return;
    const numbers = (key, fallback) => {
        const list = look.dict.lookup(N(key));
        return list instanceof PDFArray ? list.asArray().map(v => context.lookup(v).asNumber()) : fallback;
    };
    const box = numbers('BBox', null);
    if (!box) return;
    const [a, b, c, d, e, f] = numbers('Matrix', [1, 0, 0, 1, 0, 0]);
    // The box once its own matrix is applied, stretched to the field's place (PDF 32000, 12.5.5).
    const xs = [], ys = [];
    for (const x of [box[0], box[2]]) for (const y of [box[1], box[3]]) {
        xs.push(a * x + c * y + e);
        ys.push(b * x + d * y + f);
    }
    const [x0, y0] = [Math.min(...xs), Math.min(...ys)];
    const [w, h] = [Math.max(...xs) - x0, Math.max(...ys) - y0];
    if (!w || !h) return;
    const to = rect.asRectangle();
    const [sx, sy] = [to.width / w, to.height / h];
    look.dict.set(N('Type'), N('XObject'));
    look.dict.set(N('Subtype'), N('Form'));
    const name = page.node.newXObject('Field', ref);
    page.pushOperators(pushGraphicsState(), concatTransformationMatrix(sx, 0, 0, sy, to.x - x0 * sx, to.y - y0 * sy), drawObject(name), popGraphicsState());
}

// values: only the fields that changed, so untouched ones keep the look the form's author gave them.
export async function fillForm(doc, values, flatten) {
    const form = doc.getForm();
    for (const [name, value] of Object.entries(values)) {
        const field = form.getField(name);
        if (field.isReadOnly()) continue;
        if (field instanceof PDFTextField) field.setText(value || undefined);
        else if (field instanceof PDFCheckBox) value ? field.check() : field.uncheck();
        else if (field instanceof PDFDropdown) value ? field.select(value) : field.clear();
        else if (field instanceof PDFOptionList) value?.length ? field.select(value) : field.clear();
        else if (field instanceof PDFRadioGroup) value ? field.select(value) : field.clear();
    }
    try {
        form.updateFieldAppearances();
    } catch (err) {
        if (!/cannot encode/i.test(err.message)) throw err;
        if (flatten) throw new Error('Some answers use characters the form\'s font can\'t draw, so they can\'t be locked in. Turn off "Lock fields after filling"');
        // The values are stored; the reader that opens the file draws them with its own fonts.
        form.acroForm.dict.set(N('NeedAppearances'), PDFBool.True);
        return doc.save({ updateFieldAppearances: false });
    }
    if (flatten) {
        await doc.flush();
        flattenForm(doc);
        dropUnreachable(doc);
    }
    return doc.save({ updateFieldAppearances: false });
}
