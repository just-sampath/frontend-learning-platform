# Day 3 feedback

intended weekday: Wednesday

Attempt questions closed book first.

## Model answers

**Q187: Why mock at the network layer instead of mocking the query hook?**

Mental model: The hook is part of the product. Mocking `useGetIssuesQuery` skips URL params, Authorization headers, status-code mapping, and cache tags. MSW lets the real client run and still controls the server.

Example: Issue list test hits `GET /issues?status=open`. MSW returns `[]`. You learn whether the page sent the filter and rendered empty.

Failure / tradeoff: Network mocks are slower than a stubbed hook and need isolation. Stub the hook only when the component is a pure display that already receives data as props.

**Q188: How do you keep API integration tests isolated?**

Mental model: Each test owns the server picture. `listen` once, `resetHandlers` after each test, `close` at the end. Per-test `server.use` must not leak. RTK cache and any in-memory seed must start known.

Example: The 500-list test uses `server.use` for `GET /issues`. After `resetHandlers`, the 404-detail test sees the default detail handler, not the 500.

Failure / tradeoff: A shared `let issues = seed` that create/edit mutate will fail depending on order. Copy data per test, or reset the repository.

## Retro

- Built:
- Built without help:
- Still unclear:
- Bug / incident:
- Tomorrow's first ten minutes: open day-04 `learn.md` (Playwright locators, no sleep)

## If you missed this day

Resume with this day folder. Do not skip ahead.
