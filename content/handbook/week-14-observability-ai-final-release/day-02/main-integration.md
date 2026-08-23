# Main project: today's slice

intended weekday: Tuesday

Project: FlowOps (phase 4 of 4)

## Add

1. Install and configure `@storybook/addon-vitest` and `@storybook/addon-a11y` in `flowops/web` if day 1 did not.
2. Interaction stories for **NodeConfigurationPanel**: open or focus the selected-node form, change a required field to empty, submit or blur, assert the associated validation message.
3. Interaction story for **WorkflowValidationSummary** (week 12 may have called this `ValidationList` or `WorkflowSummary`: do not invent a second component). With a disconnected-node fixture, assert the issue text and node id are visible. Do **not** add jump-to-canvas navigation this week. That would be a new product feature.
4. One onboarding-step interaction: the user can continue from the current step shell when the step is valid, and cannot mark the flow complete from this story.
5. Turn a11y checks on for the critical stories: validation summary, configuration panel, run badge, stream banner, onboarding shell.
6. Add a CI job (or a step on the existing week-10 workflow) that runs the Storybook Vitest project. A failing a11y or play must fail the job.

## Done when

- [ ] `vitest --project=storybook` (or your script) is green locally.
- [ ] Configuration panel and validation summary plays assert user-visible behaviour.
- [ ] CI config exists in the repo, even if you have not pushed yet.
- [ ] No Mantine-primitive stories were added to "cover a11y".

## Do not

- `data-testid` as the first query.
- Skip a11y failures with a blanket disable on all stories.
- Start a visual-regression service.

## Next

Attempt Q264 to Q266 closed book, then open [feedback.md](feedback.md).
