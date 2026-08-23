# Week 5: TypeScript, Vite, Runtime Validation, Tests, and First Deployment

Main project: **Product Explorer**

Milestone: **Milestone 3: typed, tested, and deployed release**

## Outcome

Migrate a working JavaScript product to a real build tool, use strict TypeScript and runtime schemas at boundaries, add focused tests, and deploy only after understanding the build.

## Prerequisites

- [ ] Product Explorer Milestone 2 passes
- [ ] Can explain its async, URL, and storage ownership
- [ ] Can reproduce and debug a request failure

## Tools used

- Vite
- strict TypeScript
- Zod
- Vitest
- static hosting

## Not used this week

- React
- Redux
- backend
- CI pipeline

## Daily map

| Day | Learning | Mini-project | Main-project slice |
|---|---|---|---|
| Day 1, Monday | Types, unions, unknown and narrowing | Shipment Status Viewer | In the existing project, install `vite@8` and `typescript@7` as development dependencies. Keep `index.html` at the project root. Add scripts for `dev`, `typecheck`, `build`, and `preview`. This changes local tooling only; do not deploy today. |
| Day 2, Tuesday | Generics, keyof, and when to stop | Employee Directory Table | Make product sorting accept an explicit safe field type (`ProductSortField` from yesterday, or a `keyof` slice of `Product` if that set is exactly the sortable keys). |
| Day 3, Wednesday | Discriminated unions and impossible states | File Upload Queue | Replace boolean combinations (`isLoading`, `hasError`, leftover `data`) with a `RequestState` discriminated union: `idle`, `loading`, `success`, `error`. |
| Day 4, Thursday | Type erasure, Zod, and the trust boundary | Currency Rate Board | Add `src/domain/productSchema.ts`. Define a Zod 4 schema for one product and for an array of products. Import with `import { z } from "zod"`. |
| Day 5, Friday | Strict null, assertions, and converting JavaScript | Support Queue Type Rescue | Run `npm run typecheck`. Group errors by domain, API, URL, UI, and orchestration. Repair them in that order and run the app after each group. |
| Day 6, Saturday | Milestone integration and demonstration | No separate mini-project | Complete the weekly milestone |
| Day 7, Sunday | Retrieval, retrospective, and planning | No mini-project | No feature work |

## Time

- Monday to Friday: 4 to 6 focused hours
- Saturday: 8 to 10 focused hours on the main milestone
- Sunday: 60 to 90 minutes, then stop

## Weekly gate

The five weekly questions are Q096 to Q100. Attempt them on Sunday after demonstrating the milestone. The practical gate is Saturday's milestone, not a second Sunday project.

Read [project.md](project.md), then open only today's folder.
