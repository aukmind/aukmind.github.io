import { test } from 'node:test';
import assert from 'node:assert/strict';
import { unpredict } from '../js/pdf/predictor.js';

test('undoes every PNG row filter', () => {
    const rows = [[10, 20, 30, 40], [12, 25, 33, 41], [50, 40, 30, 20], [1, 2, 3, 4], [200, 100, 250, 5]];
    const paeth = (a, b, c) => { const p = a + b - c; const d = [a, b, c].map(v => Math.abs(p - v)); return d[0] <= d[1] && d[0] <= d[2] ? a : d[1] <= d[2] ? b : c; };
    const data = rows.flatMap((row, type) => [type, ...row.map((v, x) => {
        const a = x ? row[x - 1] : 0, b = type ? rows[type - 1][x] : 0, c = x && type ? rows[type - 1][x - 1] : 0;
        return (v - [0, a, b, (a + b) >> 1, paeth(a, b, c)][type]) & 255;
    })]);
    assert.deepEqual([...unpredict(Uint8Array.from(data), 4, 1)], rows.flat());
});
