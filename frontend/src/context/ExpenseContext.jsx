import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { expenseService as api } from '../services/expenseService.js';

const ExpenseContext = createContext(null);
export const useExpenses = () => useContext(ExpenseContext);
const EMPTY = { count: 0, total: 0, highest: 0, average: 0, byCategory: [], byMonth: [] };

export function ExpenseProvider({ children }) {
  const [expenses, setExpenses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [summary, setSummary] = useState(EMPTY);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [toasts, setToasts] = useState([]);
  const [currency, setCurrencyState] = useState(localStorage.getItem('currency') || '₹');
  const setCurrency = (c) => { localStorage.setItem('currency', c); setCurrencyState(c); };

  const notify = useCallback((message, type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, message, type }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3500);
  }, []);

  const refresh = useCallback(async () => {
    try {
      const [list, sum, cats] = await Promise.all([api.getAll(), api.getSummary(), api.getCategories()]);
      setExpenses(list); setSummary(sum); setCategories(cats); setError('');
    } catch {
      setError('Cannot reach the server. Make sure the backend is running on port 5000.');
    } finally { setLoading(false); }
  }, []);
  useEffect(() => { refresh(); }, [refresh]);

  // Runs an API call, refreshes all data, toasts the result. Returns true on success.
  const run = async (fn, okMsg) => {
    try { const r = await fn(); await refresh(); notify(okMsg || r?.message || 'Done'); return true; }
    catch (e) { notify(e.message, 'error'); return false; }
  };

  const value = {
    expenses, categories, summary, loading, error, toasts, notify, currency, setCurrency, refresh,
    addExpense: (e) => run(() => api.create(e), 'Expense added'),
    updateExpense: (id, e) => run(() => api.update(id, e), 'Expense updated'),
    deleteExpense: (id) => run(() => api.remove(id), 'Expense deleted'),
    addCategory: (n) => run(() => api.createCategory(n), 'Category added'),
    renameCategory: (id, n) => run(() => api.updateCategory(id, n), 'Category renamed'),
    deleteCategory: (id, to) => run(() => api.removeCategory(id, to)),
  };
  return <ExpenseContext.Provider value={value}>{children}</ExpenseContext.Provider>;
}
