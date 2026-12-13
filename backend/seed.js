// DEVELOPMENT ONLY: adds sample entries. Run manually with `npm run seed`. Never runs automatically.
const db = require('./config/database');
const Expense = require('./models/Expense');
const d = (n) => { const x = new Date(); x.setDate(x.getDate() - n); return new Date(x.getTime() - x.getTimezoneOffset() * 60000).toISOString().slice(0, 10); };
[[450,'Food',d(1),'Lunch at restaurant'],[1200,'Shopping',d(3),'New headphones'],[300,'Transportation',d(4),'Cab to airport'],
 [899,'Entertainment',d(8),'Movie and snacks'],[2500,'Bills',d(12),'Electricity bill'],[5400,'Travel',d(35),'Weekend trip'],[650,'Healthcare',d(40),'Pharmacy']]
  .forEach(([amount, category, date, purpose]) => Expense.create({ amount, category, date, purpose }));
console.log('Seeded 7 sample expenses.');
db.close();
