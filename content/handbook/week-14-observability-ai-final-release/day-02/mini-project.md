# Mini-project: Accessible booking dialog stories

intended weekday: Tuesday

Time box: 60 to 75 minutes. Stop at pass criteria. Appearance can be plain.

## Scenario

A clinic desk books a 20-minute slot. Staff need to see every dialog state without a live calendar API.

Store it in `frontend-labs/week-14-booking-dialog/`. Vite 8, React 19.2, TypeScript 7.0, Mantine 9, Storybook 10.4, `@storybook/addon-vitest`, `@storybook/addon-a11y`.

## Picture the finished result

The main story opens from a Book appointment button into a small dialog. The dialog title, name field, slot field, Cancel, and Book actions stay in stable positions across stories. Validation and server failures appear inside the open dialog. The success story shows confirmation without leaving a stale submitting indicator.

```text
Page: [Book appointment]

┌ Book a 20-minute appointment ───────────┐
│ Name                                   │
│ [                                    ] │
│ Enter the patient's name.              │
│ Slot [10:20                         ▾]  │
│ Server version: This slot was taken.    │
│                                        │
│ [Cancel]                    [Book]      │
└────────────────────────────────────────┘
```

Study focus entry, containment, Escape, and focus return in the [W3C modal dialog pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/). Stories and interaction tests should prove those behaviours rather than only displaying the dialog.

## Must work

Stories for a booking dialog:

- Closed (trigger visible, dialog not)
- Open (name and slot fields labelled)
- Validation error (submit empty; errors sit next to fields and are associated)
- Submitting (controls disabled, status text)
- Server failure (visible error, dialog stays open)
- Successful booking (confirmation text)

Add a play function that opens the dialog, fills valid data, submits, and asserts success.

Add a play function that submits empty and asserts associated errors.

## Pass criteria

- [ ] Interaction test opens and submits the dialog.
- [ ] Invalid submit shows errors associated with the fields (not only a colour change).
- [ ] Focus moves into the dialog on open and returns to the trigger on close.
- [ ] Accessibility checks fail the intended command when you temporarily remove a label; they pass after you restore it.
- [ ] Server-failure story is reproducible from args or a mocked handler, not from a real HTTP call.
- [ ] Queries use roles and names.
- [ ] `vitest --project=storybook` (or the script you added) passes.

## Constraints

- No live network.
- Native dialog or Mantine `Modal` is allowed. Do not build a `div` with a click handler pretending to be a dialog.
- Storybook 10.4 pin.

## Out of scope

- Real calendar backend
- Payment
- FlowOps files

## Next

Open [main-integration.md](main-integration.md).
