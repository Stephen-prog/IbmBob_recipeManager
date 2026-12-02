# Engineering & Integration Skills (Node.js + Vanilla JS)

## API Contract & Linking Standards
- **Single Source of Truth:** The frontend must NEVER hardcode recipe data. All state must come from the backend API (`http://localhost:5000/api/recipes`).
- **API Client Separation:** Keep all `fetch` calls isolated in `frontend/js/api.js` and DOM rendering/event handling in `frontend/js/app.js`.
- **CORS Policy:** Configure Express `cors()` middleware in `backend/server.js` to allow the frontend origin cleanly during local development.
- **Consistent HTTP Status Codes:**
  - `200 OK` for successful GET/PUT/DELETE
  - `201 Created` for successful POST
  - `400 Bad Request` for missing/invalid fields (`name`, `ingredients`, `steps`, `prepTime`)
  - `404 Not Found` when targeting a non-existent recipe ID

## Vanilla Frontend & UX Guidelines
- **Dynamic Array Inputs:** When adding or editing `ingredients` and `steps`, dynamically append/remove input rows via DOM events ("+ Add Ingredient", "+ Add Step") rather than asking for raw JSON or comma-separated text.
- **Safe DOM Updates:** Use `textContent` for user-entered strings where possible to avoid XSS issues, and re-render cleanly after API mutations.
- **Loading & Error States:** Show a loading message while fetching from `/api/recipes` and display a clear error banner if the backend is offline or validation fails.