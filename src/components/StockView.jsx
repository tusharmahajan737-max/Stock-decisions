import CoverChart from './CoverChart';
import ShareChart from './ShareChart';
import TransfersTable from './TransfersTable';
import LockedPanel from './LockedPanel';
import { filterTransfers, summarise } from '../utils/data';

export default function StockView({ data, filters, isPaid, onUnlock }) {
    const rows = filterTransfers(data.transfers, filters);
    const groups = data.productGroups.filter((g) => !filters.group || g.name === filters.group);
    return (
        <>
            <p className="summary" aria-live="polite">
                {summarise(rows)}
            </p>
            <CoverChart groups={groups} allGroups={data.productGroups} stores={data.stores} selected={filters.store} />
            <ShareChart shares={data.storeShares} />
            <TransfersTable key={Object.values(filters).join()} rows={rows} />
            <LockedPanel panel={data.lockedPanel} isPaid={isPaid} onUnlock={onUnlock} />
        </>
    );
}
