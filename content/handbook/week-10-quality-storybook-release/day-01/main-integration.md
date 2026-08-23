# Main project: today's slice

intended weekday: Monday

Project: IssueOps (phase 4 of 4)

## Add

1. Run `npm install -D vitest@4.1 @vitest/coverage-v8@4.1`. Add stable `test` and `test:coverage` scripts. Then extract, if needed, pure functions for: URL search-param parsing (status, priority, sort, page), status-transition rules, and HTTP error mapping. Extraction is not a new feature.
2. Add Vitest tests next to those modules. Cover empty params, unknown sort fields, page reset ideas you already encoded, illegal transitions, and 400 / 401 / 403 / 404 / 409 / 500 mapping.
3. Test every hand-written slice (session placeholder or toasts from week 8). Do not add a slice so that Redux "has tests".
4. If transition rules live in `api/`, test them there as well. Frontend and API must not disagree silently.

## Done when

- [ ] `npx vitest` (or the repo test script) runs the new files and they pass.
- [ ] One illegal transition is a named failing case if you break the table.
- [ ] Tests name behaviour, not function internals.
- [ ] No new screens, fields, or roles.

## Do not

- Mock RTK Query hooks.
- Snapshot the whole Redux store.
- Put filters into a slice so a unit test can read the store. Filters stay in the URL.
- Switch the store to TanStack Query.

## Next

Attempt Q181 to Q183 closed book, then open [feedback.md](feedback.md).
