# Mini-project: HTTP Inspector Server

intended weekday: Monday

Time box: 75 minutes. The hard stop is 100 minutes. Meet the pass criteria before styling beyond readability.

## Scenario

Build a small Express service and browser client that displays method, path, selected headers, query, params, and parsed JSON body for safe test requests.

Keep it in a separate `frontend-labs/` folder. This is a complete small product, not a code snippet and not part of the main project.

## Must work

- Separate app.ts from server.ts
- Implement GET health, GET inspect/:id, and POST echo
- Use express.json before POST handler
- Return status and JSON consistently
- Trace requests in browser Network and server logs

## Boundary cases to trigger

- Invalid JSON
- Missing ID
- Unknown route
- Body over chosen limit

## Constraints

- Redact authorization and cookies
- No database
- No authentication

## Suggested files

- `http-inspector/server/src/app.ts`
- `http-inspector/server/src/server.ts`
- `http-inspector/client/index.html`
- `http-inspector/README.md`

## Do not build

- JWT
- Persistence
- Deployment

## Pass criteria

- [ ] Every item under Must work is visible in one demonstration.
- [ ] Every listed boundary case was deliberately triggered.
- [ ] The console, terminal, typecheck, or tests show no unexplained failure.
- [ ] You can name the file that owns each piece of data, behaviour, and presentation.
- [ ] You can change one requirement without copying a replacement solution.

## Next

Open [main-integration.md](main-integration.md).
