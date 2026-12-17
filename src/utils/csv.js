const COLUMNS = [
    ['Design', 'design'],
    ['Product group', 'productGroup'],
    ['From', 'from'],
    ['To', 'to'],
    ['Units', 'units'],
    ['Cost value (INR)', 'costValueInr'],
    ['Confidence', 'confidence'],
    ['Why', 'why'],
];
const cell = (v) => `"${String(v).replace(/"/g, '""')}"`;

export function downloadCsv(rows) {
    const lines = [COLUMNS.map(([h]) => cell(h)), ...rows.map((r) => COLUMNS.map(([, k]) => cell(r[k])))];
    // The BOM makes Excel read the file as UTF-8.
    const blob = new Blob(['\uFEFF' + lines.map((l) => l.join(',')).join('\r\n')], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = Object.assign(document.createElement('a'), { href: url, download: 'transfers.csv' });
    link.click();
    URL.revokeObjectURL(url);
}
