# Week 6: React Foundations and State-Driven UI

Main project: **Task Board**

Milestone: **Complete standalone React application**

## Outcome

Learn React's render, state, identity, effect, reducer, and component-testing mental models in one intentionally local application before adding routing or production libraries.

## Prerequisites

- [ ] Strict TypeScript fundamentals
- [ ] JavaScript modules, arrays, events, and async states
- [ ] Can build and deploy a Vite application

## Tools used

- Vite
- React
- strict TypeScript
- plain CSS
- Vitest
- React Testing Library

## Not used this week

- React Router
- Mantine
- Redux
- RTK Query
- backend
- deployment requirement

## Daily map

| Day | Learning | Mini-project | Main-project slice |
|---|---|---|---|
| Day 1, Monday | JSX, components, props, and composition | Restaurant Menu | Create `react-task-board/` with the Vite React TypeScript template. Command and pins are in project.md. Leave `<StrictMode>` in `src/main.tsx`. |
| Day 2, Tuesday | State as a snapshot | Market Basket | Move the sample tasks into `useState` in `App`. The sample array is the initial state. |
| Day 3, Wednesday | Controlled inputs, derived state, and keys | Expense Filter | Turn create into `TaskForm`. Controlled title and priority. Visible labels. Validate title (required after trim). On success, emit a new-task object to `App`. Do not let `TaskForm` call `setTasks`. |
| Day 4, Thursday | Effects, cleanup, and Strict Mode | Focus Timer | Create `src/features/tasks/useTaskStorage.ts`. Read tasks from `localStorage` once, in a lazy `useState` initialiser or an equivalent pure read. The read must not write. |
| Day 5, Friday | Reducers, refs, custom hooks, and a tiny context | Multi-step Checkout | Move task transitions into `src/features/tasks/taskReducer.ts`. Typed actions for add, edit, delete, and status change. Unhandled `type` should fail TypeScript (a discriminated union) rather than silently return `state`. |
| Day 6, Saturday | Milestone integration and demonstration | No separate mini-project | Complete the weekly milestone |
| Day 7, Sunday | Retrieval, retrospective, and planning | No mini-project | No feature work |

## Time

- Monday to Friday: 4 to 6 focused hours
- Saturday: 8 to 10 focused hours on the main milestone
- Sunday: 60 to 90 minutes, then stop

## Weekly gate

The five weekly questions are Q116 to Q120. Attempt them on Sunday after demonstrating the milestone. The practical gate is Saturday's milestone, not a second Sunday project.

Read [project.md](project.md), then open only today's folder.
