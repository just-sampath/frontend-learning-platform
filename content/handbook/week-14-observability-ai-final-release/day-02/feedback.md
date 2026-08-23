# Day 2 feedback

intended weekday: Tuesday

Attempt questions closed book first.

## Model answers

**Q264: How is an interaction story different from a static story?**

Mental model: A static story asserts that a prepared state renders. An interaction story uses a play function to perform user actions and then assert the document. The Vitest addon runs that play in a browser so CI can fail.

Example: The booking dialog `FilledForm` play that types a name, submits, and expects confirmation; or FlowOps configuration panel emptying a required field and expecting the associated error.

Failure / tradeoff: A play that only clicks and never asserts is a demo, not a test. Sleeps instead of finding elements by role make the story flake.

**Q265: What accessibility assurance can Storybook automation provide?**

Mental model: Axe on a story finds detectable issues: missing names, some contrast problems, duplicate ids. It does not prove keyboard completeness, screen-reader wording, or that focus returns when a modal closes.

Example: Removing the confirm-field label in the scratch `ConfirmDelete` story failed a11y. The booking dialog still needed a manual tab check for focus return.

Failure / tradeoff: Treating "0 axe violations" as "accessible" ships a canvas editor nobody can use from the keyboard.

**Q266: Why should failure states be represented in Storybook?**

Mental model: Failure is a product state. If it is not a story, nobody will notice when the error copy, association, or layout breaks. Tests and reviews will only see the happy path.

Example: Booking dialog `ServerFailure` stays open with a text error. FlowOps `StreamConnectionBanner / Disconnected` and `RunStatusBadge / Failed` exist without starting a run.

Failure / tradeoff: Faking failure by unplugging Wi-Fi during a demo is not reproducible, and you will not do it in CI.

## Retro

- Built:
- Built without help:
- Still unclear:
- Bug / incident:
- Tomorrow's first ten minutes: confirm the Storybook Vitest command still runs

## If you missed this day

Resume with this day folder. Do not skip ahead.
