// pdf-lib trusts what a file says about itself and throws where viewers shrug. This puts a freshly parsed document in
// order: a sound page tree, boxes, contents, annotations and form fields. Healthy files are left untouched.
import { duplicate, redirectRefs, sourceOf } from './structure.js';

const { PDFName, PDFDict, PDFArray, PDFRef, PDFStream, PDFNumber, PDFString, PDFHexString, PDFPageLeaf, PDFPageTree, PDFInvalidObject, PDFObjectParser } = PDFLib;

const N = (key) => PDFName.of(key);
const INHERITED = ['Resources', 'MediaBox', 'CropBox', 'Rotate'].map(N);
const LETTER = [0, 0, 612, 792]; // what viewers assume

const isBox = (box) => box instanceof PDFArray && box.size() === 4 && box.asArray().every((_, i) => box.lookup(i) instanceof PDFNumber)
    && box.lookup(0).asNumber() !== box.lookup(2).asNumber() && box.lookup(1).asNumber() !== box.lookup(3).asNumber();

// Returns true when something had to change.
export function tidy(doc) {
    const { catalog, context } = doc;
    let changed = false;
    const set = (dict, key, value) => {
        value === undefined ? dict.delete(N(key)) : dict.set(N(key), value);
        changed = true;
    };
    const refOf = (value) => (value instanceof PDFRef ? value : context.register(value));

    reviveInvalid();

    // Two objects sharing a number, told apart only by generation, clash once written.
    const old = context.enumerateIndirectObjects().filter(([ref]) => ref.generationNumber !== 0);
    if (old.length) {
        const moved = new Map();
        for (const [ref, object] of old) {
            moved.set(ref, context.register(object));
            context.delete(ref);
        }
        redirectRefs(context, moved);
        for (const key of ['Root', 'Info', 'ID']) if (moved.has(context.trailerInfo[key])) context.trailerInfo[key] = moved.get(context.trailerInfo[key]);
        changed = true;
    }

    const pages = tidyPageTree();
    for (const page of pages) tidyPage(page);
    breakLoops(pages);
    tidyForm();
    return changed;

    // pdf-lib keeps what it can't parse as raw bytes. Mostly that is a name written with a bare space ("/Arial,Unicode MS").
    function reviveInvalid() {
        for (const [ref, object] of context.enumerateIndirectObjects()) {
            if (!(object instanceof PDFInvalidObject)) continue;
            const source = sourceOf(object);
            if (!/^\s*<</.test(source) || /\bstream\b/.test(source)) continue;
            const joined = source.replace(/(\/[^\s/<>[\]()]+)((?:[ ]+(?!(?:true|false|null)\b)[A-Za-z][^\s/<>[\]()]*)+)(?=\s*[/>\]])/g, (_, name, rest) => name + rest.replace(/ /g, '#20'));
            try {
                context.assign(ref, PDFObjectParser.forBytes(Uint8Array.from(joined, c => c.charCodeAt(0)), context).parseObject());
                changed = true;
            } catch {
                // It stays as it is; dropUnreachable still follows what it mentions.
            }
        }
    }

    function tidyPageTree() {
        const leaves = [];
        const seen = new Set();
        const rootRef = catalog.get(N('Pages'));
        let sound = rootRef instanceof PDFRef;
        const counts = [];
        const stack = [{ ref: rootRef, parent: null, inherited: new Map(), above: [] }];
        while (stack.length) {
            const { ref, parent, inherited, above } = stack.pop();
            const node = context.lookup(ref);
            if (!(node instanceof PDFDict)) { sound = false; continue; }
            const kids = node.lookup(N('Kids'));
            const isTree = kids instanceof PDFArray;
            if (!isTree && !parent) { sound = false; continue; }
            if (isTree && seen.has(node)) { sound = false; continue; }
            if (!(ref instanceof PDFRef) || (parent && node.get(N('Parent')) !== parent) || !(node instanceof (isTree ? PDFPageTree : PDFPageLeaf)) || seen.has(node)) sound = false;
            if (isTree) {
                const entry = { node, leaves: 0 };
                counts.push(entry);
                const passed = new Map(inherited);
                for (const key of INHERITED) if (node.get(key)) passed.set(key, node.get(key));
                if (!kids.size()) sound = false;
                for (let i = kids.size() - 1; i >= 0; i--) stack.push({ ref: kids.get(i), parent: ref, inherited: passed, above: [...above, entry] });
            } else {
                leaves.push({ ref, node, inherited, again: seen.has(node) });
                above.forEach((entry) => { entry.leaves++; });
            }
            seen.add(node);
        }
        if (!leaves.length) return [];
        if (counts.some(({ node, leaves: n }) => node.lookup(N('Count'))?.asNumber?.() !== n)) sound = false;
        if (sound) return leaves.map(({ node }) => node);

        const root = PDFPageTree.withContext(context);
        const newRoot = context.register(root);
        const kids = context.obj([]);
        const result = leaves.map(({ ref, node, inherited, again }) => {
            let leaf = node;
            if (again) leaf = duplicate(node instanceof PDFPageLeaf ? node : asLeaf(node), context);
            else if (!(node instanceof PDFPageLeaf)) leaf = asLeaf(node);
            for (const [key, value] of inherited) if (!leaf.get(key)) leaf.set(key, value);
            leaf.set(N('Type'), N('Page'));
            leaf.set(N('Parent'), newRoot);
            if (again || !(ref instanceof PDFRef)) ref = context.register(leaf);
            else context.assign(ref, leaf);
            kids.push(ref);
            return leaf;
        });
        root.set(N('Kids'), kids);
        root.set(N('Count'), context.obj(leaves.length));
        catalog.set(N('Pages'), newRoot);
        changed = true;
        return result;
    }

    function asLeaf(node) {
        return PDFPageLeaf.fromMapWithContext(new Map(node.entries()), context);
    }

    function tidyPage(page) {
        const read = (key) => {
            const value = page.getInheritableAttribute(N(key));
            return value && context.lookup(value);
        };
        if (!isBox(read('MediaBox'))) set(page, 'MediaBox', context.obj(LETTER));
        const crop = read('CropBox');
        if (crop && !isBox(crop)) set(page, 'CropBox', page.getInheritableAttribute(N('MediaBox')));
        const rotate = read('Rotate');
        if (rotate && !(rotate instanceof PDFNumber && rotate.asNumber() % 90 === 0)) set(page, 'Rotate', context.obj(0));

        const resources = read('Resources');
        // Viewers look for a font in the parent's resources too; once pages move, only their own count.
        for (let up = page.lookup(N('Parent')); up instanceof PDFDict; up = up.lookup(N('Parent'))) {
            const shared = up.lookup(N('Resources'));
            if (!(resources instanceof PDFDict) || !(shared instanceof PDFDict) || shared === resources) continue;
            for (const [kind, value] of shared.entries()) {
                const [mine, theirs] = [resources.lookup(kind), context.lookup(value)];
                if (!mine) resources.set(kind, value);
                else if (mine instanceof PDFDict && theirs instanceof PDFDict) for (const [k, v] of theirs.entries()) if (!mine.get(k)) mine.set(k, v);
            }
        }
        if (!(resources instanceof PDFDict)) set(page, 'Resources', context.obj({}));
        else for (const key of ['Font', 'XObject', 'ExtGState']) {
            const value = resources.lookup(N(key));
            if (value !== undefined && !(value instanceof PDFDict)) set(resources, key);
        }

        const contents = page.lookup(N('Contents'));
        if (contents instanceof PDFArray) prune(contents, item => item instanceof PDFStream);
        else if (page.get(N('Contents')) && !(contents instanceof PDFStream)) set(page, 'Contents');

        const annots = page.lookup(N('Annots'));
        if (annots instanceof PDFArray) prune(annots, item => item instanceof PDFDict);
        else if (page.get(N('Annots'))) set(page, 'Annots');
    }

    // A form or pattern that draws itself, however indirectly, would keep the renderer busy forever.
    function breakLoops(pages) {
        const done = new Set();
        const open = new Set();
        const visit = (resources) => {
            if (!(resources instanceof PDFDict) || done.has(resources)) return;
            for (const kind of ['XObject', 'Pattern']) {
                const entries = resources.lookup(N(kind));
                if (!(entries instanceof PDFDict)) continue;
                for (const [key, value] of entries.entries()) {
                    const item = context.lookup(value);
                    if (!(item instanceof PDFStream) || done.has(item)) continue;
                    if (open.has(item)) {
                        entries.delete(key);
                        changed = true;
                        continue;
                    }
                    open.add(item);
                    visit(item.dict.lookup(N('Resources')));
                    open.delete(item);
                    done.add(item);
                }
            }
            done.add(resources);
        };
        for (const page of pages) visit(page.lookup(N('Resources')) || context.lookup(page.getInheritableAttribute(N('Resources'))));
    }

    function prune(array, keep) {
        for (let i = array.size() - 1; i >= 0; i--) if (!keep(array.lookup(i))) {
            array.remove(i);
            changed = true;
        }
    }

    function tidyForm() {
        if (!catalog.get(N('AcroForm'))) return;
        const form = catalog.lookup(N('AcroForm'));
        if (!(form instanceof PDFDict)) return set(catalog, 'AcroForm');
        const fields = form.lookup(N('Fields'));
        if (!(fields instanceof PDFArray)) return set(form, 'Fields', context.obj([]));
        const seen = new Set();
        const clean = (array, parent, typed = false) => {
            // A last field of no type (a link listed by mistake) makes the whole form unreadable.
            const usable = (item) => typed || item.get(N('FT')) || item.lookup(N('Kids')) instanceof PDFArray;
            prune(array, item => item instanceof PDFDict && !seen.has(item) && usable(item) && seen.add(item));
            for (let i = 0; i < array.size(); i++) {
                const field = array.lookup(i);
                if (!(array.get(i) instanceof PDFRef)) {
                    array.set(i, refOf(field));
                    changed = true;
                }
                if (field.get(N('Parent')) !== parent) set(field, 'Parent', parent);
                const title = field.lookup(N('T'));
                if (title && !(title instanceof PDFString || title instanceof PDFHexString)) set(field, 'T');
                const kids = field.lookup(N('Kids'));
                if (kids instanceof PDFArray) {
                    clean(kids, array.get(i), typed || !!field.get(N('FT')));
                    const boxes = kids.asArray().map(kid => context.lookup(kid));
                    // Boxes of one field, some with a name of their own: read as separate fields, they'd stop excluding each other.
                    const named = boxes.filter(box => box.get(N('T')));
                    if (field.get(N('FT')) && named.length && named.length < boxes.length) named.forEach(box => set(box, 'T'));
                    if (!typed && !field.get(N('FT')) && !named.length && boxes[0]?.get(N('FT'))) set(field, 'FT', boxes[0].get(N('FT')));
                } else {
                    if (field.get(N('Kids'))) set(field, 'Kids');
                    const rect = field.lookup(N('Rect'));
                    if (!(rect instanceof PDFArray && rect.size() === 4)) set(field, 'Rect', context.obj([0, 0, 0, 0]));
                }
            }
            prune(array, (item) => {
                const kids = item.lookup(N('Kids'));
                return !(kids instanceof PDFArray) || (kids.size() > 0 && (typed || !!item.get(N('FT')) || kids.asArray().some(kid => context.lookup(kid).get(N('T')))));
            });
        };
        // Some files list a field's boxes instead of the field itself: climb to it, or its name and type are lost.
        for (let i = 0; i < fields.size(); i++) {
            let ref = fields.get(i);
            const climbed = new Set();
            while (ref instanceof PDFRef && !climbed.has(ref)) {
                climbed.add(ref);
                const up = context.lookup(ref) instanceof PDFDict ? context.lookup(ref).get(N('Parent')) : null;
                const kids = up instanceof PDFRef && context.lookup(up) instanceof PDFDict ? context.lookup(up).lookup(N('Kids')) : null;
                if (!(kids instanceof PDFArray)) break;
                if (!kids.asArray().includes(ref)) kids.push(ref);
                ref = up;
            }
            if (ref !== fields.get(i)) {
                fields.set(i, ref);
                changed = true;
            }
        }
        clean(fields, undefined);
    }
}
