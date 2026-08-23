# Main project: today's slice

intended weekday: Monday

Project: FlowOps (phase 3 of 4)

## Add

1. Initialise the existing `flowops/api/` placeholder with the Exact runner scaffold in [project.md](../project.md). Add Express 5 `app.ts` and `server.ts`; the deterministic runner owns timers, bounded event history, cancellation, and cleanup.
2. Add internal start, cancel, and SSE routes under `/internal/runs`. Require a server-only runner key on every internal route. Never expose that key to the browser.
3. In `flowops/web/app/api/runs/route.ts`, read the opaque demo-session cookie, require its server record, authorise the published workflow, call the internal Express start route, and record `runId -> sessionId` ownership.
4. In the same-origin events Route Handler, verify the current session owns the run, fetch the internal Express stream, and return its body without reading the whole stream into memory. Add the same ownership rule to cancel.
5. Express emits the canonical envelope from [project.md](../project.md): `id`, `runId`, `seq`, `type`, `timestamp`, and typed `payload`. Send heartbeat comments outside that event sequence and retain only a documented number of domain events for resume.
6. When a browser or proxy disconnects, remove that response listener. Do not cancel the run merely because a tab closed.

## Done when

- [ ] `npm run typecheck`, `npm test`, and `npm run build` pass; a Supertest case proves the health route works without listening and an internal run route rejects a missing runner key.
- [ ] A published workflow starts through the same-origin web endpoint.
- [ ] An invented session or another session's run ID receives 401/403/404 according to the documented policy.
- [ ] The browser never sees the runner key or the internal API origin.
- [ ] The events response is `text/event-stream`, heartbeats are visible, and the proxy does not buffer the full response.
- [ ] Closing the tab removes the listener while the run continues.
- [ ] README states that restarts wipe both demo sessions and in-memory runs.

## Do not

- Send the Next session cookie to Express or duplicate the Next session Map there.
- Put the stateful run loop in a Next Route Handler.
- Build virtualised logs or mark onboarding complete today.

## Next

Attempt Q241 to Q243 closed book, then open [feedback.md](feedback.md).
