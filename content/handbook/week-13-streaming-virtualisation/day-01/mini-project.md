# Mini-project: Live Parcel Tracker

intended weekday: Monday

Time box: 60 to 75 minutes. Stop at pass criteria. Appearance can be plain.

## Scenario

A depot board shows one parcel moving from acceptance to the doorstep. Staff leave the tab open. The connection must not spin a timer after they close it.

Store it in `frontend-labs/week-13-parcel-tracker/`.

## Must work

- Express 5 (or Node `http`) endpoint that streams `text/event-stream`
- Stages, in order: accepted, at warehouse, in transit, out for delivery, delivered
- Each event has `id`, `event` (or a `type` inside `data`), timestamp, and a small JSON payload
- Heartbeat comments while the parcel is in flight
- Browser page with connecting, live, complete, and failed states
- One simulated server failure (a stage named `failed`, or the stream erroring) that the page reports
- Connection closes after delivered (or after the failure)

## Pass criteria

- [ ] Response `Content-Type` is `text/event-stream`.
- [ ] Every parcel event includes an id, a type, a timestamp, and typed data.
- [ ] Heartbeats do not appear as extra timeline rows.
- [ ] The page shows connecting, live, and complete (and failed, once).
- [ ] Closing the tab stops server timers. Prove it with a log line.
- [ ] After delivered, the stream ends. The page does not sit in "connecting" forever.

## Constraints

- One parcel per request is enough.
- No database.
- No React requirement. HTML plus a script tag is enough.

## Out of scope

- Maps
- Authentication
- Reconnection logic (day 3)
- FlowOps

## Next

Open [main-integration.md](main-integration.md).
