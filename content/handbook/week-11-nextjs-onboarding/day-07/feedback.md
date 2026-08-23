# Day 7 feedback

intended weekday: Sunday

Attempt all five weekly questions before reading these final two answers. Saturday's feedback contains the first three.

## Model answers

**Q219: Design a resumable onboarding data model.**

Mental model: Store a record keyed by user (here, the demo session), not a React `useState` tree. Include `status`, `currentStep`, `completedSteps`, answers (`workspaceName`, `goal`, `templateId`), and `updatedAt`. Status is a small union: `not_started` | `in_progress` | `skipped` | `completed`. Transitions are functions: next, back, skip, restart. `completed` is reserved for a later activation event. The URL may request a step; the record decides whether that step is allowed.

Example: FlowOps server-side onboarding record after template selection is `in_progress` (or still open) with `templateId: 'returns-intake'`. After Skip on welcome it is `skipped` with empty answers. After week 13 a successful run may set `completed`.

Failure / tradeoff: A boolean `done` cannot tell skip from activation. Storing the record in `"use cache"` shares it. Storing only in client memory fails refresh. Honouring the URL over the record skips guards.

**Q220: Why does FlowOps still have a separate Express process if Next can stream?**

Mental model: Streaming HTML (and even SSE from a Next route on some hosts) is a **transport** choice. The run **runner** is a **process** choice. It holds in-memory history, heartbeats, and resume cursors. A serverless Next instance that can freeze or multiply does not share that memory. Express (week 13) is the long-lived runner. Next remains the UI. Two instances of an in-memory runner still cannot share history: production would move that state to a store. The lab stays honest about that.

Example: Week 11 `flowops/api/README.md` waits. Week 13 adds `POST /runs` and `GET /runs/:id/events`. The App Router does not become the runner because it can stream.

Failure / tradeoff: "Next cannot SSE" is false and dies in interview. Collapsing the runner into a throwaway Server Action loses heartbeats when the process sleeps. Putting all run history in the browser is not a source of truth.

(Q216 to Q218 answers are in day-06 feedback.)

## Weekly retrospective

- What can I now build without a tutorial?
- Which concept can I explain with a project example and failure mode?
- Where did time exceed the plan?
- Was the cause knowledge, setup, debugging, scope, perfectionism, or fatigue?
- Which unfinished item blocks next week?
- What can move to Recovery or Optional?
- What is next week's first 20-minute action?
- Did I protect sleep and Sunday rest?

## Weekly score

- Learning gate, 0 to 10:
- Main-project gate, 0 to 10:
- Interview gate, 0 to 10:
- Debugging evidence, 0 to 10:
- Schedule sustainability, 0 to 10:

Use [recovery.md](../../00-orientation/recovery.md) if two weeks are Red or the same delay pattern appears three times.
