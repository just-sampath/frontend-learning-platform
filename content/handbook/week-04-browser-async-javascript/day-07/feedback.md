# Day 7 feedback

intended weekday: Sunday

Attempt all five weekly questions before reading these final two answers. Saturday's feedback contains the first three.

## Model answers

**Q079: Compare local storage, URL state, and in-memory state.**

Mental model: URL is shareable view (search, category, sort, page). Memory is this tab's ephemeral work (`AbortController`, loading). `localStorage` is small personal data on this origin (favourite ids). Refresh keeps URL and storage. Refresh drops memory. A colleague's link should not require your storage.

Example: Product Explorer puts `q` in the URL, favourite ids in `localStorage`, and the current `AbortController` in a variable in `main.js`.

Failure / tradeoff: Filters only in memory make refresh a reset. Favourites only in the URL make an unreadable link and mix personal data with the catalogue query. Secrets in `localStorage` are readable by any script on the origin: not for sessions.

**Q080: How would you divide a vanilla JavaScript application into modules?**

Mental model: Split by what changes together. API modules change with the server contract. Query modules change with filter rules. UI modules change with markup. URL helpers change with the query-string shape. `main` coordinates. Renderers do not fetch. The API does not touch the DOM.

Example: Product Explorer: `productsApi.js`, `productQueries.js`, `productCard.js` / `productList.js` / `requestState.js`, `urlState.js`, `debounce.js`, `main.js`.

Failure / tradeoff: One `main.js` that fetches, filters, and builds HTML strings works at 40 lines and hides races at 400. Extract when you have a boundary (test the queries; swap the JSON URL), not because a tutorial used the folder name `helpers`.

(Q076 to Q078 answers are in [day-06/feedback.md](../day-06/feedback.md).)

## Weekly retrospective

- What can I now build without a tutorial?
- Which concept can I explain with a project example and failure mode?
- Where did time exceed the plan?
- Was the cause knowledge, setup, debugging, scope, perfectionism, or fatigue?
- Which unfinished item blocks next week?
- What can move to Recovery or Optional?
- What is next week's first 20-minute action?
- Did I protect sleep and Sunday rest?

## Weekly score

- Learning gate, 0 to 10:
- Main-project gate, 0 to 10:
- Interview gate, 0 to 10:
- Debugging evidence, 0 to 10:
- Schedule sustainability, 0 to 10:

Use [recovery.md](../../00-orientation/recovery.md) if two weeks are Red or the same delay pattern appears three times.
