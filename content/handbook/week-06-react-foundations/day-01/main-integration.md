# Main project: today's slice

intended weekday: Monday

Project: React Task Board (phase 1 of 1)

## Add

1. Create `react-task-board/` with the Vite React TypeScript template. Command and pins are in [project.md](../project.md). Leave `<StrictMode>` in `src/main.tsx`.
2. Create the folder tree from [project.md](../project.md). Files may be empty components that return a heading or `null`, except as below.
3. Define `Task`, `TaskStatus`, and `TaskPriority` in `taskTypes.ts`.
4. Put five sample tasks in `src/app/App.tsx` (a module-level constant is fine). Mix statuses and priorities. Use string ids you chose, not array indexes.
5. Write the component tree as a short comment at the top of `src/app/App.tsx` before you fill the files.
6. Pass the sample array down: `App` → `TaskList` → `TaskItem`. Render title, status, and priority as text.
7. If the array is empty, render `EmptyState` with a message. You can test this by temporarily pointing the list at `[]`, then restore the sample.

## Done when

- [ ] `npm run dev` shows the five tasks.
- [ ] Typecheck passes (`npx tsc --noEmit` or the project's typecheck script).
- [ ] No `useState`, no `useEffect`, no reducer yet.
- [ ] `package.json` shows Vite 8, React 19.2, TypeScript 7.0.

## Do not

- Add a router, Mantine, or Redux.
- Store a second "visible tasks" array.
- Fetch from a server.

## Next

Attempt Q101 to Q103 closed book, then open [feedback.md](feedback.md).
