import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fixture } from './fixtures.mjs';
import { headerSize, isAnimated, ORIENTATION_PROBE } from '../js/img/size.js';

test('JPEG: size from SOF, swapped by Exif orientation 6', () => {
    assert.deepEqual(headerSize(fixture('gps.jpg')), { width: 30, height: 40, rotated: true });
    assert.deepEqual(headerSize(fixture('progressive.jpg')), { width: 48, height: 64, rotated: true });
});

test('the orientation probe is a rotated 32×16 JPEG shown 16×32', () => {
    assert.deepEqual(headerSize(new Uint8Array(Buffer.from(ORIENTATION_PROBE, 'base64'))), { width: 16, height: 32, rotated: true });
});

test('WebP: lossy, lossless and extended layouts', () => {
    for (const name of ['size-lossy.webp', 'size-lossless.webp', 'size-extended.webp']) assert.deepEqual(headerSize(fixture(name)), { width: 37, height: 21, rotated: false }, name);
});

test('PNG: size from IHDR', () => {
    const png = new Uint8Array(33);
    png.set([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 13, 0x49, 0x48, 0x44, 0x52, 0, 0, 0x0f, 0xa0, 0, 0, 0x0b, 0xb8]);
    assert.deepEqual(headerSize(png), { width: 4000, height: 3000, rotated: false });
});

test('unknown or truncated headers give null', () => {
    assert.equal(headerSize(fixture('grid.heic')), null);
    assert.equal(headerSize(fixture('gps.jpg').subarray(0, 40)), null);
});

test('animation is spotted in GIF, WebP and PNG headers', () => {
    const bytes = (...parts) => new Uint8Array([...Buffer.concat(parts.map(p => Buffer.from(p, 'latin1'))), ...new Array(40).fill(0)]);
    const chunk = (type, data = '') => `${String.fromCharCode(0, 0, 0, data.length)}${type}${data}\0\0\0\0`;
    const png = '\x89PNG\r\n\x1a\n' + chunk('IHDR', 'x'.repeat(13));
    assert.equal(isAnimated(bytes('GIF89a', '\0'.repeat(20), 'NETSCAPE2.0')), true);
    assert.equal(isAnimated(bytes('GIF89a')), false);
    assert.equal(isAnimated(bytes('RIFF\0\0\0\0WEBPVP8X\0\0\0\0\x02')), true);
    assert.equal(isAnimated(bytes(png, chunk('acTL', 'x'.repeat(8)))), true);
    assert.equal(isAnimated(bytes(png, chunk('IDAT', 'acTL'))), false);
});
