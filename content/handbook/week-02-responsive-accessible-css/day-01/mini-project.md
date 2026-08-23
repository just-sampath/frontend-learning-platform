# Mini-project: Responsive Community Event Schedule

intended weekday: Monday

Time box: 75 minutes. The hard stop is 100 minutes. Meet the pass criteria before styling beyond readability.

## Scenario

Build an event schedule that helps visitors scan sessions on phone and desktop.

Keep it in a separate `frontend-labs/` folder. This is a complete small product, not a code snippet and not part of the main project.

## Picture the finished result

On a phone, show one session after another as readable blocks. Time and title should be the first things a visitor notices, with speaker, track, and room close by. At a wider width, sessions can form a grid or a carefully designed table. Long titles must expand the row or card instead of overlapping the next item.

```text
Phone                         Wider screen
┌ 09:00 ──────────────┐       ┌ Time  Session       Track  Room ┐
│ Opening keynote     │       │ 09:00 Opening...    Main   Hall │
│ Leena Shah          │       │ 10:00 CSS systems   Web    B12  │
│ Main track · Hall A │       │ 10:00 Testing UI    QA     C04  │
└─────────────────────┘       └───────────────────────────────┘
┌ 10:00 ──────────────┐
│ A very long title...│
└─────────────────────┘
```

Study the distinction between layout grids and data tables in the [GOV.UK table guidance](https://design-system.service.gov.uk/components/table/). Choose the structure that makes session relationships clearest, then plan its narrow-screen behaviour.

## Must work

- Show date, time, title, speaker, track, and room for at least eight sessions
- Use Grid for overall cards or schedule regions and Flexbox for small internal rows
- Start with a one-column narrow layout and add a content-driven wider layout
- Keep long titles and speaker names readable
- Provide a table only if its relationships are genuinely clearer, with a narrow-screen strategy

## Boundary cases to trigger

- Two sessions share a start time
- Title is 80 characters
- Viewport is 320 px
- Zoom is 200%

## Constraints

- No device-name breakpoints such as iPhone
- No fixed heights
- No horizontal page scroll

## Suggested files

- `event-schedule/index.html`
- `event-schedule/styles.css`
- `event-schedule/QA.md`

## Do not build

- Filtering
- Calendar integration
- JavaScript menu

## Pass criteria

- [ ] Every item under Must work is visible in one demonstration.
- [ ] Every listed boundary case was deliberately triggered.
- [ ] The console, terminal, typecheck, or tests show no unexplained failure.
- [ ] You can name the file that owns each piece of data, behaviour, and presentation.
- [ ] You can change one requirement without copying a replacement solution.

## Next

Open [main-integration.md](main-integration.md).
