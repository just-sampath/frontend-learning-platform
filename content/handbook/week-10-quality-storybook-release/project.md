# IssueOps: Milestone 4: production-quality release and handoff

## Product and user

IssueOps reaches a portfolio-ready release with evidence of quality and a reproducible handoff.

Priya's critical triage, creation, and status workflows must remain reliable across errors, keyboard input, responsive layouts, and a deployed environment.

## Problem this milestone solves

A feature-complete demo is not production quality unless risks are protected, difficult states are reviewable, releases are repeatable, and failures are diagnosable.

## Picture the finished result

The IssueOps application itself should remain familiar. This milestone adds a review surface around it. Storybook acts like a component showroom: the left side lists components and the main canvas shows one component in a chosen state. CI, deployment, and handoff documents provide evidence that another developer can reproduce the release.

For the product, polish means predictable states and accessible interactions, not decorative animation. A reviewer should be able to open the deployed app, complete its main journey, open Storybook, inspect difficult states such as empty, error, and long content, then follow the README without asking for hidden setup steps.

```text
Deployed IssueOps              Storybook
┌ Routes and workflows ────┐   ┌ Components │ Canvas ───────────┐
│ Login                    │   │ IssueRow    │ High priority     │
│ Issue list and details   │   │ StatusTag   │ Long title        │
│ Create and edit          │   │ EmptyState  │ Error state       │
│ Settings                 │   │ Dialog      │ Keyboard example  │
└──────────────────────────┘   └────────────────────────────────┘
```

Use the [official Storybook home page](https://storybook.js.org/) to understand the catalogue and canvas layout. Build stories for IssueOps components and states only. A large generic design system is out of scope.

## Inherited baseline

- [ ] IO-01 through IO-18 are complete
- [ ] Express remains in-memory and intentionally shallow
- [ ] MSW mirrors the API contract
- [ ] Current test coverage is focused but incomplete

## Quality-tool installation sequence

Install tools only on the day that uses them, always from `issueops/`:

- Monday: `npm install -D vitest@4.1 @vitest/coverage-v8@4.1`
- Tuesday: `npm install -D jsdom @testing-library/react@16 @testing-library/jest-dom@6 @testing-library/user-event@14`
- Thursday: `npm install -D @playwright/test@1`, then `npx playwright install chromium`
- Friday: `npm install -D @axe-core/playwright@4`, then install the required Firefox and WebKit engines
- Saturday: initialise Storybook from the exact command in day 6

MSW 2 is already installed. Keep one Vitest configuration and one Playwright configuration. Do not add Jest, Cypress, or a second component-test runner.

## Scope owned by this week

- [ ] IO-19 Write a risk-based test plan and add unit/component integration coverage for critical list, form, auth, mutation, and error behaviours.
- [ ] IO-20 Add Playwright E2E for login, filtered queue deep link, create issue, optimistic status success, and protected-operation denial.
- [ ] IO-21 Add Storybook for product-specific components and loading, empty, error, long-content, permission, and interaction states.
- [ ] IO-22 Complete automated plus manual accessibility audit and repair critical keyboard, focus, name, contrast, zoom, and dialog issues.
- [ ] IO-23 Measure one real performance scenario, implement only evidence-backed repair, and record before/after results.
- [ ] IO-24 Add CI gates, deploy frontend and API to chosen compatible hosts, run post-release smoke tests, and finish README, ADR, test plan, and runbook.

## Screens

- All existing screens
- Published or locally reviewable Storybook
- CI results
- Deployed frontend and API
- Documentation set

## Domain objects

- Test risk matrix
- Story state catalogue
- Accessibility defect log
- Performance scenario and baseline
- Release environment and smoke checklist
- ADR for Redux/RTK Query and hosting

## Required states and boundaries

- [ ] Every prior named UI state represented by test or story according to risk
- [ ] E2E auth and core issue journey
- [ ] Keyboard and 200% zoom
- [ ] Slow and failed API
- [ ] Production CORS and direct route
- [ ] Rollback or redeploy procedure

## File ownership

- `issueops/TEST_PLAN.md`: risks and test levels
- `issueops/e2e/`: Playwright journeys
- `issueops/src/**/*.stories.tsx`: product-specific stories
- `issueops/ACCESSIBILITY_AUDIT.md`: manual and automated findings
- `issueops/PERFORMANCE.md`: scenario and evidence
- `issueops/.github/workflows/quality.yml`: checks
- `issueops/ADR/`: state and hosting decisions
- `issueops/RUNBOOK.md`: release, smoke, rollback, common failures
- `issueops-api/README.md`: environment and limitations

Before editing a file, say its responsibility aloud. Split a file when it owns unrelated reasons to change.

## Quality bar

- [ ] Tests assert behaviour
- [ ] No flaky arbitrary sleeps
- [ ] Storybook covers product states not Mantine primitives
- [ ] A11y automation limitations documented
- [ ] Performance measured
- [ ] CI reproducible locally
- [ ] Secrets only on server host
- [ ] Release smoke tested

## Acceptance

- [ ] All IO-19 through IO-24 pass
- [ ] CI passes from a clean checkout
- [ ] Critical E2E tests pass against release-like environment
- [ ] Storybook contains required product states
- [ ] No critical keyboard or automated a11y issue remains
- [ ] Performance document contains comparable numbers
- [ ] Deployed smoke checklist passes
- [ ] Another developer can run and release from docs

## Out of scope

- New issue features
- Database
- Full Sentry monitoring
- Micro-frontends
- 100% coverage
- All-browser exhaustive matrix

## Demonstration

1. Run the local quality command
2. Show risk-to-test mapping
3. Open Storybook failure states
4. Complete keyboard journey
5. Show performance trace evidence
6. Open deployed core flow
7. Explain one ADR and rollback

## Handoff

IssueOps is complete after Week 10. Weeks 11 through 14 build a separate Next.js flagship, FlowOps, and reuse the same engineering discipline without changing IssueOps scope.
