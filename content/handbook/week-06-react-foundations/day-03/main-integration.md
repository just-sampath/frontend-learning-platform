# Main project: today's slice

intended weekday: Wednesday

Project: React Task Board (phase 1 of 1)

## Add

1. Turn create into `TaskForm`. Controlled title and priority. Visible labels. Validate title (required after trim). On success, emit a new-task object to `App`. Do not let `TaskForm` call `setTasks`.
2. Add filter state on `App` (`query`, `status`, `priority` with an `"all"` option). Pass it into `TaskFilters` with callbacks. Controlled fields only.
3. Put filtering and counts in `taskSelectors.ts` (`selectVisibleTasks`, `selectCounts`, or equivalent). Call those functions during render.
4. Render `TaskList` with the **derived** visible array. When `tasks.length > 0` and the visible array is empty, use `EmptyState` with a filtered-empty message.
5. Keys on `TaskItem` are `task.id`.

## Done when

- [ ] Search and both filters change the list without storing a `visible` array.
- [ ] Counts follow the derived list (or you show both total and matching: say which in the UI).
- [ ] Invalid title shows an error next to the field and does not add a task.
- [ ] Filtered-empty is distinct from zero tasks.

## Do not

- Add `useEffect` to copy filtered tasks into state.
- Persist yet (tomorrow).
- Put filter state on each `TaskItem`.

## Next

Attempt Q107 to Q109 closed book, then open [feedback.md](feedback.md).
