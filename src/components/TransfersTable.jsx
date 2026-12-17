import { useState } from 'react';
import { rupees } from '../utils/format';
import { downloadCsv } from '../utils/csv';

const COLUMNS = ['Design', 'Product group', 'From', 'To', 'Units', 'Cost value', 'Confidence', 'Why'];
const SORTABLE = { Units: 'units', 'Cost value': 'costValueInr' };

export default function TransfersTable({ rows }) {
    const [sort, setSort] = useState({ key: 'costValueInr', dir: -1 });
    const [showAll, setShowAll] = useState(false);
    const sorted = [...rows].sort((a, b) => (a[sort.key] - b[sort.key]) * sort.dir);
    const visible = showAll ? sorted : sorted.slice(0, 10);
    const sortBy = (key) => setSort((s) => ({ key, dir: s.key === key ? -s.dir : -1 }));

    const header = (name) => {
        const key = SORTABLE[name];
        if (!key) return <th key={name}>{name}</th>;
        const active = sort.key === key;
        return (
            <th key={name} aria-sort={active ? (sort.dir === 1 ? 'ascending' : 'descending') : 'none'}>
                <button onClick={() => sortBy(key)}>
                    {name} {active ? (sort.dir === 1 ? '▲' : '▼') : '↕'}
                </button>
            </th>
        );
    };

    return (
        <section className="card">
            <div className="table-head">
                <h2>Suggested transfers</h2>
                <button className="btn" onClick={() => downloadCsv(sorted)} disabled={!rows.length}>
                    Download CSV
                </button>
            </div>
            {rows.length === 0 ? (
                <p className="muted">No transfers match these filters.</p>
            ) : (
                <>
                    <div className="scroll" tabIndex="0" role="region" aria-label="Transfers table">
                        <table>
                            <thead>
                                <tr>{COLUMNS.map(header)}</tr>
                            </thead>
                            <tbody>
                                {visible.map((r) => (
                                    <tr key={r.design}>
                                        <td>{r.design}</td>
                                        <td>{r.productGroup}</td>
                                        <td>{r.from}</td>
                                        <td>{r.to}</td>
                                        <td>{r.units}</td>
                                        <td>{rupees(r.costValueInr)}</td>
                                        <td>
                                            <span className={`tag ${r.confidence.split(' ')[0].toLowerCase()}`}>{r.confidence}</span>
                                        </td>
                                        <td className="why">{r.why}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <p className="muted">
                        Showing {visible.length} of {rows.length}
                    </p>
                    {visible.length < rows.length && (
                        <button className="btn" onClick={() => setShowAll(true)}>
                            Show more
                        </button>
                    )}
                </>
            )}
        </section>
    );
}
