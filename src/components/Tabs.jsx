import { useState } from 'react';

export default function Tabs({ names, children }) {
    const [active, setActive] = useState(names[0]);
    const onKeyDown = (e) => {
        const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        if (!step) return;
        const next = names[(names.indexOf(active) + step + names.length) % names.length];
        setActive(next);
        document.getElementById(`tab-${next}`).focus();
    };
    return (
        <>
            <div className="tabs" role="tablist" onKeyDown={onKeyDown}>
                {names.map((n) => (
                    <button
                        key={n}
                        id={`tab-${n}`}
                        role="tab"
                        aria-selected={n === active}
                        aria-controls="panel"
                        tabIndex={n === active ? 0 : -1}
                        onClick={() => setActive(n)}>
                        {n}
                    </button>
                ))}
            </div>
            <div id="panel" role="tabpanel" aria-labelledby={`tab-${active}`}>
                {children(active)}
            </div>
        </>
    );
}
