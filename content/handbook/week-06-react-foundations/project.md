# Task Board: Complete standalone React application

## Product and user

Task Board is a personal work-planning board for a support analyst managing tasks through Todo, In Progress, and Done.

Neha needs to capture tasks, edit them, move status, filter the board, and recover her work after refresh.

## Problem this milestone solves

The project must teach React state ownership and identity without routing, network cache, or a component library masking the mechanics.

## Exact scaffold

Use Node 24 LTS and run these commands from the folder that will contain the project:

```bash
npm create vite@8 react-task-board -- --template react-ts
cd react-task-board
npm install
npm install react@19.2 react-dom@19.2
npm install -D vite@8 typescript@7 @types/react@19 @types/react-dom@19
npm run dev
```

Keep the generated `package-lock.json`. Run `npm ls vite react react-dom typescript` and record the installed patch versions in the README. Do not use `--force` or `--legacy-peer-deps` to hide a peer conflict; inspect the package that reports the conflict and the current official setup notes first.

Delete the sample counter and logo files after the untouched template has run once. Keep `<StrictMode>` in `src/main.tsx`. Add a `typecheck` script that runs `tsc --noEmit` if the template does not supply one.

## Picture the finished result

Task Board is one focused work screen. The page header contains the product name and an Add task action. Under it, three labelled columns show Todo, In Progress, and Done. Each task card shows a short title and only the details needed to identify it. Creating or editing a task happens in an inline form or a dialog. Deleting asks for confirmation.

The board should remain useful when a column is empty, a title is long, or a form has an error. Moving a task changes its column immediately. There is no drag and drop requirement unless the project file explicitly adds one.

```text
┌ Task Board                                      [Add task] ┐
├────────────────────────────────────────────────────────────┤
│ Todo              In Progress         Done                 │
│ ┌ Reset password┐ ┌ Review refund  ┐  ┌ Update macro    ┐  │
│ │ High priority │ │ Sam, due today │  │ Completed       │  │
│ └───────────────┘ └────────────────┘  └─────────────────┘  │
│ ┌ Call customer ┐ Empty message                              │
│ └───────────────┘                                            │
└────────────────────────────────────────────────────────────┘
```

Use the [GOV.UK task list](https://design-system.service.gov.uk/components/task-list/) to study clear labels and visible status text. Task Board uses columns rather than that exact component, so borrow the clarity, not the markup or branding.

## Inherited baseline

- [ ] This is a new React project
- [ ] HTML, CSS, accessibility, TypeScript, runtime parsing, and test fundamentals remain expected

## Scope owned by this week

- [ ] TB-01 Render typed tasks in Todo, In Progress, and Done columns using stable IDs and reusable components.
- [ ] TB-02 Create, edit, delete, and change task status through accessible controls; pointer drag-and-drop is not required.
- [ ] TB-03 Filter by text, priority, and assignee with counts derived during render.
- [ ] TB-04 Use a reducer for task transitions and keep draft form input local to the form.
- [ ] TB-05 Persist versioned task domain data to localStorage through an effect with defensive loading.
- [ ] TB-06 Add focused component tests for creation, filtering, status change, deletion confirmation, and corrupt-storage recovery.

## Screens

- Single board screen
- Create/edit form shown inline or in an accessible dialog
- Deletion confirmation shown inline or in an accessible dialog

## Domain objects

- Task: id, title, description, status, priority, assignee, createdAt
- TaskAction discriminated union
- FilterState kept outside persisted tasks
- StoredTasksV1

## Required states and boundaries

- [ ] Empty board
- [ ] Task in each status
- [ ] Long title and description
- [ ] No filter results
- [ ] Editing
- [ ] Delete confirmation
- [ ] Corrupt storage recovery
- [ ] Form validation error

## File ownership

- `react-task-board/src/app/App.tsx`: application composition
- `react-task-board/src/features/tasks/taskTypes.ts`: domain types
- `react-task-board/src/features/tasks/taskReducer.ts`: pure transitions
- `react-task-board/src/features/tasks/TaskBoard.tsx`: columns and list composition
- `react-task-board/src/features/tasks/TaskForm.tsx`: local controlled form
- `react-task-board/src/features/tasks/useTaskStorage.ts`: versioned persistence
- `react-task-board/src/features/tasks/*.test.tsx`: behaviour tests
- `react-task-board/src/shared/`: only reusable primitives

Before editing a file, say its responsibility aloud. Split a file when it owns unrelated reasons to change.

## Quality bar

- [ ] No derived count stored
- [ ] No array-index keys
- [ ] Reducers are pure
- [ ] Effects only synchronise storage
- [ ] Forms have labels and errors
- [ ] Keyboard path for every action
- [ ] Tests assert user-visible behaviour

## Acceptance

- [ ] Every task action follows event, dispatch, reducer, render
- [ ] Refresh restores valid tasks
- [ ] Corrupt storage gives a recoverable empty state
- [ ] Filtering does not modify source tasks
- [ ] All controls work without a mouse
- [ ] Relevant tests, typecheck, and build pass
- [ ] No excluded library is installed

## Out of scope

- Routing
- Remote API
- Redux
- UI library
- Drag-and-drop
- User accounts
- Deployment

## Demonstration

1. Create and edit a task
2. Move it by status control
3. Combine filters and clear them
4. Delete with confirmation
5. Refresh to restore
6. Corrupt storage and recover
7. Trace one reducer action

## Handoff

Task Board is complete in Week 6 and remains a small proof of React fundamentals. Week 7 starts a separate IssueOps product where routing, Mantine, and production forms are justified.
