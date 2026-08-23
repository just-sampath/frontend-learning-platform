# Main project: today's slice

intended weekday: Monday

Project: IssueOps (phase 1 of 4)

## Add

1. Run the Exact frontend scaffold in [project.md](../project.md). Use Node 24 LTS, open the untouched template once, and commit the lockfile before deleting sample files.
2. Create the folder tree in [project.md](../project.md). Empty modules may export a type or a placeholder heading.
3. Define `Issue`, `IssueStatus`, and `IssuePriority` in `src/features/issues/types/issue.ts`. Status: `open`, `in_progress`, `done`. Priority: `low`, `medium`, `high`.
4. Write five user stories in `issueops/README.md`. Cover: filtered list, open detail, create, edit, share a filtered URL. Each story needs a reason and observable acceptance.
5. Copy the state-ownership table from [project.md](../project.md) into the README. Do not invent a different owner for filters or issue records.
6. Write the route list as text (list, detail, create, edit, not-found). Do not implement the router yet unless you have spare time.

## Done when

- [ ] `npm run dev` shows the Vite page.
- [ ] The folder tree matches [project.md](../project.md).
- [ ] Types compile (`npx tsc --noEmit` or the repo's typecheck script).
- [ ] Five stories and the state map are in the README.

## Do not

- Install Redux, RTK Query, or TanStack Query.
- Create `issueops/api/` or `src/app/store.ts`.
- Build the form, the shell, or MSW today.

## Next

Attempt Q121 to Q123 closed book, then open [feedback.md](feedback.md).
