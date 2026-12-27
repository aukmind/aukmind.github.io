import { WorkerPool, BUDGET } from './pool.js';
import { isIOS } from '../util.js';

export const THUMB_SIZE = 480;
const PROXY_PIXELS = 24e6;

// HEIC decoders to try, fastest first. native/webcodecs: true, false or null (not probed yet).
export function heifPaths({ native = null, webcodecs = false, forced = null } = {}) {
    if (forced) return [forced];
    const paths = [];
    if (native !== false) paths.push('native');
    if (webcodecs) paths.push('webcodecs');
    paths.push('wasm');
    return paths;
}

// Workers each hold a decoder and a decoded preview. iOS doesn't report memory and kills tabs early: one worker there.
export function poolSize(cores = globalThis.navigator?.hardwareConcurrency || 2, memory = globalThis.navigator?.deviceMemory ?? (isIOS ? 2 : 4)) {
    return Math.max(1, Math.min(cores - 1, memory >= 4 ? 2 : 1));
}

// Pixels in memory while a file is opened, guessed from its size as nothing has been read yet. A HEIC never takes more
// than its proxy: it's decoded tile by tile. Phones' 12 MP photos are under 6 MB; past that it may be a 50 MP one.
const openCost = (file) => (file.size < 6e6 ? 16e6 : /\.(hei[cf]|hif)$/i.test(file.name || '') ? PROXY_PIXELS : BUDGET);

// Main-thread face of the worker pool. Images are { source: Blob, width, height } (the size of that source).
export function createEngine() {
    const pool = new WorkerPool(new URL('./worker.js', import.meta.url), poolSize());
    return {
        // Resolves { width, height, proxy, thumb, originalWidth, originalHeight }; onThumb gets an early thumbnail.
        prepare(file, { onThumb = null, priority = 1 } = {}) {
            return pool.run('prepare', { file, thumbSize: THUMB_SIZE, proxyPixels: PROXY_PIXELS },
                { priority, cost: openCost(file), onProgress: p => p.thumb && onThumb?.(p) });
        },
        // A small rendering of the edited image (thumbnails, stage preview). Resolves { blob, width, height }.
        // cacheKey: the same image previewed again (slider moves) reuses its decoded pixels in the worker.
        preview(image, ops, { maxSide = THUMB_SIZE, fonts = [], tag = null, priority = 2, cacheKey = null } = {}) {
            // A big source may have to be decoded in full first.
            const pixels = image.width * image.height;
            const cost = (image.heif || image.rotated ? pixels : Math.min(pixels, 12e6)) + maxSide * maxSide;
            return pool.run('render', { ...image, ops, fonts, target: { maxSide }, encode: null, cacheKey },
                { priority, cost, tag, affinity: cacheKey });
        },
        // The real output. encode: { format, quality, maxBytes }. Resolves { blob, width, height, quality, fits }.
        render(image, ops, encode, { fonts = [] } = {}) {
            return pool.run('render', { ...image, ops, fonts, target: 'output', encode }, { priority: 0, cost: Math.max(image.width * image.height, 1) * 1.5 });
        },
        bench(file, path) {
            return pool.run('bench', { file, path }, { priority: 3, cost: BUDGET });
        },
        capabilities() {
            return pool.run('capabilities', {}, { priority: 4 });
        },
        // One worker is enough: the others then find the decoder in the browser's cache.
        warm() {
            return pool.run('warm', {}, { priority: 4 });
        },
        cancel(tag) {
            pool.cancel(tag);
        },
    };
}
