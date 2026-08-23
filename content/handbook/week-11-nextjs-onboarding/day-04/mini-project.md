# Mini-project: Slow Recipe Portal

intended weekday: Thursday

Time box: 60 to 75 minutes. Stop at pass criteria. Appearance can be plain.

## Scenario

A canteen site lists recipes. The layout is fast. Recommendations are slow on purpose. One recommendation source fails. Unknown slugs must 404. Staff should still see the nav.

Store in `frontend-labs/week-11-recipe-portal/`.

## Must work

- Fast layout and navigation (home, recipes)
- A recipes index that streams: skeleton first, list after an artificial delay (`setTimeout` in a server helper is allowed)
- `loading.tsx` whose boxes resemble the final list
- A recommendations section that can fail and is wrapped in its own error boundary (`error.tsx` on a nested segment, or `catchError` if you use it)
- `/recipes/[slug]` with `notFound()` for unknown slugs
- Retry control on the error UI (`retry` from the error component props)
- No spinner that unmounts the site header

## Pass criteria

- [ ] Nav HTML is visible before the slow list appears.
- [ ] Loading layout resembles the final layout (rows, not a centred gif).
- [ ] The failed section can retry without wiping the whole application.
- [ ] Unknown recipe is not-found, not the unexpected-error UI.
- [ ] You can name each boundary file.

## Constraints

- Next.js 16.3.x, TypeScript.
- Artificial delay is required so you can see streaming.

## Out of scope

- Real CMS
- Auth
- FlowOps

## Next

Open [main-integration.md](main-integration.md).
