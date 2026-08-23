# Day 6 feedback

intended weekday: Saturday

Attempt the questions before reading the answers.

## Model answers

**Q256: Compare polling, long polling, SSE, and WebSockets using FlowOps needs.**

Mental model: FlowOps run updates are server-driven. The client writes rarely (start, cancel, retry). Pick the channel that matches that shape.

- Polling: GET every n seconds. Simple. Lags. Wastes work while idle.
- Long polling: GET holds until an event, then the client opens another. Fewer empty responses; still request/response.
- SSE: one HTTP stream, server to client. Heartbeat, ids, resume. Cancel stays a POST.
- WebSockets: duplex frames. Useful when both sides chatter. More moving parts (load balancers, idle policy, your own ping).

Example: `GET /runs/:id/events` as SSE, `POST /runs/:id/cancel` as a mutation.

Failure / tradeoff: WebSockets "because real-time" adds a second protocol without a second need. Polling a 10 000-line log every second will not keep up and will not stream.

**Q257: Design reconnection and resumption for a live execution log.**

Mental model: Remember last accepted seq and ids. On drop, wait with bounded backoff. Reopen with `after=seq` (or `Last-Event-ID`). Dedupe. If seq jumps, surface a gap and resync. Abort the old reader. If the run is terminal, stop.

Example: `useRunStream` plus the build-log mini-project.

Failure / tradeoff: Reconnect from zero is correct for a 12-event parcel and wrong for a long log. Infinite backoff-less retry can stampede the runner.

**Q258: Explain how FlowOps prevents duplicate or out-of-order state corruption.**

Mental model: Parse, then reduce. Seen ids make duplicates a no-op. Sequence must be last+1, or it is a replay of last, or it is a gap. Terminal status ignores lifecycle events that would reopen the run. Tests include the duplicate-events fixture.

Example: `e2` twice in `duplicate-events.json`; seq 4 does not silently follow seq 2.

Failure / tradeoff: Sorting events by timestamp "to be safe" hides a missing seq 3 and can reorder two logs from the same millisecond.

## Milestone record

- Demonstrated journey:
- Requirement that took longest:
- Defect reproduced:
- Evidence used:
- Root cause:
- Regression check:
- Scope deliberately left out:
- Focused time:
