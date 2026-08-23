# Day 2: Routing, params, and the URL

intended weekday: Tuesday

## Time

60 to 75 minutes. Stop when the timer ends.

## The idea

A **route** maps a URL path to a screen. `/issues/iss-101` is not a React variable. It is an address the browser, the back button, and a teammate can all use.

A **route parameter** is a piece of the path (`:issueId` in `/issues/:issueId`). It names a resource.

A **search parameter** (query string) is the part after `?` (`?status=open&page=2`). It names how you are looking at a list: filters, sort, page.

**History** is the stack the back and forward buttons walk. `setSearchParams` should add an entry when the user changes a filter. Refresh must restore the same screen.

**Not-found** is a designed state for an unknown path or an unknown id. It is not an uncaught exception.

React Router 8 has three modes. IssueOps uses **declarative** mode: `BrowserRouter`, `<Routes>`, `<Route>`. Data mode adds `loader` functions. Do **not** put IssueOps fetches in loaders this week. Fetch stays in the page so the missing cache stays visible.

## Wrong model

"Filters are component state. The URL is only for the page name."

Then refresh lies, Slack links lie, and the back button skips three filter changes.

## Tasks

1. Read: [React Router: picking a mode](https://reactrouter.com/start/modes) (10 min). You want Declarative, not Framework (that is a different product, closer to Next).
2. Read: [React Router: declarative routing](https://reactrouter.com/start/declarative/routing) (15 min) and [URL values](https://reactrouter.com/start/declarative/url-values) (10 min).
3. Experiment in a throwaway Vite page (20 min):
   - Routes: `/items`, `/items/:itemId`.
   - A search box that writes `q` with `useSearchParams`.
   - Refresh. Paste the URL in a second tab. Press back after two searches.
   - Visit `/items/does-not-exist` and render a useful message from the page (you may fake the missing record).
4. Write without looking: param vs search param; what belongs in the URL; what goes wrong if `useState` copies the query string.

## Know for sure

- Route parameter vs search parameter
- `useParams`, `useSearchParams`, `Link`, `NavLink`
- History entries vs `replace`
- Defaults for invalid search values
- Changing a major filter resets page to 1
- `/issues/new` must be declared before `/issues/:issueId`

## Interview questions (attempt before feedback.md)

- **Q124:** Which UI state should be placed in the URL?
- **Q125:** What is the difference between a route parameter and a search parameter?
- **Q126:** What can go wrong when component state duplicates URL state?

## Next

Open [mini-project.md](mini-project.md) in this folder.
