# Main project: today's slice

intended weekday: Thursday

Project: Product Explorer (phase 2 of 3)

## Add

1. Before debounce: add labelled native controls to the Product Explorer page: search `input`, category `<select>` filled from `uniqueCategories`, sort `<select>`, previous/next page buttons. Visible focus. These did not exist in days 1 to 3; the merchandiser still had constants in `main.js`.
2. Create `src/utils/debounce.js` exporting a debounce function. Use it on the product search `input` event. When `fetch` rejects because you aborted, do this before painting error: `if (error.name === "AbortError") return;` Create a **new** `AbortController` for each load.
3. Create `src/state/urlState.js` that reads and writes: `q` (search), `category`, `sort`, `page`. Use `URLSearchParams`. Changing these must not reload the document.
4. On first paint, read the URL and apply those filters through `productQueries`.
5. When the user changes search, category, sort, or page, update the URL. `replaceState` for search-as-you-type is fine; `pushState` for category, sort, and page is better for Back.
6. Listen to `popstate` and re-run the query (and fetch if you still refetch each time).
7. Own an `AbortController` for the catalogue `fetch`. When a new load starts, abort the previous one. Pass `{ signal }` into `productsApi`. Ignore abort errors in the UI.
8. Keep request states from yesterday.

You may still fetch the whole JSON and filter on the client. Abort still matters: a slow first fetch must not paint after a later fetch, and a navigation away from a failed URL must not flash the old error late.

## Done when

- [ ] `?q=lamp&category=lighting&sort=price-asc&page=2` restores that view on load.
- [ ] Back and Forward move between category or page changes you pushed.
- [ ] Fast typing produces fewer `fetch` calls than keystrokes (if each search refetches) **or** fewer query runs than keystrokes (if you filter in memory after one fetch). Log one or the other.
- [ ] Aborting does not open the error painter.

## Do not

- Persist favourites yet (day 5).
- Reset page on filter change yet unless you already see why it is needed (day 5 requires it).
- Debounce with a loop and `Date.now` comments instead of `setTimeout`.

## Next

Attempt Q068 to Q071 closed book, then open [feedback.md](feedback.md).
