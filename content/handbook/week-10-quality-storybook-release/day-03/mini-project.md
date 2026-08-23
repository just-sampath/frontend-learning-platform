# Mini-project: Flight search failures

intended weekday: Wednesday

Time box: 60 to 75 minutes. Stop at pass criteria.

## Scenario

A cheap-flight search box. The interesting product is failure, not the map of Europe.

## Must work

- Search by route text
- Slow response: a loading state that is visible in the test (delay the MSW handler)
- Empty list: zero flights, message distinct from error
- Server failure: 500, error message, Retry
- Retry that then succeeds
- Book mutation: optimistic "seat held", then 500, seat held rolls back

Store in `frontend-labs/week-10-flight-search/`. React **19.2**, Vite **8**, MSW **2.x**, Vitest, Testing Library. A tiny `fetch` client is enough; you may use RTK Query if you already know it. Do not add TanStack Query.

## Pass criteria

- [ ] Tests use the normal API client, not a mocked hook.
- [ ] Loading, empty, and error are three different assertions.
- [ ] Retry reaches success after a per-test `server.use` override.
- [ ] Failed booking rolls back the optimistic text.
- [ ] `afterEach` calls `server.resetHandlers()`. A test without overrides still sees the default 200.
- [ ] Queries go by role or label.

## Constraints

- No real airline API.
- No map widget.
- Do not share a mutable `let flights = ...` across tests without copying.

## Out of scope

- Payments
- Seat maps
- Auth

## Next

Open [main-integration.md](main-integration.md).
