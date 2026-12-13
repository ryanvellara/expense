const Category = require('../models/Category');

const cleanName = (b = {}) => String(b.name || '').trim().replace(/\s+/g, ' ');
const nameError = (name) => (!name ? 'Category name is required.' : name.length > 30 ? 'Category name must be 30 characters or fewer.' : null);
const getId = (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) { res.status(400).json({ error: 'Invalid category id.' }); return null; }
  return id;
};

exports.getAll = (req, res) => res.json(Category.all());

exports.create = (req, res) => {
  const name = cleanName(req.body);
  const err = nameError(name);
  if (err) return res.status(400).json({ error: err });
  if (Category.findByName(name)) return res.status(409).json({ error: `Category "${name}" already exists.` });
  res.status(201).json(Category.create(name));
};

exports.update = (req, res) => {
  const id = getId(req, res); if (id === null) return;
  const name = cleanName(req.body);
  const err = nameError(name);
  if (err) return res.status(400).json({ error: err });
  if (!Category.find(id)) return res.status(404).json({ error: 'Category not found.' });
  const dup = Category.findByName(name);
  if (dup && dup.id !== id) return res.status(409).json({ error: `Category "${name}" already exists.` });
  res.json(Category.rename(id, name));
};

exports.remove = (req, res) => {
  const id = getId(req, res); if (id === null) return;
  const cat = Category.find(id);
  if (!cat) return res.status(404).json({ error: 'Category not found.' });
  const used = Category.usage(cat.name);
  const target = req.query.reassignTo;
  if (used > 0) {
    if (!target) return res.status(409).json({ error: `"${cat.name}" is used by ${used} expense(s). Reassign them to another category first.`, inUse: used });
    const t = Category.findByName(target);
    if (!t || t.id === id) return res.status(400).json({ error: 'Choose a different, valid category to reassign to.' });
    Category.remove(id, t.name);
    return res.json({ message: `Deleted. ${used} expense(s) moved to "${t.name}".`, id });
  }
  Category.remove(id);
  res.json({ message: 'Category deleted.', id });
};
