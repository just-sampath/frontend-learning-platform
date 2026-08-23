# Day 2 feedback

intended weekday: Tuesday

Attempt questions closed book first.

## Model answers

**Q204: What makes a component require client-side execution?**

Mental model: The module needs something that only exists in the browser after HTML is in: state, effects, refs, event handlers, or browser APIs (`window`, `localStorage`, `document`). Those features are the `'use client'` reason. Data loading on the server is not a reason.

Example: FlowOps `WorkflowFilters` uses `useState` (or a controlled Mantine input) so it is a Client Component. `getWorkflows()` is a server helper. `AppShellFrame` is client because Mantine AppShell is interactive chrome.

Failure / tradeoff: Importing a server-only helper into a Client Component either bundles secrets or fails the build. Mark data helpers with `server-only`.

**Q205: What is hydration?**

Mental model: The server sends HTML (and an RSC payload). The browser paints that HTML. React then attaches event handlers to the Client Component holes in that tree. That attach step is hydration. Server Components do not hydrate as interactive modules; they already arrived as rendered output.

Example: `/workflows` HTML already contains "Returns intake". After hydration, the status filter can change which rows stay visible.

Failure / tradeoff: Rendering `Date.now()` or `Math.random()` during render in a Client Component makes server HTML and client HTML disagree. The console reports a hydration mismatch; the UI can flash or break.

**Q206: Why should the client boundary usually be kept small?**

Mental model: `'use client'` is a module-graph fence. Everything that file imports becomes part of the client bundle. A small island (filter, form, canvas later) keeps the page's data work on the server and keeps JavaScript bytes down.

Example: FlowOps keeps `workflows/page.tsx` on the server and imports `WorkflowFilters`. It does not put `'use client'` on the route file.

Failure / tradeoff: A large client page is often faster to type on day one and slower to load forever. You also lose the right to read secrets and files in that module.

## Retro

- Built:
- Built without help:
- Still unclear:
- Bug / incident:
- Tomorrow's first ten minutes: enable `cacheComponents` in FlowOps `next.config.ts` if it is not already on

## If you missed this day

Resume with this day folder. Do not skip ahead.
