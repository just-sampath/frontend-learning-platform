# Day 6 feedback

intended weekday: Saturday

Attempt the questions before reading the answers.

## Model answers

**Q136: Design the state ownership for a filterable issue list.**

Mental model: Filters and page belong in the URL. Issue rows are server data fetched in the page (this week) and cached by RTK Query later. The table is presentational. Dialogs are local. The form is a different screen and belongs to React Hook Form.

Example: IssueOps `issueListParams.ts` reads `q`, `status`, `priority`, `sort`, `page`. `IssueListPage` fetches. `IssueFilters` only writes search params.

Failure / tradeoff: Filters in `useState` break share and refresh. Filters in a Redux slice (week 8 anti-pattern) duplicate the URL. Fetching inside every row component multiplies the sibling-fetch problem.

**Q137: Explain what happens when an issue is created against MSW.**

Mental model: The user submits. React Hook Form runs the Zod schema. If valid, the page calls `createIssue`, which `fetch`es `POST /api/issues`. MSW's worker intercepts it, mutates the in-memory seed, returns 201 or 409. The page maps 409 onto `title` with `setError`. On 201 it navigates. The list will refetch when that page mounts: there is no cache to invalidate.

Example: Creating "VPN drop on train Wi‑Fi" succeeds and opens detail. Creating a title that already exists keeps the user on the form with a title error.

Failure / tradeoff: Full page reload resets MSW's module memory to the seed, so the new issue disappears. That is a lab limitation, not a product feature. A double-click without `isSubmitting` would POST twice.

**Q138: Compare local state, URL state, and form state before a cache library exists.**

Mental model: Local state dies on unmount and is for one widget. URL state survives refresh and is for the view. Form state is a draft with validation, dirty tracking, and submit: a library owns it so you do not rebuild that. Server data is a fourth category: this week it is *stored* in local request state after fetch, which is why two components refetch and why a cache library is next.

Example: Burger open = local. `?status=open` = URL. Create title = React Hook Form. `items` on the list page = server snapshot in that page's `useState`.

Failure / tradeoff: Using form state for filters fights `useSearchParams`. Using URL state for every keystroke of the title makes ugly history. Using local state for issues looks fine on one page and breaks as soon as detail and list disagree.

## Milestone record

- Demonstrated journey:
- Requirement that took longest:
- Defect reproduced:
- Evidence used:
- Root cause:
- Regression check:
- Scope deliberately left out:
- Focused time:
