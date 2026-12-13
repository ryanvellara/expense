import { useExpenses } from '../context/ExpenseContext.jsx';

export default function CategoryFilter({ value, onChange }) {
  const { categories } = useExpenses();
  return (
    <select value={value} onChange={(e) => onChange(e.target.value)} aria-label="Filter by category">
      <option value="">All categories</option>
      {categories.map((c) => <option key={c.id} value={c.name}>{c.name}</option>)}
    </select>
  );
}
