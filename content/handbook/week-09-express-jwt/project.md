# IssueOps: Milestone 3: real in-memory API and authenticated integration

## Product and user

IssueOps now uses a real local server for core flows and authenticates two demo roles.

Priya signs in, sees issues, creates and updates them, while an admin-only operation is enforced by the server.

## Problem this milestone solves

A frontend cache is only as reliable as the HTTP contract. The candidate must trace errors across both processes, avoid insecure token assumptions, and preserve MSW as a test seam.

## Exact API scaffold

Create a sibling repository, not an `api/` folder inside the SPA. Use Node 24 LTS and npm:

```bash
mkdir issueops-api
cd issueops-api
npm init -y
npm install express@5 cors@2 jsonwebtoken@9 zod@4
npm install -D typescript@7 tsx@4 vitest@4.1 supertest@7 @types/node@24 @types/express@5 @types/cors@2 @types/jsonwebtoken@9 @types/supertest@6
npx tsc --init
mkdir src
```

Set `"type": "module"` and add these scripts to `package.json`: `dev` as `tsx watch src/server.ts`, `typecheck` as `tsc --noEmit`, `test` as `vitest run`, `build` as `tsc -p tsconfig.json`, and `start` as `node dist/server.js`. In `tsconfig.json`, use `module` and `moduleResolution` `NodeNext`, `rootDir` `src`, `outDir` `dist`, and `strict: true`. Commit the lockfile. Do not add a database, ORM, password-hashing package, refresh token, or production identity claim.

## Picture the finished result

IssueOps now opens at a compact login page. After a successful login, the same application shell and issue routes from earlier weeks appear. The signed-in user's name and role are visible in the shell. Controls that the role cannot use are either absent or clearly disabled according to the stated rules, while direct forbidden requests still receive proper server responses.

Session expiry should not turn the screen blank. Keep the shell understandable, show a short explanation, and provide a route back to login. A request error belongs near the route or form that made the request.

```text
Login
┌ IssueOps ─────────────────────┐
│ Sign in                       │
│ Email    [                 ]  │
│ Password [                 ]  │
│ [Sign in]                     │
└───────────────────────────────┘
               ↓
Authenticated shell
┌ IssueOps          Maya, manager ┐
│ Issues  New  Settings           │
│                                 │
│ Issue list and filters          │
│                                 │
│ [Sign out]                      │
└─────────────────────────────────┘
```

Study the field order, labels, and error placement in [web.dev's sign-in form guidance](https://web.dev/articles/sign-in-form-best-practices). The server structure should follow this project's API contract and the [Express middleware model](https://expressjs.com/en/guide/using-middleware/), not code copied from the reference.

## Inherited baseline

- [ ] IO-01 through IO-12 are complete
- [ ] RTK Query endpoint names and visible states define the client contract
- [ ] MSW handlers express the expected HTTP scenarios and remain available to tests

## Scope owned by this week

- [ ] IO-13 Create a TypeScript Express app separate from the listening server, with health and versioned /api routes.
- [ ] IO-14 Add express.json, request ID and duration logging, Zod request validation, 404 handling, and a consistent central error envelope.
- [ ] IO-15 Add in-memory users and issues plus login that returns a short-lived signed access JWT for two demo roles.
- [ ] IO-16 Add authentication middleware and one admin-only operation, returning 401 versus 403 correctly.
- [ ] IO-17 Implement list, detail, create, status, assignment, and comment endpoints matching the RTK Query contract; no database.
- [ ] IO-18 Configure narrow CORS, keep the access token in memory, integrate RTK Query baseQuery, and preserve MSW for automated tests.

## Screens

- /login
- Existing authenticated IssueOps routes
- Session-expired recovery
- Forbidden operation feedback

## Domain objects

- ApiError: code, message, fieldErrors optional, requestId
- JwtClaims: sub, role, exp, issuer/audience as configured
- In-memory User and Issue records
- Auth client state kept in memory
- Request validation schemas

## Required states and boundaries

- [ ] Invalid login
- [ ] Authenticated user
- [ ] Expired or invalid token
- [ ] Missing token
- [ ] Forbidden admin action
- [ ] Validation error
- [ ] Not found
- [ ] Conflict
- [ ] Unexpected server error with request ID
- [ ] API offline
- [ ] CORS failure diagnostic

## File ownership

- `issueops-api/src/app.ts`: Express composition
- `issueops-api/src/server.ts`: listen and shutdown
- `issueops-api/src/routes/`: versioned routers
- `issueops-api/src/middleware/`: request ID, auth, authorise, validation, not-found, error
- `issueops-api/src/domain/`: in-memory services and types
- `issueops-api/src/schemas/`: request schemas
- `issueops-api/src/errors/`: error classes and envelope
- `issueops/src/features/auth/`: login and in-memory session
- `issueops/src/features/issues/api/issueApi.ts`: real base URL and auth header

Before editing a file, say its responsibility aloud. Split a file when it owns unrelated reasons to change.

## Quality bar

- [ ] App separated from listen
- [ ] Middleware order documented
- [ ] All input validated
- [ ] No stack or token logged to client
- [ ] Server enforces authorisation
- [ ] JWT is not described as encrypted
- [ ] CORS allowlist narrow
- [ ] Frontend clears session on 401
- [ ] No access token persisted in localStorage

## Acceptance

- [ ] Frontend core journeys use Express, not MSW, in local development
- [ ] MSW tests still pass against the same contract
- [ ] 401 and 403 are visibly and semantically distinct
- [ ] Every error includes a safe code and request ID
- [ ] CORS permits only the chosen frontend origin
- [ ] Restarting API resets data and this is documented
- [ ] No database package is installed

## Out of scope

- Database
- Password production storage
- Refresh tokens
- OAuth
- Multi-tenant RBAC
- Email
- File upload
- Production server deployment

## Demonstration

1. Trace login in Network and server log
2. Show signed token claims without calling it encrypted
3. Access protected route without token
4. Attempt admin action as normal user
5. Trigger validation and 500 with request ID
6. Switch tests back to MSW

## Handoff

Week 10 inherits the integrated product and focuses on tests, Storybook, accessibility, performance, CI, deployment, and documentation. It does not expand backend scope.
