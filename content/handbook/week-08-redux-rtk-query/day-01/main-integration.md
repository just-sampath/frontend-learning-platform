# Main project: today's slice

intended weekday: Monday

Project: IssueOps

## Add

Write IssueOps state ownership decisions before store setup and identify the two justified client slices.

| File | Responsibility |
|---|---|
| `issueops/STATE_ARCHITECTURE.md` | value, owner, lifetime, source of truth, readers, writers, and why |
| `issueops/src/app/providers.tsx` | current providers and future store insertion point |
| `issueops/src/features/issues/state/issueDraftModel.ts` | draft shape and events without Redux code yet |

## Done when

- [ ] URL filters stay URL-owned
- [ ] RHF values stay form-owned
- [ ] Remote issues marked RTK Query-owned
- [ ] Only cross-route draft and recent IDs are approved for slices

## Keep for later

- Store
- Slices
- API
- MSW

Do not pull a later requirement into today because the file is already open.
