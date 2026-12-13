import { Download } from 'lucide-react';
import { useExpenses } from '../context/ExpenseContext.jsx';
import { toCSV } from '../utils/calculations.js';

export default function Settings() {
  const { currency, setCurrency, expenses, notify } = useExpenses();
  const exportCSV = () => {
    const url = URL.createObjectURL(new Blob([toCSV(expenses)], { type: 'text/csv' }));
    const a = document.createElement('a');
    a.href = url; a.download = 'expenses.csv'; a.click();
    URL.revokeObjectURL(url);
    notify('Exported expenses.csv');
  };
  return (
    <div className="stack">
      <section className="card">
        <h2>Currency symbol</h2>
        <p className="muted">Only changes how amounts are displayed.</p>
        <select value={currency} onChange={(e) => setCurrency(e.target.value)} aria-label="Currency symbol">
          {['₹', '$', '€', '£', '¥'].map((c) => <option key={c}>{c}</option>)}
        </select>
      </section>
      <section className="card">
        <h2>Export data</h2>
        <p className="muted">Download all {expenses.length} entries as a CSV file.</p>
        <button className="btn primary" onClick={exportCSV} disabled={!expenses.length}><Download size={16} /> Export CSV</button>
      </section>
    </div>
  );
}
