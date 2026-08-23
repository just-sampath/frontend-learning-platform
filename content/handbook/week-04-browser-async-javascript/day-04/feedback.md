# Day 4 feedback

intended weekday: Thursday

Attempt questions closed book first.

## Model answers

**Q068: What is the difference between debounce and throttle?**

Mental model: Debounce resets a timer on every event and runs once after a pause. Throttle runs at most once per window (leading, trailing, or both). Debounce waits for silence. Throttle caps a noisy stream.

Example: Product Explorer search logs one `debounced:` line ~400ms after the last character of `desk`. A throttle(400) would have fired on `d` and ignored `e`,`s`,`k` until the window ended.

Failure / tradeoff: Debounce that is too long feels broken. Throttle on a search box sends a half-typed query (`d`) to the network and then waits.

**Q069: How can an older request overwrite a newer result?**

Mental model: Two `fetch` promises can be in flight. Completion order is not start order. The function that awaited the first request still has a line that paints the list. If it runs last, the UI shows the first query.

Example: Type `desk`, then `lamp`, on Slow 3G. Two requests overlap. Without abort (or a generation number), desk cards can appear after lamp cards.

Failure / tradeoff: Disabling the input until load finishes avoids the race and makes the field feel stuck. Abort (or ignore stale) keeps the field live.

**Q070: Which application state belongs in the URL?**

Mental model: Anything you would share, bookmark, or want Back to restore: search text, category, sort, page, selected product id. Not: in-flight controllers, hover, "is the dropdown open", or secret tokens.

Example: Product Explorer `?q=lamp&category=lighting&sort=price-asc&page=2`. Sending that link to a colleague opens the same catalogue slice.

Failure / tradeoff: Putting favourite ids only in the URL makes a long, personal link and loses them when someone shares a filtered view. Putting filters only in memory makes refresh a reset.

**Q071: What does `AbortController` do?**

Mental model: You create a controller, pass `controller.signal` into `fetch`, and call `controller.abort()` when that request should stop. The aborted fetch rejects with `AbortError`. You start a fresh controller for the next request.

Example: Each Product Explorer load aborts the previous catalogue `fetch`. The error painter stays closed.

Failure / tradeoff: Reusing one aborted controller for the next fetch fails (the signal is already aborted). Create a new one. Treat `AbortError` as "never mind", not as "show Retry".

## Retro

- Built:
- Built without help:
- Still unclear:
- Bug / incident:
- Tomorrow's first ten minutes: open day-05 `learn.md` (storage versus URL)

## If you missed this day

Resume with this day folder. Do not skip ahead.
