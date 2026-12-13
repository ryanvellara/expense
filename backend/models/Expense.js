const db = require('../config/database');

const Expense = {
  all: () => db.prepare('SELECT * FROM expenses ORDER BY date DESC, id DESC').all(),
  find: (id) => db.prepare('SELECT * FROM expenses WHERE id = ?').get(id),
  create: ({ amount, category, date, purpose }) => {
    const r = db.prepare('INSERT INTO expenses (amount, category, date, purpose) VALUES (?, ?, ?, ?)')
      .run(amount, category, date, purpose);
    return Expense.find(r.lastInsertRowid);
  },
  update: (id, { amount, category, date, purpose }) => {
    const r = db.prepare('UPDATE expenses SET amount=?, category=?, date=?, purpose=? WHERE id=?')
      .run(amount, category, date, purpose, id);
    return r.changes ? Expense.find(id) : null;
  },
  remove: (id) => db.prepare('DELETE FROM expenses WHERE id = ?').run(id).changes > 0,
  summary: () => {
    const totals = db.prepare(
      'SELECT COUNT(*) AS count, COALESCE(SUM(amount),0) AS total, COALESCE(MAX(amount),0) AS highest, COALESCE(AVG(amount),0) AS average FROM expenses'
    ).get();
    const byCategory = db.prepare(
      'SELECT category, SUM(amount) AS total, COUNT(*) AS count FROM expenses GROUP BY category ORDER BY total DESC'
    ).all();
    const byMonth = db.prepare(
      "SELECT substr(date,1,7) AS month, SUM(amount) AS total, COUNT(*) AS count FROM expenses GROUP BY month ORDER BY month"
    ).all();
    return { ...totals, byCategory, byMonth };
  },
};

module.exports = Expense;
