# Week 8: State Architecture with Redux Toolkit, RTK Query, and MSW

Main project: **IssueOps**

Milestone: **Milestone 2: traceable client state and production-style API cache**

## Outcome

Learn the state decision first, then Redux Toolkit and RTK Query as one coherent production path. MSW remains the controlled HTTP backend until Express arrives in Week 9, so every network state stays reproducible.

## Prerequisites

- [ ] IssueOps Milestone 1 passes
- [ ] Can classify URL, form, local, and async route state
- [ ] Can write a React reducer and user-visible component test

## Tools used

- Redux Toolkit
- React Redux
- RTK Query
- MSW
- Redux DevTools
- existing IssueOps stack

## Not used this week

- TanStack Query
- Zustand
- real Express API until Week 9
- Next.js

## Daily map

| Day | Learning | Mini-project | Main-project slice |
|---|---|---|---|
| Day 1, Monday | State classification and Context comparison | Notification Preference Centre | Write IssueOps state ownership decisions before store setup and identify the two justified client slices. |
| Day 2, Tuesday | Redux Toolkit store, slices, actions, and DevTools | Redux Shopping Basket | Run `npm install @reduxjs/toolkit@2 react-redux@9`. Configure the IssueOps store and implement only the approved client-state slices. RTK Query is already included in Redux Toolkit and enters the app on Thursday. |
| Day 3, Wednesday | Selectors, normalisation, and common async-thunk code | Normalised Team Directory | Add IssueOps selectors, bounded recent-ID behaviour, and draft integration without creating duplicated server data. |
| Day 4, Thursday | RTK Query and controllable HTTP with MSW | RTK Query Book Catalogue | Replace the IssueOps plain fetch client with RTK Query for list, detail, create, status, assignment, and comments placeholder contracts. Keep and expand the existing MSW handlers. |
| Day 5, Friday | Invalidation, optimistic updates, and rollback | Optimistic Reaction Board | Finish IssueOps cache invalidation, optimistic status mutation, failure tests, and IO-07 through IO-12. |
| Day 6, Saturday | Milestone integration and demonstration | No separate mini-project | Complete the weekly milestone |
| Day 7, Sunday | Retrieval, retrospective, and planning | No mini-project | No feature work |

## Time

- Monday to Friday: 4 to 6 focused hours
- Saturday: 8 to 10 focused hours on the main milestone
- Sunday: 60 to 90 minutes, then stop

## Weekly gate

The five weekly questions are Q156 to Q160. Attempt them on Sunday after demonstrating the milestone. The practical gate is Saturday's milestone, not a second Sunday project.

Read [project.md](project.md), then open only today's folder.
