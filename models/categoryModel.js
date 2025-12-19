const path = require('path');

const dataPath = path.join(__dirname, '..', 'public', 'data', 'categories.json');

let categories = [];
try {
  categories = require(dataPath);
} catch (err) {
  categories = [];
}

function getAll() {
  return categories;
}

function getById(id) {
  return categories.find(c => String(c.id) === String(id)) || null;
}

function add(item) {
  const newItem = Object.assign({}, item);
  newItem.id = newItem.id ?? ((categories.length ? Math.max(...categories.map(c=>Number(c.id)||0)) + 1 : 1));
  categories.push(newItem);
  return newItem;
}

function update(id, changes) {
  const idx = categories.findIndex(c => String(c.id) === String(id));
  if (idx === -1) return null;
  categories[idx] = Object.assign({}, categories[idx], changes);
  return categories[idx];
}

function remove(id) {
  const idx = categories.findIndex(c => String(c.id) === String(id));
  if (idx === -1) return false;
  categories.splice(idx, 1);
  return true;
}

module.exports = { getAll, getById, add, update, remove };
