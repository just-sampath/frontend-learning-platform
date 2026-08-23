# Main project: today's slice

intended weekday: Tuesday

Project: FlowOps (phase 1 of 4)

## Add

1. Under `src/features/workflows/`, add types and a server helper that returns a seeded list of four to eight workflows (`id`, `name`, `status`, `templateId`, `updatedAt`). Import `server-only` in that helper.
2. Render the list on `app/(shell)/workflows/page.tsx` as a **Server Component**. Names must appear in the first HTML.
3. Add a small Client Component for filters (status: all / draft / published). Keep it in `src/features/workflows/components/`. Comment the `'use client'` reason.
4. Pass serialisable rows into the filter/list island. Do not pass class instances or `Date` objects; pass ISO strings.
5. Workflow detail page: look up by `workflowId`. A missing id can still be a placeholder sentence today; `notFound()` arrives on day 4.
6. Keep onboarding and runs as server-renderable copy. Do not turn `app/layout.tsx` into a Client Component.
7. In the FlowOps README, add a short "Client boundaries" list: each `'use client'` file and why.

## Done when

- [ ] `/workflows` shows seeded names with JavaScript disabled or via View Source.
- [ ] Changing the filter does not require a full rewrite of the page module into a Client Component.
- [ ] `AppShellFrame` and the filter are the only new client modules you added this week (Mantine's own entry does not count as "your" boundary).
- [ ] README lists those boundaries.

## Do not

- Fetch the list from `useEffect`.
- Put filters in a global store.
- Mark `app/(shell)/layout.tsx` `'use client'` unless you have a documented reason and a smaller alternative failed.

## Next

Attempt Q204 to Q206 closed book, then open [feedback.md](feedback.md).
