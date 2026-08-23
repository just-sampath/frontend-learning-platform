# Day 5 feedback

intended weekday: Friday

Attempt questions closed book first.

## Model answers

**Q113: When is `useReducer` preferable to several `useState` calls?**

Mental model: Prefer a reducer when several updates belong to one picture (the task list) and each user event is a named transition. Independent widgets (a modal flag, a colour scheme, a search string) can stay as `useState`.

Example: Task Board add / edit / delete / status in `taskReducer`. Checkout steps and details in one checkout reducer. Search text stayed in `useState` on `App`.

Failure / tradeoff: One reducer for every string on the page recreates a global store. Several `useState` calls that must update together will drift (status in one variable, tasks in another).

**Q114: What properties should a reducer have?**

Mental model: Pure: same state + action → same next state. No side effects (no `localStorage`, no `fetch`, no `Math.random` unless you injected it). No mutation of the previous state. The action describes what happened, not "set the array to this" as a vague dump: though passing the new `task` object on `added` is fine.

Example: `taskReducer` returns `[...state, action.task]` for add. Checkout tests call the reducer with fake state and never mount React.

Failure / tradeoff: Generating ids or timestamps inside the reducer makes tests depend on clocks. Do that in the event handler and put the result on the action. Putting `localStorage.setItem` in the reducer hides a side effect from the tests.

**Q115: What is `useRef` for, if it does not cause a render?**

Mental model: A ref is a box whose `.current` you may change immediately. React does not re-render when it changes. Use it to hold a DOM node, a previous value, or a timer id. Do not use it for values the user must see.

Example: `TaskForm` keeps a ref to the title `<input>` and calls `focus()` after a successful add. A click-count stored only in a ref never appears on screen.

Failure / tradeoff: Writing `filteredRef.current = tasks.filter(...)` and rendering `filteredRef.current` shows stale UI. Visible data is state or a derivation. Context is a different tool: it passes a value deeply and **does** re-render consumers when the value changes. Theme context is enough this week. The task list still flows through props.

## Planted review / incident notes

Your comments on `handbook/fixtures/derived-filter-effect.tsx` should have named:

- `visible` is derived from `tasks` and `query`. Storing it is a second source of truth.
- The effect runs **after** paint, so the list can flash the previous filter.
- Strict Mode will run the effect's setup twice in development. That is the wrong fight: remove the state, do not remove Strict Mode.
- `setVisible` on every keystroke schedules extra renders you would not need if you filtered during render.
- If anything else updated `visible` (a future "hide this row" shortcut), it would fight the effect.
- Fix: `const visible = tasks.filter((task) => task.title.includes(query));` in the render. Keep `query` as the only extra state.

Symptom: filter "works" but the mental model is already the week-7 bug (copying cache into `useState`). Reproduction: type in the box, notice the effect in React DevTools. Wrong assumption: "effects are how lists update". Cause: derived data stored and synced. Fix: derive. Prevention: the selector function in `taskSelectors.ts` plus a reducer test that never mentions `visible`.

## Retro

- Built:
- Built without help:
- Still unclear:
- Bug / incident:
- Tomorrow's first ten minutes: confirm Saturday acceptance in `project.md` and day-06 `main-integration.md`

## If you missed this day

Resume with this day folder. Do not skip ahead.
