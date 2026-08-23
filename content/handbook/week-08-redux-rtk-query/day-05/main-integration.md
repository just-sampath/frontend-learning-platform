# Main project: today's slice

intended weekday: Friday

Project: IssueOps

## Add

Finish IssueOps cache invalidation, optimistic status mutation, failure tests, and IO-07 through IO-12.

| File | Responsibility |
|---|---|
| `issueops/src/features/issues/api/issueApi.ts` | ID-specific tags, create invalidation, optimistic status patch and rollback |
| `issueops/src/features/issues/components/IssueStatusControl.tsx` | pending, disabled/conflict policy, and failure message |
| `issueops/src/mocks/handlers.ts` | status success, conflict, forbidden, and 500 scenarios |
| `issueops/src/features/issues/components/IssueStatusControl.test.tsx` | optimistic success and rollback |
| `issueops/STATE_ARCHITECTURE.md` | final decisions and rejected alternatives |

## Done when

- [ ] List and detail remain coherent
- [ ] Failure rolls back
- [ ] Concurrent policy is explicit
- [ ] 401/403/409/500 differ visibly where useful
- [ ] Redux DevTools walkthrough is documented

## Keep for later

- Real API
- Auth
- Offline queue
- Streaming

Do not pull a later requirement into today because the file is already open.
