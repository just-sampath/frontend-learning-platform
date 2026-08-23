# Main project: today's slice

intended weekday: Thursday

Project: React Task Board (phase 1 of 1)

## Add

1. Create `src/features/tasks/useTaskStorage.ts`. Read tasks from `localStorage` once, in a lazy `useState` initialiser or an equivalent pure read. The read must not write.
2. Persist tasks when `tasks` change (an effect that writes JSON). Do not persist filters.
3. Corrupt JSON, missing keys, and a non-array payload must not crash the app. Fall back to `[]` or to the sample list, and show a short visible warning you can dismiss or that sits above the list.
4. Keep `<StrictMode>`. In a two-line comment at the top of `src/features/tasks/useTaskStorage.ts`, state what Strict Mode does to this effect in development and why a pure `setItem` of the same JSON is safe.
5. Filters remain derived. Do not write `visible` into storage or into state.

## Done when

- [ ] Refresh keeps tasks.
- [ ] In DevTools, replacing the storage value with `{not: "an array"}` or `"nope"` and refreshing still shows a board.
- [ ] Filters are not in `localStorage`.
- [ ] Strict Mode is still on. You did not "fix" double logs by removing it.

## Do not

- Persist on every keystroke of the search box as a second source of tasks.
- Fetch.
- Disable Strict Mode.

## Next

Attempt Q110 to Q112 closed book, then open [feedback.md](feedback.md).
