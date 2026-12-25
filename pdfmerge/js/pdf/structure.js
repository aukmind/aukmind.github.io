// Page surgery that keeps what hangs off the catalog (form, bookmarks, metadata) and leaves nothing of a deleted page in the file.

const { PDFName, PDFDict, PDFArray, PDFRef, PDFStream, PDFString, PDFHexString, PDFPageLeaf, PDFObjectCopier, PDFNull } = PDFLib;

const N = (key) => PDFName.of(key);
const KEPT_PAGE_KEYS = new Set(['Type', 'Parent', 'MediaBox', 'CropBox', 'Rotate'].map(N));
const INHERITED = ['Resources', 'MediaBox', 'CropBox', 'Rotate'].map(N);
const COPY_TAG = N('AukmindCopy');

export function blankPage(node, context) {
    for (const key of node.keys()) if (!KEPT_PAGE_KEYS.has(key)) node.delete(key);
    node.set(N('Resources'), context.obj({}));
}

// References to objects that aren't there mean "null" to readers, but strict ones complain.
function dropDangling(obj, context) {
    const lost = (v) => v instanceof PDFRef && context.lookup(v) === undefined;
    if (obj instanceof PDFStream) obj = obj.dict;
    if (obj instanceof PDFDict) {
        for (const [key, value] of obj.entries()) if (lost(value)) obj.delete(key);
    } else if (obj instanceof PDFArray) {
        for (let i = 0; i < obj.size(); i++) if (lost(obj.get(i))) obj.set(i, PDFNull);
    }
}

const childrenOf = (obj) => (obj instanceof PDFDict ? obj.values() : obj instanceof PDFArray ? obj.asArray() : obj instanceof PDFStream ? obj.dict.values() : []);

// pdf-lib writes every object it parsed, used or not: drop the ones nothing points to.
export function dropUnreachable(doc) {
    const { context } = doc;
    const seen = new Set();
    const stack = [context.trailerInfo.Root, context.trailerInfo.Info, context.trailerInfo.ID].filter(Boolean);
    while (stack.length) {
        const obj = stack.pop();
        if (obj instanceof PDFRef) {
            if (seen.has(obj)) continue;
            seen.add(obj);
            const target = context.lookup(obj);
            if (target) stack.push(target);
        } else {
            dropDangling(obj, context);
            for (const child of childrenOf(obj)) stack.push(child);
        }
    }
    for (const [ref] of context.enumerateIndirectObjects()) if (!seen.has(ref)) context.delete(ref);
}

const text = (obj) => (obj instanceof PDFString || obj instanceof PDFHexString ? obj.decodeText() : obj instanceof PDFName ? obj.decodeText() : null);

// Removes form fields whose every widget is in `gone`. Returns the array's remaining length.
function pruneFields(array, gone, context) {
    for (let i = array.size() - 1; i >= 0; i--) {
        const ref = array.get(i);
        const field = context.lookup(ref);
        const kids = field instanceof PDFDict ? field.lookup(N('Kids')) : null;
        const empty = kids instanceof PDFArray && kids.size() ? !pruneFields(kids, gone, context) : gone.has(ref);
        if (empty) array.remove(i);
    }
    return array.size();
}

// Named destinations: name -> destination array. Entries `drop` accepts are deleted on the way.
function namedDests(doc, drop) {
    const found = new Map();
    const { catalog, context } = doc;
    const arrayOf = (value) => {
        const v = context.lookup(value);
        return v instanceof PDFDict ? v.lookup(N('D')) : v;
    };
    const old = catalog.lookup(N('Dests'));
    if (old instanceof PDFDict) for (const [key, value] of old.entries()) {
        found.set(key.decodeText(), arrayOf(value));
        if (drop(arrayOf(value))) old.delete(key);
    }
    const names = catalog.lookup(N('Names'));
    const visited = new Set();
    const walk = (node) => {
        if (!(node instanceof PDFDict) || visited.has(node)) return;
        visited.add(node);
        const leaf = node.lookup(N('Names'));
        if (leaf instanceof PDFArray) for (let i = leaf.size() - 2; i >= 0; i -= 2) {
            const dest = arrayOf(leaf.get(i + 1));
            found.set(text(leaf.lookup(i)), dest);
            if (drop(dest)) { leaf.remove(i + 1); leaf.remove(i); }
        }
        const kids = node.lookup(N('Kids'));
        if (kids instanceof PDFArray) for (let i = 0; i < kids.size(); i++) walk(kids.lookup(i));
    };
    if (names instanceof PDFDict) walk(names.lookup(N('Dests')));
    return found;
}

// Bookmarks to deleted pages go (their titles are that page's content); parents stay while a child does.
function pruneOutline(doc, isGone) {
    const { catalog, context } = doc;
    const named = namedDests(doc, isGone);
    const root = catalog.lookup(N('Outlines'));
    if (!(root instanceof PDFDict)) return;
    const destOf = (item) => {
        const action = item.lookup(N('A'));
        const dest = item.lookup(N('Dest')) ?? (action instanceof PDFDict ? action.lookup(N('D')) : null);
        return dest instanceof PDFArray ? dest : named.get(text(dest));
    };
    const seen = new Set();
    const prune = (parent) => {
        const kept = [];
        let ref = parent.get(N('First'));
        while (ref instanceof PDFRef && !seen.has(ref)) {
            seen.add(ref);
            const item = context.lookup(ref);
            if (!(item instanceof PDFDict)) break;
            const next = item.get(N('Next'));
            const children = prune(item);
            const gone = isGone(destOf(item));
            if (gone) { item.delete(N('Dest')); item.delete(N('A')); }
            if (!gone || children) kept.push([ref, item]);
            ref = next;
        }
        kept.forEach(([, item], i) => {
            i ? item.set(N('Prev'), kept[i - 1][0]) : item.delete(N('Prev'));
            i < kept.length - 1 ? item.set(N('Next'), kept[i + 1][0]) : item.delete(N('Next'));
        });
        if (kept.length) {
            parent.set(N('First'), kept[0][0]);
            parent.set(N('Last'), kept.at(-1)[0]);
        } else for (const key of ['First', 'Last', 'Count']) parent.delete(N(key));
        const count = parent.lookup(N('Count'))?.asNumber?.();
        if (count) parent.set(N('Count'), context.obj(Math.sign(count) * kept.length));
        return kept.length;
    };
    if (!prune(root)) catalog.delete(N('Outlines'));
}

const isWidget = (annot) => annot instanceof PDFDict && annot.lookup(N('Subtype')) === N('Widget');

// A second copy of a page: shares its content, but owns the arrays later edits push to.
// Its form fields keep their look but become plain stamps: one field can't hold two different answers.
function duplicate(node, context) {
    const copy = node.clone(context);
    const contents = node.lookup(N('Contents'));
    if (contents instanceof PDFArray) copy.set(N('Contents'), contents.clone(context));
    const annots = node.lookup(N('Annots'));
    if (annots instanceof PDFArray) {
        const own = annots.asArray().map(a => context.lookup(a)).filter(a => a instanceof PDFDict && (!isWidget(a) || a.get(N('AP'))));
        copy.set(N('Annots'), context.obj(own.map((a) => {
            const annot = a.clone(context);
            annot.delete(N('P'));
            annot.delete(N('Popup'));
            if (isWidget(annot)) {
                for (const key of ['Parent', 'Kids', 'FT', 'T', 'TU', 'V', 'DV', 'Ff', 'A', 'AA', 'MK']) annot.delete(N(key));
                annot.set(N('Subtype'), N('Stamp'));
            }
            return context.register(annot);
        })));
    }
    return copy;
}

// Rebuilds `doc`'s page list in place. pages: [{ index, rotation }] or [{ blank: { width, height } }]; an index may repeat.
// standalone: the result is a separate file (extract, split), so document-wide attachments and scripts stay behind.
export function rearrange(doc, pages, { standalone = false } = {}) {
    const { catalog, context } = doc;
    const all = doc.getPages();
    for (const { node } of all) for (const key of INHERITED) {
        const value = node.getInheritableAttribute(key);
        if (value && !node.get(key)) node.set(key, value);
    }

    const used = new Set(pages.filter(p => !p.blank).map(p => p.index));
    const removed = all.filter((_, i) => !used.has(i));
    if (removed.length) {
        const gone = new Set(removed.map(p => p.ref));
        const widgets = new Set(removed.flatMap(p => p.node.Annots()?.asArray() || []));
        const form = catalog.lookup(N('AcroForm'));
        if (form instanceof PDFDict) {
            const fields = form.lookup(N('Fields'));
            if (fields instanceof PDFArray && !pruneFields(fields, widgets, context)) catalog.delete(N('AcroForm'));
            form.delete(N('XFA'));
        }
        pruneOutline(doc, dest => dest instanceof PDFArray && gone.has(dest.get(0)));
        // The accessibility tree can hold the deleted pages' text.
        catalog.delete(N('StructTreeRoot'));
        catalog.delete(N('MarkInfo'));
        removed.forEach(p => blankPage(p.node, context));
    }
    catalog.delete(N('PageLabels'));
    if (standalone) {
        for (const key of ['OpenAction', 'AA', 'Metadata', 'PieceInfo', 'Collection', 'AF']) catalog.delete(N(key));
        const names = catalog.lookup(N('Names'));
        if (names instanceof PDFDict) for (const key of ['EmbeddedFiles', 'JavaScript']) names.delete(N(key));
    }

    const rootRef = catalog.get(N('Pages'));
    const placed = new Set();
    const refs = pages.map(({ index, rotation = 0, blank }) => {
        let node, ref;
        if (blank) {
            node = PDFPageLeaf.withContextAndParent(context, rootRef);
            node.set(N('MediaBox'), context.obj([0, 0, blank.width, blank.height]));
            return context.register(node);
        }
        if (placed.has(index)) {
            node = duplicate(all[index].node, context);
            ref = context.register(node);
        } else {
            node = all[index].node;
            ref = all[index].ref;
        }
        placed.add(index);
        return { node, ref, angle: all[index].getRotation().angle + rotation };
    });
    const kids = refs.map((entry) => {
        if (entry instanceof PDFRef) return entry;
        entry.node.set(N('Rotate'), context.obj(((entry.angle % 360) + 360) % 360));
        entry.node.set(N('Parent'), rootRef);
        return entry.ref;
    });
    const root = catalog.Pages();
    for (const key of INHERITED) root.delete(key);
    root.set(N('Kids'), context.obj(kids));
    root.set(N('Count'), context.obj(kids.length));
    dropUnreachable(doc);
}

function redirectRefs(context, to) {
    const visit = (obj) => {
        if (obj instanceof PDFStream) return visit(obj.dict);
        if (obj instanceof PDFDict) {
            for (const [key, value] of obj.entries()) to.has(value) ? obj.set(key, to.get(value)) : value instanceof PDFRef || visit(value);
        } else if (obj instanceof PDFArray) {
            for (let i = 0; i < obj.size(); i++) {
                const value = obj.get(i);
                to.has(value) ? obj.set(i, to.get(value)) : value instanceof PDFRef || visit(value);
            }
        }
    };
    for (const [, obj] of context.enumerateIndirectObjects()) visit(obj);
}

// The copied widgets' fields join the document's form; a name already taken gets a number so the two don't mirror each other.
function adoptFields(doc, src, pages) {
    const { context } = doc;
    const roots = new Set();
    for (const page of pages) for (const ref of page.node.Annots()?.asArray() || []) {
        if (!(ref instanceof PDFRef) || !isWidget(context.lookup(ref))) continue;
        let top = ref;
        for (let depth = 0; depth < 32; depth++) {
            const parent = context.lookup(top)?.get(N('Parent'));
            if (!(parent instanceof PDFRef)) break;
            top = parent;
        }
        roots.add(top);
    }
    if (!roots.size) return;
    const form = doc.catalog.getOrCreateAcroForm().dict;
    if (!(form.lookup(N('Fields')) instanceof PDFArray)) form.set(N('Fields'), context.obj([]));
    const fields = form.lookup(N('Fields'));
    const taken = new Set(fields.asArray().map(ref => text(context.lookup(ref)?.lookup(N('T')))));

    const srcForm = src.catalog.lookup(N('AcroForm'));
    const da = srcForm instanceof PDFDict ? srcForm.lookup(N('DA')) : null;
    const resources = srcForm instanceof PDFDict ? srcForm.lookup(N('DR')) : null;
    if (resources instanceof PDFDict) {
        const copied = PDFObjectCopier.for(src.context, context).copy(resources);
        const own = form.lookup(N('DR'));
        if (!(own instanceof PDFDict)) form.set(N('DR'), copied);
        else for (const [kind, value] of copied.entries()) {
            const [mine, theirs] = [own.lookup(kind), context.lookup(value)];
            if (!mine) own.set(kind, value);
            else if (mine instanceof PDFDict && theirs instanceof PDFDict) for (const [k, v] of theirs.entries()) if (!mine.get(k)) mine.set(k, v);
        }
    }
    for (const ref of roots) {
        const field = context.lookup(ref);
        const name = text(field.lookup(N('T'))) || 'field';
        let unique = name;
        for (let i = 2; taken.has(unique); i++) unique = `${name} (${i})`;
        taken.add(unique);
        field.set(N('T'), PDFHexString.fromText(unique));
        if (da && !field.get(N('DA'))) field.set(N('DA'), PDFString.of(text(da)));
        fields.push(ref);
    }
}

// Adds every page of `src` (a private parse: it gets tagged) at the end of `doc`, with working links and form fields.
export async function appendPages(doc, src) {
    const { context } = doc;
    src.getPages().forEach((page, i) => page.node.set(COPY_TAG, src.context.obj(i)));
    const pages = await doc.copyPages(src, src.getPageIndices());
    pages.forEach(page => doc.addPage(page));

    // copyPages gives links their own hidden copy of the page they lead to: point them at the real one.
    const real = new Set(pages.map(p => p.ref));
    const redirect = new Map();
    for (const [ref, obj] of context.enumerateIndirectObjects()) {
        const tag = obj instanceof PDFDict ? obj.lookup(COPY_TAG)?.asNumber?.() : undefined;
        if (tag !== undefined && !real.has(ref)) redirect.set(ref, pages[tag].ref);
    }
    if (redirect.size) redirectRefs(context, redirect);
    pages.forEach(page => page.node.delete(COPY_TAG));
    for (const ref of redirect.keys()) context.delete(ref);
    adoptFields(doc, src, pages);
}
