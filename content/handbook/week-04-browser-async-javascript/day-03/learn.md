# Day 3: Promises, fetch, and request states

intended weekday: Wednesday

## Time

60 to 75 minutes. Stop when the timer ends.

## The idea

A **promise** is an object for a value that is not ready yet. It is pending, then **fulfilled** (success) or **rejected** (failure). `async`/`await` pauses **that function** until the promise settles. The rest of the page still runs.

`fetch(url)` returns a promise that **fulfils with a `Response` for an HTTP error**. A 404 or 500 is still a response. `response.ok` is false when the status is not in the 200 to 299 range. You must check it. The promise **rejects** when the network fails (offline, DNS, refused connection).

`response.json()` is a second promise. It rejects if the body is not JSON.

`try` / `catch` / `finally`: `catch` handles rejection and any `throw` you add when `!response.ok`. `finally` runs either way: a place to clear a "loading" flag so the UI cannot stick.

Three UI states are not one boolean:

- **Loading**: we have asked, we do not have an answer yet.
- **Empty**: we have an answer, and there is nothing to show.
- **Error**: we do not have a usable answer. Offer Retry.

Unknown city (the file loaded, no row matched) and a dead network need different sentences. A 404 on the JSON file is an error: the catalogue itself did not load.

## Wrong model

"`await fetch` throws if the server returns 404, so `try/catch` is enough."

Catch does not see a 404 unless **you** throw after reading `response.ok`.

## Tasks

1. Read: [MDN: using Fetch](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch) (15 min).
2. Read: [MDN: how to use promises](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Async_JS/Promises) (15 min), including the `async`/`await` section.
3. Experiment in a locally served scratch folder (20 min). Put the JSON at `data/hello.json` (`{ "ok": true }`) and request `/data/hello.json`. Start the static server from the project root so the browser receives it over HTTP.
   - `const res = await fetch('/data/hello.json'); console.log(res.status, res.ok);` then `await res.json()`.
   - Fetch a path that does not exist (`/missing.json`). Log `status`, `ok`, and whether you entered `catch`. You should **not** enter `catch` until you `throw` yourself.
   - Fetch `https://this-host-does-not-exist.invalid/` (or tick Offline in DevTools Network). That one should reject and enter `catch`.
   - Wrap both in `try/catch/finally` and log `"finally"` in each case. Confirm `finally` always runs.
4. Write without looking: when `fetch` rejects; what `response.ok` means; why empty and error are different screens.

## Know for sure

- Promise pending / fulfilled / rejected
- `async`/`await` pauses one function, not the browser
- `fetch` does not reject on 404 or 500
- `try` / `catch` / `finally`
- Loading, empty, error as separate states

## Interview questions (attempt before feedback.md)

- **Q065:** Does `fetch` reject for every HTTP error status?
- **Q066:** What is the difference between a rejected promise and a 500 response?
- **Q067:** Why should loading, empty, and error be separate UI states?

## Next

Open [mini-project.md](mini-project.md) in this folder.
