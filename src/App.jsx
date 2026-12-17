import { useState } from 'react';
import useDashboardData from './hooks/useDashboardData';
import useFilters from './hooks/useFilters';
import FilterBar from './components/FilterBar';
import KpiCards from './components/KpiCards';
import Tabs from './components/Tabs';
import StockView from './components/StockView';

export default function App() {
    const { data, error } = useDashboardData();
    const { filters, setFilter, clearFilters } = useFilters();
    const [isPaid, setPaid] = useState(false);

    if (error)
        return (
            <p className="state" role="alert">
                Could not load the data ({error}). Reload the page to try again.
            </p>
        );
    if (!data)
        return (
            <p className="state" role="status">
                Loading stock data…
            </p>
        );

    return (
        <main>
            <header>
                <h1>Stock, price and supplier decisions</h1>
                <label className="toggle">
                    <input type="checkbox" checked={isPaid} onChange={(e) => setPaid(e.target.checked)} /> Paid plan (test)
                </label>
            </header>
            <p className="banner">This page uses sample data.</p>
            <FilterBar data={data} filters={filters} onChange={setFilter} onClear={clearFilters} />
            <KpiCards kpis={data.kpis} />
            <Tabs names={['Stock', 'Price', 'Suppliers', 'Exports']}>
                {(tab) =>
                    tab === 'Stock' ? (
                        <StockView data={data} filters={filters} isPaid={isPaid} onUnlock={() => setPaid(true)} />
                    ) : (
                        <p className="state">Coming soon</p>
                    )
                }
            </Tabs>
        </main>
    );
}
