# Day 1: App Router, layouts, and metadata

intended weekday: Monday

## Time

60 to 75 minutes. Stop when the timer ends.

## The idea

Next.js **App Router** turns folders into URLs. A file named `page.tsx` is a route. A file named `layout.tsx` wraps that route and every nested route. The browser still requests a URL. The folder tree is how you declare which UI answers it.

A **layout** is shared UI that does not remount when you move between child pages. The header stays. The child `page` swaps. That is why a shell belongs in a layout and a workflow title belongs in a page.

A **dynamic segment** is a folder in square brackets: `app/workflows/[workflowId]/page.tsx` matches `/workflows/wf_123`. Use it when the same UI should load a different record. Do not invent query-string IDs for the main resource if a segment will do.

**Metadata** is the document title and description the tab and search engines read. Export `metadata` for a static title. Use `generateMetadata` when the title includes a name you load.

Default components in `app/` are **Server Components**. They can be `async` and fetch on the server. You add `'use client'` only when the module needs the browser.

Mantine 9's package already marks its entry as a Client Component. You can import Mantine from a Server Component page. You do not mark the entire `app/` tree `'use client'` because the shell is interactive.

## Wrong model

"Routes live in one config file, like a list of React Router paths I assemble by hand."

In the App Router, the folders *are* the routes. A missing `page.tsx` is a missing URL.

## Tasks

1. Read: [Next.js: App Router](https://nextjs.org/docs/app) (20 min). Follow the layouts, pages, and dynamic-segment pages it links. Note that this programme pins **16.3.x**.
2. Read: [Mantine: usage with Next.js](https://mantine.dev/guides/next/) (15 min). Use the **App Router** section: `ColorSchemeScript`, `MantineProvider`, `mantineHtmlProps`, `@mantine/core/styles.css`. Ignore the Pages Router `_document` path.
3. Experiment (20 min), on paper first:
   - Write the URL for each of: `app/page.tsx`, `app/hello/page.tsx`, `app/articles/layout.tsx` + `app/articles/[slug]/page.tsx`, `app/(docs)/guides/page.tsx`.
   - Predict whether the articles layout wraps the slug page.
   - If the timer still has ten minutes, scaffold `frontend-labs/week-11-next-scratch/` (Next **16.3.x**, App Router, TypeScript, no Tailwind) and add `/hello` plus `/articles/[slug]` to check the table. Reuse that scratch app on later learn days. If install eats the clock, stop at the table; the mini-project is the first running app.
4. Write without looking: what a `page` is, what a `layout` is, when a folder name uses `[brackets]`.

## Know for sure

- App Router maps folders to URLs
- `layout.tsx` persists across child navigations
- `page.tsx` is the leaf for that URL
- Dynamic segment `[id]`
- Metadata / `generateMetadata`
- Server Component is the default

## Interview questions (attempt before feedback.md)

- **Q201:** How does the App Router map folders to routes?
- **Q202:** What is the purpose of a layout?
- **Q203:** When should a route use a dynamic segment?

## Next

Open [mini-project.md](mini-project.md) in this folder.
