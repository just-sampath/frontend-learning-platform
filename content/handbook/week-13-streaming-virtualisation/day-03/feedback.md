# Day 3 feedback

intended weekday: Wednesday

Attempt questions closed book first.

## Model answers

**Q247: Why can reconnection produce duplicate events?**

Mental model: Resume is conservative. The server would rather send the last event again than skip one. `EventSource` also repeats from `Last-Event-ID`. Two sockets can overlap for a moment.

Example: The build log after the drop button; FlowOps replaying `node.started` for `n1` with the same id.

Failure / tradeoff: Starting from seq 0 every time "works" on a short run and duplicates a 10 000-line log. Trusting the network to be exactly-once does not hold.

**Q248: How should a client react to a missing sequence number?**

Mental model: A gap means you cannot prove the snapshot. Do not apply seq 4 when you last accepted 2. Show a gap. Then resync: request history from the last accepted seq, or reload a snapshot, or fail the stream with a retry.

Example: Server skips a build line on purpose; later the week-13 fixture omits seq 3.

Failure / tradeoff: Rendering 4 anyway hides a node that never completed. Treating every gap as fatal without a retry also leaves the operator stuck.

**Q249: What is the difference between cancelling a run and closing the browser stream?**

Mental model: Cancel is a domain command. The runner stops work and emits `run.cancelled` (terminal). Closing the stream is a listener leaving. The runner may continue. Another connection can resume.

Example: FlowOps "Cancel run" versus navigating to `/workflows`. AbortController ends `fetch`; it does not POST cancel unless you write that.

Failure / tradeoff: Mapping `offline` to `cancelled` makes a flaky train journey look like the user stopped the job.

## Retro

- Built:
- Built without help:
- Still unclear:
- Bug / incident:
- Tomorrow's first ten minutes: open day-04 `learn.md` (virtualisation)

## If you missed this day

Resume with this day folder. Do not skip ahead.
