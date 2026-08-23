# Main project: today's slice

intended weekday: Friday

Project: IssueOps

## Add

Finish IssueOps issue endpoints, replace core development mocks with Express, keep MSW in tests, and complete IO-13 through IO-18.

| File | Responsibility |
|---|---|
| `issueops-api/src/routes/issueRoutes.ts` | list, detail, create, status, assignment, and comment operations |
| `issueops-api/src/schemas/issueSchemas.ts` | params, queries, and bodies matching client |
| `issueops-api/src/domain/issueStore.ts` | validated in-memory transitions and conflicts |
| `issueops/src/features/issues/api/issueApi.ts` | contract alignment and tags unchanged where possible |
| `issueops/src/mocks/handlers.ts` | test handlers aligned to real envelope |
| `issueops/API_CONTRACT.md` | request/response/error examples and trace checklist |

## Done when

- [ ] Core local flows hit Express
- [ ] MSW tests use identical shapes
- [ ] All named errors map correctly
- [ ] Request ID is visible for unexpected failure
- [ ] Client and API typecheck/test/build commands pass

## Keep for later

- Database
- API production hosting
- Monitoring
- CI

Do not pull a later requirement into today because the file is already open.
