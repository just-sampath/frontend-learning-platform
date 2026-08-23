# Day 2: Component tests, role and label

intended weekday: Tuesday

## Time

60 to 75 minutes. Stop when the timer ends.

## The idea

A **component test** renders a piece of UI in jsdom (or a similar document) and uses it the way a person does: find the control, type, click, read the message.

Testing Library's rule: the more the test resembles the way the software is used, the more confidence it gives. **Queries by role and label** are first because that is what keyboard and screen-reader users get. `getByRole('button', { name: 'Save' })` fails when the button has no accessible name. `getByTestId('save-btn')` does not.

A **user event** (`@testing-library/user-event`) fires the same sequence a pointer or keyboard would: focus, keydown, input, click. Calling `props.onSubmit({ title: 'x' })` skips the form.

A test is **too coupled to implementation** when a rename of a CSS class, a Mantine inner class, or a Redux field fails it, while the screen still works. Inspecting `useState` or `store.getState().issues.entities` from a form test is that trap.

Server-validation errors belong in this layer: submit data that passes the client schema, return a 409-shaped failure, and assert the **field** shows the server string.

## Wrong model

"If I assert the CSS class and the mock hook, I tested the component."

You tested your wiring diagram. A missing label still ships.

## Tasks

1. Read: [Testing Library: guiding principles](https://testing-library.com/docs/guiding-principles/) (10 min).
2. Read: [Testing Library: queries](https://testing-library.com/docs/queries/about/) (15 min). Stay with the priority list: accessible name, then text, then test id as last resort.
3. Read: [user-event: intro](https://testing-library.com/docs/user-event/intro) (10 min).
4. Experiment in `frontend-labs/scratch-week-10-component/` (20 min):
   - If the folder is empty, scaffold Vite **8** + React **19.2** + TypeScript **7.0**. In `vitest.config.ts` set `test.environment` to `'jsdom'`.
   - A form: labelled email field, submit button, a `div` that looks like a second button named Continue.
   - Query the real button by role and name. Query the email by label. Click submit with `userEvent`.
   - Add a test that finds the fake button with `document.querySelector('.btn')`. Rename the class. Watch only that test fail.
   - Try to `getByRole('button', { name: /continue/i })` on the `div`. It fails. That failure is the point.
5. Write without looking: query priority; what "implementation detail" means; how a server field error would show up in the test.

## Know for sure

- Component test
- Role and label queries
- User event
- Implementation detail
- Server error on a field, not only a toast

## Interview questions (attempt before feedback.md)

- **Q184:** Why does Testing Library recommend queries by role or label?
- **Q185:** What makes a component test too coupled to implementation?
- **Q186:** How would you test a form's server-validation error?

## Next

Open [mini-project.md](mini-project.md) in this folder.
