# Project: Event Ticket Booking System (Incubyte TDD Kata)

## Stack
- Backend: Node.js + TypeScript + Express + MongoDB (Mongoose)
- Backend tests: Jest + ts-jest + Supertest against a REAL MongoDB test database (never mongodb-memory-server)
- Auth: JWT + bcryptjs, roles USER and ADMIN
- Frontend: React + TypeScript + Vite + Tailwind CSS + React Router + Axios
- Frontend tests: Vitest + React Testing Library + jsdom

## Backend structure (backend/src)
routes/ -> controllers/ -> services/ -> models/
middleware/ (auth, error handler), validators/, utils/
Business rules live in services. Controllers stay thin.

## Strict TDD rules
- Work on ONE behaviour at a time.
- When I ask for a test, write ONLY the test. No implementation code.
- When I ask for implementation, write the MINIMUM code to make the failing test pass.
- Never add features, fields or endpoints I did not ask for.
- Never run git commit or git push. I commit myself.

## Conventions
- Error responses: { "error": { "code": string, "message": string } }
- async/await, descriptive names, short comments explaining WHY, not what.
- Requirements are in docs/requirements.md.