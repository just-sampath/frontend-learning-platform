# Day 6 feedback

intended weekday: Saturday

Attempt the questions before reading the answers.

## Model answers

**Q116: Walk through what React does after a user submits the Task Form.**

Mental model: The submit event runs your handler. You `preventDefault`, read the controlled values, validate, and `dispatch` an `added` action (or call the setter). That schedules an update. React renders `App` with the new `tasks` snapshot, derives visible rows and counts, and asks `TaskList` / `TaskItem` to describe the new list. Then it commits DOM changes. Effects run after that: persistence writes JSON. The title ref is focused in the handler after a successful add, not in an effect, unless you had a reason.

Example: Adding "Book hall" with priority `high`. The reducer returns a new array. `selectVisibleTasks` includes the row if filters allow it. `localStorage` updates once after paint.

Failure / tradeoff: If validation fails, you set an error in form state and skip dispatch. If you focused in an effect on `tasks.length`, Strict Mode and deletes would steal focus. If you stored `visible` in an effect, the new row could miss the first paint.

**Q117: Compare props, local state, lifted state, and derived state.**

Mental model: Props are inputs from a parent. Local state is owned here (`useState` / `useReducer`) and triggers a render when it changes. Lifted state is local state that moved up so siblings can share it. Derived state is not state: it is a calculation from props or state on each render.

Example: `task` on `TaskItem` is a prop. Form title is local to `TaskForm` until submit. Filters are lifted to `App`. Visible tasks are derived in `taskSelectors.ts`. Colour scheme uses context so distant chrome can read it; that is passing a value, not a fourth kind of task storage.

Failure / tradeoff: Lifting too high makes every keystroke re-render the board. Storing derived lists duplicates truth. Putting tasks in context "instead of props" hides the owner on a one-screen app.

**Q118: Explain an effect you removed or avoided, and why.**

Mental model: Effects synchronise with something outside React. Filtering, counting, and resetting a form field are inside React.

Example: The planted `useEffect(() => setVisible(tasks.filter(...)), [tasks, query])`. Replaced with `selectVisibleTasks`. Persistence of tasks **is** an effect, because `localStorage` is outside. Document title on the focus timer is an effect, with cleanup.

Failure / tradeoff: Avoiding all effects is wrong: you still persist. Using one giant `useEffect` on `[tasks, filters, theme]` will fight itself. Split by external system.

## Milestone record

- Demonstrated journey:
- Requirement that took longest:
- Defect reproduced:
- Evidence used:
- Root cause:
- Regression check:
- Scope deliberately left out:
- Focused time:
