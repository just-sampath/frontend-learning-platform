# Mini-project: API Error Recovery Dashboard

intended weekday: Friday

Time box: 75 minutes. The hard stop is 100 minutes. Meet the pass criteria before styling beyond readability.

## Scenario

Build a small React dashboard against an Express endpoint that deliberately returns validation, auth, forbidden, missing, conflict, server, timeout, and offline failures.

Keep it in a separate `frontend-labs/` folder. This is a complete small product, not a code snippet and not part of the main project.

## Picture the finished result

Build a grid of small failure scenarios with one Trigger button each. The resulting feedback appears at the correct scope: beneath a field, near an operation, across a route, or as a session-expired notice. The request ID is easy to copy. Retry appears only on failures where repeating the request is safe.

```text
┌ API recovery dashboard ───────────────────────────────┐
│ [Validation] [Unauthenticated] [Forbidden] [Missing] │
│ [Conflict]   [Server error]    [Timeout]   [Offline] │
│                                                      │
│ Current result: Server error                         │
│ We could not load the queue.                         │
│ Request ID req-91ad                    [Retry]        │
│                                                      │
│ Diagnostic note: response 500, route /queue          │
└──────────────────────────────────────────────────────┘
```

Study evidence order in [Sentry's Issue Details documentation](https://docs.sentry.io/product/issues/issue-details/). Keep developer diagnostics separate from the user-facing recovery message.

## Must work

- Use one typed error parser
- Present errors at field, operation, route, or session scope as appropriate
- Include retry only where safe
- Display request ID for support without leaking internals
- Write a diagnostic checklist for each failure class

## Boundary cases to trigger

- Invalid error body
- Timeout then success
- 401 during background request
- 500 with no JSON

## Constraints

- No raw stack in UI
- No retry loop
- No catch-all 'Something went wrong' for every case

## Suggested files

- `error-dashboard/web/src/apiError.ts`
- `error-dashboard/web/src/Dashboard.tsx`
- `error-dashboard/api/src/routes/scenarios.ts`
- `error-dashboard/DEBUGGING.md`

## Do not build

- Monitoring service
- Offline queue
- Refresh token

## Pass criteria

- [ ] Every item under Must work is visible in one demonstration.
- [ ] Every listed boundary case was deliberately triggered.
- [ ] The console, terminal, typecheck, or tests show no unexplained failure.
- [ ] You can name the file that owns each piece of data, behaviour, and presentation.
- [ ] You can change one requirement without copying a replacement solution.

## Next

Open [main-integration.md](main-integration.md).
