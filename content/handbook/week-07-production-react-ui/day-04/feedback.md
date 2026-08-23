# Day 4 feedback

intended weekday: Thursday

Attempt questions closed book first.

## Model answers

**Q130: Why does fetching in two sibling components without a cache hurt?**

Mental model: Each component owns its own effect and its own request state. There is no shared identity for "the issues list for these filters," so the browser fires the same HTTP twice. After a mutation, only the component that remembers to refetch updates. The two copies can disagree.

Example: IssueOps `IssueListPage` and `IssueListStats` both call `listIssues`. The Network tab shows two `GET /api/issues` for one URL. The book-search mini did the same with `BookList` and `BookCount`.

Failure / tradeoff: Lifting the array into a parent `useState` hides the duplicate call on that one screen and still fails when detail and list both need the issue. A hand-rolled `Map` becomes a third cache with no invalidation rules. Week 8 is the library that names keys and invalidation. Strict Mode double-invoke on **one** component is a different double-fetch: abort it; do not use it as an excuse to skip the sibling problem.

## Retro

- Built:
- Built without help:
- Still unclear:
- Bug / incident:
- Tomorrow's first ten minutes: open day-05 `learn.md` (Mantine). Read the PM request in main-integration **before** wrapping anything.

## If you missed this day

Resume with this day folder. Do not skip ahead.
