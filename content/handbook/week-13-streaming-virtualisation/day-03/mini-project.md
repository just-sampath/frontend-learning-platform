# Mini-project: Reconnecting build log

intended weekday: Wednesday

Time box: 60 to 75 minutes. Stop at pass criteria. Appearance can be plain.

## Scenario

A CI log streams compile lines. The laptop sleeps. The page must resume without printing `compiling src/app.ts` twice. If line 3 never arrives, the page must say so.

Store it in `frontend-labs/week-13-build-log/`.

## Picture the finished result

Use a dark or light log panel with numbered lines, but keep controls and statuses readable. The header shows connection state, last accepted sequence, and reconnect attempt. Drop connection and Cancel are explicit controls. A missing sequence inserts a warning at the correct point rather than silently continuing as if the log were complete.

```text
┌ Build #481   Reconnecting · attempt 2   Last seq 7 ┐
│ [Drop connection] [Cancel]                         │
├─────────────────────────────────────────────────────┤
│ 001  preparing workspace                            │
│ 002  compiling src/app.ts                           │
│ !!!  missing sequence 003                           │
│ 004  compiling src/routes.ts                        │
│ 005  running tests                                  │
└─────────────────────────────────────────────────────┘
```

Use the reconnect and event ID behaviour in [MDN's server-sent events guide](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events) as the technical reference. Your bounded backoff and gap policy must remain visible and testable.

## Must work

- SSE (or a fetch-read of `text/event-stream`) of numbered build lines
- A control that **drops** the connection on purpose
- Reconnect with bounded delay (for example 500 ms, then 1 s, cap at a few seconds)
- Resume from last accepted sequence
- Ignore duplicate ids
- Report a missing sequence (inject one gap in the server, or skip a seq on purpose)
- A cancel control that aborts the listener (`AbortController` or `EventSource.close`)
- After the build completes, no further reconnect

## Pass criteria

- [ ] Retry delay is bounded. You can point at the cap in code.
- [ ] Reconnection does not duplicate accepted lines in the UI.
- [ ] A sequence gap shows an explicit message or resync, not a quiet skip.
- [ ] Cancel stops the client listener. Prove it (log or status text).
- [ ] Leaving the page (or a simulated navigation cleanup) aborts the connection.
- [ ] A completed stream stays complete. No reconnect loop.

## Constraints

- In-memory server. Express 5 is fine.
- TypeScript 7.0 if you use TS.
- Visible stream states: connecting, live, reconnecting, disconnected, complete.

## Out of scope

- Real compiler
- WebSockets
- FlowOps UI copy-paste

## Next

Open [main-integration.md](main-integration.md).
