import { useRef } from 'react';
import { rupees } from '../utils/format';

export default function LockedPanel({ panel, isPaid, onUnlock }) {
    const dialog = useRef(null);
    return (
        <section className="card">
            <h2>{panel.title}</h2>
            {isPaid ? (
                <ul>
                    <li>Placeholder: Everyday sarees, try a 10% cut</li>
                    <li>Placeholder: Lehengas, try a 5% cut</li>
                </ul>
            ) : (
                <div className="locked">
                    <div className="blur" aria-hidden="true">
                        <i />
                        <i />
                        <i />
                    </div>
                    <div className="lock">
                        <span role="img" aria-label="Locked">
                            🔒
                        </span>
                        <button className="btn" onClick={() => dialog.current.showModal()}>
                            Unlock for {rupees(panel.priceInr)}
                        </button>
                    </div>
                </div>
            )}
            <dialog ref={dialog} aria-labelledby="unlock-title">
                <h3 id="unlock-title">Unlock {panel.title}?</h3>
                <p>This is a test. No payment will be taken.</p>
                <form method="dialog">
                    <button className="link">Cancel</button>
                    <button className="btn" onClick={onUnlock}>
                        Confirm
                    </button>
                </form>
            </dialog>
        </section>
    );
}
