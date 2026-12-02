const fs = require('fs');
const path = require('path');

const DATA_FILE = path.join(__dirname, 'recipes.json');

function readData() {
  if (!fs.existsSync(DATA_FILE)) {
    return [];
  }
  const raw = fs.readFileSync(DATA_FILE, 'utf8').trim();
  if (!raw) return [];
  return JSON.parse(raw);
}

function writeData(recipes) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(recipes, null, 2), 'utf8');
}

module.exports = { readData, writeData };
