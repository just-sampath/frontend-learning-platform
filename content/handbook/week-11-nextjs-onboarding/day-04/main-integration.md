# Main project: today's slice

intended weekday: Thursday

Project: FlowOps (phase 1 of 4)

## Add

1. `app/(shell)/workflows/loading.tsx`: skeleton that matches the list (title + a few rows). The AppShell must remain visible.
2. `app/(shell)/workflows/error.tsx`: Client Component, message, **Retry** using the `retry` prop. Do not `window.location.reload()` as the only recovery.
3. To prove the error boundary, add a query such as `?fail=1` on the list that throws **once** when present, or a hidden "simulate failure" path you document in README. Remove the foot-gun before Saturday if it fires during a normal demo; keep a way to show retry.
4. `app/(shell)/workflows/[workflowId]/not-found.tsx`. Call `notFound()` when the id is missing from the seed list.
5. Optional: a smaller Suspense around a "summary" strip on `/workflows` if you have one, so the table can stream separately.
6. Runs and onboarding still have usable headings while other routes load. No root-layout spinner.

## Done when

- [ ] Slowing `getWorkflows` (temporary delay) shows the list skeleton inside the shell, not a blank window.
- [ ] `/workflows/does-not-exist` is not-found copy with a link back to the list.
- [ ] Route error shows retry and leaves the nav in place.
- [ ] There is no full-app spinner in `app/layout.tsx`.

## Do not

- Catch everything in `global-error.tsx` instead of the segment.
- Draw a canvas "while we wait".
- Mark onboarding complete.

## Next

Attempt Q212 to Q213 closed book, then open [feedback.md](feedback.md).
