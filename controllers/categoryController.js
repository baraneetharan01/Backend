const Category = require('../models/categoryModel');

function list(req, res) {
  res.json(Category.getAll());
}

function get(req, res) {
  const item = Category.getById(req.params.id);
  if (!item) return res.status(404).json({ error: 'Category not found' });
  res.json(item);
}

function create(req, res) {
  const payload = req.body;
  if (!payload) return res.status(400).json({ error: 'Missing body' });
  const created = Category.add(payload);
  res.status(201).json(created);
}

function replace(req, res) {
  const updated = Category.update(req.params.id, req.body);
  if (!updated) return res.status(404).json({ error: 'Category not found' });
  res.json(updated);
}

function remove(req, res) {
  const ok = Category.remove(req.params.id);
  if (!ok) return res.status(404).json({ error: 'Category not found' });
  res.status(204).end();
}

module.exports = { list, get, create, replace, remove };
