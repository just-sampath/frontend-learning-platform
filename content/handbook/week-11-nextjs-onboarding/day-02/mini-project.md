# Mini-project: Team Availability Board

intended weekday: Tuesday

Time box: 60 to 75 minutes. Stop at pass criteria. Appearance can be plain.

## Scenario

Northbridge's shift lead needs to see who is on the warehouse floor today. The names come from the server. Filtering by role and starring a favourite are browser work.

Store in `frontend-labs/week-11-team-availability/`.

## Must work

- A server-only data helper (mark it with `import 'server-only'` if you have the package, or keep it in a file that the client never imports) returning eight to twelve people: `id`, `name`, `role`, `available`
- Server-rendered list of everyone on first paint
- Client filter by role (select or buttons)
- Client favourite toggle that does not need a server write
- Initial HTML includes the names (View Source or disable JavaScript and confirm the list is present)
- Props across the boundary are plain data

## Pass criteria

- [ ] Only interactive pieces use `'use client'`. You can point at the exact files.
- [ ] The server-only helper is not imported into a Client Component.
- [ ] Filter and favourite survive as client state; refresh resets favourites (allowed).
- [ ] No hydration warning in the console when you load `/`.
- [ ] You wrote one comment above each `'use client'` file: the reason (state / events / ref / browser API).

## Constraints

- Next.js 16.3.x, TypeScript.
- No database. No FlowOps imports.

## Out of scope

- Auth
- Persisting favourites
- Real-time presence

## Next

Open [main-integration.md](main-integration.md).
