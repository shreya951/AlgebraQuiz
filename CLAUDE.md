# AlgebraQuiz — CLAUDE.md

## What this project is

AlgebraQuiz is a web-based algebra practice app for 7th–8th graders. Students work through randomly generated quiz sessions drawn from a curated bank of multiple-choice algebra questions. Each quiz shows one question at a time, gives immediate per-question feedback with a brief explanation, tracks a running score, and ends with a full review screen. Questions are organized by difficulty so sessions start easy and ramp up. The app is designed to be friendly and readable for middle-schoolers — no login required, session state is preserved in-browser, and the UI avoids clutter.

## Tech stack

**Backend:** Python + Flask. Flask is lightweight, easy to read for a small quiz API, and requires no boilerplate. Questions are stored in a JSON file seeded at startup — no database is needed at this scale, and a flat file keeps the question bank easy to edit and review.  
**Frontend:** Vanilla HTML/CSS + plain JavaScript (no framework). The UI is simple enough that a framework would add more ceremony than value; vanilla JS keeps the bundle zero-config and the code easy to follow.  
**Tests:** pytest for backend logic; no frontend test framework unless explicitly added later.  
**Session state:** Flask server-side sessions (filesystem or cookie-based) so quiz progress survives a page refresh without a login system.

## Conventions Claude should follow

- Use Python type hints on all function signatures.
- Keep functions small and single-purpose — if a function does two things, split it.
- All quiz logic (scoring, difficulty ordering, question selection) lives in the backend; the frontend only renders and submits.
- Use `snake_case` for Python identifiers and `camelCase` for JavaScript variables/functions.
- CSS classes use `kebab-case`.
- Return explicit HTTP status codes from Flask routes (never rely on Flask defaults alone).
- Question bank entries must always include: `id`, `text`, `choices` (list of 4), `answer` (index 0–3), `difficulty` (1 = easy, 2 = medium, 3 = hard), and `explanation`.
- Prefer `const` over `let` in JavaScript; never use `var`.
- Write descriptive variable names — avoid single-letter names outside loop indices.
- Keep the question bank JSON file as the single source of truth; never hard-code questions in Python or JS.

## Things Claude should NOT do

- Do not add new Python or JS dependencies without asking first.
- Do not modify tests to make them pass — fix the underlying code instead.
- Do not store any student data beyond the current session (no persistent user accounts, no analytics calls).
- Do not introduce a database (SQLite, Postgres, etc.) without explicit approval — the JSON question bank is intentional.
- Do not add a frontend framework (React, Vue, etc.) without approval.
- Do not add comments that just restate what the code does — only comment non-obvious decisions.
- Do not refactor working code as a side-effect of a bug fix or feature addition.
- Do not change the question data schema without updating both the JSON bank and any backend validation in the same commit.
