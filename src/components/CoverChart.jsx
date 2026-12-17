import { coverStatus, STORE_COLORS } from '../utils/data';

export default function CoverChart({ groups, allGroups, stores, selected }) {
    // Scale uses all groups so the axis does not jump when filtering.
    const max = Math.ceil(Math.max(...allGroups.flatMap((g) => Object.values(g.weeksOfCover))) / 10) * 10;
    const pct = (v) => `${(v / max) * 100}%`;
    const ticks = Array.from({ length: max / 10 + 1 }, (_, i) => i * 10);
    return (
        <section className="card">
            <h2>Weeks of cover</h2>
            <ul className="legend">
                {stores.map((s) => (
                    <li key={s}>
                        <i style={{ background: STORE_COLORS[s] }} />
                        {s}
                    </li>
                ))}
                <li>
                    <i className="band-key" />
                    Healthy range
                </li>
            </ul>
            {groups.map((g) => (
                <div className="cover-row" key={g.name}>
                    <span>{g.name}</span>
                    <div className="track">
                        <div className="band" style={{ left: pct(g.shortLimit), width: pct(g.longLimit - g.shortLimit) }} />
                        {stores.map((s, i) => {
                            const weeks = g.weeksOfCover[s];
                            const tip = `${s}: ${weeks} weeks, ${coverStatus(weeks, g)}`;
                            return (
                                <button
                                    key={s}
                                    className={`dot ${selected && selected !== s ? 'faded' : ''}`}
                                    aria-label={`${g.name}, ${tip}`}
                                    style={{ left: pct(weeks), top: `${25 + i * 25}%`, background: STORE_COLORS[s] }}>
                                    <span className="tip" style={{ transform: `translateX(-${(weeks / max) * 100}%)` }}>
                                        {tip}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </div>
            ))}
            <div className="cover-row axis" aria-hidden="true">
                <span>Weeks</span>
                <div className="track">
                    {ticks.map((t) => (
                        <b key={t} style={{ left: pct(t) }}>
                            {t}
                        </b>
                    ))}
                </div>
            </div>
        </section>
    );
}
