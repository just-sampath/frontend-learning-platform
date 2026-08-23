# Day 1: SSE, event-stream format, heartbeat, cleanup

intended weekday: Monday

## Time

60 to 75 minutes. Stop when the timer ends.

## The idea

**SSE** (Server-Sent Events) is a one-way HTTP stream. The server writes events. The browser listens. The client does not use this socket to send "cancel" or "start"; those are ordinary POST requests.

The MIME type is `text/event-stream`. A frame is named fields, then a blank line:

```
id: e1
event: parcel.accepted
data: {"depot":"Leeds"}

```

`id` is how a client resumes. `event` is the name `EventSource` dispatches. `data` is the payload (one JSON object in this programme). A line that starts with `:` is a **comment**. Comments are a common **heartbeat**: they keep proxies and idle timeouts from killing a quiet stream. They are not events.

The browser API is `EventSource`. It is GET-only. It reconnects on its own and sends `Last-Event-ID`. `fetch` plus a `ReadableStream` can send extra headers and can be aborted with `AbortController`. Day 3 uses abort. Today, see the frames.

When the client disconnects, the server must stop writing, clear timers, and drop that listener. The **run** may still exist in memory so a later request can resume. A process that holds that history cannot be a throwaway function that forgets everything between requests.

Next.js 16.3 Route Handlers can stream (including SSE) on hosts that keep the connection. FlowOps uses a thin same-origin Route Handler to authorise and proxy bytes, but **Express** owns the stateful runner: timers, heartbeats, bounded in-memory history, and cancellation. Multiple instances do not share those Maps.

## Wrong model

"If Next can stream HTML, the runner belongs in a Next Route Handler, because Next cannot do SSE."

Next can stream SSE on some hosts. The runner still needs a process that remembers runs.

## Tasks

1. Read: [MDN: Server-sent events](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events) (10 min).
2. Read: [MDN: Using server-sent events](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events) (20 min). Note `EventSource`, `id`, and the comment line.
3. Experiment in a throwaway `scratch-sse.mjs` plus `scratch-sse.html` (25 min):
   - Node `http` or Express 5. Set `Content-Type: text/event-stream`. Disable buffering (`X-Accel-Buffering: no` is enough to know about).
   - Write one event with `id`, `event`, and JSON `data`. Then write a `: ping` comment every two seconds.
   - Open it with `new EventSource(url)` in the HTML file. Log `e.lastEventId` and `e.data`.
   - Close the tab. Confirm the server logs a close/abort and the interval stops. If the interval keeps firing, that is the leak.

4. Write without looking: `id`, `event`, `data`, blank line; what a comment line does; what you stop on disconnect.

## Know for sure

- SSE is one-way
- `text/event-stream` frames (`id`, `event`, `data`, blank line)
- Heartbeat comments versus named events
- `EventSource` reconnects; cleanup is still your job
- Stateful runner needs a process; in-memory history is per process

## Interview questions (attempt before feedback.md)

- **Q241:** When is SSE a better fit than polling?
- **Q242:** What information should a resumable stream event contain?
- **Q243:** What cleanup should occur when a streaming client disconnects?

## Next

Open [mini-project.md](mini-project.md) in this folder.
