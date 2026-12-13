import { useState } from 'react';
import { Pencil, Trash2, Check, X } from 'lucide-react';
import ConfirmationModal from '../components/ConfirmationModal.jsx';
import { useExpenses } from '../context/ExpenseContext.jsx';
import { money } from '../utils/calculations.js';

export default function Categories() {
  const { categories, addCategory, renameCategory, deleteCategory, currency } = useExpenses();
  const [name, setName] = useState('');
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState('');
  const [deleting, setDeleting] = useState(null);
  const [target, setTarget] = useState('');

  const add = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    if (await addCategory(name.trim())) setName('');
  };
  const saveEdit = async () => { if (await renameCategory(editId, editName.trim())) setEditId(null); };
  const askDelete = (c) => { setDeleting(c); setTarget(''); };
  const confirmDelete = async () => {
    if (await deleteCategory(deleting.id, deleting.count > 0 ? target : undefined)) setDeleting(null);
  };
  const others = categories.filter((c) => deleting && c.id !== deleting.id);

  return (
    <div className="stack">
      <section className="card">
        <h2>Add a category</h2>
        <form className="inline-form" onSubmit={add}>
          <input value={name} maxLength={30} onChange={(e) => setName(e.target.value)} placeholder="e.g. Pets" aria-label="Category name" />
          <button className="btn primary" type="submit">Add Category</button>
        </form>
      </section>
      <section className="card">
        <h2>All categories</h2>
        <div className="table-wrap">
          <table className="table">
            <thead><tr><th>Name</th><th>Entries</th><th>Total spent</th><th>Actions</th></tr></thead>
            <tbody>
              {categories.map((c) => (
                <tr key={c.id}>
                  <td>{editId === c.id
                    ? <input value={editName} maxLength={30} autoFocus onChange={(e) => setEditName(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && saveEdit()} aria-label="New category name" />
                    : <span className="badge">{c.name}</span>}</td>
                  <td>{c.count}</td>
                  <td className="amount">{money(c.total, currency)}</td>
                  <td className="actions">
                    {editId === c.id ? (<>
                      <button className="icon-btn" onClick={saveEdit} aria-label="Save"><Check size={16} /></button>
                      <button className="icon-btn" onClick={() => setEditId(null)} aria-label="Cancel"><X size={16} /></button>
                    </>) : (<>
                      <button className="icon-btn" onClick={() => { setEditId(c.id); setEditName(c.name); }} aria-label={`Rename ${c.name}`}><Pencil size={16} /></button>
                      <button className="icon-btn danger-text" onClick={() => askDelete(c)} aria-label={`Delete ${c.name}`}><Trash2 size={16} /></button>
                    </>)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      {deleting && (
        <ConfirmationModal
          title={`Delete "${deleting.name}"?`}
          message={deleting.count > 0 ? `${deleting.count} expense(s) use this category. Move them to another category to continue.` : 'No expenses use this category.'}
          disabled={deleting.count > 0 && !target}
          onCancel={() => setDeleting(null)} onConfirm={confirmDelete}
          confirmLabel={deleting.count > 0 ? 'Move and delete' : 'Delete'}>
          {deleting.count > 0 && (
            <select value={target} onChange={(e) => setTarget(e.target.value)} aria-label="Reassign to category">
              <option value="">Move expenses to…</option>
              {others.map((c) => <option key={c.id} value={c.name}>{c.name}</option>)}
            </select>
          )}
        </ConfirmationModal>
      )}
    </div>
  );
}
