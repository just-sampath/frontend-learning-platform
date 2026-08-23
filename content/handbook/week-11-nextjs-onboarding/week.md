# Week 11: Next.js App Router, Server and Client Boundaries, and Onboarding

Main project: **FlowOps**

Milestone: **Milestone 1: application shell, data boundaries, and resumable onboarding**

## Outcome

Start the flagship with Next.js fundamentals and a genuine onboarding flow before the workflow editor. The learner decides what runs on the server, what requires browser interactivity, and how onboarding reaches the product without claiming success too early.

## Prerequisites

- [ ] IssueOps release is complete
- [ ] Can explain React state and route ownership
- [ ] Can distinguish client cache from server fetching
- [ ] Can use Mantine and Redux Toolkit deliberately

## Tools used

- Next.js App Router
- React
- TypeScript
- Mantine
- Redux Toolkit for client-only state where justified
- server fetch/data module
- Server Actions, an opaque httpOnly demo-session cookie, and an in-memory onboarding store

## Not used this week

- Workflow canvas until Week 12
- Streaming until Week 13
- Monitoring until Week 14
- Database

## Daily map

| Day | Learning | Mini-project | Main-project slice |
|---|---|---|---|
| Day 1, Monday | App Router, layouts, and metadata | Developer Knowledge Base | Run the Exact scaffold in project.md: create `flowops/web` with Next.js **16.3.x**, TypeScript, App Router, no Tailwind, and no `src/` directory. Create the sibling `flowops/api/` placeholder. No `middleware.ts`. |
| Day 2, Tuesday | Server and Client Components | Team Availability Board | Under `src/features/workflows/`, add types and a server helper that returns a seeded list of four to eight workflows (`id`, `name`, `status`, `templateId`, `updatedAt`). Import `server-only` in that helper. |
| Day 3, Wednesday | Cache Components, Server Actions, and Proxy | News Digest | Enable `cacheComponents: true` in `flowops/web/next.config.ts`. |
| Day 4, Thursday | Loading, error, not-found, and streaming | Slow Recipe Portal | `app/(shell)/workflows/loading.tsx`: skeleton that matches the list (title + a few rows). The AppShell must remain visible. |
| Day 5, Friday | Resumable onboarding | Habit Tracker Stepper | Put `OnboardingState`, step IDs, `canEnterStep`, and `applyEvent` in `src/features/onboarding/domain/`. Test legal and illegal transitions without rendering a Stepper. |
| Day 6, Saturday | Milestone integration and demonstration | No separate mini-project | Complete the weekly milestone |
| Day 7, Sunday | Retrieval, retrospective, and planning | No mini-project | No feature work |

## Time

- Monday to Friday: 4 to 6 focused hours
- Saturday: 8 to 10 focused hours on the main milestone
- Sunday: 60 to 90 minutes, then stop

## Weekly gate

The five weekly questions are Q216 to Q220. Attempt them on Sunday after demonstrating the milestone. The practical gate is Saturday's milestone, not a second Sunday project.

Read [project.md](project.md), then open only today's folder.
