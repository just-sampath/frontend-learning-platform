# Day 2 feedback

intended weekday: Tuesday

Attempt questions closed book first.

## Model answers

**Q244: Why is a reducer a useful model for streaming events?**

Mental model: A stream is a list of facts. A reducer folds facts into one snapshot. You can replay the list in a test, after a refresh, or after reconnect, and get the same run.

Example: FlowOps `runReducer` turns `run.started` then `node.completed` into "n1 done, run still live". The match board used the same idea for a score.

Failure / tradeoff: Putting `if (event.type === ...)` in three components creates three truths. A reducer is more code on day one and fewer split-brain bugs on day three.

**Q245: What makes processing an event idempotent?**

Mental model: Applying it once or twice leaves the same state. The usual key is event `id` (a `Set` of seen ids). Sequence numbers detect gaps; they are not the same as idempotence.

Example: The same goal id in the match tests; a repeated `node.completed` for `n1` in FlowOps.

Failure / tradeoff: Keying only by `nodeId` collapses two real completions if a workflow retries a node. Keying only by `seq` fails when the server legitimately replays the last seq.

**Q246: How would you test a complete execution sequence?**

Mental model: Write a tape of events. `tape.reduce(runReducer, initialState)`. Assert terminal status, node map, log length, and last `seq`. Add tapes for fail and cancel. Add a duplicate-id tape.

Example: Vitest on `runReducer.test.ts` and the match-reducer tests.

Failure / tradeoff: Clicking through the UI once does not prove replay. A test that mocks `EventSource` and never calls the reducer also misses the bug.

## Retro

- Built:
- Built without help:
- Still unclear:
- Bug / incident:
- Tomorrow's first ten minutes: open day-03 `learn.md` (resume and abort)

## If you missed this day

Resume with this day folder. Do not skip ahead.
