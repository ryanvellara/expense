const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');

// DB_PATH lets a host point the database at a persistent disk, e.g. /data/expenses.db
const file = process.env.DB_PATH || path.join(__dirname, '..', 'database', 'expenses.db');
fs.mkdirSync(path.dirname(file), { recursive: true });

const db = new Database(file);
db.pragma('journal_mode = WAL');
db.exec(`
  CREATE TABLE IF NOT EXISTS categories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL UNIQUE COLLATE NOCASE
  );
  CREATE TABLE IF NOT EXISTS expenses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    amount REAL NOT NULL,
    category TEXT NOT NULL,
    date TEXT NOT NULL,
    purpose TEXT NOT NULL
  );
`);

const DEFAULTS = ['Food','Shopping','Transportation','Entertainment','Education','Healthcare','Bills','Travel','Housing','Others'];
if (db.prepare('SELECT COUNT(*) AS n FROM categories').get().n === 0) {
  const ins = db.prepare('INSERT INTO categories (name) VALUES (?)');
  db.transaction(() => DEFAULTS.forEach((n) => ins.run(n)))();
}

module.exports = db;
