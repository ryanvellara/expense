const Expense = require('../models/Expense');
const Category = require('../models/Category');

function validate(body = {}) {
  const errors = [];
  const amount = Number(body.amount);
  if (body.amount === '' || body.amount == null || !Number.isFinite(amount) || amount <= 0) errors.push('Amount must be a positive number.');
  if (!body.category || !Category.findByName(body.category)) errors.push('Choose a valid category.');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(body.date || '') || Number.isNaN(Date.parse(body.date))) errors.push('Date must be a valid YYYY-MM-DD date.');
  if (!body.purpose || !String(body.purpose).trim()) errors.push('Purpose is required.');
  return {
    errors,
    data: { amount, category: body.category, date: body.date, purpose: String(body.purpose || '').trim() },
  };
}

const parseId = (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) { res.status(400).json({ error: 'Invalid expense id.' }); return null; }
  return id;
};

exports.getAll = (req, res) => res.json(Expense.all());
exports.getSummary = (req, res) => res.json(Expense.summary());

exports.getOne = (req, res) => {
  const id = parseId(req, res); if (id === null) return;
  const e = Expense.find(id);
  if (!e) return res.status(404).json({ error: 'Expense not found.' });
  res.json(e);
};

exports.create = (req, res) => {
  const { errors, data } = validate(req.body);
  if (errors.length) return res.status(400).json({ error: errors.join(' '), details: errors });
  res.status(201).json(Expense.create(data));
};

exports.update = (req, res) => {
  const id = parseId(req, res); if (id === null) return;
  const { errors, data } = validate(req.body);
  if (errors.length) return res.status(400).json({ error: errors.join(' '), details: errors });
  const e = Expense.update(id, data);
  if (!e) return res.status(404).json({ error: 'Expense not found.' });
  res.json(e);
};

exports.remove = (req, res) => {
  const id = parseId(req, res); if (id === null) return;
  if (!Expense.remove(id)) return res.status(404).json({ error: 'Expense not found.' });
  res.json({ message: 'Expense deleted.', id });
};
