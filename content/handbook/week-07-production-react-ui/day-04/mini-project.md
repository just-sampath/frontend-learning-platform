# Mini-project: Book search (visible double-fetch)

intended weekday: Thursday

Time box: 60 to 75 minutes. Stop at pass criteria. Appearance can be plain.

## Scenario

A librarian searches titles. The page shows a result list **and** a sibling "match count" panel. Both need the same search result. There is no cache.

Store in `frontend-labs/week-07-book-search/`.

Hand-roll `fetch` (or a `searchBooks` helper that uses `fetch`). A public API (Open Library) or MSW is allowed. A local JSON file served by Vite plus a delay is allowed.

## Picture the finished result

Place the search at the top and split the result area into a book list and a compact match-count panel. They should look like one product even though both make their own request. While searching, each panel reports its own loading state. The exercise is complete when DevTools makes the duplicate request obvious.

```text
┌ Book search ─────────────────────────────────────┐
│ Title [clean code                     ] [Search] │
├──────────────────────────────┬──────────────────┤
│ Results                      │ Match count      │
│ Clean Code                   │ Loading...       │
│ Robert C. Martin             │                  │
│ Clean Architecture          │ Later: 2 matches │
└──────────────────────────────┴──────────────────┘
Network: GET /books?q=clean   GET /books?q=clean
```

Use the [Material progress guidance](https://m3.material.io/components/progress-indicators/overview) to keep loading feedback near each pending region. Do not fix the duplicate fetch in this lab; it is the observation you need for the next lesson.

## Must work

- Search input. Debounce if you already know how (week 4); a Search button is acceptable.
- `BookList` fetches for `q` + `page`.
- Sibling `BookCount` (or a preview panel) fetches the **same** query independently.
- Loading, empty, error, retry on the list.
- Empty results are not rendered as an error.
- Network tab (or `console.count` in the helper) shows two overlapping requests for one search.
- Abort in-flight work when `q` or `page` changes.

## Pass criteria

- [ ] The double-fetch is **visible** and left in place. Do not "fix" it with a module-level cache, context, or lifting the array into the parent as a stealth store if that parent then hides the two calls. Two callers, two `fetch`es.
- [ ] Loading and error are distinct from empty.
- [ ] Retry after a forced failure (a toggle that makes the helper throw is enough).
- [ ] Notes file: one paragraph on what you saw, and that IssueOps will live with the same pain until week 8.

## Constraints

- No Redux. No TanStack Query. No RTK Query.
- No shared cache Map.

## Out of scope

- Purchasing books
- Infinite scroll

## Next

Open [main-integration.md](main-integration.md).
