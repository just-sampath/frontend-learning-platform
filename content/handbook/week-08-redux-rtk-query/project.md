# IssueOps: Milestone 2: traceable client state and production-style API cache

## Product and user

IssueOps keeps the same user experience while its state and data layer become traceable, cached, and testable against realistic HTTP contracts.

Priya can navigate between queues and details without needless refetches, save a cross-route draft, and see optimistic status updates with recovery.

## Problem this milestone solves

Not all state belongs in Redux. The milestone must prove deliberate ownership while handling cache keys, invalidation, concurrent mutations, and controlled mock failures.

## Picture the finished result

IssueOps should look almost unchanged from Week 7. That is intentional. Redux Toolkit and RTK Query replace scattered state and request handling; they are not a reason to add panels. The visible differences are better request feedback, reliable cached data, a draft that survives route changes, and mutations that show pending, success, or rollback honestly.

Use small state cues near the affected content. A background refresh can leave old issue rows visible with a quiet updating message. Creating or editing an issue should disable only the relevant action while the request is pending. A failed optimistic change returns the row to its previous value and explains what happened.

```text
┌ IssueOps                                              Sync ┐
│ Filters: client state       Issue rows: server cache       │
│                                                            │
│ IO-104  Login loop       Open          Updating...          │
│ IO-103  Export delayed   Investigating                      │
│                                                            │
│ Create issue draft survives a visit to Settings            │
└────────────────────────────────────────────────────────────┘
```

Use the working application in the [official Redux Essentials tutorial](https://redux.js.org/tutorials/essentials/part-7-rtk-query-basics) to study the difference between local UI state and cached server data. Do not copy its social-feed design into IssueOps.

## Inherited baseline

- [ ] IO-01 through IO-06 are complete
- [ ] Routes, URL filters, forms, Mantine components, and the HTTP contract remain
- [ ] The plain fetch client is the replacement seam; the MSW HTTP contract already exists

## Dependency added this week

On Tuesday, install exactly one client-state stack:

```bash
npm install @reduxjs/toolkit@2 react-redux@9
```

RTK Query ships inside Redux Toolkit. Do not install a separate RTK Query package, TanStack Query, Zustand, or another Redux wrapper.

## Scope owned by this week

- [ ] IO-07 Configure a typed Redux store and hooks; document the state ownership decision table.
- [ ] IO-08 Add a small issueDraft slice for a cross-route create draft and a recentIssues slice or equivalent justified client-only state.
- [ ] IO-09 Define one RTK Query API slice for list, detail, create, update status, assign, and comments placeholder endpoints.
- [ ] IO-10 Expand MSW handlers for success, empty, validation, 401, 403, 404, conflict, 500, and delayed responses.
- [ ] IO-11 Use cache tags and invalidation so list and detail stay consistent after create and mutations.
- [ ] IO-12 Implement one optimistic status update with pending protection and rollback, then inspect it in Redux DevTools.

## Screens

- Existing IssueOps routes
- Optional development-only mock scenario selector
- Create form restores or clears cross-route draft

## Domain objects

- RootState and AppDispatch
- IssueDraft client state
- RecentIssueIds client state
- Issue API endpoints and tag types
- Optimistic patch lifecycle
- ApiError envelope shape prepared for Week 9

## Required states and boundaries

- [ ] Cached list revisit
- [ ] Parameter-specific caches
- [ ] Delayed query
- [ ] Unauthorised and forbidden
- [ ] Validation and conflict
- [ ] Optimistic success
- [ ] Optimistic failure rollback
- [ ] Concurrent status click prevented
- [ ] Draft restore and clear

## File ownership

- `issueops/src/app/store.ts`: store and middleware
- `issueops/src/app/hooks.ts`: typed hooks
- `issueops/src/features/issues/state/issueDraftSlice.ts`: justified client state
- `issueops/src/features/issues/api/issueApi.ts`: RTK Query endpoints
- `issueops/src/mocks/handlers.ts`: HTTP scenarios
- `issueops/src/mocks/browser.ts and server.ts`: environment setup
- `issueops/src/features/issues/state/selectors.ts`: derived client state

Before editing a file, say its responsibility aloud. Split a file when it owns unrelated reasons to change.

## Quality bar

- [ ] Server data never copied into ordinary slices
- [ ] URL filters remain in URL
- [ ] Form errors remain in RHF
- [ ] Selectors own derived client data
- [ ] One API slice per base URL
- [ ] MSW at network boundary
- [ ] No competing state/query library

## Acceptance

- [ ] Redux DevTools shows clear domain events
- [ ] URL and form state were not moved into Redux
- [ ] Cached list/detail update correctly after mutation
- [ ] Optimistic failure restores exact previous value
- [ ] MSW scenarios drive visible error states
- [ ] No TanStack Query or Zustand package is installed
- [ ] Tests use the real store/API layer with isolated state

## Out of scope

- Real backend
- JWT storage
- Refresh token
- Offline mutation queue
- WebSockets
- TanStack Query
- Zustand

## Demonstration

1. Show state ownership table
2. Inspect a draft action in DevTools
3. Show query cache keys
4. Create and invalidate
5. Optimistically change status then force rollback
6. Switch MSW to 401 and 500 states

## Handoff

Week 9 inherits the API contract and replaces MSW for core flows with an in-memory Express server and JWT. MSW remains for tests and selected failure scenarios.
