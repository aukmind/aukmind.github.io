// Undoes PNG row filters (Predictor 10-15) on 8-bit samples.
export function unpredict(data, columns, colors) {
    const row = columns * colors;
    const rows = Math.floor(data.length / (row + 1));
    const out = new Uint8Array(rows * row);
    for (let y = 0; y < rows; y++) {
        const type = data[y * (row + 1)];
        for (let x = 0; x < row; x++) {
            const at = y * row + x;
            const a = x >= colors ? out[at - colors] : 0;
            const b = y ? out[at - row] : 0;
            const c = x >= colors && y ? out[at - row - colors] : 0;
            let guess = 0;
            if (type === 1) guess = a;
            else if (type === 2) guess = b;
            else if (type === 3) guess = (a + b) >> 1;
            else if (type === 4) {
                const p = a + b - c;
                const [pa, pb, pc] = [Math.abs(p - a), Math.abs(p - b), Math.abs(p - c)];
                guess = pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
            }
            out[at] = data[y * (row + 1) + 1 + x] + guess;
        }
    }
    return out;
}
