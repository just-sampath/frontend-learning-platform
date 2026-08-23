# Main project: today's slice

intended weekday: Tuesday

Project: IssueOps

## Add

Run `npm install @reduxjs/toolkit@2 react-redux@9`. Configure the IssueOps store and implement only the approved client-state slices. RTK Query is already included in Redux Toolkit and enters the app on Thursday.

| File | Responsibility |
|---|---|
| `issueops/src/app/store.ts` | configureStore and reducer map |
| `issueops/src/app/hooks.ts` | typed dispatch and selector hooks |
| `issueops/src/features/issues/state/issueDraftSlice.ts` | draft changed, restored, and cleared events |
| `issueops/src/features/issues/state/recentIssuesSlice.ts` | bounded recent IDs |
| `issueops/src/features/issues/state/selectors.ts` | derived recent and draft selectors |

## Done when

- [ ] Store provider is at app root
- [ ] Actions read as domain events
- [ ] State is serialisable
- [ ] Tests start with a fresh store
- [ ] Remote issue arrays are absent from slices

## Keep for later

- RTK Query
- MSW
- Optimistic update

Do not pull a later requirement into today because the file is already open.
