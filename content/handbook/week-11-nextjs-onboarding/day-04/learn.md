# Day 4: Loading, error, not-found, and streaming

intended weekday: Thursday

## Time

60 to 75 minutes. Stop when the timer ends.

## The idea

Slow data should not hide the shell. **Streaming HTML** sends the layout first, then fills holes as server work finishes. React **Suspense** is that hole: fallback UI in the static shell, content later.

`loading.tsx` is a file-convention Suspense boundary for a route segment. It should resemble the destination (header, rows, gap), not a full-app spinner that unmounts AppShell.

An **unexpected error** is a bug or outage. `error.tsx` is a Client Component that catches it for that segment and offers **retry** (Next 16.3 passes `retry`, not a homemade full reload). Keep the shell around it.

A **not-found** state is a known miss: this workflow id does not exist. Call `notFound()` and render `not-found.tsx`. That is a 404-shaped outcome, not a red crash.

Choose the **smallest honest boundary**. A failed recommendation strip should not unmount the entire FlowOps chrome. A failed workflow detail should not look like "the application has exploded" if the nav still works.

## Wrong model

"Loading means one spinner that covers the whole application until everything is ready."

That throws away the shell, the nav, and every chance to stream.

## Tasks

1. Read: [Next.js: error handling](https://nextjs.org/docs/app/getting-started/error-handling) (20 min). Note `notFound()`, `error.tsx`, and the `retry` function.
2. Re-read the streaming / Suspense section of [caching (Cache Components)](https://nextjs.org/docs/app/getting-started/caching) (10 min).
3. Experiment in `frontend-labs/week-11-next-scratch/` (25 min):
   - A route that `await`s a 2-second helper. Add `loading.tsx` with a layout-shaped skeleton. Confirm the parent nav is visible while you wait.
   - Throw new `Error('boom')` in one child segment with `error.tsx` that calls `retry`. Confirm the parent layout stays.
   - A dynamic route that calls `notFound()` for unknown ids. Confirm that UI is not the same as the boom page.
   - Temporarily put a spinner in the **root** layout instead. Note how much of the app vanishes. Remove it.
4. Write without looking: not-found vs error; what streaming buys the user; why a full-app spinner is the wrong default.

## Know for sure

- `loading.tsx` / Suspense fallback
- Streaming HTML
- `error.tsx` + `retry`
- `notFound()` + `not-found.tsx`
- Boundary size (segment, not the whole app)

## Interview questions (attempt before feedback.md)

- **Q212:** How is a not-found state different from an unexpected error?
- **Q213:** What user experience does streaming HTML enable?

## Next

Open [mini-project.md](mini-project.md) in this folder.
