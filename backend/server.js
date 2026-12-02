require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { readData, writeData } = require('./data/store');
const seeds = require('./data/seed');

const app = express();
const PORT = process.env.PORT || 5000;

// --- Middleware ---
// Allow any localhost origin (covers all ephemeral dev ports like :5500, :52767, etc.)
app.use(cors({
  origin: function (origin, callback) {
    // Allow requests with no origin (curl, Postman, same-origin) and any localhost/127.0.0.1 port
    if (!origin || /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) {
      return callback(null, true);
    }
    callback(new Error('CORS: origin not allowed — ' + origin));
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type']
}));
app.use(express.json());

// --- Seed on startup ---
// Writes the 10 seed recipes ONLY when the data store is completely empty or missing.
// Recipes deleted by the user are intentional and must NOT be restored on restart.
(function seedIfEmpty() {
  const existing = readData();
  if (!existing || existing.length === 0) {
    writeData(seeds);
    console.log('Seeded 10 recipes into data store.');
  }
})();

// --- Validation helper ---
function validate(body) {
  const { name, ingredients, steps, prepTime } = body;
  if (!name || typeof name !== 'string' || !name.trim()) {
    return 'Field "name" is required and must be a non-empty string.';
  }
  if (!Array.isArray(ingredients) || ingredients.length === 0) {
    return 'Field "ingredients" is required and must be a non-empty array.';
  }
  if (!Array.isArray(steps) || steps.length === 0) {
    return 'Field "steps" is required and must be a non-empty array.';
  }
  const pt = Number(prepTime);
  if (!Number.isInteger(pt) || pt <= 0) {
    return 'Field "prepTime" is required and must be a positive integer (minutes).';
  }
  return null;
}

// --- Routes ---

// GET /api/recipes — return all recipes
app.get('/api/recipes', (req, res) => {
  const recipes = readData();
  res.status(200).json(recipes);
});

// GET /api/recipes/:id — return one recipe
app.get('/api/recipes/:id', (req, res) => {
  const recipes = readData();
  const recipe = recipes.find(r => r.id === req.params.id);
  if (!recipe) return res.status(404).json({ error: 'Recipe not found.' });
  res.status(200).json(recipe);
});

// POST /api/recipes — create a new recipe
app.post('/api/recipes', (req, res) => {
  const error = validate(req.body);
  if (error) return res.status(400).json({ error });

  const recipes = readData();
  const newRecipe = {
    id: Date.now().toString(),
    name: req.body.name.trim(),
    ingredients: req.body.ingredients.map(i => String(i).trim()).filter(Boolean),
    steps: req.body.steps.map(s => String(s).trim()).filter(Boolean),
    prepTime: Number(req.body.prepTime)
  };
  recipes.push(newRecipe);
  writeData(recipes);
  res.status(201).json(newRecipe);
});

// PUT /api/recipes/:id — update a recipe
app.put('/api/recipes/:id', (req, res) => {
  const recipes = readData();
  const idx = recipes.findIndex(r => r.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Recipe not found.' });

  const error = validate(req.body);
  if (error) return res.status(400).json({ error });

  recipes[idx] = {
    id: recipes[idx].id,
    name: req.body.name.trim(),
    ingredients: req.body.ingredients.map(i => String(i).trim()).filter(Boolean),
    steps: req.body.steps.map(s => String(s).trim()).filter(Boolean),
    prepTime: Number(req.body.prepTime)
  };
  writeData(recipes);
  res.status(200).json(recipes[idx]);
});

// DELETE /api/recipes/:id — delete a recipe
app.delete('/api/recipes/:id', (req, res) => {
  const recipes = readData();
  const idx = recipes.findIndex(r => r.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Recipe not found.' });

  recipes.splice(idx, 1);
  writeData(recipes);
  res.status(200).json({ message: 'Recipe deleted successfully.' });
});

// --- Start server ---
app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});
