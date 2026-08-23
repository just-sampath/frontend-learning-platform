# Day 2 feedback

intended weekday: Tuesday

Attempt questions closed book first.

## Model answers

**Q184: Why does Testing Library recommend queries by role or label?**

Mental model: Roles and labels are what keyboard and screen-reader users get. If a test finds Save by `role="button"` and name, a missing accessible name fails the test the same way it fails a person.

Example: IssueForm title queried with `getByRole('textbox', { name: /title/i })` or `getByLabelText(/title/i)`, not `.mantine-TextInput-input`.

Failure / tradeoff: `getByTestId` and CSS classes survive a missing label. You ship a form nobody can name. Test ids remain a last resort for a chart or canvas with no role.

**Q185: What makes a component test too coupled to implementation?**

Mental model: The test fails when you change how, not what. Inspecting React state, Redux entity maps, CSS modules, or the fifth `div` in the tree couples you to internals.

Example: `expect(store.getState().issues.entities).toHaveLength(3)` versus `expect(screen.getByRole('row', { name: /cannot log in/i })).toBeInTheDocument()`.

Failure / tradeoff: Some implementation tests belong on pure parsers (day 1). A class-name test is not a user test. If a Mantine upgrade changes a class and the screen is unchanged, the test should stay green.

**Q186: How would you test a form's server-validation error?**

Mental model: Submit data that passes the client schema. Make the submit path return a field error (409 title taken). Assert the message is tied to that field (`aria-invalid`, described-by text, or visible text next to the input) and that the user can edit and submit again.

Example: IssueForm create with a duplicate title; the Title input shows the server string from your error mapper.

Failure / tradeoff: Asserting only a toast misses an unmarked field. Asserting that `setError` was called misses whether anything was announced.

## Retro

- Built:
- Built without help:
- Still unclear:
- Bug / incident:
- Tomorrow's first ten minutes: open day-03 `learn.md` (MSW at the network)

## If you missed this day

Resume with this day folder. Do not skip ahead.
