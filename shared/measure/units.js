// Lengths are kept in real millimetres and turned into text here. A scale is { ratio, unit, precision }: ratio is 50 for
// 1:50, or null when none is set; precision is a number of decimals, or the fraction of an inch (8 = 1/8") for ft-in.

export const UNITS = {
    m: { mm: 1000, precision: 2 },
    cm: { mm: 10, precision: 1 },
    mm: { mm: 1, precision: 0 },
    km: { mm: 1e6, precision: 3 },
    ft: { mm: 304.8, precision: 2, imperial: true },
    in: { mm: 25.4, precision: 2, imperial: true },
    'ft-in': { mm: 304.8, precision: 8, imperial: true },
    px: { mm: 1, precision: 0 }, // photos without a scale, where 1 "mm" is one pixel
};
export const DEFAULT_SCALE = { ratio: null, unit: 'm', precision: 2 };
export const INCH_FRACTIONS = [1, 2, 4, 8, 16, 32];

export function validScale(s) {
    const unit = UNITS[s?.unit] && s.unit !== 'px' ? s.unit : 'm';
    const p = s?.precision;
    const ok = unit === 'ft-in' ? INCH_FRACTIONS.includes(p) : Number.isInteger(p) && p >= 0 && p <= 4;
    return { ratio: Number.isFinite(s?.ratio) && s.ratio > 0 ? s.ratio : null, unit, precision: ok ? p : UNITS[unit].precision };
}

// How to read a page: k = millimetres per unit of the page. paperMm: the size of one such unit on paper.
export function scaleView(scale, { paperMm, px = false }) {
    if (scale.ratio) return { k: scale.ratio * paperMm, unit: scale.unit, precision: scale.precision, scaled: true };
    if (px) return { k: 1, unit: 'px', precision: 0, scaled: false };
    const imperial = UNITS[scale.unit].imperial;
    return { k: paperMm, unit: imperial ? 'in' : 'mm', precision: imperial ? 2 : 1, scaled: false };
}

function feetInches(mm, fraction) {
    const parts = Math.round((mm / 25.4) * fraction);
    const feet = Math.floor(parts / (12 * fraction));
    const inches = Math.floor((parts % (12 * fraction)) / fraction);
    let [n, d] = [parts % fraction, fraction];
    while (n && n % 2 === 0) [n, d] = [n / 2, d / 2];
    const rest = `${[inches || feet || !n ? inches : '', n ? `${n}/${d}` : ''].filter(v => v !== '').join(' ')}"`;
    return feet ? `${feet}' ${rest}` : rest;
}

export function formatLength(mm, { unit, precision }) {
    return unit === 'ft-in' ? feetInches(mm, precision) : `${(mm / UNITS[unit].mm).toFixed(precision)} ${unit}`;
}

export const areaUnit = (unit) => `${unit === 'ft-in' ? 'ft' : unit}²`;
export const lengthUnit = (unit) => (unit === 'ft-in' ? 'ft' : unit);
export const decimals = ({ unit, precision }) => (unit === 'ft-in' ? 2 : precision);
export function formatArea(mm2, view) {
    return `${(mm2 / UNITS[view.unit].mm ** 2).toFixed(decimals(view))} ${areaUnit(view.unit)}`;
}

export function ratioText(ratio) {
    if (!ratio) return 'no scale';
    const short = (n) => String(Number(n >= 100 ? n.toFixed(0) : n.toPrecision(3)));
    return ratio >= 1 ? `1:${short(ratio)}` : `${short(1 / ratio)}:1`;
}

const NUMBER = String.raw`(\d+(?:[.,]\d+)?|[.,]\d+)`;
const INCHES = String.raw`(?:(\d+(?:[.,]\d+)?)(?:[ -]+(\d+)\/(\d+))?|(\d+)\/(\d+))`;
const toNumber = (s) => Number(s.replace(',', '.'));
const inches = ([whole, n1, d1, n2, d2]) => (whole ? toNumber(whole) : 0) + (n1 ? n1 / d1 : 0) + (n2 ? n2 / d2 : 0);

// "2.5", "2,5 m", "250cm", 5' 3 1/2", "5ft 3in" → millimetres; a bare number is in `unit`. Null when it isn't a length.
export function parseLength(text, unit) {
    const s = String(text).trim().toLowerCase().replace(/[’′]/g, '\'').replace(/[”″]|''/g, '"');
    const plain = s.match(new RegExp(`^${NUMBER}\\s*(mm|cm|km|m|ft|in|px)?$`));
    const feet = s.match(new RegExp(`^(\\d+(?:[.,]\\d+)?)\\s*(?:'|ft|\\s)[\\s-]*(?:${INCHES}\\s*(?:"|in)?)?$`));
    const inch = s.match(new RegExp(`^${INCHES}\\s*(?:"|in)$`));
    let mm = null;
    if (plain && (plain[2] !== 'px' || unit === 'px')) mm = toNumber(plain[1]) * UNITS[plain[2] || unit].mm;
    else if (inch) mm = inches(inch.slice(1)) * 25.4;
    else if (feet && (/'|ft/.test(s) || unit === 'ft-in')) mm = toNumber(feet[1]) * 304.8 + inches(feet.slice(2)) * 25.4;
    return Number.isFinite(mm) && mm > 0 ? mm : null;
}
