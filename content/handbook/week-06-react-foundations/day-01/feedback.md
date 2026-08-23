# Day 1 feedback

intended weekday: Monday

Attempt questions closed book first.

## Model answers

**Q101: What is a React component?**

Mental model: A component is a function that receives props and returns JSX describing UI for that render. React decides when to call it. The return value is a description, not a finished DOM node you mutate by hand.

Example: `TaskItem` takes a `task` and returns the title, status, and priority. The restaurant-menu `MenuItem` is the same idea for a dish.

Failure / tradeoff: Treating a component as "HTML you paste twice" leads to copied markup and to children that try to edit props. When the data changes, those copies drift.

**Q102: How does data normally move through a React tree?**

Mental model: Data flows down as props. A child that needs a change calls a function the parent passed. That is one-way data. There is no automatic two-way binding.

Example: `App` owns the sample task array and passes each task into `TaskList`, then `TaskItem`. Tomorrow, `App` will pass `onStatusChange` down the same path.

Failure / tradeoff: A child that mutates a prop object looks as if it worked until a later render overwrites the mutation. Lifting the change to the owner keeps a single source of truth.

**Q103: What makes a useful component boundary?**

Mental model: A boundary names a domain idea, has a short typed props list, and can be understood without reading the whole page. Split when a piece has its own meaning or its own state later. Do not split every `div`.

Example: `TaskList` versus `TaskItem` is a real boundary. `EmptyState` is a real boundary. `TaskTitleSpan` wrapping one `span` is not.

Failure / tradeoff: One giant `App` hides the data flow. A hundred one-line components hide it too. Name things the user would name.

## Retro

- Built:
- Built without help:
- Still unclear:
- Bug / incident:
- Tomorrow's first ten minutes: open day-02 `learn.md` (state as a snapshot)

## If you missed this day

Resume with this day folder. Do not skip ahead.
