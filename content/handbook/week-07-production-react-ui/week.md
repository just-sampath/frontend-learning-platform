# Week 7: Production React UI, Routing, URL State, and Forms

Main project: **IssueOps**

Milestone: **Milestone 1: routed product shell and validated issue workflow**

## Outcome

Add one UI library and one focused library per production concern while preserving explicit ownership: Mantine for UI, Router for navigation, URL for filters, React Hook Form for form state, and Zod for validation.

## Prerequisites

- [ ] Task Board passes
- [ ] Can explain local state, reducer, effect, and component tests
- [ ] Can build strict React TypeScript components without a library

## Tools used

- React
- TypeScript
- Mantine
- React Router
- React Hook Form
- Zod
- Vitest and RTL

## Not used this week

- Redux until Week 8
- RTK Query until Week 8
- real backend until Week 9
- Next.js

## Daily map

| Day | Learning | Mini-project | Main-project slice |
|---|---|---|---|
| Day 1, Monday | Stories, folders, and state categories | Support dashboard planner | Run the Exact frontend scaffold in project.md. Use Node 24 LTS, open the untouched template once, and commit the lockfile before deleting sample files. |
| Day 2, Tuesday | Routing, params, and the URL | Conference session directory | Install the pinned routing major with `npm install react-router@8`. React Router 8 requires Node 22.22 or newer and React 19.2.7 or newer; the project scaffold already meets that floor. Wrap the tree with `BrowserRouter` in `src/main.tsx` or `src/app/providers.tsx`. |
| Day 3, Wednesday | Forms, Zod, and field errors | Workshop registration | Run `npm install react-hook-form@7 zod@4 @hookform/resolvers@5`. Commit the resulting lockfile change before writing the first form. |
| Day 4, Thursday | Fetch in a page, and why it will hurt | Book search (visible double-fetch) | Run `npm install -D msw@2`, then initialise its browser worker. Run `npx msw init public/ --save`. Create `src/mocks/browser.ts` with `setupWorker(...handlers)`. Start that worker from `src/main.tsx` **before** `render`, and only in development. |
| Day 5, Friday | Mantine, wrapping, and error boundaries | Team directory shell | Run `npm install @mantine/core@9.5 @mantine/hooks@9.5` and `npm install -D postcss postcss-preset-mantine postcss-simple-vars`. Then follow the Mantine Vite guide for the PostCSS file and `@mantine/core/styles.css` import. |
| Day 6, Saturday | Milestone integration and demonstration | No separate mini-project | Complete the weekly milestone |
| Day 7, Sunday | Retrieval, retrospective, and planning | No mini-project | No feature work |

## Time

- Monday to Friday: 4 to 6 focused hours
- Saturday: 8 to 10 focused hours on the main milestone
- Sunday: 60 to 90 minutes, then stop

## Weekly gate

The five weekly questions are Q136 to Q140. Attempt them on Sunday after demonstrating the milestone. The practical gate is Saturday's milestone, not a second Sunday project.

Read [project.md](project.md), then open only today's folder.
