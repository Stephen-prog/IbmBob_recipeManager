const API_BASE_URL = 'http://localhost:5000/api';

async function handleResponse(res) {
  if (!res.ok) {
    let msg = `HTTP ${res.status}`;
    try {
      const data = await res.json();
      if (data.error) msg = data.error;
    } catch (_) {}
    throw new Error(msg);
  }
  return res.json();
}

async function getRecipes() {
  const res = await fetch(`${API_BASE_URL}/recipes`);
  return handleResponse(res);
}

async function getRecipeById(id) {
  const res = await fetch(`${API_BASE_URL}/recipes/${id}`);
  return handleResponse(res);
}

async function createRecipe(data) {
  const res = await fetch(`${API_BASE_URL}/recipes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return handleResponse(res);
}

async function updateRecipe(id, data) {
  const res = await fetch(`${API_BASE_URL}/recipes/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });
  return handleResponse(res);
}

async function deleteRecipe(id) {
  const res = await fetch(`${API_BASE_URL}/recipes/${id}`, {
    method: 'DELETE'
  });
  return handleResponse(res);
}
