# Day 6 feedback

intended weekday: Saturday

Attempt the questions before reading the answers.

## Model answers

**Q196: Design a balanced test strategy for IssueOps.**

Mental model: Many cheap unit tests for rules (parse, transitions, errors). Component tests for IssueForm, filters, empty/retry. MSW integration for list/empty/fail/404/create 409. A handful of Playwright journeys for login+filter, create, edit, forbidden, expiry. Keyboard and axe as a release gate, not as a substitute for journeys.

Example: This week's pyramid: Vitest parser tests, Testing Library on IssueForm, MSW on the list page, five Playwright files, WebKit as one Playwright project.

Failure / tradeoff: Only E2E is slow and vague. Only unit tests miss browser wiring, header attachment, and expiry recovery. A coverage percentage is not a strategy.

**Q197: Explain a defect that each test level would be best at finding.**

Mental model: Match the bug to the cheapest layer that can see it.

Example:

- Unit: illegal transition `open → done` is allowed because the table omitted a row.
- Component: Title has no label; `getByRole` cannot find the textbox.
- Integration: list retry never refetches because the click handler does not trigger the query.
- E2E: Member still deletes because the API skipped the role check while the button was hidden.

Failure / tradeoff: Using Playwright to catch the transition table means a long test for a millisecond rule. Using a unit test to catch a missing Authorization header means you never saw the browser.

**Q198: Walk through an accessibility audit of the issue form.**

Mental model: Keyboard first, then names, then errors, then contrast, then axe, then one screen-reader sample if you have one.

Example: Tab through IssueForm. Title, description, status, priority, Save. Visible `:focus-visible`. Submit empty: errors next to fields, `aria-invalid`, associated text. Colour not the only error signal. axe on the page. Note any Mantine combobox keyboard quirks in `WEBKIT_NOTES.md`.

Failure / tradeoff: Running axe only in CI and never tabbing will miss the `div` button and lost focus after a 409.

## Milestone record

- Demonstrated journey:
- Requirement that took longest:
- Defect reproduced:
- Evidence used:
- Root cause:
- Regression check:
- Scope deliberately left out:
- Focused time:
