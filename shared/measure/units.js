// Lengths are kept in real millimetres and turned into text here. A scale is { ratio, unit, precision }: ratio is 50 for
// 1:50, or null when none is set; unit is one of CHOICES; precision is a number of decimals, or the fraction of an inch
// (8 = 1/8") for ft-in.

const METRIC = ['km', 'm', 'cm', 'mm', 'µm', 'nm'];
const IMPERIAL = ['mi', 'ft', 'in', 'mil', 'µin'];
const MM = { km: 1e6, m: 1000, cm: 10, mm: 1, 'µm': 1e-3, nm: 1e-6, mi: 1609344, ft: 304.8, in: 25.4, mil: 0.0254, 'µin': 2.54e-5, px: 1 }; // px: photos without a scale
export const mmOf = (unit) => MM[unit];

// What a scale can be set to: automatic, or a unit that is kept as long as it shows something.
export const CHOICES = {
    auto: { label: 'Automatic (metric)', precision: 2 },
    'auto-imperial': { label: 'Automatic (imperial)', precision: 2 },
    km: { precision: 3 }, m: { precision: 2 }, cm: { precision: 1 }, mm: { precision: 0 }, 'µm': { precision: 0 }, nm: { precision: 0 },
    mi: { precision: 3 }, ft: { precision: 2 }, in: { precision: 2 }, 'ft-in': { label: 'ft and in', precision: 8 },
};
export const DEFAULT_SCALE = { ratio: null, unit: 'auto', precision: 2 };
export const INCH_FRACTIONS = [1, 2, 4, 8, 16, 32];
const isImperial = (unit) => unit === 'auto-imperial' || unit === 'ft-in' || IMPERIAL.includes(unit);

export function validScale(s) {
    const unit = CHOICES[s?.unit] ? s.unit : 'auto';
    const p = s?.precision;
    const ok = unit === 'ft-in' ? INCH_FRACTIONS.includes(p) : Number.isInteger(p) && p >= 0 && p <= 4;
    return { ratio: Number.isFinite(s?.ratio) && s.ratio > 0 ? s.ratio : null, unit, precision: ok ? p : CHOICES[unit].precision };
}

// How to read a page: k = millimetres per unit of the page. paperMm: the size of one such unit on paper.
export function scaleView(scale, { paperMm, px = false }) {
    if (scale.ratio) return { k: scale.ratio * paperMm, unit: scale.unit, precision: scale.precision, scaled: true };
    if (px) return { k: 1, unit: 'px', precision: 0, scaled: false };
    return { k: paperMm, unit: isImperial(scale.unit) ? 'auto-imperial' : 'auto', precision: 2, scaled: false };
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

// The unit a value is shown in, and its number: { unit, digits, number }. Automatic takes the largest unit that gives at
// least 1; any unit gives way to smaller ones rather than show 0. power: 1 for lengths, 2 for areas.
function shown(value, { unit, precision }, power) {
    if (unit === 'px') return written(value, 'px', precision);
    const family = isImperial(unit) ? IMPERIAL : METRIC;
    const chosen = unit === 'ft-in' ? 'ft' : unit;
    const digits = unit === 'ft-in' ? 2 : precision;
    const amount = (u) => value / MM[u] ** power;
    // A tenth of an inch reads better than 100 mil.
    let at = family.includes(chosen) ? family.indexOf(chosen) : family.findIndex(u => amount(u) >= (u === 'in' ? 0.1 ** power : 1) * (1 - 1e-9));
    if (at < 0) at = value ? family.length - 1 : family.indexOf(isImperial(unit) ? 'ft' : 'm');
    while (value && !Number(amount(family[at]).toFixed(digits)) && at < family.length - 1) at++;
    return written(amount(family[at]), family[at], digits);
}
function written(amount, unit, digits) {
    if (amount && !Number(amount.toFixed(digits))) digits = Math.min(100, Math.ceil(-Math.log10(Math.abs(amount))) + 1);
    return { unit, digits, number: amount.toFixed(digits) };
}
export const lengthIn = (mm, view) => shown(mm, view, 1);
export const areaIn = (mm2, view) => shown(mm2, view, 2);
// Feet and inches, unless that is all zeros.
export const inFeetInches = (mm, view) => view.unit === 'ft-in' && (!mm || Math.round((mm / 25.4) * view.precision) > 0);

export function formatLength(mm, view) {
    if (inFeetInches(mm, view)) return feetInches(mm, view.precision);
    const { number, unit } = view.unit === 'ft-in' ? shown(mm, { unit: 'in', precision: 2 }, 1) : lengthIn(mm, view);
    return `${number} ${unit}`;
}
export function formatArea(mm2, view) {
    const { number, unit } = areaIn(mm2, view);
    return `${number} ${unit}²`;
}

const plain = (n) => String(Number(n >= 100 ? n.toFixed(0) : n.toPrecision(3)));
export const ratioText = (ratio) => (!ratio ? 'no scale' : ratio >= 1 ? `1:${plain(ratio)}` : `${plain(1 / ratio)}:1`);

// "40000", "40.000", "40,000", "40 000" and "40'000" are all forty thousand; "0.5", "2,5" and "1.250,5" have decimals.
function readNumber(text) {
    let s = text.trim();
    if (/^[1-9]\d{0,2}([.,'’\s])\d{3}(\1\d{3})*$/.test(s)) s = s.replace(/\D/g, '');
    else {
        const groups = s.match(/^([1-9]\d{0,2}(?:([.,'’\s])\d{3})(?:\2\d{3})*)([.,])(\d+)$/);
        if (groups && groups[2] !== groups[3]) s = `${groups[1].replace(/\D/g, '')}.${groups[4]}`;
    }
    return /^\d+([.,]\d+)?$/.test(s) ? Number(s.replace(',', '.')) : NaN;
}
// "1:50", "40.000:1", "1/50" or just "50" → the ratio (50 for 1:50), or null.
export function parseRatio(text) {
    const parts = text.split(/[:/]/);
    if (parts.length > 2) return null;
    const [a, b] = parts.length === 2 ? parts.map(readNumber) : [1, readNumber(text)];
    return a > 0 && b > 0 && Number.isFinite(b / a) ? b / a : null;
}

const NUMBER = String.raw`(\d+(?:[.,]\d+)?|[.,]\d+)`;
const INCHES = String.raw`(?:(\d+(?:[.,]\d+)?)(?:[ -]+(\d+)\/(\d+))?|(\d+)\/(\d+))`;
const toNumber = (s) => Number(s.replace(',', '.'));
const inches = ([whole, n1, d1, n2, d2]) => (whole ? toNumber(whole) : 0) + (n1 ? n1 / d1 : 0) + (n2 ? n2 / d2 : 0);

// "2.5", "2,5 m", "250cm", 5' 3 1/2", "5ft 3in" → millimetres; a bare number is in `unit`
// (metres or feet when that is automatic). Null when it isn't a length.
export function parseLength(text, unit) {
    if (!MM[unit] && unit !== 'ft-in') unit = isImperial(unit) ? 'ft' : 'm';
    const s = String(text).trim().toLowerCase().replace(/[’′]/g, '\'').replace(/[”″]|''/g, '"');
    const plain = s.match(new RegExp(`^${NUMBER}\\s*(mm|cm|km|m|[uµμ]m|nm|mil|mi|ft|[uµμ]in|in|px)?$`));
    const feet = s.match(new RegExp(`^(\\d+(?:[.,]\\d+)?)\\s*(?:'|ft|\\s)[\\s-]*(?:${INCHES}\\s*(?:"|in)?)?$`));
    const inch = s.match(new RegExp(`^${INCHES}\\s*(?:"|in)$`));
    let mm = null;
    if (plain && (plain[2] !== 'px' || unit === 'px')) mm = toNumber(plain[1]) * MM[plain[2]?.replace(/^[uμ]/, 'µ') || (unit === 'ft-in' ? 'ft' : unit)];
    else if (inch) mm = inches(inch.slice(1)) * 25.4;
    else if (feet && (/'|ft/.test(s) || unit === 'ft-in')) mm = toNumber(feet[1]) * 304.8 + inches(feet.slice(2)) * 25.4;
    return Number.isFinite(mm) && mm > 0 ? mm : null;
}
