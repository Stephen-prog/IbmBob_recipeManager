/* ===================================================================
   app.js — Recipe Manager UI
   All DOM rendering and event handling.
   Data fetching is handled exclusively via api.js (getRecipes, etc.)

   Navigation: location.hash drives all view transitions.
     #list        — recipe list (default)
     #detail/:id  — recipe detail
     #new         — create form
     #edit/:id    — edit form
   The browser Back/Forward buttons work automatically via hashchange.
=================================================================== */

// --- DOM References ---
const viewList    = document.getElementById('view-list');
const viewDetail  = document.getElementById('view-detail');
const viewForm    = document.getElementById('view-form');
const statusBanner = document.getElementById('status-banner');
const recipeGrid  = document.getElementById('recipe-grid');
const detailContent = document.getElementById('detail-content');
const formTitle   = document.getElementById('form-title');
const inputName   = document.getElementById('input-name');
const inputPreptime = document.getElementById('input-preptime');
const ingredientsList = document.getElementById('ingredients-list');
const stepsListEl = document.getElementById('steps-list');

// ===================================================================
// Status Banner
// ===================================================================
function showBanner(msg, type = 'loading') {
  statusBanner.className = 'status-message status-' + type;
  statusBanner.textContent = msg;
  statusBanner.style.display = 'block';
}

function clearBanner() {
  statusBanner.textContent = '';
  statusBanner.style.display = 'none';
  statusBanner.className = '';
}

// ===================================================================
// Hash-driven Navigation
// All view changes go through navigate() — never manipulate
// display styles directly for navigation purposes.
// ===================================================================

/**
 * Navigate to a new view by updating location.hash.
 * The hashchange listener will render it.
 */
function navigate(hash) {
  location.hash = hash;
}

/**
 * Hide all view panels without touching the banner.
 */
function hideAllViews() {
  viewList.style.display   = 'none';
  viewDetail.style.display = 'none';
  viewForm.style.display   = 'none';
}

/**
 * Parse location.hash and render the matching view.
 * Called on every hashchange and on initial load.
 */
async function renderFromHash() {
  const hash = location.hash || '#list';

  // #detail/:id
  if (hash.startsWith('#detail/')) {
    const id = hash.slice('#detail/'.length);
    await renderDetailView(id);
    return;
  }

  // #edit/:id
  if (hash.startsWith('#edit/')) {
    const id = hash.slice('#edit/'.length);
    await renderEditForm(id);
    return;
  }

  // #new
  if (hash === '#new') {
    renderCreateForm();
    return;
  }

  // #list (default / fallback)
  await renderListView();
}

// ===================================================================
// List View
// ===================================================================
async function renderListView() {
  hideAllViews();
  viewList.style.display = 'block';
  clearBanner();
  showBanner('Loading recipes…', 'loading');

  try {
    const recipes = await getRecipes();
    clearBanner();
    renderRecipeGrid(recipes);
  } catch (err) {
    showBanner(
      'Could not connect to the backend. Make sure the server is running at http://localhost:5000.',
      'error'
    );
  }
}

function renderRecipeGrid(recipes) {
  recipeGrid.textContent = '';

  if (recipes.length === 0) {
    const empty = document.createElement('p');
    empty.style.color = '#57606a';
    empty.textContent = 'No recipes yet. Click "+ New Recipe" to add one!';
    recipeGrid.appendChild(empty);
    return;
  }

  recipes.forEach(recipe => {
    const card = document.createElement('div');
    card.className = 'recipe-card';

    const name = document.createElement('div');
    name.className = 'recipe-card-name';
    name.textContent = recipe.name;

    const meta = document.createElement('div');
    meta.className = 'recipe-card-meta';
    const badge = document.createElement('span');
    badge.className = 'prep-badge';
    badge.textContent = '\u23F1 ' + recipe.prepTime + ' min';
    meta.appendChild(badge);

    const actions = document.createElement('div');
    actions.className = 'recipe-card-actions';

    const viewBtn = document.createElement('button');
    viewBtn.className = 'btn btn-primary btn-sm';
    viewBtn.textContent = 'View';
    viewBtn.addEventListener('click', () => navigate('#detail/' + recipe.id));

    const editBtn = document.createElement('button');
    editBtn.className = 'btn btn-secondary btn-sm';
    editBtn.textContent = 'Edit';
    editBtn.addEventListener('click', () => navigate('#edit/' + recipe.id));

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'btn btn-danger btn-sm';
    deleteBtn.textContent = 'Delete';
    deleteBtn.addEventListener('click', () => handleDelete(recipe.id, recipe.name));

    actions.appendChild(viewBtn);
    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    card.appendChild(name);
    card.appendChild(meta);
    card.appendChild(actions);
    recipeGrid.appendChild(card);
  });
}

// ===================================================================
// Detail View
// ===================================================================
async function renderDetailView(id) {
  hideAllViews();
  viewDetail.style.display = 'block';
  clearBanner();
  showBanner('Loading recipe\u2026', 'loading');

  try {
    const recipe = await getRecipeById(id);
    clearBanner();
    renderDetailContent(recipe);
  } catch (err) {
    showBanner('Could not load recipe: ' + err.message, 'error');
  }
}

function renderDetailContent(recipe) {
  detailContent.textContent = '';

  const header = document.createElement('div');
  header.className = 'detail-header';

  const titleEl = document.createElement('h2');
  titleEl.textContent = recipe.name;

  const detailActions = document.createElement('div');
  detailActions.className = 'detail-actions';

  const editBtn = document.createElement('button');
  editBtn.className = 'btn btn-secondary btn-sm';
  editBtn.textContent = 'Edit';
  editBtn.addEventListener('click', () => navigate('#edit/' + recipe.id));

  const deleteBtn = document.createElement('button');
  deleteBtn.className = 'btn btn-danger btn-sm';
  deleteBtn.textContent = 'Delete';
  deleteBtn.addEventListener('click', () => handleDelete(recipe.id, recipe.name));

  detailActions.appendChild(editBtn);
  detailActions.appendChild(deleteBtn);
  header.appendChild(titleEl);
  header.appendChild(detailActions);

  const prepBadge = document.createElement('div');
  prepBadge.className = 'detail-prep';
  prepBadge.textContent = '\u23F1 Prep Time: ' + recipe.prepTime + ' minutes';

  // Ingredients
  const ingSection = document.createElement('div');
  ingSection.className = 'detail-section';
  const ingH3 = document.createElement('h3');
  ingH3.textContent = 'Ingredients';
  const ingList = document.createElement('ul');
  recipe.ingredients.forEach(function(ing) {
    const li = document.createElement('li');
    li.textContent = ing;
    ingList.appendChild(li);
  });
  ingSection.appendChild(ingH3);
  ingSection.appendChild(ingList);

  // Steps
  const stepsSection = document.createElement('div');
  stepsSection.className = 'detail-section';
  const stepsH3 = document.createElement('h3');
  stepsH3.textContent = 'Instructions';
  const stepsOl = document.createElement('ol');
  recipe.steps.forEach(function(step) {
    const li = document.createElement('li');
    li.textContent = step;
    stepsOl.appendChild(li);
  });
  stepsSection.appendChild(stepsH3);
  stepsSection.appendChild(stepsOl);

  detailContent.appendChild(header);
  detailContent.appendChild(prepBadge);
  detailContent.appendChild(ingSection);
  detailContent.appendChild(stepsSection);
}

// ===================================================================
// Dynamic Array Input Helpers (shared by create + edit forms)
// ===================================================================
function addDynamicRow(container, value) {
  value = value || '';
  const row = document.createElement('div');
  row.className = 'dynamic-row';

  const input = document.createElement('input');
  input.type = 'text';
  input.value = value;
  input.placeholder = container.id === 'ingredients-list'
    ? 'e.g. 2 cups flour'
    : 'e.g. Preheat oven to 180\u00B0C';

  const removeBtn = document.createElement('button');
  removeBtn.type = 'button';
  removeBtn.className = 'btn-remove-row';
  removeBtn.title = 'Remove';
  removeBtn.textContent = '\u00D7';
  removeBtn.addEventListener('click', function() {
    if (container.children.length > 1) {
      row.remove();
    } else {
      input.value = '';
    }
  });

  row.appendChild(input);
  row.appendChild(removeBtn);
  container.appendChild(row);
  if (!value) input.focus();
}

function getListValues(container) {
  return Array.from(container.querySelectorAll('input'))
    .map(function(i) { return i.value.trim(); })
    .filter(Boolean);
}

function populateDynamicList(container, values) {
  container.textContent = '';
  if (values && values.length > 0) {
    values.forEach(function(v) { addDynamicRow(container, v); });
  } else {
    addDynamicRow(container);
  }
}

// ===================================================================
// Create Form
// ===================================================================
function renderCreateForm() {
  hideAllViews();
  viewForm.style.display = 'block';
  clearBanner();

  formTitle.textContent = 'New Recipe';
  inputName.value = '';
  inputPreptime.value = '';
  populateDynamicList(ingredientsList, []);
  populateDynamicList(stepsListEl, []);

  const submitBtn = document.getElementById('btn-submit-form');
  submitBtn.textContent = 'Save Recipe';
  submitBtn.disabled = false;   // ensure never stuck from a prior failed submit

  // Store edit context in a data attribute on the form
  viewForm.dataset.editId = '';
}

// ===================================================================
// Edit Form
// ===================================================================
async function renderEditForm(id) {
  hideAllViews();
  viewForm.style.display = 'block';
  clearBanner();

  const submitBtn = document.getElementById('btn-submit-form');
  submitBtn.textContent = 'Update Recipe';
  submitBtn.disabled = false;   // ensure never stuck from a prior failed submit
  viewForm.dataset.editId = id;

  showBanner('Loading recipe for editing\u2026', 'loading');

  try {
    const recipe = await getRecipeById(id);
    clearBanner();

    formTitle.textContent = 'Edit Recipe';
    inputName.value = recipe.name;
    inputPreptime.value = recipe.prepTime;
    populateDynamicList(ingredientsList, recipe.ingredients);
    populateDynamicList(stepsListEl, recipe.steps);
  } catch (err) {
    showBanner('Could not load recipe: ' + err.message, 'error');
    submitBtn.disabled = true;  // prevent submitting with no data loaded
  }
}

// ===================================================================
// Form Submit
// ===================================================================
async function handleFormSubmit() {
  const name        = inputName.value.trim();
  const prepTime    = parseInt(inputPreptime.value, 10);
  const ingredients = getListValues(ingredientsList);
  const steps       = getListValues(stepsListEl);
  const editId      = viewForm.dataset.editId || '';

  if (!name)                     { showBanner('Recipe name is required.', 'error'); return; }
  if (!prepTime || prepTime <= 0) { showBanner('Prep time must be a positive number.', 'error'); return; }
  if (ingredients.length === 0)  { showBanner('At least one ingredient is required.', 'error'); return; }
  if (steps.length === 0)        { showBanner('At least one step is required.', 'error'); return; }

  const payload = { name, ingredients, steps, prepTime };
  const submitBtn = document.getElementById('btn-submit-form');
  submitBtn.disabled = true;
  showBanner('Saving\u2026', 'loading');

  try {
    if (editId) {
      await updateRecipe(editId, payload);
    } else {
      await createRecipe(payload);
    }
    // Return to list (replaces current history entry so Back goes further back)
    location.replace('#list');
  } catch (err) {
    showBanner('Error: ' + err.message, 'error');
    submitBtn.disabled = false;
  }
}

// ===================================================================
// Delete
// ===================================================================
async function handleDelete(id, name) {
  if (!confirm('Delete "' + name + '"? This cannot be undone.')) return;
  showBanner('Deleting\u2026', 'loading');
  try {
    await deleteRecipe(id);
    // Always return to list after delete
    location.replace('#list');
  } catch (err) {
    showBanner('Error deleting recipe: ' + err.message, 'error');
  }
}

// ===================================================================
// Static Button Event Listeners
// ===================================================================
document.getElementById('btn-new-recipe')
  .addEventListener('click', function() { navigate('#new'); });

// Back from detail — go to previous hash in history
document.getElementById('btn-back-to-list')
  .addEventListener('click', function() { history.back(); });

// Back/Cancel from form — go to previous hash in history
document.getElementById('btn-back-from-form')
  .addEventListener('click', function() { history.back(); });

document.getElementById('btn-cancel-form')
  .addEventListener('click', function() { history.back(); });

document.getElementById('btn-submit-form')
  .addEventListener('click', handleFormSubmit);

document.getElementById('btn-add-ingredient')
  .addEventListener('click', function() { addDynamicRow(ingredientsList); });

document.getElementById('btn-add-step')
  .addEventListener('click', function() { addDynamicRow(stepsListEl); });

// Clear any stale error/loading banner as soon as the user edits any form field.
// Uses event delegation on the form section so it covers dynamically added rows too.
viewForm.addEventListener('input', function() {
  if (statusBanner.classList.contains('status-error') ||
      statusBanner.classList.contains('status-loading')) {
    clearBanner();
  }
});

// ===================================================================
// Hash Router — listen for all navigation events
// ===================================================================
window.addEventListener('hashchange', renderFromHash);

// Initial render on page load
renderFromHash();
