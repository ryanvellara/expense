import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpDown } from 'lucide-react';
import SearchBar from '../components/SearchBar.jsx';
import CategoryFilter from '../components/CategoryFilter.jsx';
import ExpenseList from '../components/ExpenseList.jsx';
import ExpenseForm from '../components/ExpenseForm.jsx';
import ConfirmationModal from '../components/ConfirmationModal.jsx';
import { useExpenses } from '../context/ExpenseContext.jsx';

const PAGE_SIZE = 10;

export default function AllExpenses() {
  const { expenses, loading, updateExpense, deleteExpense } = useExpenses();
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [sort, setSort] = useState({ key: 'date', dir: 'desc' });
  const [page, setPage] = useState(1);
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    const list = expenses.filter((e) =>
      (!term || e.purpose.toLowerCase().includes(term)) && (!cat || e.category === cat) &&
      (!from || e.date >= from) && (!to || e.date <= to));
    const m = sort.dir === 'asc' ? 1 : -1;
    return list.sort((a, b) => (a[sort.key] > b[sort.key] ? m : a[sort.key] < b[sort.key] ? -m : b.id - a.id));
  }, [expenses, q, cat, from, to, sort]);

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, pages);
  const rows = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);
  const reset = (fn) => (v) => { fn(v); setPage(1); };
  const toggleSort = (key) => setSort((s) => ({ key, dir: s.key === key && s.dir === 'desc' ? 'asc' : 'desc' }));

  return (
    <section className="card">
      <div className="filters">
        <SearchBar value={q} onChange={reset(setQ)} />
        <CategoryFilter value={cat} onChange={reset(setCat)} />
        <label className="inline">From <input type="date" value={from} onChange={(e) => reset(setFrom)(e.target.value)} /></label>
        <label className="inline">To <input type="date" value={to} onChange={(e) => reset(setTo)(e.target.value)} /></label>
        <button className="btn ghost" onClick={() => toggleSort('amount')}><ArrowUpDown size={14} /> Amount {sort.key === 'amount' ? sort.dir : ''}</button>
        <button className="btn ghost" onClick={() => toggleSort('date')}><ArrowUpDown size={14} /> Date {sort.key === 'date' ? sort.dir : ''}</button>
      </div>

      {loading ? <p className="empty">Loading…</p>
        : expenses.length === 0 ? <p className="empty">No entries yet. <Link to="/add">Add your first expense</Link>.</p>
        : filtered.length === 0 ? <p className="empty">No entries match these filters.</p>
        : <ExpenseList expenses={rows} onEdit={setEditing} onDelete={setDeleting} />}

      {filtered.length > PAGE_SIZE && (
        <div className="pagination">
          <button className="btn ghost" disabled={current === 1} onClick={() => setPage(current - 1)}>Previous</button>
          <span className="muted">Page {current} of {pages} · {filtered.length} entries</span>
          <button className="btn ghost" disabled={current === pages} onClick={() => setPage(current + 1)}>Next</button>
        </div>
      )}

      {editing && (
        <div className="modal-backdrop" onClick={() => setEditing(null)}>
          <div className="modal card wide" role="dialog" aria-modal="true" aria-label="Edit expense" onClick={(e) => e.stopPropagation()}>
            <h3>Edit entry #{editing.id}</h3>
            <ExpenseForm initial={editing} submitLabel="Save changes" showReset={false} onCancel={() => setEditing(null)}
              onSubmit={async (data) => { const ok = await updateExpense(editing.id, data); if (ok) setEditing(null); return ok; }} />
          </div>
        </div>
      )}
      {deleting && (
        <ConfirmationModal title="Delete this entry?" message={`"${deleting.purpose}" will be permanently removed.`}
          onCancel={() => setDeleting(null)} onConfirm={async () => { await deleteExpense(deleting.id); setDeleting(null); }} />
      )}
    </section>
  );
}
