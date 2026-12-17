import { changeText, kpiValue } from '../utils/format';

export default function KpiCards({ kpis }) {
    return (
        <section className="kpis">
            {kpis.map((k) => (
                <article className="card" key={k.label}>
                    <h2>{k.label}</h2>
                    <p className="value">{kpiValue(k)}</p>
                    {k.change != null && <p className={k.change < 0 ? 'down' : 'up'}>{changeText(k.change, k.changeUnit)}</p>}
                    {k.note && <p className="muted">{k.note}</p>}
                </article>
            ))}
        </section>
    );
}
