# Day 2 feedback

intended weekday: Tuesday

Attempt questions closed book first.

## Model answers

**Q104: What causes a React component to render?**

Mental model: React calls the component function on first mount, when that component's state changes, and when a parent renders and the child is part of the new tree. Context changes do the same for consumers. A render produces a description. The DOM updates afterwards, only where that description differs.

Example: Adding a task in `App` changes `tasks` state. `App` renders, then `TaskList`, then each `TaskItem`. The market-basket quantity click is the same trigger.

Failure / tradeoff: Saying "setState updates the DOM" skips the snapshot and the comparison. You then cannot explain why a mutated array shows nothing.

**Q105: Why can several `setState` calls using the same value produce one effective update?**

Mental model: In one render, `count` is a snapshot. `setCount(count + 1)` three times queues the same next number three times. React batches the event into one re-render, so you see `+1`, not `+3`. Separately, if the next state is `Object.is`-equal to the current one, React can skip the re-render.

Example: A broken add-five that calls `setQuantity(quantity + 1)` five times in one handler. The basket grows by one. The functional form queues `+1` on each pending value.

Failure / tradeoff: People "fix" this by reading from the DOM or by adding an effect. Use the functional setter, or compute the next array once and set it once.

**Q106: When should the functional form of a state setter be used?**

Mental model: Use `setX((current) => next)` when the next state depends on the previous state, especially when several updates can be queued before the next paint (clicks, add-five, add-then-add-again in the same tick).

Example: Market-basket add-five. Task Board create can often build the next array in one `setTasks((current) => [...current, task])` so a double-submit in the same batch cannot drop a task.

Failure / tradeoff: The functional form is unnecessary when the next value does not depend on the old one (`setQuery("")`). Using it everywhere is harmless; skipping it on queued increments is not.

## Retro

- Built:
- Built without help:
- Still unclear:
- Bug / incident:
- Tomorrow's first ten minutes: open day-03 `learn.md` (controlled inputs and derived lists)

## If you missed this day

Resume with this day folder. Do not skip ahead.
