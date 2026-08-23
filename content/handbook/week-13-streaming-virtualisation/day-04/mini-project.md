# Mini-project: 10k audit log

intended weekday: Thursday

Time box: 60 to 75 minutes. Stop at pass criteria. Appearance can be plain.

## Scenario

A security audit viewer must show 10 000 events. Some messages wrap to three lines. Analysts filter by severity and jump to the latest event. They will scroll up to read; the stream must not drag them back.

Store it in `frontend-labs/week-13-audit-log/`.

## Must work

- Generate 10 000 events: timestamp, severity, actor, variable-length message
- A non-virtualised mode and a virtualised mode (TanStack Virtual 3, React 19.2, Vite 8)
- Severity filter
- Jump to latest
- Follow mode that pauses when the user scrolls away from the bottom
- Stable keys

## Pass criteria

- [ ] You recorded the baseline DOM count (all rows, or a representative scroller query) in a NOTES file.
- [ ] You recorded the virtualised DOM count with the same query.
- [ ] Initial render time or a Performance-panel screenshot is stored. One number is enough.
- [ ] Long messages remain readable (wrap, not clipped into nonsense).
- [ ] Keys are event ids, not array indexes.
- [ ] Auto-follow pauses when you scroll upward. Jump to latest still works.

## Constraints

- Client-generated data is enough. No Express requirement today.
- Do not invent "80% faster" without the two counts.

## Out of scope

- Backend pagination
- Syntax colouring
- FlowOps

## Next

Open [main-integration.md](main-integration.md).
