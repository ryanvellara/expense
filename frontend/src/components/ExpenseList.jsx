import { Pencil, Trash2 } from 'lucide-react';
import { formatDate } from '../utils/dateFormatter.js';
import { money } from '../utils/calculations.js';
import { useExpenses } from '../context/ExpenseContext.jsx';

export default function ExpenseList({ expenses, onEdit, onDelete }) {
  const { currency } = useExpenses();
  return (
    <div className="table-wrap">
      <table className="table">
        <thead><tr><th>ID</th><th>Amount</th><th>Category</th><th>Date</th><th>Purpose</th><th>Actions</th></tr></thead>
        <tbody>
          {expenses.map((e) => (
            <tr key={e.id}>
              <td>#{e.id}</td>
              <td className="amount">{money(e.amount, currency)}</td>
              <td><span className="badge">{e.category}</span></td>
              <td>{formatDate(e.date)}</td>
              <td>{e.purpose}</td>
              <td className="actions">
                <button className="icon-btn" onClick={() => onEdit(e)} aria-label={`Edit expense ${e.id}`}><Pencil size={16} /></button>
                <button className="icon-btn danger-text" onClick={() => onDelete(e)} aria-label={`Delete expense ${e.id}`}><Trash2 size={16} /></button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
