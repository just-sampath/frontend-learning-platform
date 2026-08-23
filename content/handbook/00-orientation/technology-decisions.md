# Technology and State Decisions

## The beginner rule

One concern gets one primary tool. The course avoids teaching competing libraries in the same short period. The learner should understand the underlying problem deeply enough to evaluate alternatives later.

## Chosen stack and responsibility

| Concern | Course choice | First used | Owns | Does not own |
| --- | --- | --- | --- | --- |
| UI primitives and theme | Mantine | Week 7 | Accessible components, layout primitives, theme | Routes, business rules, server data |
| Routing in SPA | React Router | Week 7 | URL to screen mapping and navigation | Remote cache or form fields |
| Form lifecycle | React Hook Form | Week 7 | Registration, submission, field state, errors | Runtime trust or global app state |
| Runtime schemas | Zod | Week 5, deeper Week 7 | Parsing untrusted HTTP, storage, URL, and form data | Rendering or request cache |
| Complex client state | Redux Toolkit | Week 8 | Cross-feature client events and editor state | All local state or server data |
| Client-side server cache | RTK Query | Week 8 | Queries, mutations, cache, invalidation, optimistic patches | Server Component fetching or form drafts |
| HTTP mocking | MSW | Week 7 | Controllable network responses in development and tests | Application state |
| Backend understanding | Express | Week 9 | HTTP routes, middleware, validation, JWT, errors | Database or production backend architecture |
| Framework | Next.js App Router | Week 11 | Server/client route and rendering boundaries | Automatic justification for client code |
| Workflow canvas | React Flow | Week 12 | Canvas nodes, edges, viewport, interactions | Domain model, validation, persistence |
| Large-list rendering | TanStack React Virtual | Week 13 | Virtual row window | Fetching, caching, or data retention |
| Component workshop | Storybook | Week 10 and 14 | Isolated product states, interactions, documentation | Full product E2E |
| E2E | Playwright | Week 10 | Critical real-browser journeys and traces | Every business-rule permutation |
| Monitoring | Sentry or equivalent | Week 14 | Captured failures, release/source-map context | Application recovery or secret storage |

## Why Redux Toolkit and RTK Query

Redux Toolkit is the official recommended way to write Redux logic. RTK Query is included with Redux Toolkit and centralises endpoint definitions, query cache, mutations, and invalidation. This course chooses that pair because Redux remains common in established React codebases and production Redux exposure is a stated goal.

The course does not teach legacy hand-written Redux boilerplate as the primary path. It teaches the store, action, reducer, selector, and subscription mechanics, then uses Redux Toolkit. It briefly recognises `createAsyncThunk` because interviews and older codebases contain it, but IssueOps API data uses RTK Query.

Primary references: [Redux Toolkit today](https://redux-toolkit.js.org/introduction/why-rtk-is-redux-today), [RTK Query overview](https://redux-toolkit.js.org/rtk-query/overview).

## Why not TanStack Query or Zustand in this course?

They are valid tools, but adding them would create competing mental models during a 14-week beginner path. IssueOps uses Redux Toolkit plus RTK Query. FlowOps uses Redux Toolkit for editor state and Next.js server fetching for Server Components.

TanStack React Virtual appears in Week 13 only for virtualisation. It is a different package and responsibility from TanStack Query.

## Why Mantine but React Hook Form?

Mantine supplies the UI primitives and theme. React Hook Form supplies the form lifecycle, and Zod supplies runtime validation. Mantine has its own form package, but the course intentionally keeps one transferable RHF/Zod form path across Mantine and non-Mantine projects. This is a responsibility decision, not a claim that Mantine Form is poor.

## State ownership decision table

| Question | Owner | Examples |
| --- | --- | --- |
| Used by one component or small subtree? | Local useState/useReducer | Dialog open, non-navigational tab, draft keystroke |
| Shareable, bookmarkable, or controls navigation? | URL path/search params | Issue filters, sort, page, resource ID |
| Temporary editable fields and validation? | React Hook Form | Create issue, node configuration |
| Stable value transported through descendants? | Narrow Context | Theme provider, stable service, current workspace when appropriate |
| Complex client state used across features/routes? | Redux Toolkit slice | Cross-route draft, recent IDs, workflow editor graph/history |
| Remote resource fetched by an SPA client? | RTK Query | Issue list, detail, create and status mutation |
| Initial or server-rendered data in Next App Router? | Async Server Component or server data module | Workflow list and detail |
| Must survive refresh in a local-only app? | Versioned storage adapter | Task Board tasks |
| User-specific server-owned progress? | Opaque session plus server store | FlowOps onboarding and workflow drafts |
| Can be calculated from another source? | Derived calculation or selector | Filtered rows, totals, validity, counts |

## State anti-pattern checklist

- Do not store the same value in URL and Redux.
- Do not copy RTK Query server data into a normal slice.
- Do not put every form keystroke in Redux.
- Do not use an effect to calculate a value available during render.
- Do not persist transient selection, hover, providers, functions, or errors without a product requirement.
- Do not add memoisation without an identity or measured performance reason.
- Do not use Context merely to avoid passing one prop through two components.

## Next.js and Redux boundary

Current Redux Toolkit guidance for the Next.js App Router recommends server data fetching through async Server Components and RTK Query for client-only fetching. FlowOps follows that split. Redux editor state lives in a client boundary; initial workflow list and detail data remain server-owned.

Reference: [Redux Toolkit setup with Next.js](https://redux-toolkit.js.org/usage/nextjs).

## Version policy

This handbook records compatible starting majors verified on 22 August 2026. Before starting a project, confirm the current patched release in the official setup documentation, keep the stated major unless a migration is planned, and commit the lockfile. Do not mix tutorial code from another major without checking its migration notes.

## Authentication boundary

IssueOps teaches SPA-to-API authentication with a short-lived JWT held in memory and attached as a Bearer token. FlowOps later uses an opaque httpOnly demo-session cookie for Next.js Server Actions. They are separate project decisions, not two competing auth systems inside one app. In Week 13, authenticated same-origin Next.js endpoints check that session and proxy to an internal Express runner with a server-only key; the browser receives neither the key nor the internal origin. In both projects, the server checks identity and permission, secrets stay out of browser storage and logs, and the limitations are documented.
