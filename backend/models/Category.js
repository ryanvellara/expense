const db = require('../config/database');

const Category = {
  all: () => db.prepare(`
    SELECT c.id, c.name, COALESCE(SUM(e.amount),0) AS total, COUNT(e.id) AS count
    FROM categories c LEFT JOIN expenses e ON e.category = c.name
    GROUP BY c.id ORDER BY c.name COLLATE NOCASE`).all(),
  find: (id) => db.prepare('SELECT * FROM categories WHERE id = ?').get(id),
  findByName: (name) => db.prepare('SELECT * FROM categories WHERE name = ?').get(name),
  create: (name) => Category.find(db.prepare('INSERT INTO categories (name) VALUES (?)').run(name).lastInsertRowid),
  rename: (id, name) => db.transaction(() => {
    const old = Category.find(id);
    db.prepare('UPDATE categories SET name = ? WHERE id = ?').run(name, id);
    db.prepare('UPDATE expenses SET category = ? WHERE category = ?').run(name, old.name);
    return Category.find(id);
  })(),
  usage: (name) => db.prepare('SELECT COUNT(*) AS n FROM expenses WHERE category = ?').get(name).n,
  remove: (id, reassignTo) => db.transaction(() => {
    const cat = Category.find(id);
    if (reassignTo) db.prepare('UPDATE expenses SET category = ? WHERE category = ?').run(reassignTo, cat.name);
    db.prepare('DELETE FROM categories WHERE id = ?').run(id);
  })(),
};

module.exports = Category;
