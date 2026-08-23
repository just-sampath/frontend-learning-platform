# Day 2 feedback

intended weekday: Tuesday

Attempt questions closed book first.

## Model answers

**Q124: Which UI state should be placed in the URL?**

Mental model: Put state in the URL when refresh, back, and share must reproduce the same view. That is usually list query state: search, filters, sort, page, and the selected resource id (as a route param).

Example: IssueOps `q`, `status`, `priority`, `sort`, and `page` are search params. `issueId` is a route param. Form drafts and dialog open flags stay out.

Failure / tradeoff: Putting a half-typed title in the URL makes ugly links and fights React Hook Form. Putting filters only in memory makes Slack links useless.

**Q125: What is the difference between a route parameter and a search parameter?**

Mental model: A route parameter is part of the path and identifies a resource (`/issues/iss-101`). A search parameter is the query string and describes a view over a collection (`?status=open&page=2`).

Example: `useParams().issueId` on the detail page. `useSearchParams().get('status')` on the list page.

Failure / tradeoff: Encoding filters as `/issues/open/high/2` explodes the route table. Encoding the issue id as `?id=` hides that detail is a different screen.

**Q126: What can go wrong when component state duplicates URL state?**

Mental model: Two sources of truth drift. The input shows `open` while the URL still says `done`. Refresh then "undoes" a filter the user thinks they applied.

Example: `IssueFilters` with `useState` for status *and* `setSearchParams`: one updates, the other lags.

Failure / tradeoff: Derived local state "for convenience" needs a syncing effect. That effect is a bug factory. Read the URL; write the URL; derive the rest.

## Retro

- Built:
- Built without help:
- Still unclear:
- Bug / incident:
- Tomorrow's first ten minutes: open day-03 `learn.md` (React Hook Form and Zod)

## If you missed this day

Resume with this day folder. Do not skip ahead.
