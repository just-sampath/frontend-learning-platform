# Mini-project: Developer Knowledge Base

intended weekday: Monday

Time box: 60 to 75 minutes. Stop at pass criteria. Appearance can be plain.

## Scenario

A warehouse engineering group needs a tiny internal knowledge base. People open it on a laptop between jobs. They expect a stable nav, one article at a time, and a clear miss when the slug is wrong.

Store in `frontend-labs/week-11-knowledge-base/`.

## Picture the finished result

The knowledge base uses one documentation shell on every route. A compact header and navigation sit above or beside the article area. The home page offers two clear starting links. The article index is a simple list with title, category, and summary. An article route shows one readable column and a way back. A bad slug receives a real not-found page inside the same visual family.

```text
┌ Warehouse knowledge base ─────────────────────┐
│ Home  Articles  Operations                    │
├───────────────┬───────────────────────────────┤
│ Articles      │ Reset a handheld scanner      │
│ Scanner reset │ Operations · 4 min read       │
│ Print labels  │                               │
│ Wi-Fi help    │ Step-by-step article content  │
│               │ with useful headings.         │
└───────────────┴───────────────────────────────┘
```

Study the shared shell and nested content areas in the [official Next.js dashboard course](https://nextjs.org/learn/dashboard-app). Keep the knowledge-base content local and use Server Components unless an actual browser interaction needs a client boundary.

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
