import { formatDate } from '../utils/dateFormatter.js';
import { money } from '../utils/calculations.js';
import { useExpenses } from '../context/ExpenseContext.jsx';

export default function ExpenseCard({ expense }) {
  const { currency } = useExpenses();
  return (
    <li className="expense-row">
      <div>
        <strong>{expense.purpose}</strong>
        <p className="muted"><span className="badge">{expense.category}</span> {formatDate(expense.date)}</p>
      </div>
      <span className="amount">{money(expense.amount, currency)}</span>
    </li>
  );
}
