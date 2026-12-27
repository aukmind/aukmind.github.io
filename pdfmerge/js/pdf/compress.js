import { dropUnreachable } from './structure.js';
import { unpredict } from './predictor.js';
import { canvasToBytes, releaseCanvas } from './handler.js';

const { PDFName, PDFDict, PDFArray, PDFRef, PDFStream, PDFRawStream, PDFNumber, PDFBool, decodePDFRawStream } = PDFLib;
const N = (key) => PDFName.of(key);

// lossless: also turn photos stored without loss into JPEG.
export const LEVELS = {
    light: { label: 'Light', hint: 'Sharp in print', dpi: 220, quality: 0.85, lossless: false },
    balanced: { label: 'Balanced', hint: 'Good on screen and paper', dpi: 150, quality: 0.72, lossless: true },
    strong: { label: 'Strong', hint: 'Smallest file', dpi: 96, quality: 0.5, lossless: true },
};

// PDF viewers ignore a JPEG's Exif orientation but the browser applies it: hide the tag from the browser.
function withoutExif(jpeg) {
    const out = jpeg.slice();
    for (let p = 2; p + 10 < out.length && out[p] === 0xff && out[p + 1] !== 0xda; p += 2 + ((out[p + 2] << 8) | out[p + 3])) {
        if (out[p + 1] === 0xe1) out.fill(0, p + 4, p + 8);
    }
    return out;
}

function channelsOf(space) {
    if (space === N('DeviceRGB')) return 3;
    if (space === N('DeviceGray')) return 1;
    if (!(space instanceof PDFArray)) return 0;
    const kind = space.lookup(0);
    if (kind === N('CalRGB')) return 3;
    if (kind === N('CalGray')) return 1;
    return kind === N('ICCBased') ? space.lookup(1)?.dict?.lookup(N('N'))?.asNumber() || 0 : 0;
}

// Longest side, in points, of the biggest page showing each image (looking inside form XObjects too).
function imageUses(doc) {
    const uses = new Map();
    for (const page of doc.getPages()) {
        const { width, height } = page.getSize();
        const side = Math.max(width, height) * (page.node.lookup(N('UserUnit'))?.asNumber?.() || 1);
        const seen = new Set();
        const visit = (resources) => {
            const xobjects = resources instanceof PDFDict ? resources.lookup(N('XObject')) : null;
            if (!(xobjects instanceof PDFDict)) return;
            for (const [, ref] of xobjects.entries()) {
                if (!(ref instanceof PDFRef) || seen.has(ref)) continue;
                seen.add(ref);
                const object = doc.context.lookup(ref);
                if (!(object instanceof PDFStream)) continue;
                const { dict } = object;
                if (dict?.lookup(N('Subtype')) === N('Image')) uses.set(ref, Math.max(uses.get(ref) || 0, side));
                else visit(dict.lookup(N('Resources')));
            }
        };
        visit(page.node.Resources());
    }
    return uses;
}

async function decodeImage(stream, { lossless }) {
    const { dict } = stream;
    const get = (key) => dict.lookup(N(key));
    if (get('ImageMask') === PDFBool.True || get('Decode') || get('Mask') instanceof PDFArray || get('SMask')?.dict?.get(N('Matte'))) return null;
    const channels = channelsOf(get('ColorSpace'));
    if (channels !== 1 && channels !== 3) return null;
    let filter = get('Filter');
    let parms = get('DecodeParms');
    if (filter instanceof PDFArray) {
        if (filter.size() !== 1) return null;
        filter = filter.lookup(0);
        if (parms instanceof PDFArray) parms = parms.lookup(0);
    }
    if (filter === N('DCTDecode')) {
        const image = await createImageBitmap(new Blob([withoutExif(stream.contents)], { type: 'image/jpeg' }), { colorSpaceConversion: 'none' });
        return { image, width: image.width, height: image.height, channels };
    }
    if (!lossless || filter !== N('FlateDecode') || get('BitsPerComponent')?.asNumber() !== 8) return null;
    const [width, height] = [get('Width').asNumber(), get('Height').asNumber()];
    const predictor = parms instanceof PDFDict ? parms.lookup(N('Predictor'))?.asNumber() || 1 : 1;
    if (predictor !== 1 && predictor < 10) return null;
    let data = decodePDFRawStream(stream).decode();
    if (predictor >= 10) data = unpredict(data, width, channels);
    if (data.length < width * height * channels) return null;
    const pixels = new ImageData(width, height);
    for (let i = 0, o = 0; o < pixels.data.length; i += channels, o += 4) {
        pixels.data[o] = data[i];
        pixels.data[o + 1] = data[channels === 3 ? i + 1 : i];
        pixels.data[o + 2] = data[channels === 3 ? i + 2 : i];
        pixels.data[o + 3] = 255;
    }
    return { image: await createImageBitmap(pixels), width, height, channels };
}

// Shrinks pictures to what the page can show at that level and drops data nothing uses. Text and drawings are untouched.
export async function compressPdf(doc, level, onProgress = null) {
    const { dpi, quality, lossless } = LEVELS[level];
    for (const page of doc.getPages()) page.node.delete(N('PieceInfo'));
    doc.catalog.delete(N('PieceInfo'));
    dropUnreachable(doc);
    const uses = [...imageUses(doc)];
    let done = 0;
    for (const [ref, side] of uses) {
        const stream = doc.context.lookup(ref);
        try {
            const decoded = stream instanceof PDFRawStream && stream.contents.length > 8192 ? await decodeImage(stream, { lossless }) : null;
            if (decoded) {
                const scale = Math.min(1, ((side / 72) * dpi) / Math.max(decoded.width, decoded.height));
                const canvas = document.createElement('canvas');
                canvas.width = Math.max(1, Math.round(decoded.width * scale));
                canvas.height = Math.max(1, Math.round(decoded.height * scale));
                const ctx = canvas.getContext('2d');
                ctx.imageSmoothingQuality = 'high';
                ctx.drawImage(decoded.image, 0, 0, canvas.width, canvas.height);
                decoded.image.close();
                const bytes = await canvasToBytes(canvas, 'image/jpeg', quality);
                // Re-encoding costs quality, so it has to buy something.
                if (bytes.length < stream.contents.length * 0.85) {
                    const dict = stream.dict.clone(doc.context);
                    dict.set(N('Width'), PDFNumber.of(canvas.width));
                    dict.set(N('Height'), PDFNumber.of(canvas.height));
                    dict.set(N('BitsPerComponent'), PDFNumber.of(8));
                    dict.set(N('Filter'), N('DCTDecode'));
                    if (decoded.channels === 1) dict.set(N('ColorSpace'), N('DeviceRGB'));
                    dict.delete(N('DecodeParms'));
                    doc.context.assign(ref, PDFRawStream.of(dict, bytes));
                }
                releaseCanvas(canvas);
            }
        } catch (err) {
            console.warn('Image left as it is', err);
        }
        onProgress?.(++done / uses.length);
    }
    dropUnreachable(doc);
    return doc.save();
}
