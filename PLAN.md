# Implementation Plan: Recipe Manager (Node.js + Vanilla HTML/CSS/JS)

Follow phases 1 through 4 in order. Do not skip verification checks at the end of each phase before moving to the next. Mark checkboxes (`[x]`) as each item is completed.

## Phase 1: Backend Foundation & 10-Recipe Seeder
- [x] Create the `/backend` directory and initialize a Node.js project (`package.json` with `express`, `cors`, and `dotenv`).
- [x] Add `backend/.env` with `PORT=5000` and `backend/.env.example`.
- [x] Create a data storage layer (`backend/data/store.js` and `backend/data/recipes.json`) with read/write helpers so changes persist across restarts.
- [x] Create a seed module (`backend/data/seed.js`) containing **10 distinct, complete recipes** (each with `id`, `name`, `ingredients`, `steps`, and `prepTime` in minutes).
- [x] Ensure startup automatically writes the 10 seeded recipes only when the data store is empty or missing.

## Phase 2: REST API & Linking Readiness
- [x] Create `backend/server.js` with JSON body parsing and `cors()` configured for the frontend origin (e.g., `http://localhost:5500` or `http://localhost:3000`).
- [x] Implement validation helpers that return `400 Bad Request` if `name` is empty, `prepTime` is not a positive integer, or `ingredients`/`steps` are empty arrays.
- [x] Implement the CRUD routes under `/api/recipes`:
  - [x] `GET /api/recipes` — Return all recipes (`200`).
  - [x] `GET /api/recipes/:id` — Return one recipe (`200`) or `404` if not found.
  - [x] `POST /api/recipes` — Create and persist a new recipe (`201`).
  - [x] `PUT /api/recipes/:id` — Update `name`, `ingredients`, `steps`, or `prepTime` (`200`, or `404` if not found).
  - [x] `DELETE /api/recipes/:id` — Delete a recipe (`200`, or `404` if not found).
- [x] **Phase 2 Checkpoint:** Start the backend and verify `GET /api/recipes` returns 10 recipes and `POST` -> `PUT` -> `DELETE` work as expected.

## Phase 3: Vanilla Frontend (HTML, CSS, JS) & API Client
- [x] Create `/frontend` with `index.html`, `styles.css`, `js/api.js`, and `js/app.js` (no framework or bundler required).
- [x] Create `frontend/js/config.js` (or constant at top of `js/api.js`) defining `API_BASE_URL = "http://localhost:5000/api"`.
- [x] Create `frontend/js/api.js` wrapping `fetch` calls for `getRecipes`, `getRecipeById`, `createRecipe`, `updateRecipe`, and `deleteRecipe`, throwing clear errors on non-OK responses.
- [x] Build the Recipe List view in `index.html` and `js/app.js` displaying each recipe's `name`, `prepTime`, and buttons to View, Edit, or Delete.
- [x] Build the Recipe Detail view displaying full `name`, `prepTime`, `ingredients` list, and numbered `steps`, plus Edit and Delete triggers.
- [x] Build the Recipe Form (Create & Edit modes) with:
  - [x] Recipe name and prep time (`prepTime`) inputs.
  - [x] Dynamic ingredient rows ("+ Add Ingredient" and remove row buttons).
  - [x] Dynamic step rows ("+ Add Step" and remove row buttons).
- [x] Wire `js/app.js` so loading, error, create, edit, and delete actions re-sync state from the backend API (no hardcoded recipe data).

## Phase 4: End-to-End Linking & Acceptance Verification
- [x] Run the Node.js backend (`http://localhost:5000`) and serve the vanilla frontend (e.g., via `npx serve frontend` or VS Code Live Server) and confirm zero CORS or network console errors.
- [x] Verify initial load renders all **10 seeded recipes**.
- [x] Verify creating a new recipe persists after a full browser refresh.
- [x] Verify viewing recipe details shows accurate ingredients, numbered steps, and prep time.
- [x] Verify editing `ingredients`, `steps`, or `prepTime` updates the UI and persists after reload.
- [x] Verify deleting a recipe removes it from the list and stays deleted after reload.
