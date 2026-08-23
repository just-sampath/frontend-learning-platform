# Mini-project: CORS Diagnostic Pair

intended weekday: Thursday

Time box: 75 minutes. The hard stop is 100 minutes. Meet the pass criteria before styling beyond readability.

## Scenario

Build a tiny frontend and Express API on different local origins that can reproduce and repair preflight and CORS failures.

Keep it in a separate `frontend-labs/` folder. This is a complete small product, not a code snippet and not part of the main project.

## Picture the finished result

Use two visibly separate panes: Request setup and Browser result. Buttons trigger a simple GET and an authorized JSON request that causes a preflight. A mode switch can apply the broken or repaired server configuration. The result explains only what the browser knows, while the Network panel provides the detailed OPTIONS evidence.

```text
┌ CORS diagnostic pair ──────────────────────────┐
│ API mode: (•) Broken  ( ) Repaired             │
│ [Send simple GET] [Send authorised JSON POST]  │
│                                                │
│ Browser result                                 │
│ Request blocked before JavaScript could read   │
│ the response. Inspect OPTIONS in Network.       │
│                                                │
│ Expected frontend origin: http://localhost:5173│
└────────────────────────────────────────────────┘
```

Use [MDN's CORS guide](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS) to interpret the preflight exchange. Do not hide the learning behind a permissive wildcard configuration.

## Must work

- Trigger one simple request and one preflighted authorised JSON request
- Inspect OPTIONS and response headers in Network
- Allow exactly one configured origin, methods, and headers
- Show friendly UI for CORS/network failure while noting the browser hides details
- Document five common CORS misconfigurations

## Boundary cases to trigger

- Origin not allowed
- Authorization omitted from allowed headers
- OPTIONS blocked
- Credentials combined with wildcard

## Constraints

- CORS is not auth
- No blanket wildcard repair
- No browser security disabling

## Suggested files

- `cors-pair/api/src/app.ts`
- `cors-pair/web/src/api.ts`
- `cors-pair/CORS_NOTES.md`

## Do not build

- Production proxy
- Cookies
- Deployment

## Pass criteria

- [ ] Every item under Must work is visible in one demonstration.
- [ ] Every listed boundary case was deliberately triggered.
- [ ] The console, terminal, typecheck, or tests show no unexplained failure.
- [ ] You can name the file that owns each piece of data, behaviour, and presentation.
- [ ] You can change one requirement without copying a replacement solution.

## Next

Open [main-integration.md](main-integration.md).
