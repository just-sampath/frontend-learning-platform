# Day 4 feedback

intended weekday: Thursday

Attempt questions closed book first.

## Model answers

**Q110: What is an effect intended to synchronise with?**

Mental model: An effect is for systems React does not manage: document title, timers, network subscriptions, `localStorage` writes, a third-party widget. It runs after paint. Cleanup undoes the subscription.

Example: `useTaskStorage` writing JSON when `tasks` change. Focus-timer interval and title. Both talk to the browser, not to a derived list.

Failure / tradeoff: Using an effect as "then do this" for your own state (filter, reset, counts) adds delay and extra renders. Event handlers and render-time derivation already run at the right moment.

**Q111: What causes a stale closure?**

Mental model: A function created in render N captures props and state from render N. If you store that function (interval, listener, effect with too-small deps) it keeps those old values after render N+1.

Example: A focus-timer interval with `[]` that logs `remaining`. It prints the first remaining forever. The Task Board equivalent is an effect with `[]` that was meant to "always persist the latest tasks" and instead writes the initial array.

Failure / tradeoff: Adding every variable to the dependency array can restart the effect too often. That is a signal to split effects, use a functional setter, or move the work into an event. It is not a signal to disable the lint rule.

**Q112: Give an example of logic that should not be placed in an effect.**

Mental model: If you can compute it from existing props and state, or you can do it in the event that caused the change, it is not synchronisation.

Example: Filtering tasks. `selectVisibleTasks(tasks, filters)` during render. The same for counts. After a successful Task Form submit, clear the title in that handler: not in an effect that watches `tasks.length`.

Failure / tradeoff: The planted pattern `useEffect(() => setVisible(tasks.filter(...)), [tasks, query])` looks tidy and fails Strict Mode, empty deps, and "one source of truth". You will review it tomorrow.

## Retro

- Built:
- Built without help:
- Still unclear:
- Bug / incident:
- Tomorrow's first ten minutes: open day-05 `learn.md` (reducer, ref, tiny context)

## If you missed this day

Resume with this day folder. Do not skip ahead.
