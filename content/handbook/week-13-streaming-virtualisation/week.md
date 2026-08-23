# Week 13: SSE Streaming, Reconnection, Ordered State, Cancellation, and Virtualisation

Main project: **FlowOps**

Milestone: **Milestone 3: resilient live workflow execution**

## Outcome

Add the second bridge feature as a sequence of transport and state problems: SSE frames, fetch streaming, event envelopes, reconnect, idempotency, ordering, bounded retention, cancellation, and measured list virtualisation.

## Prerequisites

- [ ] FlowOps can publish a valid workflow
- [ ] Can write typed reducers and route handlers
- [ ] Can diagnose network requests and profile rendering

## Tools used

- Express 5 streaming routes
- SSE over fetch streaming
- ReadableStream
- AbortController
- typed reducer
- TanStack React Virtual only for list virtualisation

## Not used this week

- TanStack Query
- WebSocket collaboration
- message broker
- real automation workers
- database

## Daily map

| Day | Learning | Mini-project | Main-project slice |
|---|---|---|---|
| Day 1, Monday | SSE, event-stream format, heartbeat, cleanup | Live Parcel Tracker | Initialise the existing `flowops/api/` placeholder with the Exact runner scaffold in project.md. Add Express 5 `app.ts` and `server.ts`; the deterministic runner owns timers, bounded event history, cancellation, and cleanup. |
| Day 2, Tuesday | Discriminated events, reducer, idempotence | Match event reducer | Define `RunEvent` as a discriminated union. Include at least: `run.started`, `node.started`, `node.completed`, `node.failed`, `log.appended`, `run.progress`, `run.completed`, `run.failed`, `run.cancelled`. Each event needs `id`, `runId`, `seq`, `type`, `timestamp`, and a typed payload. |
| Day 3, Wednesday | Resume, backoff, gaps, AbortController | Reconnecting build log | A stream controller or hook (`useRunStream`) that tracks `lastAcceptedSeq` and a `Set` of accepted ids. |
| Day 4, Thursday | Virtualisation, overscan, follow mode | 10k audit log | In `flowops/web`, run `npm install @tanstack/react-virtual@3`. Build `VirtualLogList` with that package. Data lives outside row components. Rows read a log line by index. |
| Day 5, Friday | First-run onboarding and the duplicate-events incident | Deployment onboarding simulator | Onboarding step "Run your first workflow": start the workflow selected in earlier steps (template / published graph from week 12). If onboarding was skipped, start a seeded published workflow. Skip still does not complete onboarding. |
| Day 6, Saturday | Milestone integration and demonstration | No separate mini-project | Complete the weekly milestone |
| Day 7, Sunday | Retrieval, retrospective, and planning | No mini-project | No feature work |

## Time

- Monday to Friday: 4 to 6 focused hours
- Saturday: 8 to 10 focused hours on the main milestone
- Sunday: 60 to 90 minutes, then stop

## Weekly gate

The five weekly questions are Q256 to Q260. Attempt them on Sunday after demonstrating the milestone. The practical gate is Saturday's milestone, not a second Sunday project.

Read [project.md](project.md), then open only today's folder.
