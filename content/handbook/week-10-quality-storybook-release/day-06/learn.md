# Day 6: Integrate and demonstrate

intended weekday: Saturday

## Time

Use 8 to 10 focused hours. This is the main-project day.

## Goal

Complete IssueOps Milestone 4 as a deployed, tested, accessible, measured, and documented portfolio case study.

## Order

1. Freeze feature scope
2. Finish risk-based tests and E2E
3. Finish Storybook
4. Finish accessibility repairs
5. Finish performance evidence
6. Run clean quality gate
7. Deploy frontend and API
8. Run public smoke
9. Finish ADR, README, runbook, and demo

## Interview questions

Attempt these after the milestone works.

- **Q196:** Design a balanced test strategy for IssueOps.
- **Q197:** Explain a defect that each test level would be best at finding.
- **Q198:** Walk through an accessibility audit of the issue form.

Stop when the acceptance list passes. Do not redesign a working milestone.

## First Storybook slice

This is the first Storybook build, not a full design-system project. Time-box setup and the first three product stories to 90 minutes. Use the [Storybook interaction-testing guide](https://storybook.js.org/docs/writing-tests/interaction-testing) and [accessibility-testing guide](https://storybook.js.org/docs/writing-tests/accessibility-testing).

1. From `issueops/`, run `npm create storybook@latest --features docs test a11y`. The current setup should install Storybook 10.4 with React/Vite support. Keep its generated `.storybook/` configuration and lockfile changes inside the existing app. Do not create another repository.
2. Reuse the real Mantine theme through one preview decorator. Do not recreate providers inside every story.
3. Add stories for `IssueStatusBadge`, the list's loading/empty/error states, and one `IssueForm` validation state. These are product states, not a gallery of Mantine buttons.
4. Add one interaction that submits invalid input and asserts the visible error. Run the accessibility addon on the same story.
5. Add Storybook build and test commands to the local quality gate. Week 14 expands this pattern for FlowOps.

Pass when the stories render without a live API, use the product theme, expose hard states, and pass the interaction and accessibility checks. If setup consumes the time box, keep three stories and move optional polish to Recovery.
