# Day 3: Controlled inputs, derived state, and keys

intended weekday: Wednesday

## Time

60 to 75 minutes. Stop when the timer ends.

## The idea

A **controlled input** is an input whose displayed value comes from React state. You pass `value` and `onChange`. The field cannot drift from the data you hold. An **uncontrolled** input keeps its value in the DOM (`defaultValue`). This week, forms you validate are controlled.

**Derived state** is a value you can calculate from data you already have: a filtered list, a total, a count. Calculate it during render. If you store it, you now have two copies. They will disagree.

**Lifting state** means moving a piece of state to the closest parent that all readers and writers share. Search text lives above the list that filters on it. The list does not own a private copy.

A **key** tells React which child is which across renders. Use a stable domain id. Array indexes look fine until you filter, sort, or insert. Then the wrong row keeps the wrong local state (an open editor, a focus position).

## Reconciliation checkpoint

During the render phase, React calls components to produce the next element tree. Reconciliation compares that tree with the previous one. Type and key decide identity: the same type and key preserve a component instance and its state; a changed type or key resets that subtree. The commit phase applies the required DOM and ref changes. Effects run after commit. A key helps React match siblings; it is not passed to the child as a normal prop.

This is why an index key fails after a reorder and a random key remounts on every render. Explain the observable state or focus bug, not just the phrase "Virtual DOM".

## Wrong model

"I will keep `filteredTasks` in state and update it whenever `tasks` or `query` change."

That is a second source of truth. It needs an effect, it paints one frame late, and Strict Mode will poke it. Filter during render.

## Tasks

1. Read: [React: Sharing state between components](https://react.dev/learn/sharing-state-between-components) (15 min).
2. Read: [React: Choosing the state structure](https://react.dev/learn/choosing-the-state-structure) (10 min).
3. Read: [React: Rendering lists](https://react.dev/learn/rendering-lists) (10 min). If time remains, skim [Preserving and resetting state](https://react.dev/learn/preserving-and-resetting-state) for why keys matter (5 min).
4. Experiment in `frontend-labs/week-06-scratch/` (20 min):
   - A text field. First with `defaultValue` (uncontrolled). Then with `value` + `onChange` (controlled). Type, log the state, confirm the controlled field matches the log.
   - A list of three items with local "done" checkboxes. Key them with the index. Reverse the array on a button. Watch which boxes stay ticked. Switch keys to stable ids and reverse again.
   - Filter the list with `items.filter(...)` in the render. Do not `useState` for the filtered array.
5. Write without looking: controlled input, derived versus stored, when an index key breaks.

## Know for sure

- Controlled input
- Derived state
- Lifted state
- Stable keys
- Form submit (`preventDefault`, validate, then update)

## Interview questions (attempt before feedback.md)

- **Q107:** What is a controlled input?
- **Q108:** Why should filtered results usually be derived rather than stored?
- **Q109:** Why are array indexes often poor React keys?

## Next

Open [mini-project.md](mini-project.md) in this folder.
