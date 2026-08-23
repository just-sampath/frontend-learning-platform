# Main project: today's slice

intended weekday: Thursday

Project: IssueOps (phase 1 of 4)

## Add

1. Run `npm install -D msw@2`, then initialise its browser worker. Run `npx msw init public/ --save`. Create `src/mocks/browser.ts` with `setupWorker(...handlers)`. Start that worker from `src/main.tsx` **before** `render`, and only in development.
2. Seed ≥12 issues in `src/mocks/seed.ts`. Handlers in `src/mocks/handlers.ts`:
   - `GET /api/issues`: filter, sort, paginate from search params; return `{ items, total, page, pageSize }`
   - `GET /api/issues/:id`: 200 or 404
   - `POST /api/issues`: 201, or 409 when the title collides
   - `PATCH /api/issues/:id`: 200, 404, or 409
3. Thin `src/shared/api/http.ts`: `fetch`, JSON, throw a small `ApiError` on `!res.ok`. No cache.
4. `src/features/issues/api/issuesApi.ts`: `listIssues`, `getIssue`, `createIssue`, `updateIssue`. Functions only.
5. `IssueListPage` loads through `listIssues` in an effect (abort on cleanup).
6. `IssueListStats` is a **sibling** that also calls `listIssues` (or a count helper that hits the same GET). Two requests must appear in the Network tab on one list visit.
7. Detail, create, and edit pages load and save through `issuesApi`. After a successful create, navigate to detail or list. There is no global invalidation API: the next mount refetches.
8. Loading, empty, error, retry on list and detail. Map 409 onto the title field (replace yesterday's reserved-string hack).

## Done when

- [ ] List, detail, create, and edit work against MSW.
- [ ] Network tab shows two list GETs on `/api/issues` (page + stats).
- [ ] Empty filter results are an empty state.
- [ ] Unknown id is not-found, not a thrown render.
- [ ] Duplicate title returns a title field error.
- [ ] There is no query client, no Redux, no `Map` of responses.

## Do not

- Add TanStack Query or RTK Query.
- Fetch inside `IssueTable` *and* `IssueListStats` *and* the page (three copies). Two callers is the lesson; three is noise.
- Use route loaders to hide the effect.

## Next

Attempt Q130 closed book, then open [feedback.md](feedback.md).
