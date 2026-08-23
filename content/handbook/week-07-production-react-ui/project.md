# IssueOps: Milestone 1: routed product shell and validated issue workflow

## Product and user

IssueOps is an internal issue-tracking product for a software support team.

Priya triages issues, creates well-validated reports, inspects details, and shares filtered queues with teammates.

## Problem this milestone solves

The first milestone needs realistic navigation and forms but should not mix those responsibilities with global state or a remote cache yet.

## Repository layout

The SPA root is `issueops/`; it is not nested under another frontend folder. Week 9 adds a sibling `issueops-api/` repository for Express. Keep these names through Week 10 so every later path in the handbook remains literal.

## Exact frontend scaffold

Use Node 24 LTS. Run these commands from the folder that will contain the repository. Do not use `--force` or `--legacy-peer-deps` to hide a version conflict.

```bash
npm create vite@8 issueops -- --template react-ts
cd issueops
npm install
npm install react@19.2.7 react-dom@19.2.7
npm install -D vite@8 typescript@7 @types/react@19 @types/react-dom@19
npm run dev
```

Open the untouched template once, stop the server, and commit `package.json` plus `package-lock.json`. The lockfile is part of the reproducible setup. Delete sample files only after that baseline works.

## Picture the finished result

IssueOps should feel like a small internal tool with a stable application shell. A side or top navigation stays visible while the route content changes. The issue list is the default screen, with filters above rows that show identifier, title, priority, status, and assignee. Selecting a row opens a separate details route. Creating an issue uses a full form, not a cramped card.

Loading, empty, error, and not-found states should occupy the same content area so the shell does not jump around. The Settings route is intentionally small. It proves routing and preference handling without becoming a second product.

```text
┌ IssueOps ──────────────────────────────────────────────────┐
│ Issues   New issue   Settings                              │
├────────────────────────────────────────────────────────────┤
│ Issues                              [Create issue]          │
│ [Search        ] [Status ▾] [Priority ▾]                   │
│ IO-104  Login loop            High   Open       Maya       │
│ IO-103  Export is delayed     Med    Investigating  Arun   │
│ IO-102  Wrong invoice total   High   Resolved   Priya      │
└────────────────────────────────────────────────────────────┘
```

Study how filters, columns, and status information are arranged in [Sentry's issue views documentation](https://docs.sentry.io/product/issues/issue-views/). IssueOps needs its own simpler information model and must use the routes listed below.

## Inherited baseline

- [ ] This is a new project
- [ ] React and TypeScript fundamentals from Task Board are expected
- [ ] Component accessibility and responsive quality remain mandatory

## Scope owned by this week

- [ ] IO-01 Create a Mantine AppShell with responsive navigation and a small product theme.
- [ ] IO-02 Add routes for /issues, /issues/new, /issues/:issueId, /settings, and a not-found screen.
- [ ] IO-03 Build an issue list through a thin fetch client and an MSW HTTP contract with initial loading, empty, error, retry, and success states.
- [ ] IO-04 Store query, status, priority, assignee, and sort in URL search parameters with Back/Forward support.
- [ ] IO-05 Build the create-issue form with React Hook Form and Zod, including accessible field and server-style form errors.
- [ ] IO-06 Add issue detail with status, description, reporter, assignee, timestamps, comments placeholder, and scoped error recovery.

## Screens

- /issues list and filters
- /issues/new validated form
- /issues/:issueId details
- /settings small preference screen
- * not-found

## Domain objects

- Issue: id, title, description, status, priority, reporter, assignee, createdAt, updatedAt
- IssueFilters from URL
- CreateIssueInput parsed by Zod
- RequestState for plain HTTP operations

## Required states and boundaries

- [ ] List loading, empty, error, success
- [ ] No filtered results
- [ ] Invalid form fields
- [ ] Server-style form error
- [ ] Issue not found
- [ ] Long content
- [ ] Mobile navigation
- [ ] Unsaved form changes warning if implemented

## State ownership for this milestone

| Value | Owner | Reason |
|---|---|---|
| Issue records and request status | Plain fetch client plus MSW HTTP contract | The server-shaped source is outside React; Week 8 replaces only the client cache layer |
| Search, status, priority, sort, page | URL search parameters | Refresh, sharing, and Back/Forward must preserve them |
| Create and edit drafts | React Hook Form | Temporary editable fields and validation belong to the form |
| Open dialog or mobile navigation | Local component state | One small UI region owns it |
| Colour scheme | Mantine provider | Theme concern, not issue-domain state |
| Derived counts and filtered labels | Render calculation | They can be calculated from current source values |

## File ownership

- `issueops/src/app/router.tsx`: route map
- `issueops/src/app/AppShell.tsx`: shared product shell
- `issueops/src/app/theme.ts`: Mantine theme
- `issueops/src/features/issues/api/issuesApi.ts`: thin fetch functions with no cache
- `issueops/src/mocks/seed.ts, handlers.ts, and browser.ts`: local HTTP contract and development worker
- `issueops/src/features/issues/components/`: product components
- `issueops/src/features/issues/forms/issueSchema.ts`: Zod input rules
- `issueops/src/features/issues/routes/`: route-level composition
- `issueops/src/shared/`: product wrappers and error UI

Before editing a file, say its responsibility aloud. Split a file when it owns unrelated reasons to change.

## Quality bar

- [ ] One product theme
- [ ] Links and direct routes work
- [ ] URL is filter source of truth
- [ ] Form schema does not live in a page component
- [ ] HTTP access is behind plain typed functions
- [ ] Error boundary scope is deliberate
- [ ] No global server-data store yet

## Acceptance

- [ ] Every route supports direct navigation
- [ ] Filters survive copy and Back/Forward
- [ ] Form is fully keyboard operable and errors are associated
- [ ] All list and detail failure states can be demonstrated
- [ ] Mantine is themed rather than restyled randomly
- [ ] No Redux or query library is installed

## Out of scope

- Redux
- RTK Query
- A real Express API; MSW is the deliberate local HTTP contract
- Authentication
- Comments behaviour
- Deployment

## Demonstration

1. Navigate every route directly
2. Share a filtered issue URL
3. Use Back/Forward
4. Submit invalid then valid issue
5. Force list error and retry
6. Open an unknown issue and recover

## Handoff

Week 8 inherits the same routes, components, and MSW contract, replaces the plain fetch client with RTK Query, and introduces justified Redux client state. Do not build the API cache now.
