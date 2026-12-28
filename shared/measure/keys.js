// Two-letter shortcuts, typed one after the other as in Revit. MD, DI, DE, CO, CC, ZF, ZE and ZX are Revit's own defaults, RE is its
// Scale (which resizes there); the others are free in Revit, or have no default key there.
export const KEYS = {
    select: ['MD'], line: ['DI'], chain: ['TO'], rectangle: ['RX'], circle: ['CI'], polygon: ['AE'], scale: ['RE'],
    union: ['JU'], intersection: ['JI'], difference: ['JD'], duplicate: ['CO', 'CC'], remove: ['DE'], fit: ['ZF', 'ZE', 'ZX'],
};
export const withKey = (label, action) => `${label} (${KEYS[action][0]})`;

const WAIT = 2000;
// Returns a function that takes each letter and gives back the action it completes, or null.
export function twoLetters(now = () => performance.now()) {
    let first = null, at = 0;
    return (letter) => {
        const pair = (first && now() - at < WAIT ? first : '') + letter.toUpperCase();
        const action = Object.keys(KEYS).find(a => KEYS[a].includes(pair)) || null;
        first = action ? null : letter.toUpperCase();
        at = now();
        return action;
    };
}
