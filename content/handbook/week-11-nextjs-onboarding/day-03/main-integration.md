# Main project: today's slice

intended weekday: Wednesday

Project: FlowOps (phase 1 of 4)

## Add

1. Enable `cacheComponents: true` in `flowops/web/next.config.ts`.
2. Seed workflows in a server helper. Cache **that catalogue** with `"use cache"`, `cacheLife`, and a tag such as `workflows`. This list is the same for every demo user.
3. Add `src/shared/auth/` helpers and a server-only `demoSessionStore.ts`. The `/enter` Server Action creates a cryptographically random opaque session ID, stores the demo record in the Map, and sets only that ID in an httpOnly, SameSite cookie. Every later action reads the cookie and refuses a missing server record.
4. Onboarding progress: a dynamic server reader loads the record from the Map by session ID. The cookie is never JSON. Use no `"use cache"` on this reader. If the cookie or record is absent, return `not_started`.
5. Add `proxy.ts`:
   - Matcher that skips `_next/static`, `_next/image`, and common public files
   - Optional: request-id header
   - Optional: redirect `/` using coarse cookie presence (session missing → `/enter`)
   - Must not look up workflows, must not decide skip/complete, must not be the authorisation implementation
6. A Server Action `refreshWorkflowCatalogue` that revalidates the workflows tag. Call it from a small button on `/workflows`. Authorise inside.
7. Write `flowops/web/CACHE.md`: catalogue cached; onboarding dynamic; session cookie never used as a cache key for shared HTML; what breaks with two Next instances and an in-memory map.

## Done when

- [ ] `/workflows` can be cached; onboarding progress still changes per user/cookie.
- [ ] `CACHE.md` exists and matches the code.
- [ ] `proxy.ts` exists. `middleware.ts` does not.
- [ ] Catalogue refresh without a session is refused.

## Do not

- Cache onboarding in `"use cache"`.
- Put role checks only in Proxy.
- Stand up Express.
- Mark onboarding complete.

## Next

Attempt Q207 to Q211 closed book, then open [feedback.md](feedback.md).
