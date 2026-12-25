const { PDFName, PDFDict, PDFHexString } = PDFLib;
const N = (key) => PDFName.of(key);

export const EDITABLE = [['Title', 'Title'], ['Author', 'Author'], ['Subject', 'Subject'], ['Keywords', 'Keywords']];
const SHOWN = [['Creator', 'Made with'], ['Producer', 'Saved by'], ['CreationDate', 'Created'], ['ModDate', 'Modified']];

const infoOf = (doc) => {
    const info = doc.context.lookup(doc.context.trailerInfo.Info);
    return info instanceof PDFDict ? info : null;
};

// "D:20240531140500+02'00'" -> "2024-05-31 14:05"
export function readableDate(raw) {
    const m = /^(?:D:)?(\d{4})(\d\d)?(\d\d)?(\d\d)?(\d\d)?/.exec(raw);
    if (!m) return raw;
    const day = [m[1], m[2], m[3]].filter(Boolean).join('-');
    return m[5] ? `${day} ${m[4]}:${m[5]}` : day;
}

export function readMetadata(doc) {
    const info = infoOf(doc);
    const read = (key) => {
        try {
            return info?.lookup(N(key))?.decodeText?.() || '';
        } catch {
            return '';
        }
    };
    return {
        fields: Object.fromEntries(EDITABLE.map(([key]) => [key, read(key)])),
        other: SHOWN.map(([key, label]) => [label, /Date$/.test(key) ? readableDate(read(key)) : read(key)]).filter(([, v]) => v),
        xmp: !!doc.catalog.get(N('Metadata')),
    };
}

// fields: what to write; null removes everything the file says about itself. The XMP copy goes either way, or it would contradict.
export function writeMetadata(doc, fields) {
    let info = infoOf(doc);
    if (!info) {
        info = doc.context.obj({});
        doc.context.trailerInfo.Info = doc.context.register(info);
    }
    doc.catalog.delete(N('Metadata'));
    if (!fields) {
        for (const key of info.keys()) info.delete(key);
        doc.catalog.delete(N('PieceInfo'));
        for (const { node } of doc.getPages()) for (const key of ['Metadata', 'PieceInfo', 'LastModified']) node.delete(N(key));
        return;
    }
    for (const [key] of EDITABLE) {
        const value = fields[key]?.trim();
        value ? info.set(N(key), PDFHexString.fromText(value)) : info.delete(N(key));
    }
}
