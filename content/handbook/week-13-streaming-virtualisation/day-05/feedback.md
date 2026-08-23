# Day 5 feedback

intended weekday: Friday

Attempt questions closed book first.

## Model answers

**Q253: How should onboarding determine that a user received real product value?**

Mental model: Pick a domain event that means the product did its job. Count that, persist that. Screen views, skips, and button presses are not value.

Example: FlowOps waits for `run.completed` on the first-run step. The deploy tutorial waited for the success stage, not Start.

Failure / tradeoff: Completing on Skip or on `run.started` makes the activation graph look healthy while nobody has a working workflow. Waiting for three successful runs is honest and too strict for a first session.

**Q254: Why can SSE stream on some Next hosts, yet this lab still uses Express?**

Mental model: Next.js 16.3 Route Handlers can return a `ReadableStream` (the Streaming guide shows this, including SSE). Some hosts keep that connection; others time out, buffer, or recycle the isolate. The FlowOps **runner** still needs a long-lived process: timers, heartbeat, bounded in-memory history, resume.

Example: Express `runRunner.ts` plus `GET /runs/:id/events`. The Next app remains the UI (React 19.2, Mantine 9). a thin authenticated Route Handler may proxy the stream; it is not the runner.

Failure / tradeoff: Putting the Map in a serverless handler "works" until the next request hits a cold instance and history is empty. That is a process problem, not proof that Next cannot stream.

**Q255: What changes when there are multiple backend instances?**

Mental model: Each process has its own memory. Resume, heartbeat, and the run loop live where the run was started. A second instance does not have that history.

Example: Two Express processes, no shared store: `GET /runs/:id/events` on instance B 404s or streams nothing after instance A took `POST /runs`.

Failure / tradeoff: Sticky sessions hide this until a deploy or a dropped sticky cookie. A shared log store (Redis, etc.) is the real fix and is out of scope this week. Document the limit.

## Planted review / incident notes

Fixture `handbook/fixtures/duplicate-events.json`:

- Symptom: after reconnect, the log looks as if `node.completed` (or the same node line) ran twice.
- Tape: `e1` `run.started` seq 1; `e2` `node.started` n1 seq 2; **the same `e2` again**; `e4` `node.completed` n1 seq 4.
- Duplicate: ignore the second `e2` by id. Do not append a second `node.started`.
- Gap: seq 3 is missing. Do not treat seq 4 as next. Surface the gap; resync or error.
- Prevention: tests replay this tape. Dedup before reduce. Sequence check after.

Your notes should name id `e2`, missing seq 3, and the two different reactions.

## Retro

- Built:
- Built without help:
- Still unclear:
- Bug / incident:
- Tomorrow's first ten minutes: re-read day-06 acceptance before adding features

## If you missed this day

Resume with this day folder. Do not skip ahead.
