# Week 9: Express, HTTP Contracts, JWT, Middleware, and Frontend Integration

Main project: **IssueOps**

Milestone: **Milestone 3: real in-memory API and authenticated integration**

## Outcome

Build only enough backend to understand the frontend boundary: request/response, routing, body parsing, validation, JWT, authorisation, errors, CORS, and a real RTK Query integration with no database.

## Prerequisites

- [ ] IssueOps RTK Query and MSW layer passes
- [ ] Can inspect HTTP requests and status codes
- [ ] Can parse untrusted input with Zod

## Tools used

- Node
- Express 5
- TypeScript
- Zod
- JWT
- RTK Query
- MSW retained for tests

## Not used this week

- Database
- ORM
- refresh-token system
- microservices
- backend deployment architecture
- advanced RBAC

## Daily map

| Day | Learning | Mini-project | Main-project slice |
|---|---|---|---|
| Day 1, Monday | Server lifecycle, HTTP routing, and body parsing | HTTP Inspector Server | Run the Exact API scaffold in project.md, then create the IssueOps API process, health endpoint, router boundary, and in-memory seed stores. Add `src/app.test.ts` with Supertest against the imported app and prove `GET /health` returns 200 without opening a port. Make `npm run typecheck`, `npm test`, and `npm run build` pass. |
| Day 2, Tuesday | Middleware order, validation, and safe errors | In-Memory Notes API | Implement IssueOps request context, validation wrapper, not-found, and central error contract. |
| Day 3, Wednesday | JWT authentication and server-enforced authorisation | Role-Protected Inventory API | Add IssueOps login, token service, authentication, and one admin-only operation. |
| Day 4, Thursday | CORS and frontend session integration | CORS Diagnostic Pair | Add narrow CORS and IssueOps frontend login/session handling, then point RTK Query to Express. |
| Day 5, Friday | Complete API contract and end-to-end debugging | API Error Recovery Dashboard | Finish IssueOps issue endpoints, replace core development mocks with Express, keep MSW in tests, and complete IO-13 through IO-18. |
| Day 6, Saturday | Milestone integration and demonstration | No separate mini-project | Complete the weekly milestone |
| Day 7, Sunday | Retrieval, retrospective, and planning | No mini-project | No feature work |

## Time

- Monday to Friday: 4 to 6 focused hours
- Saturday: 8 to 10 focused hours on the main milestone
- Sunday: 60 to 90 minutes, then stop

## Weekly gate

The five weekly questions are Q176 to Q180. Attempt them on Sunday after demonstrating the milestone. The practical gate is Saturday's milestone, not a second Sunday project.

Read [project.md](project.md), then open only today's folder.
