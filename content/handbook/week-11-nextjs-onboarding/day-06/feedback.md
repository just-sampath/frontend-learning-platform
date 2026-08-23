# Day 6 feedback

intended weekday: Saturday

Attempt the questions before reading the answers.

## Model answers

**Q216: Design the server and client boundaries for the FlowOps workflow list.**

Mental model: The route page is a Server Component. It calls a server helper for the catalogue (shared `"use cache"` is allowed). It renders names, statuses, and links as HTML. Filters need input state, so they are a small Client Component receiving serialisable rows or wrapping children. AppShell is a separate client island. Onboarding data is not fetched in this client island.

Example: `app/(shell)/workflows/page.tsx` awaits `getWorkflows()`. `WorkflowFilters` is `'use client'` for the status control. Detail links are `<Link>`s, not `onClick` routers.

Failure / tradeoff: `'use client'` on the page forces `getWorkflows` out of the server helper (or into `useEffect`, which you already left behind in IssueOps). Caching that page's user cookie into the catalogue cache would mix a private signal into a shared list.

**Q217: Explain how a Next.js route becomes interactive in the browser.**

Mental model: On the server, Server Components render to an RSC payload. Client Components prerender to HTML with holes. The browser paints HTML immediately. React hydrates Client Components: handlers attach. Later navigations fetch RSC payloads without a full document reload. Streaming can fill Suspense holes after the shell.

Example: `/workflows` shows AppShell and a skeleton from `loading.tsx`, then rows. After hydration the filter responds to clicks.

Failure / tradeoff: A hydration mismatch (random values during render) stops interactivity from feeling trustworthy. A huge client page delays hydration because more JavaScript must parse.

**Q218: Compare route loading, route error, and not-found boundaries.**

Mental model: **Loading** is "this segment is not ready yet" (`loading.tsx` / Suspense). **Error** is "this segment threw" (`error.tsx` + `retry`). **Not-found** is "this resource does not exist" (`notFound()` + `not-found.tsx`). They answer different user questions and must not share one generic crash screen.

Example: Slow `getWorkflows` → skeleton. Thrown helper → Retry. `/workflows/nope` → "No workflow with that id" and a link to the list. AppShell remains in all three if the boundary sits inside `(shell)`.

Failure / tradeoff: A root spinner or `global-error` for every case hides navigation and conflates a typo in the URL with an outage.

## Milestone record

- Demonstrated journey:
- Requirement that took longest:
- Defect reproduced:
- Evidence used:
- Root cause:
- Regression check:
- Scope deliberately left out:
- Focused time:
