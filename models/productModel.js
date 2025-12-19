const path = require('path');

const dataPath = path.join(__dirname, '..', 'public', 'data', 'products.json');

let products = [];
try {
  products = require(dataPath);
} catch (err) {
  products = [];
}

function getAll() {
  return products;
}

function getById(id) {
  return products.find(p => String(p.id) === String(id)) || null;
}

function add(item) {
  const newItem = Object.assign({}, item);
  // generate simple id if missing
  newItem.id = newItem.id ?? ((products.length ? Math.max(...products.map(p=>Number(p.id)||0)) + 1 : 1));
  products.push(newItem);
  return newItem;
}

function update(id, changes) {
  const idx = products.findIndex(p => String(p.id) === String(id));
  if (idx === -1) return null;
  products[idx] = Object.assign({}, products[idx], changes);
  return products[idx];
}

function remove(id) {
  const idx = products.findIndex(p => String(p.id) === String(id));
  if (idx === -1) return false;
  products.splice(idx, 1);
  return true;
}

module.exports = { getAll, getById, add, update, remove };
