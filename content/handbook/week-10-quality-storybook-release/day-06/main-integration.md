# Main project: weekly milestone

intended weekday: Saturday

## Goal

Complete IssueOps Milestone 4 as a deployed, tested, accessible, measured, and documented portfolio case study.

## Build order

1. Freeze feature scope
2. Finish risk-based tests and E2E
3. Finish Storybook
4. Finish accessibility repairs
5. Finish performance evidence
6. Run clean quality gate
7. Deploy frontend and API
8. Run public smoke
9. Finish ADR, README, runbook, and demo

## Done when

- [ ] IO-19 through IO-24 pass
- [ ] IO-01 through IO-18 still pass
- [ ] CI is green
- [ ] Public smoke passes
- [ ] No new product feature displaced quality work
- [ ] Handoff docs are executable

No deployment is required unless this week's project document explicitly makes it part of the milestone.

## Storybook gate

1. Run `npm create storybook@latest --features docs test a11y` from `issueops/`. Confirm `npm run storybook` starts and `npm run build-storybook` succeeds.
2. Add `"test-storybook": "vitest --project=storybook"` if the generated setup does not add it. Run it before release.
3. Reuse the real Mantine provider in `.storybook/preview.tsx`. Stories must not call Express.
4. Ship the product-state stories, invalid-form interaction, and accessibility checks listed in [learn.md](learn.md).
5. Run `npm ls storybook @storybook/react-vite` and record the installed 10.4 patch in `issueops/README.md`. Do not use `--force` to resolve an installation failure.
