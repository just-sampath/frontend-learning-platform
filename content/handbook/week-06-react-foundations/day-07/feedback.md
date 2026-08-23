# Day 7 feedback

intended weekday: Sunday

Attempt all five weekly questions before reading these final two answers. Saturday's feedback contains the first three.

## Model answers

**Q119: How does React use keys while rendering a list?**

Mental model: During reconciliation, React matches sibling elements by type and key. The same type and key preserve the component instance and its state; a new identity mounts, and a missing identity unmounts. The commit phase then applies the required DOM changes. Index keys mean "the item in position 0", not "the item with this id".

Example: `TaskItem` keyed by `task.id`. Filter out one todo; the remaining rows keep any local edit state. The expense-filter and contact-list rows use the same rule.

Failure / tradeoff: Random keys (`crypto.randomUUID()` during render) remount every row every time and wipe focus. Duplicate keys make React reuse the wrong instance. Indexes on a static never-reordered list can pass; the Task Board reorders by filter, so indexes fail.

**Q120: Compare `useState`, `useReducer`, a custom hook, and a tiny context.**

Mental model: `useState` holds one independent snapshot. `useReducer` holds a snapshot updated through named pure transitions. A custom hook (`useTaskStorage`, `useTasks`) packages hook calls so the component reads a small API. Context passes a value to distant consumers without threading props; changing it re-renders those consumers.

Example: Filters as `useState` on `App`. Tasks as `useReducer` + `taskReducer`. Persistence as `useTaskStorage`. Colour scheme as a tiny `ThemeProvider`. The contact-list practical gate can live on `useState` alone.

Failure / tradeoff: Context is not a substitute for a reducer and not a place to dump the task array on a one-screen app. A custom hook that calls `useContext` plus `useReducer` plus `useEffect` plus fetch will become next week's pain unless you know what each layer owns. Redux is week 8; it is not this week's missing piece.

(Q116 to Q118 answers are in day-06 feedback.)

## Weekly retrospective

- What can I now build without a tutorial?
- Which concept can I explain with a project example and failure mode?
- Where did time exceed the plan?
- Was the cause knowledge, setup, debugging, scope, perfectionism, or fatigue?
- Which unfinished item blocks next week?
- What can move to Recovery or Optional?
- What is next week's first 20-minute action?
- Did I protect sleep and Sunday rest?

## Weekly score

- Learning gate, 0 to 10:
- Main-project gate, 0 to 10:
- Interview gate, 0 to 10:
- Debugging evidence, 0 to 10:
- Schedule sustainability, 0 to 10:

Use [recovery.md](../../00-orientation/recovery.md) if two weeks are Red or the same delay pattern appears three times.
