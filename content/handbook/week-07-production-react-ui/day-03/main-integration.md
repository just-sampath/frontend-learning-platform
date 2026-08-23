# Main project: today's slice

intended weekday: Wednesday

Project: IssueOps (phase 1 of 4)

## Add

1. Run `npm install react-hook-form@7 zod@4 @hookform/resolvers@5`. Commit the resulting lockfile change before writing the first form.
2. Define `issueSchema` in `src/features/issues/schemas/issueSchema.ts`. Validate title, description, status, priority, assignee, reporter. Infer the form type from the schema.
3. Build one `IssueForm` used by both create and edit pages. Props: `defaultValues`, `onSubmit`, `isEdit`.
4. Create page: empty defaults (`status: 'open'`, `priority: 'medium'`).
5. Edit page: pass values when you have them. If the issue is not loaded yet, it is acceptable today to use a fixture object keyed by `issueId`. Real fetch arrives tomorrow.
6. Keep submit logic in the page (or a small handler), not inside a Mantine visual wrapper. Native inputs are fine until day 5.
7. Simulate a title collision: if the title is `CI pipeline timeout` (or another reserved seed title), `setError` on `title` after a delay. Disable submit while in flight.

## Done when

- [ ] Create and edit render the same `IssueForm`.
- [ ] Empty title is a client field error.
- [ ] Reserved title becomes a server field error on the title input.
- [ ] Submit cannot fire twice while saving.

## Do not

- Split `CreateIssueForm` and `EditIssueForm` as copies.
- Store field values in Redux or extra `useState` copies.
- Call a real network yet (unless you already started MSW; still map 409 onto the field).

## Next

Attempt Q127 to Q129 closed book, then open [feedback.md](feedback.md).
