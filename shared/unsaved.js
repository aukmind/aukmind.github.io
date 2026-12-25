import { useWindowListener } from './dom.js';

// The browser's "leave this page?" prompt while isDirty() is true.
export function useLeaveGuard(isDirty) {
    useWindowListener('beforeunload', (e) => {
        if (isDirty()) e.preventDefault();
    });
}
