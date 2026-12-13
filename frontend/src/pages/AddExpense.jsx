import { useNavigate, Link } from 'react-router-dom';
import ExpenseForm from '../components/ExpenseForm.jsx';
import ExpenseCard from '../components/ExpenseCard.jsx';
import { useExpenses } from '../context/ExpenseContext.jsx';

export default function AddExpense() {
  const { addExpense, expenses } = useExpenses();
  const navigate = useNavigate();
  return (
    <div className="stack">
      <section className="card">
        <h2>New entry</h2>
        <ExpenseForm onSubmit={addExpense} onCancel={() => navigate('/')} />
      </section>
      <section className="card">
        <div className="card-head"><h2>Latest entries</h2><Link to="/expenses">View all</Link></div>
        {expenses.length === 0 ? <p className="empty">Your saved entries will show up here.</p>
          : <ul className="plain">{expenses.slice(0, 5).map((e) => <ExpenseCard key={e.id} expense={e} />)}</ul>}
      </section>
    </div>
  );
}
