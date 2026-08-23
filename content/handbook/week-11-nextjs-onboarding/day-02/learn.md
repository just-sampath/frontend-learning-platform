# Day 2: Server and Client Components

intended weekday: Tuesday

## Time

60 to 75 minutes. Stop when the timer ends.

## The idea

A **Server Component** runs on the server. It can read files, secrets, and databases. It does not ship its function body to the browser as interactive JavaScript. It may be `async`.

A **Client Component** is a module that starts with `'use client'`. It is the boundary where React may use state, effects, refs, and event handlers (`onClick`, `onChange`). It also prerenders to HTML, then **hydrates** in the browser.

**Hydration** is React attaching those handlers to the HTML the server already sent. If the first client render disagrees with that HTML, you get a hydration mismatch.

Props that cross the boundary must be **serialisable**: strings, numbers, booleans, null, plain arrays and objects. Not `Date` instances, `Map`, class instances, or functions (except Server Actions, which are a special case you meet tomorrow).

Keep the **client boundary** small. The workflow list can be a Server Component. The filter box is a Client Component that receives the already-loaded list, or that receives serialisable rows as props. `'use client'` on a file includes that file's imports in the client bundle. One directive at the top of a huge page is how the bundle grows.

`useRef`, `useState`, and event handlers are valid reasons for a client module. "I might need a hook later" is not.

## Wrong model

"I will put `'use client'` at the top of every page so hooks work."

That turns the route into a client tree. Data fetching and secrets then sit in the wrong place, and the browser downloads code it never needed.

## Tasks

1. Read: [Next.js: Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components) (25 min).
2. Experiment in `frontend-labs/week-11-next-scratch/` (or yesterday's knowledge-base app if scratch does not exist yet) (25 min):
   - A Server Component page that loads a local array of people and renders a list.
   - A Client Component filter (text input + `useState`) imported into that page. Pass the array as props.
   - Log `'server render'` in the page and `'client render'` in the filter. Refresh. Note where each log appears (terminal vs browser).
   - Break serialisation on purpose: pass a `Date` object as a prop. Read the error. Pass `date.toISOString()` instead.
   - Move `'use client'` to the page file temporarily. Observe that the server log now behaves like client code. Put the directive back on the small filter only. Do not leave the experiment inside FlowOps.
3. Write without looking: three reasons a module must be a Client Component; what hydration does; one thing you must not pass across the boundary.

## Know for sure

- Server Component (default)
- `'use client'` is a module boundary
- Serialisable props
- Hydration
- Small client islands
- `server-only` modules must not be imported from client files

## Interview questions (attempt before feedback.md)

- **Q204:** What makes a component require client-side execution?
- **Q205:** What is hydration?
- **Q206:** Why should the client boundary usually be kept small?

## Next

Open [mini-project.md](mini-project.md) in this folder.
