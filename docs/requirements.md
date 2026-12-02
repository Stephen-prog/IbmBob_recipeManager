# Requirements: Recipe Manager

## 1. Overview

A full-stack Recipe Manager web application. Users can create, list, view, edit, and delete recipes. The backend provides a RESTful JSON API backed by a persisted JSON file. The frontend is a single-page app built with plain HTML, CSS, and JavaScript (no frameworks).

## 2. Functional Requirements

### 2.1 Seed Data
- On initial startup, if the data store is empty or the file is missing, the backend automatically writes 10 distinct, realistic recipes.
- Each seed recipe must have: `id` (string), `name`, `ingredients` (array of strings), `steps` (array of strings), `prepTime` (positive integer, minutes).
- Seed data is never re-applied if recipes already exist.

### 2.2 List Recipes
- The default view displays all recipes as cards.
- Each card shows the recipe `name` and `prepTime` badge.
- Each card has **View**, **Edit**, and **Delete** action buttons.

### 2.3 View Recipe Details
- Clicking **View** transitions to a detail view.
- The detail view shows: recipe `name`, prep time badge, full `ingredients` list (bulleted), and numbered `steps`.
- The detail view has **Edit** and **Delete** buttons.
- A **← Back** button and the browser Back button both return to the list.

### 2.4 Create Recipe
- Clicking **+ New Recipe** opens a blank form.
- Required fields: `name` (text), `prepTime` (positive integer), `ingredients` (at least one non-empty row), `steps` (at least one non-empty row).
- Ingredients and steps use dynamic row inputs with **+ Add** and **× remove** buttons.
- On success, the user is returned to the list and the new recipe appears.
- A **Cancel** button and the browser Back button both return to the list without saving.

### 2.5 Edit Recipe
- Clicking **Edit** opens the form pre-filled with existing values.
- All four fields are editable (`name`, `prepTime`, `ingredients`, `steps`).
- Dynamic rows are pre-populated; rows can be added or removed.
- On success, the user is returned to the list with the updated data.
- A **Cancel** button and the browser Back button both return to the list without saving.

### 2.6 Delete Recipe
- Clicking **Delete** shows a browser `confirm()` dialog.
- On confirmation, the recipe is deleted and the list reloads.
- The deletion persists across page refreshes.

## 3. Data Schema

```json
{
  "id": "string",
  "name": "string",
  "ingredients": ["string"],
  "steps": ["string"],
  "prepTime": 30
}
```

## 4. API Contract

| Method | Endpoint | Success | Error |
|---|---|---|---|
| GET | `/api/recipes` | `200` JSON array | — |
| GET | `/api/recipes/:id` | `200` JSON object | `404` |
| POST | `/api/recipes` | `201` new recipe | `400` validation |
| PUT | `/api/recipes/:id` | `200` updated recipe | `400` validation, `404` |
| DELETE | `/api/recipes/:id` | `200` `{ message }` | `404` |

## 5. Navigation & Browser History

- The frontend uses `location.hash` to encode the current view:
  - `#list` — recipe list (default / fallback)
  - `#detail/:id` — recipe detail
  - `#new` — create form
  - `#edit/:id` — edit form
- Navigating programmatically (view transitions) always updates `location.hash`.
- The `hashchange` event drives view rendering so the browser Back and Forward buttons work correctly.
- The URL bar reflects the current view at all times.

## 6. CORS

- The backend `cors()` middleware uses a function (not a static array) that permits any `http://localhost` or `http://127.0.0.1` origin at any port.
- This covers VS Code Live Server, `serve`, `npx http-server`, and any ephemeral port.

## 7. Persistence

- The backend writes changes to `backend/data/recipes.json` synchronously via `store.js`.
- Changes survive backend restarts.
- The frontend never caches state between page loads; it always re-fetches from the API.

## 8. Security

- All user-supplied strings rendered to the DOM use `textContent` (never `innerHTML`).
- No XSS vectors via recipe names, ingredients, or steps.

## 9. Acceptance Criteria

| # | Criterion |
|---|---|
| AC-1 | 10 seeded recipes load on first run with an empty data store. |
| AC-2 | All 10 recipes appear on the list view. |
| AC-3 | Viewing a recipe shows correct name, prepTime, all ingredients, and all numbered steps. |
| AC-4 | Creating a recipe persists after a full browser + server restart. |
| AC-5 | Editing ingredients, steps, or prepTime persists correctly. |
| AC-6 | Deleting a recipe removes it permanently. |
| AC-7 | Browser Back button navigates detail → list and form → list. |
| AC-8 | No CORS errors from any localhost port. |
| AC-9 | No console errors on initial load. |
| AC-10 | Invalid form submissions show a clear error banner. |
