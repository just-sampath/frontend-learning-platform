# Main project: today's slice

intended weekday: Tuesday

Project: IssueOps

## Add

Implement IssueOps request context, validation wrapper, not-found, and central error contract.

| File | Responsibility |
|---|---|
| `issueops-api/src/middleware/requestContext.ts` | request ID, start time, safe completion log |
| `issueops-api/src/middleware/validate.ts` | Zod parse for params/query/body and typed handoff strategy |
| `issueops-api/src/errors/ApiError.ts` | status, code, safe message, field details |
| `issueops-api/src/middleware/notFound.ts` | unknown route error |
| `issueops-api/src/middleware/errorHandler.ts` | four-argument central envelope and redaction |

## Done when

- [ ] Order is request context, parsers, routes, 404, error
- [ ] Malformed JSON reaches safe error
- [ ] Validation error maps fields
- [ ] Unexpected error has requestId and no stack

## Keep for later

- Auth
- Issue routes
- CORS

Do not pull a later requirement into today because the file is already open.
