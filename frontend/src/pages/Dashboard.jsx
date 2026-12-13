import { Link } from 'react-router-dom';
import { Wallet, Receipt, TrendingUp, Calculator } from 'lucide-react';
import SummaryCard from '../components/SummaryCard.jsx';
import ExpenseCard from '../components/ExpenseCard.jsx';
import { useExpenses } from '../context/ExpenseContext.jsx';
import { money } from '../utils/calculations.js';
import { formatMonth } from '../utils/dateFormatter.js';

export default function Dashboard() {
  const { summary: s, expenses, loading, currency } = useExpenses();
  if (loading) return <p className="empty">Loading…</p>;
  const maxCat = Math.max(1, ...s.byCategory.map((c) => c.total));
  const maxMonth = Math.max(1, ...s.byMonth.map((m) => m.total));
  return (
    <div className="stack">
      <div className="grid-4">
        <SummaryCard icon={Wallet} label="Total expenses" value={money(s.total, currency)} />
        <SummaryCard icon={Receipt} label="Entries" value={s.count} />
        <SummaryCard icon={TrendingUp} label="Highest expense" value={money(s.highest, currency)} />
        <SummaryCard icon={Calculator} label="Average expense" value={money(s.average, currency)} />
      </div>
      <div className="grid-2">
        <section className="card">
          <div className="card-head"><h2>Recent entries</h2><Link to="/expenses">View all</Link></div>
          {expenses.length === 0 ? <p className="empty">No entries yet. <Link to="/add">Add your first expense</Link>.</p>
            : <ul className="plain">{expenses.slice(0, 6).map((e) => <ExpenseCard key={e.id} expense={e} />)}</ul>}
        </section>
        <section className="card">
          <h2>Spending by category</h2>
          {s.byCategory.length === 0 ? <p className="empty">Nothing to show yet.</p> : s.byCategory.map((c) => (
            <div className="bar-row" key={c.category}>
              <div className="bar-label"><span>{c.category}</span><span>{money(c.total, currency)}</span></div>
              <div className="bar"><div style={{ width: `${(c.total / maxCat) * 100}%` }} /></div>
            </div>))}
        </section>
      </div>
      <section className="card">
        <h2>Spending by month</h2>
        {s.byMonth.length === 0 ? <p className="empty">Nothing to show yet.</p> : [...s.byMonth].reverse().map((m) => (
          <div className="bar-row" key={m.month}>
            <div className="bar-label"><span>{formatMonth(m.month)} · {m.count} entries</span><span>{money(m.total, currency)}</span></div>
            <div className="bar"><div style={{ width: `${(m.total / maxMonth) * 100}%` }} /></div>
          </div>))}
      </section>
    </div>
  );
}
