# Day 5: Reducers, refs, custom hooks, and a tiny context

intended weekday: Friday

## Time

60 to 75 minutes. Stop when the timer ends.

## The idea

A **reducer** is a pure function `(state, action) => nextState`. An **action** is an object that names what happened (`{ type: "added", task }`). You dispatch actions. You do not scatter five `setX` calls that must stay in sync.

Reducers belong where several transitions share one state tree: add, edit, delete, status. They return a **new** object. They do not write to `localStorage`. They do not generate random ids unless you pass the id in the action (passing the id keeps tests boring, which is what you want).

A **custom hook** is a function whose name starts with `use` and that may call other hooks. Yesterday's storage function is one. Extract a hook to reuse behaviour or to hide a messy pairing (reducer + persist), not to look advanced.

**`useRef`** holds a mutable box that survives renders and does **not** trigger a render when you change `.current`. Use it for a DOM node (focus the title field after a successful add) or for a timer id. Do not use it as "state that I do not want to render" for values the user must see.

**Context** is a way to pass a value through the tree without listing it on every component. A colour-scheme value is enough to learn `createContext`, `Provider`, and `useContext`. A one-screen list still passes its data as props. Putting that list in context is not architecture; it hides who owns the data.

## Wrong model

"I will put tasks in context so every button can `useContext` and skip props, and I will `useRef` for the filtered list so it does not re-render."

Props on `TaskList` are the right width. A ref will not paint. Context is for values many distant consumers need (theme), not for the domain store of a one-screen app.

## Tasks

1. Read: [React: Extracting state logic into a reducer](https://react.dev/learn/extracting-state-logic-into-a-reducer) (15 min).
2. Read: [React: Referencing values with refs](https://react.dev/learn/referencing-values-with-refs) (10 min). Skim [Manipulating the DOM with refs](https://react.dev/learn/manipulating-the-dom-with-refs) for `.focus()` (5 min).
3. Read: [React: Passing data deeply with context](https://react.dev/learn/passing-data-deeply-with-context) (10 min). If time remains, skim [Reusing logic with custom hooks](https://react.dev/learn/reusing-logic-with-custom-hooks) (5 min).
4. Experiment in `frontend-labs/week-06-scratch/` (15 min):
   - A counter reducer with `increment`, `decrement`, `reset`. Log state before/after a dispatch. Mutating `state.count++` inside the reducer should be a bug you then fix with a new object.
   - A button that stores click count in a ref and a button that stores it in state. Only one of them re-renders.
   - A `ThemeContext` with `"light" | "dark"`. Two nested children read it. No tasks in that context.
5. Review the planted bug: [derived-filter-effect.tsx](../../fixtures/derived-filter-effect.tsx). Write review comments in today's `feedback.md`. Do not copy that effect into the Task Board.
6. Write without looking: when a reducer wins, what `useRef` does not do, why a one-screen task list does not need context.

## Know for sure

- Reducer purity
- Action as a past-tense event
- Custom hook
- `useRef` does not re-render
- Context API versus "global store"
- Derived filters still do not live in an effect

## Interview questions (attempt before feedback.md)

- **Q113:** When is `useReducer` preferable to several `useState` calls?
- **Q114:** What properties should a reducer have?
- **Q115:** What is `useRef` for, if it does not cause a render?

Also do the planted review in `handbook/fixtures/derived-filter-effect.tsx` (write comments in today's feedback).

## Next

Open [mini-project.md](mini-project.md) in this folder.
