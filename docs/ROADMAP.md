# SkillBridge - Development Roadmap
## Project Constraints

- Submission deadline: January 25, 2027.
- Available development time: 1.5-2.5 hours per day.
- Primary learning focus: Backend development.
- Target: Complete the MVP before submission.
- Development can continue after submission.

## Proposed schedule and checkpoints
Original target schedule (adjust against actual progress, not hard commitments):
|Dates | Focus |
|---|---|
|Dec 27–29 | Foundation + health + minimal React integration |
|Dec 30–Jan 3 | SQLite, SQLAlchemy, Pydantic, Alembic, catalog + seed + first project |
|Jan 4–7 | Accounts/auth + skills + basic UI |
|Jan 8–12 | Enrollment, sequential progress, undo, reflection |
|Jan 13–15 | Recommendations and more catalog content |
|Jan 16–19	| Complete UI and integration |
|Jan 20–23 | PostgreSQL, Docker, CI, quality verification |
|Jan 24–25 | Buffer, README, demo and submission |

## Development Principles

- Test throughout development, not just at the end.
- Build one end-to-end project before expanding scope.
- Prioritize the core educational experience.
- Adjust the schedule based on actual progress.
- Document incomplete MVP features honestly.
- Continue deferred MVP work after submission if needed.

## MVP Acceptance Criteria

- [ ] Account registration and authentication work correctly.
- [ ] User data and session ownership are enforced.
- [ ] Database seeding does not create duplicate records.
- [ ] Recommendations follow the defined business rules.
- [ ] Duplicate enrollment and task completion are prevented.
- [ ] Locked tasks cannot be completed.
- [ ] Last-task undo works correctly.
- [ ] Project progress is calculated correctly.
- [ ] Skill reflection works after project completion.
- [ ] PostgreSQL migration and integration tests pass.
- [ ] Docker Compose starts the complete application.
- [ ] GitHub Actions and frontend build pass.
- [ ] Core learning journey works through the frontend.
- [ ] README and setup instructions are complete.