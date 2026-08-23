# Day 3 feedback

intended weekday: Wednesday

Attempt questions closed book first.

## Model answers

**Q065: Does `fetch` reject for every HTTP error status?**

Mental model: No. `fetch` fulfils with a `Response` for 404, 500, and other statuses. It rejects on network failure (and abort). HTTP success is `response.ok` (status 200 to 299), which you check yourself.

Example: Fetching `/data/missing.json` in Product Explorer logs `ok: false` and `status: 404` inside `then` / after `await`, not as a thrown network error, until `productsApi.js` throws.

Failure / tradeoff: A `try/catch` around `await fetch` that never checks `ok` treats a 500 body as success and then fails later in `json()` or in your renderer.

**Q066: What is the difference between a rejected promise and a 500 response?**

Mental model: Rejection means the promise failed: no usable `Response`, or a later `json()` parse failed, or you threw. A 500 response is a fulfilled promise whose `Response.status` is 500. The server spoke; it said it failed.

Example: Offline DevTools → `fetch` rejects → weather **network-error**. A 500 from a real API → still a `Response` → you map it to error **after** reading `ok`.

Failure / tradeoff: Showing the raw `TypeError: Failed to fetch` to a merchandiser is not a product sentence. Log the technical detail; show "Could not load products".

**Q067: Why should loading, empty, and error be separate UI states?**

Mental model: They answer different questions. Loading: wait. Empty: you asked for something that has no rows (change the query). Error: the app could not get data (retry, or fix the URL). One "no cards" screen cannot tell the user which.

Example: Product Explorer with search `zzzz` is empty. Product Explorer with a broken JSON path is error plus Retry. A spinner that never ends is loading that was never cleared (`finally` missing).

Failure / tradeoff: Using `if (!items.length) showError()` trains people to retry a search that worked.

## Retro

- Built:
- Built without help:
- Still unclear:
- Bug / incident:
- Tomorrow's first ten minutes: open day-04 `learn.md` (debounce timestamps)

## If you missed this day

Resume with this day folder. Do not skip ahead.
