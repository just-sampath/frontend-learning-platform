# Day 6 feedback

intended weekday: Saturday

Attempt the questions before reading the answers.

## Model answers

**Q076: Walk through a search input event to updated product results.**

Mental model: The input event fires on each key. A debounce waits for a pause. `main` writes `q` (and `page=1`) into the URL, aborts any in-flight catalogue request, asks `productsApi` (with a new `signal`), paints loading, then on success runs `productQueries` (search, category, sort, page) and hands the page of products to `productList`. If the list is empty, `requestState` empty: not error. If `fetch` failed, error and Retry.

Example: Typing `lamp` in Product Explorer. After ~400ms of silence the network panel shows one request (or none extra if you already have the JSON and only re-query). Cards update. A previous `desk` request is cancelled.

Failure / tradeoff: Doing the filter inside the input listener without debounce hammers work. Doing `fetch` inside `productCard` hides the race and duplicates requests.

**Q077: Explain the event loop using `fetch` and a timer.**

Mental model: JavaScript runs one call stack at a time. `fetch` hands work to the browser and returns a promise immediately. `setTimeout` queues a **task**. When the HTTP response is ready, the promise settles and your `then` / `await` continuation runs as a **microtask**, which the browser processes before the next task. `await` pauses that function only; clicks and timers still run.

Example: `loadProducts` awaits `fetch('/data/fallback-products.json')`. You also `setTimeout(..., 0)` to log `'tick'`. `'tick'` can appear before the cards if the file is slow. The await continuation never runs in the middle of another function's stack.

Failure / tradeoff: Believing `await` freezes the whole page. It does not: which is why a slow request can finish after a newer search already painted, unless you abort or ignore it.

**Q078: How would you prevent stale network results from reaching the UI?**

Mental model: When a newer request starts, the older one is invalid. Abort it. Ignore `AbortError`. Optionally keep a monotonically increasing request id and refuse to paint if the id no longer matches the current query.

Example: Product Explorer: new search → `controller.abort()` → new `AbortController` → `productsApi({ signal })`. Desk cannot paint after lamp.

Failure / tradeoff: Abort alone fails if you forget to pass `signal`. A generation number without abort still wastes the download but can protect the paint. Use both when you can.

## Milestone record

- Demonstrated journey:
- Requirement that took longest:
- Defect reproduced:
- Evidence used:
- Root cause:
- Regression check:
- Scope deliberately left out:
- Focused time:
