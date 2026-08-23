# Day 3 feedback

intended weekday: Wednesday

Attempt questions closed book first.

## Model answers

**Q127: Why is client-side validation insufficient by itself?**

Mental model: The client schema checks the shape of *this* form. It cannot see other rows, permissions, or data written after the page loaded. The server is the trust boundary.

Example: IssueOps Zod requires a non-empty title. It cannot know that `CI pipeline timeout` already exists. That collision is a 409.

Failure / tradeoff: Skipping client checks makes every typo wait for the network. Skipping server checks makes a crafted request bypass the UI.

**Q128: How should server validation errors be shown in a form?**

Mental model: Map known field errors onto the field with `setError`. Keep a form-level message only for errors that are not about one input. Re-enable submit when the user edits the field.

Example: MSW (tomorrow) returns `{ error: { field: 'title', message: 'Title already exists' } }`. `IssueForm` shows that string under Title, with `aria-invalid`.

Failure / tradeoff: A single banner that says "Request failed" hides which field to fix. Clearing all errors on every keystroke can hide a server message the user has not addressed.

**Q129: What are the tradeoffs between controlled and uncontrolled inputs?**

Mental model: Controlled inputs take `value` + `onChange` from React (or from `Controller`). Uncontrolled inputs keep the DOM as the source until submit (`register` + refs). React Hook Form prefers uncontrolled native inputs for fewer renders, and `Controller` when the widget is controlled (Mantine).

Example: A native title `<input {...register('title')}>` today. A Mantine `TextInput` on day 5 needs `Controller` because it expects to be controlled.

Failure / tradeoff: Fully controlled forms re-render on each keystroke. Fully uncontrolled custom widgets often drop the latest value or break accessibility if you fight their `value` prop.

## Retro

- Built:
- Built without help:
- Still unclear:
- Bug / incident:
- Tomorrow's first ten minutes: open day-04 `learn.md` (fetch in a page, no cache)

## If you missed this day

Resume with this day folder. Do not skip ahead.
