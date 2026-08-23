# Main project: today's slice

intended weekday: Tuesday

Project: IssueOps (phase 1 of 4)

## Add

1. Install the pinned routing major with `npm install react-router@8`. React Router 8 requires Node 22.22 or newer and React 19.2.7 or newer; the project scaffold already meets that floor. Wrap the tree with `BrowserRouter` in `src/main.tsx` or `src/app/providers.tsx`.
2. Put the route table in `src/app/router.tsx`:
   - `/` redirect or index → `/issues`
   - `/issues` list
   - `/issues/new` create (before `:issueId`)
   - `/issues/:issueId` detail
   - `/issues/:issueId/edit` edit
   - `*` → `NotFoundPage`
3. Write `src/features/issues/issueListParams.ts`: parse and serialise `q`, `status`, `priority`, `sort`, `page`. Defaults for missing or invalid values. Allowed sort values only.
4. Build `IssueFilters` so every change writes the URL. Do not store a parallel filter object in `useState`.
5. Reset `page` to `1` when `q`, `status`, or `priority` changes.
6. List page may render the parsed filters as text and an empty table heading. Fetch arrives on day 4.
7. Detail page reads `issueId`. If you have no data yet, still handle a reserved fake id (for example `missing`) as not-found UI.

## Done when

- [ ] `/issues?status=open&page=2` survives refresh.
- [ ] `/issues/new` does not match as an id.
- [ ] Unknown paths render `NotFoundPage`.
- [ ] Changing a filter sets `page=1` (or drops `page` when it is 1).

## Do not

- Fetch issues yet.
- Use React Router loaders for issue data.
- Duplicate filter state in the page and the URL.

## Next

Attempt Q124 to Q126 closed book, then open [feedback.md](feedback.md).
