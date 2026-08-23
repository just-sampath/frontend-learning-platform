# Day 2: State as a snapshot

intended weekday: Tuesday

## Time

60 to 75 minutes. Stop when the timer ends.

## The idea

**State** is data a component remembers across renders. You declare it with `useState`. Changing it asks React to render again with a new snapshot.

A **render** is React calling your function. It happens when the component first mounts, when its state changes, or when its parent renders and passes it new props (or the same function identity with new work to do). React then compares the new description with the last one and updates the DOM.

The state value you read in the function body is a **snapshot** for this render. `setCount(count + 1)` three times in one click still reads the same `count`. Queue **functional updates** when the next value depends on the previous one: `setCount((current) => current + 1)`.

React **batches** updates from the same event, so those three setters still lead to one re-render. If the next snapshot would be `Object.is`-equal to the current one, React can skip the re-render.

**Immutability** here means: do not change the existing object or array in place. Build a new one (`map`, `filter`, spread). React compares with `Object.is`. If you mutate and pass the same array back, React may see "no change" and leave the screen stale.

## Wrong model

"I call `setState` and the variable changes on the next line, like `count++`."

It does not. The rest of this event handler still sees the old snapshot. The new value appears in the next render.

## Tasks

1. Read: [React: State as a snapshot](https://react.dev/learn/state-as-a-snapshot) (15 min).
2. Read: [React: Queueing a series of state updates](https://react.dev/learn/queueing-a-series-of-state-updates) (10 min).
3. Read: [React: Updating arrays in state](https://react.dev/learn/updating-arrays-in-state) (10 min).
4. Experiment in `frontend-labs/week-06-scratch/` (25 min):
   - A counter. In one click handler, call `setCount(count + 1)` three times. Log `count` at the start of the handler. Note the next paint.
   - Change the handler to three `setCount((current) => current + 1)` calls. Note the next paint.
   - An array of three labels. Push onto the existing array and `setItems(items)`. Then do `setItems([...items, "d"])`. Watch which version paints.
5. Write without looking: snapshot, batch, when the functional setter is required, why mutate-then-set fails.

## Know for sure

- Render trigger
- Snapshot
- Batching
- Functional update
- Immutable array and object updates
- Derived totals belong in the render, not in a second state variable

## Interview questions (attempt before feedback.md)

- **Q104:** What causes a React component to render?
- **Q105:** Why can several `setState` calls using the same value produce one effective update?
- **Q106:** When should the functional form of a state setter be used?

## Next

Open [mini-project.md](mini-project.md) in this folder.
