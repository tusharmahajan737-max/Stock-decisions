export const rupees = (n) => `₹${n.toLocaleString('en-IN')}`;
export const shortRupees = (n) => (n >= 1e7 ? `₹${(n / 1e7).toFixed(2)} Cr` : n >= 1e5 ? `₹${(n / 1e5).toFixed(1)} L` : rupees(n));
export const kpiValue = ({ value, format }) => (format === 'percent' ? `${(value * 100).toFixed(1)}%` : shortRupees(value));
export const changeText = (change, unit) => `${change < 0 ? '−' : '+'}${Math.abs(change)}${unit === 'percent' ? '%' : ` ${unit}`}`;
