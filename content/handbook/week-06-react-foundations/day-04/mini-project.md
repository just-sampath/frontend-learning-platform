# Mini-project: Focus Timer

intended weekday: Thursday

Time box: 60 to 75 minutes. Stop at pass criteria. Appearance can be plain.

## Scenario

A desk timer for one focus block. Start, pause, reset, a duration you can set before start, remaining time on screen, remaining time in `document.title`. Leaving the page must not leave a running interval behind.

## Must work

- Configurable duration (seconds), remaining time, running or paused
- Start, pause, reset
- **One** interval at a time. Cleanup must `clearInterval`
- `document.title` shows remaining time while mounted and running; cleanup restores a normal title
- Remaining time is state you tick, or a calculation you can defend. Do not keep a second `displayText` state synced through an effect
- Strict Mode stays on. Two intervals after Start is a failed cleanup

Store it in `frontend-labs/week-06-focus-timer/`. Pins: Vite 8, React 19.2, TypeScript 7.0.

## Pass criteria

- [ ] Only one interval exists at a time (check with logs in setup/cleanup).
- [ ] Pause stops the remaining time.
- [ ] Reset restores the chosen duration and stops the interval.
- [ ] Document title returns to normal in cleanup (pause, reset, or leaving the page).
- [ ] No derived display string is stored via an effect.
- [ ] You can explain the dependency array in one sentence.

## Constraints

- Vite 8, React 19.2, TypeScript 7.0.
- One interval. No `setTimeout` chain required.
- Keep `<StrictMode>`.

## Out of scope

- Sound, notifications, persistence of the running timer
- A task list inside the timer

## Next

Open [main-integration.md](main-integration.md).
