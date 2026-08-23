# Main project: today's slice

intended weekday: Friday

Project: React Task Board (phase 1 of 1)

## Add

1. Move task transitions into `src/features/tasks/taskReducer.ts`. Typed actions for add, edit, delete, and status change. Unhandled `type` should fail TypeScript (a discriminated union) rather than silently return `state`.
2. `App` (or a small `useTasks` custom hook) calls `useReducer`. Keep filter state in `useState`. Persistence still writes the **tasks** array only.
3. Tests in `tests/taskReducer.test.ts`: add, status change, delete, edit, and "does not mutate the previous array". Run them with Vitest. Reducer tests do not need a browser.
4. In `TaskForm`, a `useRef` on the title input. After a successful add, focus that input. Native `.focus()`.
5. Tiny colour-scheme context: `createContext` + `Provider` wrapping the app, a toggle, and a CSS class or `data-theme` on a wrapper. Read the value in a nested component (the toggle or the header). **Do not** put `tasks` or `dispatch` in that context.
6. You may add edit and delete UI today if it falls out of the reducer. If not, leave the actions tested and finish the controls on day 6.

## Done when

- [ ] Creating a task dispatches an action. You can point at the reducer line that appends.
- [ ] `npm test` (or `npx vitest run`) passes for the reducer file.
- [ ] After add, the title field is focused.
- [ ] Colour scheme toggles without moving the task array into context.
- [ ] Filtered list is still derived. The planted effect is not in this repo.

## Do not

- Install Redux.
- Wrap the board in a `TasksContext` "so children are cleaner".
- Copy `handbook/fixtures/derived-filter-effect.tsx` into `TaskList`.

## Next

Questions Q113 to Q115, planted review, then [feedback.md](feedback.md).
