export const money = (n, c = '₹') =>
  `${c}${Number(n || 0).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export function dailyTotals(expenses) {
  const map = {};
  expenses.forEach((e) => { map[e.date] = (map[e.date] || 0) + e.amount; });
  return Object.keys(map).sort().map((date) => ({ date, total: Math.round(map[date] * 100) / 100 }));
}

export const toCSV = (expenses) =>
  ['id,amount,category,date,purpose',
   ...expenses.map((e) => [e.id, e.amount, e.category, e.date, `"${e.purpose.replace(/"/g, '""')}"`].join(','))].join('\n');
