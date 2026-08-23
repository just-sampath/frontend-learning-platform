# Day 3: Resume, backoff, gaps, AbortController

intended weekday: Wednesday

## Time

60 to 75 minutes. Stop when the timer ends.

## The idea

A live stream will drop. Wi-Fi stutters. You change route. `EventSource` reconnects and sends `Last-Event-ID`. Your own `fetch` stream will not, unless you write that.

A **resume cursor** is the last **accepted** sequence (or id) the client is willing to treat as already applied. The next request asks for events **after** that cursor. The server may still replay the last event. That is why yesterday's idempotence exists.

**Duplicate events** after reconnect are normal. The client already had `e2`. The server sends `e2` again. Ignore the id. Do not append a second log line.

A **sequence gap** is different. You accepted `seq` 2. The next frame is `seq` 4. Something is missing. Do not pretend 4 follows 2. Surface the gap and resynchronise (request a snapshot, or show an error you can retry). Silent skip hides a node that never completed on screen.

**Bounded backoff** means wait, then wait longer, up to a cap. Immediate tight retry can hammer a dying process. After a **terminal** run (`completed` / `failed` / `cancelled`), do not reconnect.

`AbortController` is a signal you pass to `fetch`. Call `abort()` when the user navigates away, presses cancel-on-the-listener, or starts a new connection. Aborting the **listener** is not cancelling the **run**. Cancel is a POST that asks the runner to stop.

Connection UI: `connecting`, `live`, `reconnecting`, `disconnected`, `cancelled`. These are stream states. They are not the run's terminal status.

## Wrong model

"The socket closed, so the run was cancelled."

The run may still be executing on the server. Closing a tab is not `run.cancelled`.

## Tasks

1. Read: [MDN: AbortController](https://developer.mozilla.org/en-US/docs/Web/API/AbortController) (10 min).
2. Skim again: [MDN: Using server-sent events](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events) (10 min), the reconnection and `Last-Event-ID` parts.
3. Experiment (25 min) in a throwaway page:
   - One `fetch` to a tiny SSE endpoint (yesterday's parcel server is fine) with `{ signal }`.
   - A button that calls `controller.abort()`. Confirm the read loop stops and the server sees the close.
   - A second button that reconnects with `?after=<lastSeq>`. Log whether an already-seen id arrives again.
   - If you use `EventSource` instead, call `.close()` on abort and open a new one with a cursor query. Write down that `EventSource` has no `AbortController`.

4. Write without looking: cursor versus heartbeat; duplicate id versus missing seq; abort listener versus cancel run.

## Know for sure

- Resume cursor
- Bounded backoff
- Dedup by event id
- Sequence gap is visible
- `AbortController` ends the listener
- No reconnect after terminal

## Interview questions (attempt before feedback.md)

- **Q247:** Why can reconnection produce duplicate events?
- **Q248:** How should a client react to a missing sequence number?
- **Q249:** What is the difference between cancelling a run and closing the browser stream?

## Next

Open [mini-project.md](mini-project.md) in this folder.
