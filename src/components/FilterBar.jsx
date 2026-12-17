function Select({ label, value, options, onChange }) {
    return (
        <label className="field">
            {label}
            <select value={value} onChange={(e) => onChange(e.target.value)}>
                <option value="">All</option>
                {options.map((o) => (
                    <option key={o}>{o}</option>
                ))}
            </select>
        </label>
    );
}

export default function FilterBar({ data, filters, onChange, onClear }) {
    const fields = [
        ['group', 'Product group', data.productGroups.map((g) => g.name)],
        ['store', 'Store', data.stores],
        ['confidence', 'Confidence', ['Move now', 'Small trial', 'Watch']],
    ];
    return (
        <section className="filters" aria-label="Filters">
            {fields.map(([key, label, options]) => (
                <Select key={key} label={label} options={options} value={filters[key]} onChange={(v) => onChange(key, v)} />
            ))}
            <button className="link" onClick={onClear}>
                Clear filters
            </button>
        </section>
    );
}
