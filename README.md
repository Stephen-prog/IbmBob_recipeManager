# Recipe Manager

A full-stack Recipe Manager built with a **Node.js (Express)** backend and a **Vanilla HTML, CSS, and JavaScript** frontend (no React or other frameworks).

---

## AI Agent Instructions (IBM Bob)

Before writing or modifying any code, read these specification files **in this exact order**:

1. `ASK.md` — Functional requirements and data schema.
2. `SKILL.md` — API contracts, CORS rules, and Vanilla JS coding standards.
3. `PLAN.md` — Phased checklist; mark `[x]` as tasks complete.
4. `docs/requirements.md` — Expanded requirements and acceptance criteria.
5. `docs/plan.md` — Detailed task breakdown including hash-navigation.
6. `AGENTS.md` — Architecture summary and running instructions.
7. `.bob/rules-agent/AGENTS.md` — Hard coding rules for this project.

---

## Project Structure

```text
RecipeManager/
├── AGENTS.md               # IBM Bob agent layout & architecture summary
├── ASK.md                  # Functional requirements & data schema
├── PLAN.md                 # Phased implementation checklist
├── SKILL.md                # API, CORS, and Vanilla JS coding standards
├── README.md               # This file — setup and run instructions
├── .bob/
│   └── rules-agent/
│       └── AGENTS.md       # Bob agent hard rules
├── docs/
│   ├── requirements.md     # Expanded requirements & acceptance criteria
│   └── plan.md             # Detailed plan including hash-navigation phase
├── backend/                # Node.js + Express REST API & JSON storage
│   ├── .env.example        # PORT=5000
│   ├── package.json
│   ├── server.js           # Express app, routes, CORS, seeder
│   └── data/
│       ├── seed.js         # 10 distinct seed recipes
│       ├── store.js        # readData() / writeData() helpers
│       └── recipes.json    # Live JSON data store (auto-managed)
└── frontend/               # Vanilla HTML, CSS, and JavaScript
    ├── index.html
    ├── styles.css
    └── js/
        ├── api.js          # All fetch() wrappers — no DOM code
        └── app.js          # All DOM rendering, events, hash routing
```

---

## Dependencies

### Runtime Environment

| Tool | Version |
|---|---|
| **Node.js** | v24.15.0 |
| **npm** | (bundled with Node) |

### Backend (`backend/package.json`)

| Package | Installed Version | Purpose |
|---|---|---|
| `express` | **5.3.0** | HTTP server and routing |
| `cors` | **2.8.6** | Cross-origin request middleware |
| `dotenv` | **18.0.10** | Load `.env` variables at startup |

### Frontend Dev Serving Tool

| Tool | Installed Version | Purpose |
|---|---|---|
| `serve` (global) | **14.2.8** | Static file server for the frontend |

> `serve` is installed globally: `node "%APPDATA%\npm\node_modules\serve\build\main.js"` or just `serve` if your PATH is configured.

---

## Running the Application (Windows `cmd`)

### Step 1 — Install backend dependencies (first time only)

```cmd
cd backend
node "%ProgramFiles%\nodejs\node_modules\npm\bin\npm-cli.js" install
```

> If `npm` is on your PATH, you can use `npm install` directly.

### Step 2 — Start the backend

Open a **new cmd window**:

```cmd
cd RecipeManager\backend
node server.js
```

Expected output:
```
Backend running at http://localhost:5000
```

> On first run with an empty data store, it will also print:
> ```
> Seeded 10 recipes into data store.
> ```

### Step 3 — Serve the frontend

Open a **second cmd window**:

```cmd
cd RecipeManager
node "%APPDATA%\npm\node_modules\serve\build\main.js" frontend -p 5500
```

Or, if `serve` is on your PATH:

```cmd
serve frontend -p 5500
```

Expected output:
```
   Serving!

   - Local:    http://localhost:5500
```

### Step 4 — Open the app

Navigate to: **http://localhost:5500**

---

## Installing `serve` globally (first time only)

```cmd
node "%ProgramFiles%\nodejs\node_modules\npm\bin\npm-cli.js" install -g serve
```

---

## API Reference

Base URL: `http://localhost:5000/api`

| Method | Path | Description | Success | Error |
|---|---|---|---|---|
| `GET` | `/recipes` | List all recipes | `200` | — |
| `GET` | `/recipes/:id` | Get one recipe | `200` | `404` |
| `POST` | `/recipes` | Create a recipe | `201` | `400` |
| `PUT` | `/recipes/:id` | Update a recipe | `200` | `400`, `404` |
| `DELETE` | `/recipes/:id` | Delete a recipe | `200` | `404` |

---

## Navigation

The frontend uses **hash-based routing** (`location.hash` + `hashchange` event):

| Hash | View |
|---|---|
| `#list` | Recipe list (default) |
| `#detail/:id` | Recipe detail |
| `#new` | Create form |
| `#edit/:id` | Edit form |

The browser **Back** and **Forward** buttons work between all views.

---

## Notes

- The backend stores data in `backend/data/recipes.json`. This file is auto-managed — do not edit it by hand.
- CORS is configured to allow **any `localhost` or `127.0.0.1` origin at any port**, covering VS Code Live Server, `serve`, and other dev tools.
- All fetch calls are isolated in `frontend/js/api.js`. DOM code lives only in `frontend/js/app.js`.

---

## Bug Fixes & Change Log

A series of bugs were found and fixed across three sessions after the initial build. Each entry records the symptom, root cause, affected file and line, and the exact fix applied.

---

### Session 1 — Full-stack CORS & variable-shadow fixes

#### Fix 1 · CORS blocked the active frontend origin

| | |
|---|---|
| **Symptom** | Every browser request from `http://localhost:52767` was rejected with a CORS error. |
| **File** | `backend/server.js` |
| **Root cause** | The `cors()` middleware used a hardcoded array of allowed origins (`localhost:5500`, `127.0.0.1:5500`, `3000`, `8080`, `"null"`). The frontend's ephemeral port `52767` was absent. |
| **Fix** | Replaced the static array with a dynamic origin function using the regex `/^https?:\/\/(localhost\|127\.0\.0\.1)(:\d+)?$/`. This permits any `localhost` or `127.0.0.1` origin at any port number, covering VS Code Live Server, `serve`, and all ephemeral ports. |

#### Fix 2 · `stepsList` variable shadow broke the Add Step button

| | |
|---|---|
| **Symptom** | After viewing a recipe's detail page, navigating to the edit form caused "Add Step" to append rows to a detached DOM element. The form would submit with an empty steps array regardless of what was typed. |
| **File** | `frontend/js/app.js` — `renderDetailContent()` |
| **Root cause** | Inside `renderDetailContent()`, `const stepsList = document.createElement('ol')` shadowed the module-level `const stepsList = document.getElementById('steps-list')` declared at the top of the file. After `renderDetailContent()` ran, the module-scoped reference pointed at a detached `<ol>` element. `addDynamicRow(stepsList)` and `getListValues(stepsList)` both operated on that detached node. |
| **Fix** | Renamed the local `<ol>` variable to `stepsOl` throughout `renderDetailContent()`. |

#### Fix 3 · Edit-form loading banner immediately cleared by `showView()`

| | |
|---|---|
| **Symptom** | The "Loading recipe for editing…" banner flashed for one frame then vanished before the fetch completed. |
| **File** | `frontend/js/app.js` — `openEditForm()` |
| **Root cause** | `showBanner(…)` was called before `showView('form')`. `showView` calls `clearBanner()` as its last step, wiping the banner immediately. |
| **Fix** | Reordered to `showView('form')` first, then `showBanner(…)`. On success, call `clearBanner()` explicitly. |

---

### Session 2 — Hash-based browser history navigation

#### Fix 4 · Browser Back button did not work between views

| | |
|---|---|
| **Symptom** | Clicking the browser Back button after viewing a recipe detail or opening a form had no effect or navigated to a completely different site. |
| **File** | `frontend/js/app.js` |
| **Root cause** | Navigation between views used direct DOM `display` style manipulation (`showView()`). No URL or history entry was updated, so the browser had nothing to go back to. |
| **Fix** | Replaced the entire navigation system with hash-based routing. All view transitions now call `navigate(hash)` which sets `location.hash`. A `window.addEventListener('hashchange', renderFromHash)` listener renders the correct view on every hash change. `location.replace('#list')` is used after save/delete so the form itself does not appear as a Back-button target. In-app Back/Cancel buttons call `history.back()`. Hash scheme: `#list`, `#detail/:id`, `#new`, `#edit/:id`. |

---

### Session 3 — Form UX & seed persistence fixes

#### Fix 5 · Submit button could be stuck disabled after a network error

| | |
|---|---|
| **Symptom** | If a save request failed (network error or backend `400`/`500`), the button was correctly re-enabled by the `catch` block. However, neither `renderCreateForm()` nor `renderEditForm()` reset `disabled` to `false` on entry. Any code path that left the button disabled without calling the catch (e.g. a future async race) would leave the form permanently unusable until a full page reload. |
| **File** | `frontend/js/app.js` — `renderCreateForm()`, `renderEditForm()` |
| **Fix** | Both functions now explicitly set `submitBtn.disabled = false` as their first action, before any async work. `renderEditForm()` additionally sets `disabled = true` in its own `catch` block to prevent submitting a form whose recipe failed to load. |

#### Fix 6 · Stale error banner persisted while the user corrected fields

| | |
|---|---|
| **Symptom** | After a failed validation (e.g. "Prep time must be a positive number"), the red error banner stayed visible even as the user typed a correction. There was no feedback that the problem field had been addressed. |
| **File** | `frontend/js/app.js` |
| **Fix** | Added a single delegated `input` event listener on `#view-form`. It clears the banner whenever the banner is showing an error or loading state. Being delegated on the form container, it covers all static fields and all dynamically added ingredient/step rows without re-attaching anything on row creation. |

#### Fix 7 · `seedIfEmpty()` resurrected user-deleted seed recipes on restart

| | |
|---|---|
| **Symptom** | Deleting a seeded recipe (e.g. "Classic Caesar Salad", id `"10"`) persisted for the current session, but the next `node server.js` silently restored it. |
| **File** | `backend/server.js` — `seedIfEmpty()` |
| **Root cause** | A "smarter seeder" was added in a prior session that compared stored recipe IDs against seed IDs on every startup and re-appended any that were missing. This logic correctly handled accidental file corruption but incorrectly overrode deliberate user deletes. |
| **Fix** | Reverted the seeder to the original single-condition form: seed the full set **only when the store is completely empty**. The re-add-missing-seeds block was removed entirely. The comment in the code now explicitly documents the intent: *"Recipes deleted by the user are intentional and must NOT be restored on restart."* |

