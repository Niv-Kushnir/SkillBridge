# SkillBridge - Development Progress

## Current Checkpoint - Day 2 / Step 2.5

Last updated: December 28, 2026.

## Current development checkpoint — Day 2 / Step 2.5
Reported by Niv:
- [x] Chose monorepo.
- [x] Created local repo at C:\dev\SkillBridge (Windows 11, VS Code, PowerShell), initialized Git main.
- [x] Created backend/, frontend/, docs/, top-level README.md and .gitignore.
- [x] Set .gitignore for Python venv / cache, node_modules, build output, .env and local DB files. Exclusions will grow with the stack.
- [x] Created and activated backend/.venv; verified Python 3.15.2, pip 26.2.2, interpreter C:\dev\SkillBridge\backend\.venv\Scripts\python.exe. Check dependency compatibility before adding libraries; don't change version silently.
- [x] First commit and GitHub remote/push completed (reported). Verify remote/status if needed.
- [x] Installed FastAPI and Uvicorn into .venv.
- [x] Created backend/requirements.txt with python -m pip freeze | Out-File -Encoding utf8 requirements.txt.
- [x] Reviewed FastAPI vs Uvicorn, ASGI, direct/transitive dependencies, and app instance vs class.
- [x] Prepared shared development documentation: CLAUDE.md, DECISIONS.md, ROADMAP.md, and PROGRESS.md.
- [ ] Step 2.4 instructed creating backend/app/__init__.py (empty) and main.py with app = FastAPI(title="SkillBridge API", version="0.1.0"). Niv answered comprehension questions, but actual filesystem contents not verified.
- [ ] Step 2.5 instructed adding GET /health, running the server and checking response. Niv has not confirmed performing it yet.
- [ ] Swagger/OpenAPI, APIRouter separation, settings/config basics, Day 2 commit.
- [ ] React scaffolding and initial frontend->backend request; no database or business modules implemented yet.
Next task: inspect actual repo; resume health endpoint exercise. If main.py missing, help Niv finish it. If health endpoint already exists, review it first, then verify server/response. Do not repeat completed work or install new packages unless needed.

Expected minimal app (do not overwrite a working version):

```python
from fastapi import FastAPI

app = FastAPI(title="SkillBridge API", version="0.1.0")

@app.get("/health")
def health_check():
    return {"status": "ok"}
```
Commands from C:\dev\SkillBridge\backend with .venv active:
```powershell
python -m uvicorn app.main:app --reload
```

Check http://127.0.0.1:8000/health (HTTP 200 and JSON status ok), then /docs (Swagger UI) and /openapi.json. Explain that Uvicorn listens on the port while FastAPI dispatches routes. Health here checks application responsiveness, not DB readiness. Stop with Ctrl+C.

Next exercises: introduce APIRouter and include_router, discuss where the infrastructure health route belongs, keep structure simple; introduce settings only when useful; inspect changes and propose a scoped commit. Then set up React with TypeScript/Tailwind, Fetch the health route, discuss CORS and verify communication. Do not assume the frontend exists beyond its directory.