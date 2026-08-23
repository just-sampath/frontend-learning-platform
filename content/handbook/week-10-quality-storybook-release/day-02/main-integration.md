# Main project: today's slice

intended weekday: Tuesday

Project: IssueOps (phase 4 of 4)

## Add

1. Run `npm install -D jsdom @testing-library/react@16 @testing-library/jest-dom@6 @testing-library/user-event@14`, configure the existing Vitest project for jsdom, and add component tests for `IssueForm`: client validation, successful submit payload, server-field error (the 409 mapping you already have).
2. Component tests for filters: changing status or search updates the URL (or the callback that writes the URL), and the control has an accessible name.
3. Component tests for empty state and the retry control on an error state.
4. Keep Mantine **9** as the rendered UI. Query by role and label, not `.mantine-*` classes.

## Done when

- [ ] `IssueForm` tests fail if you remove the title label.
- [ ] A server error string appears associated with the field, not only in a toast.
- [ ] Filter tests do not inspect a Redux slice for search text.
- [ ] Empty and retry are distinct cases.
- [ ] No new form fields.

## Do not

- Use `container.querySelector` as the default query.
- Assert `useGetIssuesQuery` was called.
- Wrap every Mantine input.

## Next

Attempt Q184 to Q186 closed book, then open [feedback.md](feedback.md).
