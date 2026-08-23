# Main project: today's slice

intended weekday: Tuesday

Project: FlowOps (phase 3 of 4)

## Add

1. Define `RunEvent` as a discriminated union. Include at least: `run.started`, `node.started`, `node.completed`, `node.failed`, `log.appended`, `run.progress`, `run.completed`, `run.failed`, `run.cancelled`. Each event needs `id`, `runId`, `seq`, `type`, `timestamp`, and a typed payload.
2. Parse unknown JSON with a schema (Zod 4 is fine) or a type guard. Reject or skip invalid frames **before** the reducer.
3. Write `runReducer` as a pure function. Derive run status, per-node status, progress, and an ordered log list.
4. Treat duplicate `id` as a no-op. After a terminal status, ignore events that would reopen the run.
5. Tests (Vitest) for three tapes: success, node failure then `run.failed`, and cancel. Replay, do not drive the UI.

## Done when

- [ ] `parseRunEvent` and `runReducer` are separate modules.
- [ ] Success, fail, and cancel sequences have tests.
- [ ] A duplicate id in a test does not duplicate a log row or a node completion.
- [ ] The run page (even if ugly) renders from reducer state, not from ad-hoc `setStatus` calls.

## Do not

- Fetch inside the reducer.
- Mark onboarding complete from `run.started`.
- Virtualise the log today.

## Next

Attempt Q244 to Q246 closed book, then open [feedback.md](feedback.md).
