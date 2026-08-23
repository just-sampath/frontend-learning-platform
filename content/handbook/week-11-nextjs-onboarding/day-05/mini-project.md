# Mini-project: Habit Tracker Stepper

intended weekday: Friday

Time box: 60 to 75 minutes. Stop at pass criteria. Appearance can be plain.

## Scenario

A five-minute habit setup: choose a habit, a schedule, a reminder, then confirm. People close the tab. They come back tomorrow. They must not jump to confirm from a URL.

Store in `frontend-labs/week-11-habit-stepper/`.

## Picture the finished result

Use a compact four-step setup. A step label or route title shows Habit, Schedule, Reminder, and Confirm. Only one step's fields appear at a time. Back and Continue stay in the same place. Refresh returns to the first incomplete step, while a future-step URL quietly redirects rather than displaying an empty confirmation.

```text
┌ Set up a habit                  Step 2 of 4 ┐
│ Habit  >  Schedule  >  Reminder  >  Confirm │
│                                               │
│ When will you do it?                          │
│ [ ] Monday  [ ] Wednesday  [ ] Friday        │
│ Time [07:30]                                  │
│                                               │
│ [Back]                             [Continue] │
│ [Restart setup]                               │
└───────────────────────────────────────────────┘
```

Use the [Mantine Stepper examples](https://mantine.dev/core/stepper/) to study current and completed step labels. Whether you use Mantine or headings, the persisted state and route guard must enforce the journey.

## Must work

- Four steps: habit, schedule, reminder, confirm
- Mantine `Stepper` or equivalent headings plus Next routes: either is fine if state is explicit
- Persist progress (cookie or `localStorage` is allowed **in this mini-project**; say which, and why FlowOps will prefer a server-owned cookie)
- Refresh returns the correct step
- Skip on step 1 stores a `skipped` status and does **not** set `completed`
- Restart returns to step 1 and clears answers
- Opening a future step URL or stepper index sends the user back to the first incomplete step
- Validation per step (empty habit name fails that step only)
- Transition functions live outside the visual stepper (a `habitMachine.ts` or similar)

## Pass criteria

- [ ] Refresh restores the step.
- [ ] Future steps cannot be opened early.
- [ ] A completed step can be revisited without wiping later answers unless you restart.
- [ ] Skip and restart have distinct stored results. Skip ≠ completed.
- [ ] You can run the guard function in your head from a JSON blob, without clicking the UI.

## Constraints

- Next.js 16.3.x, TypeScript, Mantine 9 if you use the Stepper.
- No FlowOps imports.

## Out of scope

- Real notifications
- Accounts
- Marking the user "activated"

## Next

Open [main-integration.md](main-integration.md). Write the PM counter-proposal first if you have not.
