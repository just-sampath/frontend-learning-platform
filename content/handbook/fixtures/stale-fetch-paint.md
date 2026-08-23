# Incident: older fetch paints after newer search

Used in week 4 day 5.

## Symptom

The user types `desk` then quickly changes the query to `lamp`. The UI shows desk results after lamp results.

## Reproduction

1. Throttle the network in DevTools to Slow 3G.
2. Type a long query, then immediately replace it with a short one.
3. Watch the network panel. Two `fetch` calls overlap.
4. The slower, older response arrives last and calls the renderer.

## Wrong assumption

"`await` means the UI always shows the latest request."

## Cause

There is no abort, and no check that the response still matches the current query.

## Fix direction

Abort the previous controller when a new search starts. Ignore aborted errors. Optionally compare a request id before painting.

## Prevention

A test or a manual note: fast consecutive searches never show the older list last.
