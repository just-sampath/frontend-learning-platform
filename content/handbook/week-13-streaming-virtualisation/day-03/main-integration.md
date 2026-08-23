# Main project: today's slice

intended weekday: Wednesday

Project: FlowOps (phase 3 of 4)

## Add

1. A stream controller or hook (`useRunStream`) that tracks `lastAcceptedSeq` and a `Set` of accepted ids.
2. Open the same-origin `GET /api/runs/:id/events?after=<seq>` (or `Last-Event-ID`). Server replays bounded history after the cursor, then live events.
3. Deduplicate by event id before `runReducer`.
4. If `seq` is not `last + 1` and not a replay of the last accepted event, set a gap status. Do not apply the future event as if nothing is missing.
5. Bounded backoff while the run is non-terminal. Stop reconnecting on `run.completed`, `run.failed`, and `run.cancelled`.
6. Abort the listener on route change. A separate **Cancel run** button POSTs to the runner.
7. `StreamBanner` shows connecting, reconnecting, disconnected, cancelled (listener), live, and complete. Use a Mantine 9 `Alert` or `Badge` as it is. Do not wrap every Mantine component.

## Done when

- [ ] Refresh or a forced drop resumes without duplicate log lines.
- [ ] A gap is visible in the UI.
- [ ] Terminal runs do not reconnect.
- [ ] Cancel run emits `run.cancelled` and the client stops.
- [ ] Closing the tab does not, by itself, mark the run cancelled on the server.

## Do not

- Spin a new Express instance per reconnect as a "fix" for duplicates.
- Complete onboarding on reconnect.

## Next

Attempt Q247 to Q249 closed book, then open [feedback.md](feedback.md).
