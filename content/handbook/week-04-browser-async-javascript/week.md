# Week 4: Browser APIs, HTTP, Async JavaScript, and Durable UI State

Main project: **Product Explorer**

Milestone: **Milestone 2: asynchronous catalogue and browser-owned state**

## Outcome

Add network loading, explicit async states, debounce, cancellation, URL-backed filters, and safe local favourites to the Week 3 architecture.

## Prerequisites

- [ ] Product Explorer Milestone 1 passes
- [ ] Can write pure functions and modules
- [ ] Can trace DOM event to render

## Tools used

- JavaScript modules
- Fetch API
- AbortController
- URLSearchParams
- localStorage
- browser DevTools

## Not used this week

- TypeScript
- React
- query libraries
- deployment

## Daily map

| Day | Learning | Mini-project | Main-project slice |
|---|---|---|---|
| Day 1, Monday | The DOM, text, and data attributes | Movie watchlist rows | Confirm Product Explorer runs under a local static server with `src/main.js` as a module. If week 3 used a `<pre>` dump, leave the query functions in place; you will replace the dump. |
| Day 2, Tuesday | Events, bubbling, and delegation | Watchlist with one delegated handler | On each product card, add a favourite **button** with `data-action="favourite"` (the card already has `data-product-id`). Visible text or `aria-label` must say favourite / unfavourite, not colour alone. |
| Day 3, Wednesday | Promises, fetch, and request states | Weather search (local mock) | Copy the Week 3 fixture products into `data/fallback-products.json`. Confirm the served URL returns JSON. |
| Day 4, Thursday | Debounce, abort, races, and the URL | City compare that cancels in-flight search | Before debounce: add labelled native controls to the Product Explorer page: search `input`, category `<select>` filled from `uniqueCategories`, sort `<select>`, previous/next page buttons. Visible focus. These did not exist in days 1 to 3; the merchandiser still had constants in `main.js`. |
| Day 5, Friday | Storage, URL versus memory, and a stale paint | Persist favourite cities | Create `src/state/favouritesStorage.js`. Save an envelope such as `{ version: 1, productIds: [...] }` under one named key. The module owns the key, version, parsing, shape checks, load, save, and recovery. |
| Day 6, Saturday | Milestone integration and demonstration | No separate mini-project | Complete the weekly milestone |
| Day 7, Sunday | Retrieval, retrospective, and planning | No mini-project | No feature work |

## Time

- Monday to Friday: 4 to 6 focused hours
- Saturday: 8 to 10 focused hours on the main milestone
- Sunday: 60 to 90 minutes, then stop

## Weekly gate

The five weekly questions are Q076 to Q080. Attempt them on Sunday after demonstrating the milestone. The practical gate is Saturday's milestone, not a second Sunday project.

Read [project.md](project.md), then open only today's folder.
