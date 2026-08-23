# Day 3: MSW integration, rollback, isolation

intended weekday: Wednesday

## Time

60 to 75 minutes. Stop when the timer ends.

## The idea

An **integration test** here means: the page uses the real API client (RTK Query endpoints, `fetch`, headers) while a **network mock** plays the server. **Mock Service Worker (MSW) 2.x** intercepts HTTP in the test process. You do not mock `useGetIssuesQuery`. The hook is product code.

Why the network layer: URL query strings, Authorization headers, status codes, and cache tags all run. A stubbed hook hides them.

**Isolation** means one test does not poison the next. `server.listen()` before the suite, `server.resetHandlers()` after each test, `server.close()` at the end. Per-test `server.use(...)` overrides must vanish. Shared in-memory seed that mutations change will make order-dependent failures.

An **optimistic update** paints the new state before the server agrees. If the mutation fails, **rollback** restores the previous cache. Week 8 built that for status change. Today's tests prove the rollback, not a new animation.

## Wrong model

"Mock the query hook, then assert the component received `{ data }`. That is an API test."

That is a props test. The client never ran.

## Tasks

1. Read: [MSW 2: quick start (Vitest / Node)](https://mswjs.io/docs/quick-start) (15 min).
2. Read: [MSW: best practices](https://mswjs.io/docs/best-practices) (10 min). Note reset of handlers and keeping mocks close to the real contract.
3. Experiment in `frontend-labs/scratch-week-10-msw/` (25 min):
   - A tiny `getFlight(code)` that `fetch`es `/flights/:code`.
   - Default handler: 200 with one flight.
   - Test A: success.
   - Test B: `server.use` a 500 for that URL, assert the function surfaces failure.
   - Test C: no `use` override. Confirm it is 200 again. If C fails, isolation is broken.
   - Optional fourth test: a `book(id)` that returns 500; if you painted "booked" first, the painted state must return to free.
4. Write without looking: why not mock the hook; what `resetHandlers` is for; what rollback means.

## Know for sure

- Network mock versus hook mock
- MSW handlers
- Isolation (`listen` / `resetHandlers` / `close`)
- Loading, empty, error as separate cases
- Optimistic update and rollback

## Interview questions (attempt before feedback.md)

- **Q187:** Why mock at the network layer instead of mocking the query hook?
- **Q188:** How do you keep API integration tests isolated?

## Next

Open [mini-project.md](mini-project.md) in this folder.
