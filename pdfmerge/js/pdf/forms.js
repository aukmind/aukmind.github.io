import { geometryOfPage, toDisplayRect } from './geometry.js';
import { dropUnreachable } from './structure.js';

const {
    PDFName, PDFDict, PDFArray, PDFStream, PDFRef, PDFBool, PDFHexString, PDFTextField, PDFCheckBox, PDFDropdown, PDFOptionList, PDFRadioGroup,
    pushGraphicsState, popGraphicsState, concatTransformationMatrix, drawObject,
} = PDFLib;
const N = (key) => PDFName.of(key);

// Annotation flags Hidden (2) and NoView (32): fields a form uses for its own sums, never shown.
const isHidden = (dict) => !!((dict.lookup(N('F'))?.asNumber?.() || 0) & 34);

const OFF = N('Off');

// One name per widget: the state that turns it on. Boxes of one field can have different ones ("Yes" / "No"), and then
// only one is on at a time, checkbox or radio alike. pdf-lib only looks at a checkbox's first box.
function onStates(field) {
    const fallback = field instanceof PDFCheckBox ? N('Yes') : null;
    return field.acroField.getWidgets().map(widget => widget.getOnValue() ?? fallback);
}

function describeChoice(field, type) {
    const { acroField } = field;
    const names = onStates(field);
    const labels = acroField.getExportValues() || [];
    const stored = acroField.V();
    // Some writers only mark the box itself and leave the field without a value.
    const on = stored instanceof PDFName ? stored : acroField.getWidgets().map(w => w.getAppearanceState()).find((s, i) => s && s === names[i]);
    const states = names.map(state => state?.decodeText() ?? null);
    const options = states
        .map((value, i) => ({ value, label: labels[i]?.decodeText() || value }))
        .filter((o, i) => o.value !== null && states.indexOf(o.value) === i);
    return { type, states, options, value: names.includes(on) ? on.decodeText() : null };
}

// For checkboxes and radios, a field's value is the state that is on, or null. index = the widget's number.
export const isChoiceOn = (field, value, index) => value !== null && field.states[index] === value;
export const toggleChoice = (field, value, index) => (isChoiceOn(field, value, index) ? null : field.states[index]);

function setChoice(field, value) {
    const names = onStates(field);
    const on = names.find(state => state && state.decodeText() === value) ?? OFF;
    field.acroField.dict.set(N('V'), on);
    field.acroField.getWidgets().forEach((widget, i) => widget.setAppearanceState(names[i] === on ? on : OFF));
}

// Lists can store a code ("BE") and show a label ("Belgium"); pdf-lib reads and writes one as the other.
const listOptions = (field) => field.acroField.getOptions()
    .map(({ value, display }) => ({ value: value.decodeText(), label: (display || value).decodeText() }))
    .filter((o, i, all) => all.findIndex(x => x.value === o.value) === i);

// A list box taller than its frame is drawn from the top, hiding a lower answer: draw it from that answer on.
function scrollTo(field, index) {
    const { dict } = field.acroField;
    const rows = Math.min(...field.acroField.getWidgets().map(w => Math.abs(w.getRectangle().height))) / 16;
    const all = dict.lookup(N('Opt'));
    if (index < Math.max(1, Math.floor(rows)) || !(all instanceof PDFArray)) return null;
    const kept = dict.get(N('Opt'));
    dict.set(N('Opt'), field.doc.context.obj(all.asArray().slice(index)));
    dict.set(N('TI'), field.doc.context.obj(index));
    return () => dict.set(N('Opt'), kept);
}

// pdf-lib draws the stored value, so store the labels until the looks are drawn. Returns what puts the codes in place.
function setList(field, value) {
    const wanted = [value ?? []].flat();
    if (!wanted.length) return field.clear();
    const options = listOptions(field);
    field.select(wanted.map(v => options.find(o => o.value === v)?.label ?? v));
    const unscroll = field instanceof PDFOptionList && scrollTo(field, options.findIndex(o => o.value === wanted[0]));
    return () => {
        if (unscroll) unscroll();
        const codes = wanted.map(v => PDFHexString.fromText(v));
        field.acroField.dict.set(N('V'), codes.length === 1 ? codes[0] : field.doc.context.obj(codes));
    };
}

function describe(field) {
    const base = { name: field.getName(), readOnly: field.isReadOnly() };
    if (field instanceof PDFTextField) return { ...base, type: 'text', value: field.getText() || '', multiline: field.isMultiline(), maxLength: field.getMaxLength(), password: field.isPassword() };
    if (field instanceof PDFCheckBox) return { ...base, ...describeChoice(field, 'checkbox') };
    if (field instanceof PDFDropdown || field instanceof PDFOptionList) {
        const options = listOptions(field);
        const selected = field.getSelected().map(s => (options.find(o => o.value === s) ?? options.find(o => o.label === s))?.value ?? s);
        const known = (value) => options.some(o => o.value === value);
        // An answer typed in rather than picked; lists have no such thing.
        if (field instanceof PDFDropdown && selected[0] && !known(selected[0])) options.push({ value: selected[0], label: selected[0] });
        for (let i = selected.length - 1; i >= 0; i--) if (!known(selected[i])) selected.splice(i, 1);
        const many = field instanceof PDFOptionList && field.isMultiselect();
        return { ...base, type: many ? 'multiselect' : 'select', options, value: many ? selected : selected[0] ?? null };
    }
    if (field instanceof PDFRadioGroup) return { ...base, ...describeChoice(field, 'radio') };
    return { ...base, type: 'unsupported' };
}

// Every field with where it shows: places = [{ page, rect, index }], rect normalized as displayed, index = the widget's
// number. One unreadable field (rich text, odd widgets) is skipped, not the whole form.
export function readFormFields(doc) {
    const pageOf = new Map();
    const pages = doc.getPages();
    const geometries = pages.map(geometryOfPage);
    pages.forEach((page, i) => page.node.Annots()?.asArray().forEach(ref => pageOf.set(doc.context.lookup(ref), i)));
    return mergeNamesakes(doc.getForm().getFields().map((field) => {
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
    }));
}

// Fields of the same name are one field written twice: one answer, shown in every place.
function mergeNamesakes(fields) {
    const byName = new Map();
    for (const field of fields) {
        const first = byName.get(field.name);
        if (!first) byName.set(field.name, field);
        else if (first.type === field.type) {
            const shift = first.states?.length ?? 0;
            first.places.push(...field.places.map(p => ({ ...p, index: shift ? p.index + shift : first.places.length + p.index })));
            if (field.states) first.states.push(...field.states);
            if (field.options) first.options.push(...field.options.filter(o => !first.options.some(x => x.value === o.value)));
            first.value ??= field.value;
        }
    }
    return [...byName.values()];
}

// Answers aren't part of a page's text: the boxes of the fields whose answer contains `query`, spaces and case ignored.
export function findInFields(doc, query) {
    const plain = (s) => String(s ?? '').replace(/\s+/g, '').toLowerCase();
    const needle = plain(query);
    if (!needle || !doc.catalog.get(N('AcroForm'))) return [];
    return readFormFields(doc).flatMap((f) => {
        if (!['text', 'select', 'multiselect'].includes(f.type)) return [];
        const shown = f.type === 'text' ? [f.value] : f.options.filter(o => [f.value].flat().includes(o.value)).map(o => o.label);
        return shown.some(v => plain(v).includes(needle)) ? f.places.map(({ page, rect }) => ({ page, rect })) : [];
    });
}

function overlap(a, b) {
    const [p, q] = [a, b].map((annot) => {
        const rect = annot.lookup(N('Rect'));
        if (!(rect instanceof PDFArray) || rect.size() !== 4) return null;
        const { x, y, width, height } = rect.asRectangle();
        return [Math.min(x, x + width), Math.min(y, y + height), Math.max(x, x + width), Math.max(y, y + height)];
    });
    return !!p && !!q && p[0] < q[2] && q[0] < p[2] && p[1] < q[3] && q[1] < p[3];
}

// Draws each visible field's look onto its page and drops the form. (pdf-lib's own flatten also draws hidden fields,
// and gives up on fields whose page it can't find.)
export function flattenForm(doc) {
    for (const page of doc.getPages()) {
        const annots = page.node.Annots();
        if (!annots) continue;
        const draw = [];
        const covered = [];
        for (let i = annots.size() - 1; i >= 0; i--) {
            const annot = annots.lookup(i);
            if (!(annot instanceof PDFDict)) continue;
            const isField = annot.lookup(N('Subtype')) === N('Widget');
            // Annotations sit on top of the page: a drawn background would now hide the fields above it, so it goes along.
            if (!isField && !(annot.get(N('AP')) && !isHidden(annot) && covered.some(field => overlap(field, annot)))) continue;
            annots.remove(i);
            if (isHidden(annot)) continue;
            draw.unshift(annot);
            covered.push(annot);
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

// Draws the answers already in the form. False when one can't be: its font lacks a character, or two options share a code.
function redraw(form, fields) {
    let all = true;
    for (const field of fields) {
        const isList = field instanceof PDFDropdown || field instanceof PDFOptionList;
        if (!isList && !(field instanceof PDFTextField)) continue;
        const { dict } = field.acroField;
        const kept = ['V', 'I'].map(key => [N(key), dict.get(N(key))]);
        let store;
        try {
            if (isList) {
                if (listOptions(field).length < field.acroField.getOptions().length) throw new Error('Same code twice');
                store = setList(field, describe(field).value);
            }
            field.defaultUpdateAppearances(form.getDefaultFont());
        } catch {
            all = false;
        }
        store?.();
        if (isList) for (const [key, value] of kept) if (value) dict.set(key, value); else dict.delete(key);
    }
    return all;
}

// values: only the fields that changed, so untouched ones keep the look the form's author gave them.
export async function fillForm(doc, values, flatten) {
    const form = doc.getForm();
    const codes = [];
    const fields = form.getFields();
    const answers = Object.entries(values).flatMap(([name, value]) => {
        const same = fields.filter(f => f.getName() === name);
        return same.filter(f => f.constructor === same[0].constructor).map(field => [field, value]);
    });
    for (const [field, value] of answers) {
        if (field.isReadOnly()) continue;
        if (field instanceof PDFTextField) field.setText(value || undefined);
        else if (field instanceof PDFCheckBox || field instanceof PDFRadioGroup) setChoice(field, value);
        else if (field instanceof PDFDropdown || field instanceof PDFOptionList) codes.push(setList(field, value));
    }
    const { dict } = form.acroForm;
    const stale = dict.lookup(N('NeedAppearances')) === PDFBool.True;
    try {
        form.updateFieldAppearances();
        codes.forEach(store => store?.());
        // Such a form wants every field drawn anew, and viewers would replace our drawings with their own.
        if (stale && redraw(form, fields.filter(field => !answers.some(([answered]) => answered === field)))) dict.delete(N('NeedAppearances'));
    } catch (err) {
        if (!/cannot encode/i.test(err.message)) throw err;
        if (flatten) throw new Error('Some answers use characters the form\'s font can\'t draw, so they can\'t be locked in. Turn off "Lock fields after filling"');
        codes.forEach(store => store?.());
        // The values are stored; the reader that opens the file draws them with its own fonts.
        dict.set(N('NeedAppearances'), PDFBool.True);
        return doc.save({ updateFieldAppearances: false });
    }
    if (flatten) {
        await doc.flush();
        flattenForm(doc);
        dropUnreachable(doc);
    }
    return doc.save({ updateFieldAppearances: false });
}
