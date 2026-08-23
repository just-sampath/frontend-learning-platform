# Day 1 feedback

intended weekday: Monday

Attempt questions closed book first.

## Model answers

**Q241: When is SSE a better fit than polling?**

Mental model: Use SSE when the server owns a sequence of updates and the client only needs to listen. Polling asks "anything new?" on a timer. That lags by up to one interval and wastes requests while nothing happens.

Example: The parcel tracker and a FlowOps run both push stages as they occur. The client does not vote on the next depot.

Failure / tradeoff: SSE is one-way. Start and cancel stay as POST. If both sides chatter continuously, a WebSocket may fit; that is more operational work than this lab needs.

**Q242: What information should a resumable stream event contain?**

Mental model: A later connection must know what it already has. Give each event a stable `id`, its `runId`, a `type`, a `seq`, a timestamp, and a payload that matches that type. Heartbeat comments prove transport liveness but do not enter the domain reducer.

Example: `id: e1`, `runId: r1`, `seq: 1`, `type: run.started` on `GET /runs/:id/events`. The parcel tracker used the same shape without a workflow.

Failure / tradeoff: A pretty message with no id cannot be de-duplicated after reconnect. A timestamp alone is not a cursor: clocks skip and collide.

**Q243: What cleanup should occur when a streaming client disconnects?**

Mental model: Stop writing to that response. Clear the heartbeat interval and any per-connection timer. Remove the listener from the run. Keep the run's bounded history so another tab can resume.

Example: Closing `scratch-sse.html` or the parcel tab must log that the interval stopped.

Failure / tradeoff: Leaving the timer running leaks memory and can write to a closed socket. Destroying the whole run on tab close makes refresh look like a cancel.

## Retro

- Built:
- Built without help:
- Still unclear:
- Bug / incident:
- Tomorrow's first ten minutes: open day-02 `learn.md` (event reducer)

## If you missed this day

Resume with this day folder. Do not skip ahead.
