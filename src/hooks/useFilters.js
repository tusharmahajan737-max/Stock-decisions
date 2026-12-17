import { useEffect, useState } from 'react';

const KEYS = ['group', 'store', 'confidence'];
const readUrl = () => {
    const params = new URLSearchParams(window.location.search);
    return Object.fromEntries(KEYS.map((k) => [k, params.get(k) || '']));
};

// Filter state lives in the URL so a view can be shared and reloaded.
export default function useFilters() {
    const [filters, setFilters] = useState(readUrl);
    useEffect(() => {
        const params = new URLSearchParams(Object.entries(filters).filter(([, v]) => v));
        const query = params.toString();
        window.history.replaceState(null, '', query ? `?${query}` : window.location.pathname);
    }, [filters]);
    return {
        filters,
        setFilter: (key, value) => setFilters((f) => ({ ...f, [key]: value })),
        clearFilters: () => setFilters({ group: '', store: '', confidence: '' }),
    };
}
