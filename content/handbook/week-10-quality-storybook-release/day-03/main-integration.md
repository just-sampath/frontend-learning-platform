# Main project: today's slice

intended weekday: Wednesday

Project: IssueOps (phase 4 of 4)

## Add

1. MSW tests for the issue list page: loading, empty, server failure, retry. Reuse `issueops/src/mocks/server.ts`.
2. Detail page: unknown id returns 404 UI, not a crash.
3. Create: server validation failure (409 or 400) shows on the form.
4. If week 8 optimistic status change exists, a test where the patch fails and the badge returns to the old status.
5. Reset handlers and provide a fresh store (or RTK cache) per test.

## Done when

- [ ] Empty and error copy are different in the tests.
- [ ] Retry after 500 loads a list.
- [ ] 404 detail is covered.
- [ ] Create validation failure is covered.
- [ ] Tests still pass when run twice in a row (isolation).
- [ ] No new IssueOps endpoints or screens.

## Do not

- Mock `useGetIssuesQuery` / `useCreateIssueMutation`.
- Leave `server.use` in a default handler file.
- Hit the real Express process from these Vitest files.

## Next

Attempt Q187 to Q188 closed book, then open [feedback.md](feedback.md).
