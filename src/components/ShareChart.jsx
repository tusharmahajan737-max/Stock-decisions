function Bar({ label, value, kind }) {
    const percent = `${Math.round(value * 100)}%`;
    return (
        <div className="bar-row">
            <span>{label}</span>
            {/* Bars are scaled to a 50% maximum so differences are easier to see. */}
            <div>
                <i className={kind} style={{ width: `${value * 170}%` }} />
                {percent}
            </div>
        </div>
    );
}

export default function ShareChart({ shares }) {
    return (
        <section className="card">
            <h2>Share of stock and share of sales</h2>
            <div className="shares">
                {shares.map((s) => (
                    <div key={s.store}>
                        <h3>{s.store}</h3>
                        <Bar label="Stock" value={s.stockShare} kind="stock" />
                        <Bar label="Sales" value={s.salesShare} kind="sales" />
                    </div>
                ))}
            </div>
        </section>
    );
}
