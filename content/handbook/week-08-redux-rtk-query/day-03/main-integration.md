# Main project: today's slice

intended weekday: Wednesday

Project: IssueOps

## Add

Add IssueOps selectors, bounded recent-ID behaviour, and draft integration without creating duplicated server data.

| File | Responsibility |
|---|---|
| `issueops/src/features/issues/state/selectors.ts` | draft completeness and recent-ID selectors |
| `issueops/src/features/issues/components/IssueForm.tsx` | read initial draft and dispatch draft/clear events at deliberate points |
| `issueops/src/features/issues/routes/IssueDetailRoute.tsx` | dispatch viewed event by stable issue ID |
| `issueops/src/features/issues/state/*.test.ts` | reducer and selector behaviour |

## Done when

- [ ] Draft does not fight RHF after initialisation
- [ ] Recent list is bounded and unique
- [ ] Selectors are pure
- [ ] No issue entity object stored in recent slice

## Keep for later

- API slice
- MSW
- Cache

Do not pull a later requirement into today because the file is already open.
