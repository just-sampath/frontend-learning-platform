# Day 4 feedback

intended weekday: Thursday

Attempt questions closed book first.

## Model answers

**Q212: How is a not-found state different from an unexpected error?**

Mental model: Not-found is an **expected** miss: the identifier is well-formed but there is no record. You choose a 404 UI and a recovery link. An unexpected error is a throw you did not model (bug, down database, unhandled rejection). That belongs in an error boundary with retry and a log. Mixing them teaches users that "missing workflow" is a crash.

Example: `/workflows/does-not-exist` calls `notFound()` and renders `not-found.tsx`. A thrown `Error` in `getWorkflows` renders `error.tsx` with Retry.

Failure / tradeoff: `throw new Error('not found')` from the page lands in `error.tsx`, looks like an outage, and may get reported to monitoring as a bug. `notFound()` is the honest signal.

**Q213: What user experience does streaming HTML enable?**

Mental model: The server sends the shell (nav, headings, Suspense fallbacks) before slow data is ready. The user can read chrome and maybe click away. When the payload arrives, React fills the hole. Loading files are the convention for that hole at route level.

Example: FlowOps AppShell and the workflows skeleton paint first; seeded rows stream in. A 2-second catalogue delay does not hide "Workflows" or the navbar.

Failure / tradeoff: One root spinner blocks streaming: nothing useful paints until the slowest child finishes. Huge boundaries have the same shape. Prefer a fallback that looks like the destination.

## Retro

- Built:
- Built without help:
- Still unclear:
- Bug / incident:
- Tomorrow's first ten minutes: read [complete-onboarding-on-skip.md](../../fixtures/complete-onboarding-on-skip.md) before any onboarding code

## If you missed this day

Resume with this day folder. Do not skip ahead.
