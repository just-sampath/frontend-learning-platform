# Mini-project: 10k audit log

intended weekday: Thursday

Time box: 60 to 75 minutes. Stop at pass criteria. Appearance can be plain.

## Scenario

A security audit viewer must show 10 000 events. Some messages wrap to three lines. Analysts filter by severity and jump to the latest event. They will scroll up to read; the stream must not drag them back.

Store it in `frontend-labs/week-13-audit-log/`.

## Picture the finished result

The viewer has a severity filter, mode switch, follow status, and Jump to latest above a fixed-height scrolling log. Each row shows timestamp, severity text, actor, and a message that may wrap. Switching between normal and virtualized modes should not change the content. When the analyst scrolls up, the header clearly says Follow paused.

```text
┌ Audit log   10,000 events                           ┐
│ Severity [All ▾]  Mode ( ) Normal (•) Virtualized  │
│ Follow: paused                     [Jump to latest] │
├─────────────────────────────────────────────────────┤
│ 10:42:01  INFO   maya   Signed in                  │
│ 10:42:02  WARN   arun   Permission check took      │
│                         longer than expected        │
│ 10:42:03  ERROR  system Export failed              │
│             only the visible window is mounted      │
└─────────────────────────────────────────────────────┘
```

Study the live row behaviour in the [official TanStack virtualized rows example](https://tanstack.com/table/latest/docs/framework/react/examples/virtualized-rows). Keep follow mode under the reader's control.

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
