# SkillBridge - Technical Decisions

This document contains the agreed technology stack,
architecture, data model, business rules, API design,
and MVP scope.

Changes to these decisions require discussion and approval.


## 1. Agreed technology stack and engineering choices
| Area | Choice |
|---|---|
|Repository	| One Git monorepo: backend, frontend, docs |
|Backend | Python, FastAPI, Uvicorn |
|Data access / validation | SQLAlchemy ORM + separate Pydantic request/response schemas |
|DB | SQLite during early development, PostgreSQL for final MVP |
|Schema evolution | Alembic migrations |
|Frontend | React, TypeScript, Vite, Tailwind CSS, React Router |
|State / HTTP | Native React state, Context only for truly shared state, custom hooks and Fetch; no added server-state library |
|Authentication	| Database-backed opaque server sessions, browser cookie; one valid session per user |
|Backend tests | pytest, FastAPI TestClient, isolated test DB |
|Dependencies | backend/.venv + pip freeze -> backend/requirements.txt (UTF-8) |
|Final runtime / CI	| Docker Compose, GitHub Actions (tests + quality checks + frontend build); no automatic deployment |
|Version control | Git/GitHub, Conventional Commits, explicit staging and small meaningful commits |

### Frontend-backend communication
- CORS is handled by FastAPI CORSMiddleware with an explicit allowed origin (no Vite dev proxy). The origin is currently hardcoded.
- The frontend API base URL comes from VITE_API_BASE_URL (frontend/.env, template in .env.example). It is public and must never hold secrets.

Rationale: prioritize Python/backend depth, familiar workflow and separation of responsibilities while keeping a single deployable backend. SQLite simplifies initial development; PostgreSQL conversion still requires reviewing types, constraints, migrations and integration tests. Alembic changes the schema; it does not move existing data automatically. Docker comes after a working local application.

## 2. Architecture decisions
Modular monolith, not microservices. The monorepo is source organization; the modular monolith describes the backend deployment and domain boundaries.

```text
Browser / React
    | REST JSON
FastAPI (one backend)
    |-- Accounts: Users + Auth, owns user skill links
    |-- Skills: central canonical skill catalog
    |-- Projects: projects, tasks, hints, criteria, project skill links
    |-- Progress: per-user learning state and completion rules
    |-- Recommendations: read-only ranking and explanations
    |-- Shared infrastructure: configuration, DB, errors, logging, composition
    v
Relational database
```

- Separate domain modules, with Router -> Service -> Repository responsibilities where justified.
- Router handles HTTP, input/output schemas, authentication boundary; Service owns business rules and use cases; Repository owns DB queries and writes. Keep business logic out of ORM models and routers.
- Modules communicate through service contracts, not other modules' private repositories or ORM implementation. Avoid circular dependencies. Recommendations reads Accounts/Projects through their services; Progress reads Projects and receives the authenticated user identity.
- Use FastAPI Depends at HTTP/composition boundaries and constructor injection for internal services/repositories. No third-party DI container.
- Service controls transaction boundaries; participating repositories share a session, do not independently commit. Commit only when the business operation succeeds, rollback on failure.
- Centralized exception mapping: services raise domain exceptions, FastAPI handlers convert them to stable error codes and HTTP responses. No duplicated try/except in every router.
- Keep main.py small: create app, register routers, middleware, handlers and lifecycle/configuration as needed. Do not put feature business logic in it.
- Prefer incremental vertical slices (DB + API + basic UI for one feature); avoid building all backend and all frontend in isolation. Create modules when needed, not prematurely.

## 3. Data model and domain rules (planned, not yet implemented)
See the final spec for full data dictionary and diagrams. The following lists the key entities and relationships, not exact migration definitions.
| Entity | Purpose / important fields |
|---|---|
| User | Unique email, password hash, profile fields, timestamps |
| Session | User FK, token hash, creation/expiry/last activity; never expose raw token hash |
| Skill	| Unique canonical name, description, category |
| UserSkill | Composite key (user_id, skill_id); binary self-report, no level |
| Project | Title, description/objective, difficulty, estimated hours, timestamps, published flag |
| ProjectSkill | Composite key (project_id, skill_id), skill_type = PREREQUISITE or LEARNING_TARGET |
| Task | Project FK, title, description, objective, position, estimate, documentation URL |
| TaskHint | Task FK, position, content |
| TaskCriterion	| Task FK, position, description |
| UserProject | Enrollment; unique (user_id, project_id), started_at |
| UserTaskProgress | Composite key (user_project_id, task_id), completed_at; store only completed tasks |

Tasks belong to their projects; no shared task bank. Hints/criteria are curated content, not persisted per-user hint/checklist state. Unique ordering within project and each task's content; enforce FKs and relationship validity (including progress task belongs to that project). Do not destructively alter started projects.

Content is reviewed, prewritten JSON in source control; a transactional, idempotent seed command validates references, identifiers, positions and meaningful published projects. Alembic is for schema, seed for content. No authoring UI in MVP.

### Progress
- User may enroll in multiple projects; dashboard highlights most recently progressed, otherwise latest started. No separate active-project field.
- Start is idempotent. Completed tasks remain readable; only the next incomplete task is available; later tasks locked. Enforce order and ownership on backend, not just UI.
- Completion inserts one row only; repeated completion does not change timestamp. Undo only the last completed task in a project; repeated undo must not remove another task. Undo final task reopens the project.
- Derive task state, percent, project status and completion date from tasks and completion records. No redundant status/percentage columns.
- On project completion, prompt user to self-assess new skills. Add only what user confirms; no automatic grants. Undo does not remove self-reported skills.
- Hints reveal progressively in UI; criteria are manual guidance, not automated grading.

### Recommendations (MVP, no AI)
Let K=known skills, P=prerequisites, L=learning targets; S=P union L.
- Match = `100 * |K intersect S| / |S|`; validate nonempty S.
- Missing prerequisites = P minus K; new targets = L minus K.
- Recommended: no missing prerequisite, match > 50%, 1–2 new targets.
- Practice: no missing prerequisite, no new targets.
- Challenging: other cases, including missing prerequisite, >2 targets or match <= 50% (unless Practice rule applies).
- Show reasons and allow selection even with missing prerequisites. Rank categories Recommended, Practice, Challenging.
- Compute on demand, do not persist scores; no separate recommendation repository/table.
- Proposed within-category order: match descending, deterministic project ID tie-breaker. Preference for one new skill before two endorsed in principle; exact priority vs match and handling of enrolled/completed projects in discovery require confirmation.

## 4. Planned API and UI
Base prefix /api/v1 for product API. Initial infrastructure GET /health is separate. Exact schemas/status codes and changing operations will be confirmed during implementation, based on the spec.

|Method	| Path relative to /api/v1 |
|---|---|
|POST | /auth/register |
|POST | /auth/login |
|POST | /auth/logout |
|GET, PATCH | /me |
|GET | /skills |
|GET, PUT | /me/skills |
|GET | /projects |
|GET | /projects/{id} |
|GET | /recommendations |
|GET | /me/projects |
|PUT, GET | /me/projects/{id} |
|GET | /me/projects/{id}/tasks/{task_id} |
|PUT, DELETE | /me/projects/{id}/tasks/{task_id}/completion |

REST resource-oriented where practical; action-oriented auth routes. Use idempotent PUT/DELETE. Central error shape example: {"error":{"code":"TASK_LOCKED","message":"Complete the previous task first."}}. Enforce user identity and ownership server-side. Secure password hashing (planned Argon2id), high-entropy session secrets with stored hashes, revocation, expiry and HTTPS/HttpOnly cookie protections. Confirm exact session expiration, CSRF/SameSite configuration, rate limiting and concurrent-operation strategy when implementing auth. Never log or commit secrets. Do not let UI protections substitute for backend checks.

UI routes: /login, /register, /onboarding, /dashboard, /projects, /projects/:id, /learn/:id, /my-projects, /profile; completion reflection modal. Desktop-first responsive. Learning workspace has persistent ordered task sidebar, progress indicator, active task explanation, docs, progressive hints, criteria and complete/undo action. Server is source of truth; refetch after writes. Show loading/error/empty states. Feature-based React folders, shared UI/API client, no premature global state.

## 5. Out of scope until after MVP
AI feedback on pasted code (future provider adapter, advisory only, manual override), code submissions/history, code execution/sandbox, GitHub integration, dynamic assessment/adaptive paths, free-order/DAG tasks, per-criterion progress, weighted recommendation scoring, admin/mentor authoring, marketplace/employer functions, gamification, JWT/OAuth alternatives, multi-device sessions, TanStack Query, Vitest/Playwright, automated deployment. Do not implement AI or even provider integration scaffolding now.