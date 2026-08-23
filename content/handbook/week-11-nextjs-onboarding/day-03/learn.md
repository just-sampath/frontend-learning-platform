# Day 3: Cache Components, Server Actions, and Proxy

intended weekday: Wednesday

## Time

60 to 75 minutes. Stop when the timer ends.

## The idea

**Cache Components** (Next.js 16, `cacheComponents: true`) make caching **opt-in**. `"use cache"` on a function or component stores its return value. Pair it with `cacheLife(...)` so the lifetime is named. Arguments become part of the cache key.

Use it for data **everyone may share**: a seeded workflow catalogue, a public article list. Do **not** use it for the current user's onboarding, session, or anything that would be wrong if user B received user A's payload.

If a result must be fresh per request, skip `"use cache"` and wrap the async UI in `<Suspense>` so the static shell can still paint.

A **Server Action** is a server function you call from a form or a client handler (`'use server'`). It is a public POST endpoint, even if no button on the page looks like it. **Authorise inside the action.** Check the session and whether this user may change this record. Next also compares `Origin` to the host; that CSRF-shaped check is not permission to write.

**Proxy** (`proxy.ts` in Next 16.3) runs at the network edge of the app before rendering. It may redirect, rewrite, or set headers and cookies. Next renamed `middleware.ts` because "middleware" sounded like Express and invited a second application inside the door. Proxy is a door. It is not your authorisation layer and not your database.

This lab stores a shared catalogue in the Next process. A random opaque session ID lives in an httpOnly cookie; the onboarding record lives in a server-only Map keyed by that ID. The browser cannot read or edit the record directly. A database, several app instances, and 100,000 workflows change that: a shared store, pagination, and no assumption that one process holds every run. Week 13 adds the stateful Express runner. Next can stream. The runner still needs memory.

## Wrong model

"Cache everything for speed" and "put login in `proxy.ts` / `middleware.ts` and the app is secure."

Shared cache plus user data is a leak. A door that redirects unauthenticated browsers does not protect a Server Action called with a crafted POST.

## Tasks

1. Read: [Next.js: caching (Cache Components)](https://nextjs.org/docs/app/getting-started/caching) (20 min). Note `"use cache"`, `cacheLife`, and the warning about user-specific data.
2. Read: [Next.js: data security](https://nextjs.org/docs/app/guides/data-security) (15 min). Focus on authorising **inside** Server Actions. Skim [mutating data](https://nextjs.org/docs/app/getting-started/mutating-data) if the action examples are unclear.
3. Read: [Next.js: `proxy.js`](https://nextjs.org/docs/app/api-reference/file-conventions/proxy) (10 min). Read the rename section. You will create `proxy.ts`, not `middleware.ts`.
4. Experiment in `frontend-labs/week-11-next-scratch/` (20 min):
   - Set `cacheComponents: true`.
   - One cached function with `"use cache"` and `cacheLife('minutes')` that returns `Date.now()`. Refresh twice. Note whether the number stays.
   - One uncached async block behind `<Suspense>` that returns a new timestamp each request. Call `await connection()` from `next/server` **before** `Date.now()`. Cache Components treats `Date.now()` as a blocking prerender without it. The overlay is expected if you skip `connection()`.
   - A Server Action that sets a cookie. Call it from a form. In the action, refuse the write if a demo header or cookie you require is missing: even though the form is on your own page.
   - Add `proxy.ts` that sets an `x-request-from` header. Confirm `middleware.ts` is absent.
5. Write without looking: when `"use cache"` is forbidden; where authorisation runs; what Proxy may do.

## Know for sure

- `"use cache"` + `cacheLife`
- Shared vs per-user data
- Suspense around uncached reads
- Server Action = public POST; authorise inside
- Origin check ≠ authorisation
- `proxy.ts` is a network boundary, not Express middleware

## Interview questions (attempt before feedback.md)

- **Q207:** What is `"use cache"` in Next.js 16, and when must you not use it?
- **Q208:** Why can user-specific data be dangerous in a shared cache?
- **Q209:** What is a Server Action, and where must authorisation run?
- **Q210:** Why did Next.js rename `middleware.ts` to `proxy.ts`?
- **Q211:** What should Proxy do, and what must it not become?

## Next

Open [mini-project.md](mini-project.md) in this folder.
