# Day 7 feedback

intended weekday: Sunday

Attempt all five weekly questions before reading these final two answers. Saturday's feedback contains the first three.

## Model answers

**Q259: Describe the measurements that justify virtualisation.**

Mental model: Measure the same list twice. Count DOM nodes in the scroller before windowing and after. Add one timing (Performance panel or `performance.now` around first paint of the list). Keep the method in the repo so a sceptic can repeat it.

Example: `flowops/docs/virtualisation-measurements.md` and the 10k audit log NOTES. 10 000 rows in data, tens of mounted rows, overscan named.

Failure / tradeoff: Copying "virtualisation makes lists fast" from a blog is not a measurement. If the after-count is still thousands, overscan or a broken spacer is the bug.

**Q260: How would the streaming design change across multiple backend instances?**

Mental model: In-memory history, timers, and the run loop are per process. Two instances cannot share that Map. Resume must hit the owner or a shared store.

Example: FlowOps Express runner on one Node process. A second replica answers `GET /runs/:id/events` without seq 1 to 4.

Changes: sticky routing to the owner (fragile), or a shared log (Redis, queue, database) plus one worker that runs the graph, or a lock so only one instance executes a given run. Heartbeat and cleanup stay with the owner. Next Route Handlers still do not fix the shared-memory problem.

Failure / tradeoff: "We already stream SSE from Next" does not place the Map. Serverless scale-out without a store replays empty history.

(Q256 to Q258 answers are in day-06 feedback.)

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
