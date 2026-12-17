export const STORE_COLORS = { 'Store A': '#2456c7', 'Store B': '#c2410c', 'Store C': '#7b2d8e' };

export const filterTransfers = (rows, { group, store, confidence }) =>
    rows.filter(
        (r) =>
            (!group || r.productGroup === group) &&
            (!store || r.from === store || r.to === store) &&
            (!confidence || r.confidence === confidence)
    );

export function summarise(rows) {
    if (!rows.length) return 'No transfers match these filters.';
    const units = rows.reduce((sum, r) => sum + r.units, 0);
    const designs = new Set(rows.map((r) => r.design)).size;
    const ready = rows.filter((r) => r.confidence === 'Move now').length;
    return `The rules suggest moving ${units} units across ${designs} designs, of which ${ready} are ready to move now.`;
}

export const coverStatus = (weeks, { shortLimit, longLimit }) => (weeks < shortLimit ? 'short' : weeks >= longLimit ? 'long' : 'healthy');
