const LONGEST = 2048;

export const isSvg = (file) => file.type === 'image/svg+xml' || /\.svg$/i.test(file.name || '');

// createImageBitmap can't read SVG files; an <img> can (and runs no script in them). Small drawings are scaled up: they're vectors.
export async function svgToPng(file) {
    const url = URL.createObjectURL(file.type === 'image/svg+xml' ? file : new Blob([file], { type: 'image/svg+xml' }));
    try {
        const img = new Image();
        img.src = url;
        await img.decode();
        const [w, h] = [img.naturalWidth || 1024, img.naturalHeight || 1024];
        const scale = LONGEST / Math.max(w, h);
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(w * scale));
        canvas.height = Math.max(1, Math.round(h * scale));
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
        const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
        return new File([blob], file.name.replace(/\.svg$/i, '') + '.png', { type: 'image/png' });
    } finally {
        URL.revokeObjectURL(url);
    }
}
