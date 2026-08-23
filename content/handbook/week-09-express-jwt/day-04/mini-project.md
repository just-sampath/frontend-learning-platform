# Mini-project: CORS Diagnostic Pair

intended weekday: Thursday

Time box: 75 minutes. The hard stop is 100 minutes. Meet the pass criteria before styling beyond readability.

## Scenario

Build a tiny frontend and Express API on different local origins that can reproduce and repair preflight and CORS failures.

Keep it in a separate `frontend-labs/` folder. This is a complete small product, not a code snippet and not part of the main project.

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
