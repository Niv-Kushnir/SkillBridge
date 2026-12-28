# SkillBridge - Development Progress

## Current Checkpoint - Day 2 completed

Last updated: December 28, 2026.

### Done
- [x] Monorepo at C:\dev\SkillBridge (Windows 11, VS Code, PowerShell), Git branch main, GitHub remote (reported by Niv).
- [x] backend/.venv with Python 3.15.2 and pip 26.2.2; FastAPI and Uvicorn installed; backend/requirements.txt (UTF-8). Check dependency compatibility before adding libraries.
- [x] Shared documentation: CLAUDE.md, DECISIONS.md, ROADMAP.md, PROGRESS.md.
- [x] FastAPI app in backend/app/main.py with GET /health; server run and response verified by Niv.
- [x] Health route moved to backend/app/health.py (APIRouter + include_router).
- [x] React 19 + TypeScript + Vite scaffold in frontend/; demo page replaced with a minimal App component.

### Verification (December 28, 2026)
- Importing app.main lists /health in the OpenAPI paths.
- `npm run build` in frontend/ passed; `npm install` reported 0 vulnerabilities.
- No automated backend tests yet.

### Not done yet
- Initial frontend -> backend request (GET /health) and CORS / dev proxy decision.
- Tailwind CSS and React Router are not installed.
- Settings/configuration: deferred until there is a value to configure.
- No database or business modules.

### Known issues
- Pylance reports `Import "app.health" could not be resolved` because the VS Code workspace root is above backend/. The import works at runtime. Possible fix (not applied): `python.analysis.extraPaths: ["./backend"]` in .vscode/settings.json.

### Working agreement (from Niv)
- The assistant writes the code and explains it line by line, and waits for Niv before moving on.
- The assistant stages finished changes with `git add` and proposes a commit message. Commit, push and other Git operations need Niv's approval.

## Next task
Fetch GET /health from the React app and show the result (loading and error states). Explain CORS and choose between FastAPI CORSMiddleware and the Vite dev proxy. Then add Tailwind CSS.

## Commands
Backend (from backend/ with .venv active):
```powershell
python -m uvicorn app.main:app --reload
```
Health: http://127.0.0.1:8000/health, Swagger UI: http://127.0.0.1:8000/docs

Frontend (from frontend/):
```powershell
npm run dev
```
App: http://localhost:5173
