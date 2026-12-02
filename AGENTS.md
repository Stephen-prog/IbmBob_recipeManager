# AGENTS.md — IBM Bob Agent Layout

## Project: Recipe Manager

A full-stack Recipe Manager built with **Node.js (Express)** backend and **Vanilla HTML, CSS, and JavaScript** frontend (no React or other frameworks).

## Specification Reading Order

Before writing or modifying any code, read these files **in this exact order**:

1. `ASK.md` — Functional requirements and data schema.
2. `SKILL.md` — API contracts, CORS rules, and Vanilla JS coding standards.
3. `PLAN.md` — Phased implementation checklist; mark `[x]` as tasks complete.
4. `docs/requirements.md` — Expanded requirements and acceptance criteria.
5. `docs/plan.md` — Detailed phased plan with hash-navigation and history tasks.
6. `README.md` — Run commands, dependencies, and project structure.

## Architecture Summary

| Layer | Technology | Location |
|---|---|---|
| Backend API | Node.js + Express 5 | `backend/server.js` |
| Data store | JSON file (read/write helpers) | `backend/data/store.js` + `backend/data/recipes.json` |
| Seed data | 10 distinct recipes | `backend/data/seed.js` |
| API client | Vanilla JS `fetch` wrapper | `frontend/js/api.js` |
| UI / DOM | Vanilla JS + DOM events | `frontend/js/app.js` |
| Styles | Plain CSS | `frontend/styles.css` |
| Entry point | Single HTML page | `frontend/index.html` |

## Key Conventions

- **No frameworks on the frontend.** No React, Vue, Angular, or build tools.
- **API client isolation.** All `fetch` calls live in `frontend/js/api.js` only.
- **XSS safety.** Use `textContent` for all user-supplied strings — never `innerHTML`.
- **CORS.** Express `cors()` accepts any `localhost`/`127.0.0.1` origin via regex function.
- **Persistence.** All writes go through `writeData()` in `store.js`; changes survive restarts.
- **History navigation.** Use `location.hash` + `hashchange` event so the browser Back button works between views.
- **Validation.** Backend rejects missing/empty `name`, non-positive-integer `prepTime`, and empty `ingredients`/`steps` arrays with `400 Bad Request`.

## Running the Project (Windows cmd)

```cmd
:: Terminal 1 — Backend
cd backend
node server.js

:: Terminal 2 — Frontend
cd ..
node "%APPDATA%\npm\node_modules\serve\build\main.js" frontend -p 5500
```

Frontend available at: http://localhost:5500  
Backend API available at: http://localhost:5000/api/recipes
