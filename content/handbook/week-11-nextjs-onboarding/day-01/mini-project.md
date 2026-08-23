# Mini-project: Developer Knowledge Base

intended weekday: Monday

Time box: 60 to 75 minutes. Stop at pass criteria. Appearance can be plain.

## Scenario

A warehouse engineering group needs a tiny internal knowledge base. People open it on a laptop between jobs. They expect a stable nav, one article at a time, and a clear miss when the slug is wrong.

Store in `frontend-labs/week-11-knowledge-base/`.

## Must work

- Shared documentation layout with a short nav (Home, Articles, a category)
- `/` with a title and two links
- `/articles` listing at least three articles from a local module (not a Client Component fetch)
- `/articles/[slug]` for a real article
- Unknown slug uses not-found UI (`notFound()` and `not-found.tsx`, or an equivalent explicit empty state named as not-found)
- `/category/[name]` listing articles in that category
- Per-article `<title>` via `generateMetadata`
- No `'use client'` unless you can point at an event handler or browser API that needs it

## Pass criteria

- [ ] Shared navigation lives in a layout and does not remount when the article slug changes (watch React DevTools or a `console.log` in the layout).
- [ ] You can explain every URL from the folder tree without opening a router config.
- [ ] A valid slug shows the article; an invalid slug shows not-found, not a blank page and not a thrown server crash.
- [ ] The browser tab title changes per article.
- [ ] Default pages are Server Components.

## Constraints

- Next.js 16.3.x App Router, TypeScript.
- Local data module. No database.
- Mantine is optional here. Semantic HTML is enough.

## Out of scope

- Search
- Auth
- Markdown compiler
- FlowOps files

## Next

Open [main-integration.md](main-integration.md).
