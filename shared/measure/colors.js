// The fixed colours, and the last ones picked by hand, kept in the browser for both apps.
import { useWindowListener } from '../dom.js';

const STORED = 'aukmind.measure.colors';
const KEEP = 10;
export const COLORS = ['#dc2626', '#ea580c', '#16a34a', '#2563eb', '#7c3aed', '#111827'];

function read() {
    try {
        const list = JSON.parse(localStorage.getItem(STORED));
        return Array.isArray(list) ? list.filter(c => /^#[0-9a-f]{6}$/.test(c)).slice(0, KEEP) : [];
    } catch {
        return [];
    }
}

export function useColors() {
    const recent = Vue.ref(read());
    // The two apps can be open side by side.
    useWindowListener('storage', (e) => { if (e.key === STORED) recent.value = read(); });
    const keep = (color) => {
        if (COLORS.includes(color)) return;
        recent.value = [color, ...read().filter(c => c !== color)].slice(0, KEEP);
        try {
            localStorage.setItem(STORED, JSON.stringify(recent.value));
        } catch {}
    };
    return { recent, keep };
}
