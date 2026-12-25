// iPhone photos: decoded by the image toolbox's engine, loaded only when one shows up.
const HEIC = /\.(hei[cf]|hif)$/i;
export const isHeic = (file) => /^image\/hei[cf]/.test(file.type) || HEIC.test(file.name || '');

let engine = null;
const converted = new WeakMap();

// The file itself, or for HEIC a JPEG the browser can open (made once per file).
export function decodable(file) {
    if (!isHeic(file)) return Promise.resolve(file);
    if (!converted.has(file)) {
        const job = (async () => {
            engine ??= import('/image/js/img/decode.js').then(m => m.createEngine());
            const { proxy } = await (await engine).prepare(file);
            return proxy || file;
        })();
        job.catch(() => converted.delete(file));
        converted.set(file, job);
    }
    return converted.get(file);
}
