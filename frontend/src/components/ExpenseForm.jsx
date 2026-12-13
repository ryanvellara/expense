import { useState } from 'react';
import { useExpenses } from '../context/ExpenseContext.jsx';
import { today } from '../utils/dateFormatter.js';

const blank = () => ({ amount: '', category: '', date: today(), purpose: '' });

export default function ExpenseForm({ initial, submitLabel = 'Add Expense', showReset = true, onSubmit, onCancel }) {
  const { categories } = useExpenses();
  const [form, setForm] = useState(initial ? { ...initial, amount: String(initial.amount) } : blank());
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);

  const set = (k) => (e) => { setForm({ ...form, [k]: e.target.value }); setErrors({ ...errors, [k]: '' }); };

  const validate = () => {
    const e = {};
    const n = Number(form.amount);
    if (!form.amount || !Number.isFinite(n) || n <= 0) e.amount = 'Enter an amount greater than 0.';
    if (!form.category) e.category = 'Choose a category.';
    if (!form.date) e.date = 'Pick a date.';
    if (!form.purpose.trim()) e.purpose = 'Describe what the money was spent on.';
    return e;
  };

  const submit = async (ev) => {
    ev.preventDefault();
    if (busy) return; // blocks double submissions
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;
    setBusy(true);
    const ok = await onSubmit({ amount: Number(form.amount), category: form.category, date: form.date, purpose: form.purpose.trim() });
    setBusy(false);
    if (ok && !initial) { setForm(blank()); setErrors({}); }
  };

  return (
    <form className="form" onSubmit={submit} noValidate>
      <div className="field">
        <label htmlFor="amount">Amount</label>
        <input id="amount" type="number" min="0" step="0.01" placeholder="0.00" value={form.amount} onChange={set('amount')} />
        {errors.amount && <span className="field-error">{errors.amount}</span>}
      </div>
      <div className="field">
        <label htmlFor="category">Category</label>
        <select id="category" value={form.category} onChange={set('category')}>
          <option value="">Select a category</option>
          {categories.map((c) => <option key={c.id} value={c.name}>{c.name}</option>)}
        </select>
        {errors.category && <span className="field-error">{errors.category}</span>}
      </div>
      <div className="field">
        <label htmlFor="date">Date</label>
        <input id="date" type="date" value={form.date} onChange={set('date')} />
        {errors.date && <span className="field-error">{errors.date}</span>}
      </div>
      <div className="field full">
        <label htmlFor="purpose">Purpose</label>
        <textarea id="purpose" rows="3" placeholder="e.g. Lunch at restaurant" value={form.purpose} onChange={set('purpose')} />
        {errors.purpose && <span className="field-error">{errors.purpose}</span>}
      </div>
      <div className="btn-row full">
        {onCancel && <button type="button" className="btn ghost" onClick={onCancel}>Cancel</button>}
        {showReset && <button type="button" className="btn ghost" onClick={() => { setForm(blank()); setErrors({}); }}>Reset Form</button>}
        <button type="submit" className="btn primary" disabled={busy}>{busy ? 'Saving…' : submitLabel}</button>
      </div>
    </form>
  );
}
