# FlowOps: Milestone 3: resilient live workflow execution

## Product and user

FlowOps can now execute a published workflow against a deterministic simulator and display live progress and large logs.

Devika starts a run, watches step progress, survives a temporary disconnect, cancels when necessary, and inspects thousands of logs without freezing the browser.

## Problem this milestone solves

Streaming data arrives in chunks, may repeat or reconnect, can outpace rendering, and continues after route changes unless deliberately cancelled. The UI needs explicit run transitions and bounded resources.

## Exact runner scaffold

Week 11 created `flowops/api/` as an empty sibling. Initialise it now:

```bash
cd flowops/api
npm init -y
npm install express@5 zod@4
npm install -D typescript@7 tsx@4 vitest@4.1 supertest@7 @types/node@24 @types/express@5 @types/supertest@6
npx tsc --init
mkdir -p src/modules/runs
```

Set `"type": "module"`. Use the same `dev`, `typecheck`, `test`, `build`, and `start` scripts and NodeNext TypeScript settings introduced in IssueOps. The Express service is internal, so do not enable browser CORS. Next.js calls it with a server-only runner key. Commit the runner lockfile.

## Picture the finished result

The run page reads like an operations console. A compact summary at the top shows run status, overall progress, current step, and connection state. Actions such as cancel or retry sit next to the status they affect. The lower half is a log viewer with filters, follow mode, and a jump-to-latest action.

New events enter the log without replacing the page. If the connection drops, existing lines stay readable while the connection badge changes and the client retries according to the stated policy. A long run remains smooth because only visible log rows are mounted. When the user scrolls up, follow mode pauses instead of pulling the view back down.

```text
┌ Run #1842      Running  62%      Connection: live [Cancel] ┐
│ Current step: Request manager approval                      │
│ [████████████████░░░░░░░░]                                 │
├─────────────────────────────────────────────────────────────┤
│ Logs  [All levels ▾]  Follow: on          [Jump to latest]  │
│ 10:42:01  info   Run started                                │
│ 10:42:02  info   Approval request sent                       │
│ 10:42:05  warn   Waiting for response                        │
│                         visible window of a much larger log   │
└─────────────────────────────────────────────────────────────┘
```

Study the row behaviour in the [official TanStack virtualized rows example](https://tanstack.com/table/latest/docs/framework/react/examples/virtualized-rows) and the connection lifecycle in [MDN's server-sent events guide](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events). FlowOps needs both ideas in its own run screen.

## Inherited baseline

- [ ] FO-01 through FO-12 are complete
- [ ] A valid published workflow exists
- [ ] Run detail route is a placeholder
- [ ] Onboarding has editorPublished but remains incomplete

## Scope owned by this week

- [ ] FO-13 Add internal Express routes that start a deterministic simulated run and stream text/event-stream, then expose them through authenticated same-origin Next.js endpoints.
- [ ] FO-14 Define a domain event envelope with `id`, `runId`, `seq`, `type`, `timestamp`, and typed payload for run, node, log, progress, and terminal events. Keep heartbeat as an SSE comment outside the domain reducer.
- [ ] FO-15 Build a fetch-based SSE parser that handles partial chunks, non-success responses, AbortController cancellation, and terminal closure.
- [ ] FO-16 Reconnect with bounded exponential backoff and last accepted event ID; deduplicate events, ignore stale run IDs, and prevent progress regression.
- [ ] FO-17 Drive an explicit run-state reducer, define gap and out-of-order policy, bound retained logs, and stop all work after completed, failed, or cancelled.
- [ ] FO-18 Virtualise the log list after recording an unvirtualised baseline, preserve accessible semantics and search, and mark onboarding complete only after first completed event.

## Screens

- /runs/[runId]: status, progress, current step, connection state, actions, and virtualised logs
- Published workflow detail gains Start run action
- Onboarding status or banner reflects first successful run

## Domain objects

- RunEvent discriminated union
- RunState: idle, starting, connecting, running, reconnecting, completed, failed, cancelled
- ConnectionState and retry attempt
- lastEventId and nextSequence
- LogEntry with stable ID
- Retention and gap policy
- Activation event: run.completed

## Canonical event vocabulary

Every domain event uses the envelope `id`, `runId`, `seq`, `type`, `timestamp`, and `payload`. The canonical types are `run.started`, `node.started`, `node.completed`, `node.failed`, `log.appended`, `run.progress`, `run.completed`, `run.failed`, and `run.cancelled`. Node payloads carry `nodeId`; log payloads carry a stable `logId`, severity, message, and optional `nodeId`; progress carries completed, total, and percent. Terminal payloads carry safe summary or error information.

SSE `id:` carries the same event ID used for resumption. Heartbeats are comment frames such as `: heartbeat`; they never enter `RunEvent` or advance domain sequence. Sequence is monotonic per run. Event ID provides idempotence, while sequence exposes gaps and ordering errors.

## Required states and boundaries

- [ ] Starting
- [ ] Connected
- [ ] Heartbeat
- [ ] Progress
- [ ] Temporary disconnect
- [ ] Reconnect
- [ ] Duplicate event
- [ ] Out-of-order event
- [ ] Sequence gap
- [ ] Failed run
- [ ] Cancelled run
- [ ] Late event after cancel
- [ ] 50,000 logs
- [ ] Search in logs
- [ ] First successful activation

## File ownership

- `flowops/api/src/modules/runs/runRoutes.ts`: internal start, cancel, and stream routes protected by a server-only runner key
- `flowops/api/src/modules/runs/runStreamRoute.ts`: SSE simulator
- `flowops/web/app/api/runs/route.ts`: session-authorised start proxy and run ownership record
- `flowops/web/app/api/runs/[runId]/events/route.ts`: session and ownership check plus byte-stream proxy
- `flowops/web/src/features/runs/domain/runEvents.ts`: event schemas
- `flowops/web/src/features/runs/domain/runReducer.ts`: idempotent transitions
- `flowops/web/src/features/runs/client/parseSseStream.ts`: chunk parser
- `flowops/web/src/features/runs/client/useRunStream.ts`: connect/reconnect/cancel lifecycle
- `flowops/web/src/features/runs/components/RunStatus.tsx`: state presentation
- `flowops/web/src/features/runs/components/VirtualLogList.tsx`: bounded virtual list
- `flowops/web/src/features/runs/PERFORMANCE.md`: baseline

Before editing a file, say its responsibility aloud. Split a file when it owns unrelated reasons to change.

## Quality bar

- [ ] Correct SSE framing
- [ ] Chunk-safe parser
- [ ] No user error for intentional abort
- [ ] Bounded retries
- [ ] Idempotent reducer
- [ ] Terminal states final
- [ ] Bounded log memory
- [ ] Measured virtualisation
- [ ] Stable virtual keys
- [ ] Cleanup on route change
- [ ] Streaming host limits documented

## Acceptance

- [ ] A valid workflow starts a run and reaches a terminal state
- [ ] Malformed or non-success stream shows safe recovery
- [ ] Reconnect resumes without duplicate logs
- [ ] Stale or duplicate events do not regress state
- [ ] Cancel closes the request and late events are ignored
- [ ] Log retention remains bounded
- [ ] Virtualised DOM count remains bounded at 50,000 generated logs
- [ ] Keyboard and screen-reader list semantics remain usable
- [ ] First completed run completes onboarding exactly once

## Out of scope

- Real RPA execution
- WebSockets
- Kafka or queues
- Distributed ordering
- Infinite log retention
- Offline replay
- Database
- Multi-run dashboard

## Demonstration

1. Start a run
2. Show raw SSE frames
3. Force disconnect and reconnect
4. Inject duplicate and out-of-order events
5. Cancel and prove no later update
6. Load 50,000 logs and inspect DOM count
7. Search logs
8. Show onboarding activation on success

## Handoff

Week 14 freezes FlowOps feature scope and adds Storybook, monitoring, source maps, Web Vitals evidence, AI-assisted maintenance, incident drills, final release, and interview defence.

## Runtime and scale boundary

The runner stays in Express because this milestone needs a long-lived process for timers, heartbeats, bounded event history, cancellation, and resume. The browser uses same-origin Next.js endpoints. Those thin endpoints authorise the opaque demo session, check run ownership, and proxy the Express stream without buffering it. Express accepts only a server-to-server runner key. Next does not simulate runs or retain event history.

The web session store and runner are still one-process demonstrations. Restarting the API loses run history, and a second instance cannot resume a run started by the first. A production design would use durable run state, a shared event log, worker coordination, backpressure policy, and deployment-specific streaming tests. Record these limits instead of hiding them behind sticky sessions.
