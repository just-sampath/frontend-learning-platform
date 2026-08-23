# Day 4: Debounce, abort, races, and the URL

intended weekday: Thursday

## Time

60 to 75 minutes. Stop when the timer ends.

## The idea

A search field fires `input` on every key. Hitting the network on every key is wasteful and starts **races**.

**Debounce** waits until the user pauses. Each new event **resets** a timer. The function runs once after silence. **Throttle** runs at most once per time window (often immediately, then ignores until the window ends). Search boxes want debounce. Scroll handlers often want throttle.

You must **see** this. In the experiment, log timestamps. Raw keys cluster. The debounced line appears later, once.

`await` does **not** mean "the UI shows the latest request". An older `fetch` can finish last and paint over a newer result. That is a **race**.

**`AbortController`** is a switch you pass into `fetch` as `signal`. Calling `abort()` rejects that fetch with an abort error (`DOMException` name `AbortError`). Start a new controller for the new search; abort the previous one. Do not show abort as a red network error.

**`URLSearchParams`** reads and writes the query string (`?q=desk&page=2`). Filters people share belong in the URL: search, category, sort, page. `history.pushState` or `replaceState` updates the URL without a full reload. Listen to `popstate` so Back works. `replaceState` is a good fit while the user is still typing; `pushState` is a good fit when they change category or page.

## Wrong model

"`await` means the UI always shows the latest request."

The old function is still waiting. When it wakes up, it will paint unless you abort it or ignore it.

## Tasks

1. Read: [MDN: AbortController](https://developer.mozilla.org/en-US/docs/Web/API/AbortController) (10 min).
2. Read: [MDN: URLSearchParams](https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams) (10 min).
3. Experiment (25 min). Use a locally served scratch page with an `<input id="q">` and a `<pre id="log">`:
   - On every `input`, append a line `HH:MM:SS.mmm raw: …` using `new Date().toISOString()` (the time portion is enough).
   - Write a `debounce(fn, wait)` that stores a timer id, `clearTimeout` on each call, `setTimeout` to run `fn` after `wait` (try 400ms). Log `debounced: …` with a timestamp. Type `desk` quickly. You should see four raw lines and **one** debounced line about 400ms after the last key.
   - Start two `fetch` calls to your JSON. Abort the first with `AbortController` before it finishes (DevTools → Slow 3G helps). Log whether the aborted one entered `catch`, and `error.name`. Confirm you did not treat that as a normal failure message on the page.
   - Set `?q=lamp` with `URLSearchParams` and `history.replaceState`. Reload. Read `q` back.
4. Write without looking: debounce versus throttle; how an old request can win; what `AbortController` does; which filters belong in the URL.

## Know for sure

- Debounce (reset the timer) versus throttle (cap the rate)
- Request races
- `AbortController` / `signal` / `AbortError`
- `URLSearchParams`
- `pushState` / `replaceState` / `popstate`

## Interview questions (attempt before feedback.md)

- **Q068:** What is the difference between debounce and throttle?
- **Q069:** How can an older request overwrite a newer result?
- **Q070:** Which application state belongs in the URL?
- **Q071:** What does `AbortController` do?

## Next

Open [mini-project.md](mini-project.md) in this folder.
