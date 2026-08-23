# Main project: today's slice

intended weekday: Monday

Project: IssueOps

## Add

Run the Exact API scaffold in [project.md](../project.md), then create the IssueOps API process, health endpoint, router boundary, and in-memory seed stores. Add `src/app.test.ts` with Supertest against the imported app and prove `GET /health` returns 200 without opening a port. Make `npm run typecheck`, `npm test`, and `npm run build` pass.

| File | Responsibility |
|---|---|
| `issueops-api/src/app.ts` | Express app, JSON parser, request router, and placeholder terminal middleware |
| `issueops-api/src/server.ts` | port, listen, shutdown, and startup errors |
| `issueops-api/src/routes/index.ts` | /api/v1 composition and /health |
| `issueops-api/src/domain/seed.ts` | users and issues seed records |
| `issueops-api/src/domain/issueStore.ts` | in-memory list/get/create/update methods |

## Done when

- [ ] App imports without listening
- [ ] Health returns version and status
- [ ] JSON body limit is explicit
- [ ] Unknown API route reaches placeholder 404
- [ ] Restart reset is documented

## Keep for later

- Validation
- JWT
- CORS
- Frontend switch

Do not pull a later requirement into today because the file is already open.
