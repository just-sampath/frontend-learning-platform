# Main project: today's slice

intended weekday: Thursday

Project: IssueOps

## Add

Replace the IssueOps plain fetch client with RTK Query for list, detail, create, status, assignment, and comments placeholder contracts. Keep and expand the existing MSW handlers.

| File | Responsibility |
|---|---|
| `issueops/src/features/issues/api/issueApi.ts` | single API slice, typed endpoints, tag declarations |
| `issueops/src/mocks/handlers.ts` | complete scenario handlers and stable seed data |
| `issueops/src/mocks/browser.ts` | development worker |
| `issueops/src/mocks/server.ts` | test server |
| `issueops/src/features/issues/routes/*.tsx` | generated hooks and visible states |

## Done when

- [ ] No route calls the plain `issuesApi` functions
- [ ] Queries are parameterised correctly
- [ ] MSW controls all named states
- [ ] Server data is only in RTK Query cache
- [ ] Existing URL and form ownership remains

## Keep for later

- Precise invalidation polish
- Optimistic update
- Express

Do not pull a later requirement into today because the file is already open.
