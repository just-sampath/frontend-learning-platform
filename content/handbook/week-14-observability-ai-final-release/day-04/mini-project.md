# Mini-project: Slow contact list

intended weekday: Thursday

Time box: 60 to 75 minutes. Stop at pass criteria. Appearance can be plain.

## Scenario

A volunteer coordinator searches 2,000 contacts. Typing in the search box stutters. You may plant the slowness: a heavy calculation per row, a sort on every render, or a filter that copies the world on each key.

Store it in `frontend-labs/week-14-contact-list/`. Vite 8, React 19.2, TypeScript 7.0. Mantine 9 is optional.

## Picture the finished result

Search sits above a two-pane contact directory. The left pane scrolls through matching names. Selecting one fills the detail pane with basic contact information. A no-results message replaces only the list. The deliberately slow and repaired versions should look and behave the same, which makes the measurement evidence easier to trust.

```text
┌ Contact directory ──────────────────────────────────┐
│ Search contacts [asha                         ]    │
├────────────────────────┬────────────────────────────┤
│ 3 matches              │ Asha Rao                   │
│ Asha Rao               │ Volunteer coordinator     │
│ Asha Menon             │ asha.rao@example.test     │
│ Asha Iyer              │ Pune                       │
│                        │                            │
│ scrollable large list  │ Selected contact details  │
└────────────────────────┴────────────────────────────┘
```

Use the [Mantine virtualized table example](https://mantine.dev/core/table/) to see how a large data region can stay visually ordinary after optimization. Measure before choosing memoization or virtualization.

## Must work

- A search field with a visible label
- A large list (about 2,000 items is enough; 10,000 if your machine copes)
- Selection of one contact, with a detail panel
- A `MEASUREMENT.md` in that folder: scenario, tool, before number, suspected cause, change, after number
- The behaviour after the fix still searches, still selects, still shows empty when nothing matches

## Pass criteria

- [ ] Baseline measurement is saved (Profiler and/or Performance panel; include units).
- [ ] The actual cause is named in one sentence (not "it was slow").
- [ ] The change targets that cause.
- [ ] After measurement uses the same scenario (same list size, same search string, same hardware).
- [ ] Search, empty, and selection still work.
- [ ] You did not add `React.memo` / `useMemo` / `useCallback` to every function as the repair.

## Constraints

- Measure in the browser you actually use. On Windows, Chrome or Edge is fine for this lab. Playwright WebKit is not required here.
- If you virtualise, that is allowed when the cause was "too many DOM nodes". Record the DOM count before and after, as week 13 taught.

## Out of scope

- FlowOps
- Network waterfalls
- Rewriting the list in a new library

## Next

Open [main-integration.md](main-integration.md).
