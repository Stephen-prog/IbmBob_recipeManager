# Implementation Plan: Recipe Manager — Detailed

This plan extends `PLAN.md` with the hash-navigation task and all acceptance verification steps.

## Phase 1: Backend Foundation ✅

- [x] Create `backend/` directory, `package.json` with `express`, `cors`, `dotenv`.
- [x] Add `backend/.env` (`PORT=5000`) and `backend/.env.example`.
- [x] Create `backend/data/store.js` with `readData()` / `writeData()` helpers.
- [x] Create `backend/data/recipes.json` (initially `[]`).
- [x] Create `backend/data/seed.js` with 10 distinct complete recipes.
- [x] Auto-seed on startup when store is empty.

## Phase 2: REST API ✅

- [x] `backend/server.js` with CORS (localhost regex function), JSON middleware.
- [x] Validation helper: 400 for empty name, non-positive prepTime, empty arrays.
- [x] `GET /api/recipes` → 200.
- [x] `GET /api/recipes/:id` → 200 / 404.
- [x] `POST /api/recipes` → 201 / 400.
- [x] `PUT /api/recipes/:id` → 200 / 400 / 404.
- [x] `DELETE /api/recipes/:id` → 200 / 404.
- [x] Phase 2 checkpoint passed: 10 recipes, POST→PUT→DELETE verified.

## Phase 3: Vanilla Frontend ✅

- [x] `frontend/index.html`, `frontend/styles.css`, `frontend/js/api.js`, `frontend/js/app.js`.
- [x] `API_BASE_URL = 'http://localhost:5000/api'` in `api.js`.
- [x] `api.js` exports: `getRecipes`, `getRecipeById`, `createRecipe`, `updateRecipe`, `deleteRecipe`.
- [x] List view with name + prepTime badge + View/Edit/Delete buttons.
- [x] Detail view with name, prepTime, ingredients list, numbered steps, Edit/Delete.
- [x] Form view (create + edit modes) with dynamic ingredient and step rows.
- [x] Loading + error banners wired throughout.

## Phase 4: Browser History Navigation ✅ (new)

- [x] Replace `showView()` with hash-driven routing:
  - `#list` → list view
  - `#detail/:id` → detail view
  - `#new` → create form
  - `#edit/:id` → edit form
- [x] All view transitions update `location.hash` instead of calling `showView()` directly.
- [x] `hashchange` listener renders the correct view from the new hash.
- [x] On initial load, parse current hash (default `#list`).
- [x] Browser Back/Forward buttons navigate between views without page reload.
- [x] In-app Back/Cancel buttons also work by navigating the hash.

## Phase 5: End-to-End Verification ✅

- [x] Backend running at `http://localhost:5000`.
- [x] Frontend served at `http://localhost:5500` (or active ephemeral port).
- [x] Zero CORS errors in browser console.
- [x] 10 seeded recipes on list view.
- [x] Create → list → reload: recipe persists.
- [x] View detail: ingredients, numbered steps, prepTime correct.
- [x] Edit ingredients/steps/prepTime: persists after reload.
- [x] Delete: recipe gone after reload.
- [x] Browser Back from detail → list.
- [x] Browser Back from form → list.

## Phase 6: Documentation ✅

- [x] `AGENTS.md` created at project root.
- [x] `.bob/rules-agent/AGENTS.md` created.
- [x] `docs/requirements.md` created with acceptance criteria.
- [x] `docs/plan.md` (this file) created.
- [x] `README.md` updated with exact Windows `cmd` run commands and dependency versions.
