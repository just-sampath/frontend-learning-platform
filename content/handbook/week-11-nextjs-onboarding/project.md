# FlowOps: Milestone 1: application shell, data boundaries, and resumable onboarding

## Product and user

FlowOps is a workflow-automation product inspired by the learner's RPA domain knowledge. Teams create workflows, configure steps, run them, and inspect live execution logs.

Devika, an operations lead, wants to choose a template, understand the product, create her first workflow, and eventually see a successful run.

## Problem this milestone solves

The first milestone must establish routes, server/client boundaries, loading and error behaviour, and onboarding that survives refresh. Onboarding cannot be marked complete until a real workflow run succeeds in Week 13.

## Exact scaffold

From the folder that will contain the repository, use Node 24 LTS:

```bash
mkdir flowops
cd flowops
npx create-next-app@16.3 web
mkdir api
```

Choose TypeScript, App Router, npm, no Tailwind, and no `src/` directory when the scaffold asks. Keep the default `@/*` alias. After the untouched app runs once, install Mantine 9.5 in `web/` as described on day 1 and commit the lockfile. The application routes stay under `flowops/web/app/`; domain and boundary modules stay under `flowops/web/src/`.

Use `(marketing)` for the landing route, `(shell)` for workflow and run routes that share AppShell, and `(onboarding)` for the quieter onboarding layout. Route-group names never appear in the URL.

## Web dependencies for the flagship

After the untouched Next.js page runs, execute these commands from `flowops/web/`:

```bash
npm install react@19.2.7 react-dom@19.2.7 @mantine/core@9.5 @mantine/hooks@9.5 zod@4 server-only
npm install -D vitest@4.1 postcss postcss-preset-mantine postcss-simple-vars
```

Add `"test": "vitest run"` and `"test:watch": "vitest"` scripts. Run the untouched app. Use `npx vitest run --passWithNoTests` once to verify the runner without weakening the real `test` script; by Friday, the onboarding transition tests must make `npm test` pass normally. Commit `package.json` and `package-lock.json`. This baseline supports Week 11 onboarding tests and the later workflow schemas. Do not install Redux, React Flow, a database client, or Storybook yet.

## Picture the finished result

FlowOps starts with a public landing page that explains the product in plain language. Entering the app begins a short onboarding flow with one decision per step and a visible progress indicator. Once inside, the workflow list becomes the home base. It shows saved workflows, status, last update, and a clear action to create one.

The editor and run pages are placeholders in this milestone, but they must look intentional. A placeholder states what the route is for and where the user can go next. Loading, error, and not-found boundaries keep the surrounding shell visible.

```text
Landing
┌ FlowOps ─────────────────────┐
│ Automate routine team work   │
│ [Get started]  How it works  │
└──────────────────────────────┘
               ↓
Onboarding
┌ Step 1 of 3 ────────────────┐
│ Team and goal               │
│ [field or choice]           │
│ [Back]          [Continue]  │
└─────────────────────────────┘
               ↓
Workflow list
┌ Workflows              [New] ┐
│ Expense approval  Published  │
│ Daily report      Draft      │
└──────────────────────────────┘
```

Study the route hierarchy and responsive shell shown in the [official Next.js dashboard course](https://nextjs.org/learn/dashboard-app). FlowOps is a workflow product, so use the reference to understand page relationships, not to copy its financial content or styles.

## Inherited baseline

- [ ] This is a new flagship project
- [ ] IssueOps patterns for state, forms, tests, accessibility, and documentation may be reused conceptually, not copied blindly
- [ ] Redux Toolkit is available only for complex client state; server data should follow Next.js guidance

## Scope owned by this week

- [ ] FO-01 Create App Router routes for /, /onboarding, /workflows, /workflows/new, /workflows/[workflowId], and /runs/[runId].
- [ ] FO-02 Build a Mantine application shell with server-renderable navigation structure and minimal client interactivity.
- [ ] FO-03 Render a seeded workflow list through an async Server Component data boundary and add a small client filter without moving initial data to RTK Query.
- [ ] FO-04 Implement route-level loading, error, and not-found states for workflow resources.
- [ ] FO-05 Build resumable onboarding for welcome, goal, template, and editor handoff with guarded URL steps and an opaque httpOnly demo-session cookie and an in-memory, server-owned onboarding record.
- [ ] FO-06 Define an activation contract: onboarding remains in_progress after template selection and records complete only after a successful first run in Week 13.

## Screens

- /: landing and product explanation
- /onboarding?step=: resumable onboarding
- /workflows: server-rendered list plus client filter
- /workflows/new?template=: editor placeholder handoff
- /workflows/[workflowId]: detail placeholder
- /runs/[runId]: run placeholder
- loading/error/not-found boundaries

## Domain objects

- WorkflowSummary: id, name, status, updatedAt, stepCount
- WorkflowTemplate: id, name, goal, stepTypes
- OnboardingState: schemaVersion, goal, templateId, reachedStep, activationStatus
- DemoSession: opaque random ID in an httpOnly cookie; record stored on the server
- Allowed onboarding transitions
- Server DataResult or error policy

## Required states and boundaries

- [ ] No workflows
- [ ] Several workflows
- [ ] Long name
- [ ] Slow server data
- [ ] Server data error
- [ ] Unknown workflow
- [ ] First visit
- [ ] Resumed onboarding
- [ ] Invalid future-step deep link
- [ ] Template unavailable
- [ ] Onboarding awaiting first successful run

## File ownership

- `flowops/web/app/(marketing)/page.tsx`: landing
- `flowops/web/app/(shell)/layout.tsx`: authenticated-style shell
- `flowops/web/app/(shell)/workflows/page.tsx`: server list
- `flowops/web/app/(shell)/workflows/loading.tsx and error.tsx`: boundaries
- `flowops/web/app/(shell)/workflows/[workflowId]/page.tsx`: detail
- `flowops/web/app/(onboarding)/onboarding/page.tsx`: server wrapper
- `flowops/web/src/features/onboarding/domain/`: serialisable state and transition rules
- `flowops/web/src/features/onboarding/server/onboardingStore.ts`: server-only in-memory records keyed by demo session
- `flowops/web/src/features/onboarding/actions.ts`: authorised Server Actions
- `flowops/web/src/features/onboarding/ui/`: routed step UI
- `flowops/web/src/features/workflows/server/`: server-only data module
- `flowops/web/src/features/workflows/client/`: client filter
- `flowops/web/src/shared/`: product wrappers

Before editing a file, say its responsibility aloud. Split a file when it owns unrelated reasons to change.

## Quality bar

- [ ] Server Component by default
- [ ] use client only at interactive boundary
- [ ] Serialisable cross-boundary props
- [ ] No browser storage read during server render; no identity decision trusted from the client
- [ ] URL step validated
- [ ] Onboarding state machine separate from Stepper UI
- [ ] Static and user-specific data freshness decisions documented

## Acceptance

- [ ] Every route can be opened directly
- [ ] Server and Client Component choices are documented
- [ ] Workflow list initial data is server-fetched
- [ ] Client filter does not require making the whole page client-side
- [ ] Onboarding refresh restores safely
- [ ] Future steps are guarded
- [ ] Template selection hands off to editor placeholder
- [ ] Completion is not set before a successful run

## Out of scope

- Editable workflow graph
- Publish
- Run transport
- SSE
- Virtualised logs
- Storybook
- Monitoring
- Database
- Auth expansion

## Demonstration

1. Open routes directly
2. Explain one server/client boundary
3. Throttle workflow list
4. Trigger not-found
5. Start onboarding and refresh
6. Attempt a future deep link
7. Select template and show incomplete activation state

## Handoff

Week 12 inherits the /workflows/new handoff and builds the editor. It may mark the editor step complete only when a valid workflow is published; overall onboarding remains incomplete until Week 13 run success.

## Authentication and persistence boundary

IssueOps and FlowOps deliberately use different delivery shapes. IssueOps is an SPA calling Express with a short-lived Bearer JWT held in memory. FlowOps uses a small httpOnly demo-session cookie because Server Actions execute on the Next.js server. Do not combine both schemes in one app.

The FlowOps cookie contains only an opaque random demo-session ID. It never contains onboarding JSON. The onboarding record lives in an in-memory server map and disappears on restart. Every Server Action reads the session and checks access inside the action. Origin checks and Proxy redirects are useful boundaries, but neither replaces authorisation. A database, durable session store, rotation, multi-instance coordination, and production identity provider remain out of scope.
