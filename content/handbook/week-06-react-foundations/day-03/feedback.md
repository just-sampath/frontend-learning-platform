# Day 3 feedback

intended weekday: Wednesday

Attempt questions closed book first.

## Model answers

**Q107: What is a controlled input?**

Mental model: The value you see is React state (or props). Each keystroke calls `onChange`, you set state, React renders, and the input receives the new `value`. The DOM is not the owner.

Example: Task Form title. Expense-filter search. Both use `value={query}` and `onChange` that updates lifted state.

Failure / tradeoff: Mixing `value` with no `onChange` locks the field. Using `defaultValue` plus reading the DOM on submit works for a throwaway, then validation, reset, and tests become awkward. This week's forms stay controlled.

**Q108: Why should filtered results usually be derived rather than stored?**

Mental model: If `visible` can be computed from `tasks` and filters, storing `visible` duplicates the truth. An effect that copies one into the other runs after paint, can loop, and can drift.

Example: `selectVisibleTasks(tasks, filters)` in the Task Board. The expense mini-project matching total is `filtered.reduce(...)` in the same render.

Failure / tradeoff: People store the filtered list "for performance" on twenty rows. You pay with bugs. Measure later, on large lists, with a profiler: not with an effect on day 3.

**Q109: Why are array indexes often poor React keys?**

Mental model: A key is identity. Indexes are positions. Filter, sort, or insert and index `0` becomes a different task. React reuses the component instance and keeps its state.

Example: Reversing the scratch list with checkbox state and `key={index}` left ticks on the wrong rows. `key={task.id}` kept the tick with the task.

Failure / tradeoff: Indexes are acceptable for a static list that never reorders, inserts, or filters. The Task Board does all three, so indexes are a defect.

## Retro

- Built:
- Built without help:
- Still unclear:
- Bug / incident:
- Tomorrow's first ten minutes: open day-04 `learn.md` (effects and Strict Mode)

## If you missed this day

Resume with this day folder. Do not skip ahead.
