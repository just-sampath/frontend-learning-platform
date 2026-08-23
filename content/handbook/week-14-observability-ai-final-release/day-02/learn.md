# Day 2: Interaction tests, accessibility, CI

intended weekday: Tuesday

## Time

60 to 75 minutes. Stop when the timer ends.

## The idea

A **static story** renders a state you prepared with args. An **interaction story** goes further: a **play function** runs after render and pretends to be a user, click, type, tab, then **asserts** what the document now shows.

Storybook 10.4 runs those plays through **`@storybook/addon-vitest`**. Stories become Vitest tests in a real browser (Playwright Chromium). A `package.json` script such as `vitest --project=storybook` is what CI should call. Watching the Storybook UI locally is not CI.

The **a11y addon** runs axe on the rendered DOM. It can fail a story for a missing name, a contrast miss, or a duplicate label. That is **detectable** accessibility. It cannot prove that a canvas editor is usable with a keyboard, or that a status message is announced, or that focus returns to the opener when a dialog closes. You still tab through the real widget.

Query the canvas by role and name first, not `data-testid`. Await `userEvent` and `expect` so the Interactions panel can step through failures.

Failure states belong in the catalogue. A dialog that only has a "success" story will not catch the server-error copy or the focus trap.

## Wrong model

"If the story renders, the component works. Axe green means accessible."

Render tests miss clicks. Axe misses keyboard contracts.

## Tasks

1. Read: [Storybook: interaction tests](https://storybook.js.org/docs/writing-tests/interaction-testing) (20 min). Note `canvas`, `userEvent`, `expect` from `storybook/test`.
2. Read: [Storybook: accessibility tests](https://storybook.js.org/docs/writing-tests/accessibility-testing) (15 min). Note how the a11y addon ties to the Vitest addon.
3. Experiment in `frontend-labs/week-14-scratch/` (25 min):
   - Add `@storybook/addon-vitest` and `@storybook/addon-a11y` if they are not there (`npx storybook add @storybook/addon-vitest`, then `npx storybook add @storybook/addon-a11y`).
   - Write a tiny `ConfirmDelete` control: a button that opens a native `dialog` or a Mantine modal, a labelled confirm field, a confirm button.
   - Static story: closed.
   - Play story: open, type, confirm, assert the success text. Query by role and name.
   - A second story with the confirm field unlabelled. Run a11y and watch it fail. Restore the label.
   - Run the Storybook Vitest project from the terminal once. Note the command you used.
4. Write without looking: static versus interaction story; what axe can fail; what it cannot; why CI must run the Vitest project.

## Know for sure

- Play function
- Interaction story versus static story
- `@storybook/addon-vitest` (terminal and CI)
- `@storybook/addon-a11y` / axe limits
- Role and name queries
- Failure and error stories

## Interview questions (attempt before feedback.md)

- **Q264:** How is an interaction story different from a static story?
- **Q265:** What accessibility assurance can Storybook automation provide?
- **Q266:** Why should failure states be represented in Storybook?

## Next

Open [mini-project.md](mini-project.md) in this folder.
