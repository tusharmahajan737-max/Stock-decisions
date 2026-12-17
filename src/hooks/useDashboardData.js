import { useEffect, useState } from 'react';

export default function useDashboardData() {
    const [state, setState] = useState({ data: null, error: null });
    useEffect(() => {
        fetch(`${import.meta.env.BASE_URL}stock_dashboard.json`)
            .then((res) => {
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                return res.json();
            })
            .then((data) => setState({ data, error: null }))
            .catch((err) => setState({ data: null, error: err.message }));
    }, []);
    return state;
}
