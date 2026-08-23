# Mini-project: News Digest

intended weekday: Wednesday

Time box: 60 to 75 minutes. Stop at pass criteria. Appearance can be plain.

## Scenario

A shift newsletter: everyone sees the same three category lists, but the "Your brief" strip is personal and must never be served from a shared cache.

Store in `frontend-labs/week-11-news-digest/`.

## Picture the finished result

The public digest shows three category sections made from the same cached catalogue. A personal Your brief strip appears separately and contains the stand-in user's name and request-time clock. A refresh action belongs near the shared headlines, not inside the personal strip. An empty category keeps its heading and explains that there are no items.

```text
┌ Shift news digest                   [Refresh headlines] ┐
│ Your brief for Maya · generated 10:42                   │
├──────────────────────────────────────────────────────────┤
│ Operations          Safety             People           │
│ Scanner rollout     No new items       New shift rota   │
│ Dock closure        in this category.  Training dates   │
└──────────────────────────────────────────────────────────┘

Shared lists: cached          Your brief: request-time data
```

Use the data-boundary diagrams in the [Next.js caching guide](https://nextjs.org/docs/app/getting-started/caching) as the technical reference. The page should make shared and personal areas easy to point at during the demonstration.

## Must work

- `cacheComponents: true`
- A cached article list (`"use cache"` + `cacheLife` + a cache tag) used on `/`
- A dynamic route `/me` (or a `/me` section) that reads a cookie or search param as a stand-in user and renders "Your brief for …" with a request-time clock behind `<Suspense>`
- Empty category UI when a category has no articles
- A Server Action "Refresh headlines" that revalidates the catalogue tag. The action checks a demo session cookie (or refuses). Do not treat Origin matching as that check
- `proxy.ts` that adds a request header. Matcher excludes `_next/static` and images
- A five-line `CACHE.md` in the mini-project: what is cached, what is dynamic, what would leak if you cached `/me`

## Pass criteria

- [ ] Cached and dynamic routes behave differently on refresh (timestamp or equivalent proof).
- [ ] User-specific text is not produced inside `"use cache"`.
- [ ] The refresh action does nothing useful if the demo cookie is missing.
- [ ] Empty data has a route-level message, not a thrown render.
- [ ] There is `proxy.ts` and no `middleware.ts`.

## Constraints

- Next.js 16.3.x, TypeScript.
- Local fixtures. No paid news API.

## Out of scope

- Real authentication provider
- FlowOps
- ISR for thousands of articles

## Next

Open [main-integration.md](main-integration.md).
