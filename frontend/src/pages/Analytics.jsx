import { PieChart, Pie, Cell, BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer, Legend } from 'recharts';
import { useExpenses } from '../context/ExpenseContext.jsx';
import { dailyTotals } from '../utils/calculations.js';
import { formatMonth, formatDate } from '../utils/dateFormatter.js';

const COLORS = ['#10b981', '#0f766e', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#64748b', '#84cc16', '#06b6d4'];

export default function Analytics() {
  const { summary, expenses, loading, currency } = useExpenses();
  if (loading) return <p className="empty">Loading…</p>;
  if (!expenses.length) return <p className="empty">Add some entries to see charts.</p>;
  const pie = summary.byCategory.map((c) => ({ name: c.category, value: Math.round(c.total * 100) / 100 }));
  const bars = summary.byMonth.map((m) => ({ month: formatMonth(m.month), total: Math.round(m.total * 100) / 100 }));
  const daily = dailyTotals(expenses).map((d) => ({ ...d, label: formatDate(d.date).slice(0, 6) }));
  const fmt = (v) => `${currency}${v}`;
  return (
    <div className="stack">
      <section className="card chart"><h2>Category-wise expenses</h2>
        <ResponsiveContainer width="100%" height={300}><PieChart>
          <Pie data={pie} dataKey="value" nameKey="name" outerRadius={105} label>{pie.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}</Pie>
          <Tooltip formatter={fmt} /><Legend />
        </PieChart></ResponsiveContainer></section>
      <section className="card chart"><h2>Monthly expenses</h2>
        <ResponsiveContainer width="100%" height={300}><BarChart data={bars}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} /><XAxis dataKey="month" /><YAxis /><Tooltip formatter={fmt} />
          <Bar dataKey="total" fill="#10b981" radius={[6, 6, 0, 0]} />
        </BarChart></ResponsiveContainer></section>
      <section className="card chart"><h2>Daily spending trend</h2>
        <ResponsiveContainer width="100%" height={300}><LineChart data={daily}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} /><XAxis dataKey="label" /><YAxis /><Tooltip formatter={fmt} />
          <Line type="monotone" dataKey="total" stroke="#0f766e" strokeWidth={2} dot={{ r: 3 }} />
        </LineChart></ResponsiveContainer></section>
    </div>
  );
}
