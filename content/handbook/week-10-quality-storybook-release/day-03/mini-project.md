# Mini-project: Flight search failures

intended weekday: Wednesday

Time box: 60 to 75 minutes. Stop at pass criteria.

## Scenario

A cheap-flight search box. The interesting product is failure, not the map of Europe.

## Picture the finished result

Keep the screen to a route search and a short flight list. The result region must make slow, empty, failed, recovered, and optimistic booking states easy to observe. When a seat hold fails, the row returns to its previous state and explains the rollback near the Book action.

```text
┌ Flight search ────────────────────────────────┐
│ Route [DEL to BLR                    ] [Search]
│ Loading flights...                            │
│                                               │
│ 06:20  DEL → BLR  2h 45m  ₹6,400  [Book]    │
│ 09:10  DEL → BLR  2h 50m  ₹7,100  Seat held │
│                                               │
│ Could not hold that seat. It is available again.
│ [Retry search]                                │
└───────────────────────────────────────────────┘
```

Use the [Material progress indicator guidance](https://m3.material.io/components/progress-indicators/overview) to keep pending feedback close to the result. The tests must control every state through MSW.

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
