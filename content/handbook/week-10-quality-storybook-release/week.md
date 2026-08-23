# Week 10: Testing Strategy, Storybook, Accessibility, Performance, CI, and Release

Main project: **IssueOps**

Milestone: **Milestone 4: production-quality release and handoff**

## Outcome

Harden the complete IssueOps slice with risk-based tests, product-specific Storybook stories, manual accessibility, measured performance, continuous checks, deployment, and engineering documentation.

## Prerequisites

- [ ] IssueOps client and Express API integrate locally
- [ ] Can trigger the complete error matrix
- [ ] Can explain state ownership and HTTP contract

## Tools used

- Vitest
- React Testing Library
- MSW
- Playwright
- Storybook
- accessibility tooling
- CI
- chosen hosting

## Not used this week

- New product features
- Database
- advanced monitoring; full monitoring arrives Week 14
- visual-regression paid service requirement

## Daily map

| Day | Learning | Mini-project | Main-project slice |
|---|---|---|---|
| Day 1, Monday | Unit tests, behaviour not internals | Shopping basket rules | Run `npm install -D vitest@4.1 @vitest/coverage-v8@4.1`. Add stable `test` and `test:coverage` scripts. Then extract, if needed, pure functions for: URL search-param parsing (status, priority, sort, page), status-transition rules, and HTTP error mapping. Extraction is not a new feature. |
| Day 2, Tuesday | Component tests, role and label | Accessible account form | Run `npm install -D jsdom @testing-library/react@16 @testing-library/jest-dom@6 @testing-library/user-event@14`, configure the existing Vitest project for jsdom, and add component tests for `IssueForm`: client validation, successful submit payload, server-field error (the 409 mapping you already have). |
| Day 3, Wednesday | MSW integration, rollback, isolation | Flight search failures | MSW tests for the issue list page: loading, empty, server failure, retry. Reuse `issueops/src/mocks/server.ts`. |
| Day 4, Thursday | Playwright journeys, no sleep | Bookstore checkout journey | Run `npm install -D @playwright/test@1` and `npx playwright install chromium`. Add `issueops/playwright.config.ts` with a `webServer` (or documented commands) that starts the Vite **8** frontend and the Express API. |
| Day 5, Friday | Accessibility, WebKit, viewport units | Accessibility clinic | Run `npm install -D @axe-core/playwright@4`. Complete a keyboard walkthrough of login, list, filters, create, edit, and any dialog (delete confirm or similar). Write the notes in `WEBKIT_NOTES.md` or `PERFORMANCE.md` as listed below: keyboard notes may live at the top of `WEBKIT_NOTES.md`. |
| Day 6, Saturday | Milestone integration, Storybook foundation, CI, and release | No separate mini-project | Complete the weekly milestone |
| Day 7, Sunday | Retrieval, retrospective, and planning | No mini-project | No feature work |

## Time

- Monday to Friday: 4 to 6 focused hours
- Saturday: 8 to 10 focused hours on the main milestone
- Sunday: 60 to 90 minutes, then stop

## Weekly gate

The five weekly questions are Q196 to Q200. Attempt them on Sunday after demonstrating the milestone. The practical gate is Saturday's milestone, not a second Sunday project.

Read [project.md](project.md), then open only today's folder.
