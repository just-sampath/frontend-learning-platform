# Day 3 feedback

intended weekday: Wednesday

Attempt questions closed book first.

## Model answers

**Q207: What is `"use cache"` in Next.js 16, and when must you not use it?**

Mental model: With Cache Components enabled, `"use cache"` opts a function or component into a stored result. `cacheLife` names how long that result may be reused. Arguments feed the cache key. Do not use it for data that is private, per-user, or must be computed fresh unless you have a **private** cache mode you can explain. Prefer no cache plus `<Suspense>` for request-time UI.

Example: FlowOps `getWorkflows()` may use `"use cache"` because the seed catalogue is shared. `getOnboardingProgress()` must not.

Failure / tradeoff: Caching `Date.now()` or a random id makes every user see one frozen value. Caching a user record without including a safe, intended key leaks or sticks the wrong person.

**Q208: Why can user-specific data be dangerous in a shared cache?**

Mental model: A shared cache answers the next request with the previous result. If that result included user A's workspace name, skip status, or session, user B can receive A's HTML. Privacy and correctness both break.

Example: Putting onboarding JSON in `"use cache"` without a per-user private cache would let the second browser show "Welcome back, Sam".

Failure / tradeoff: Even a cache key that includes `userId` can be wrong if you pass the id from the client instead of from a trusted session. The key is not authorisation.

**Q209: What is a Server Action, and where must authorisation run?**

Mental model: A Server Action is a server function exposed as a POST (form `action` or imported `'use server'` module). Hiding the button does not hide the endpoint. Authentication (who is this?) and authorisation (may they do this to this record?) run **inside** the action, every time. Next's Origin/host check only reduces CSRF. It does not ask "is this the owner?".

Example: `refreshWorkflowCatalogue` and later `saveOnboardingStep` both read the demo session cookie inside the action before writing.

Failure / tradeoff: Checking `auth()` only in `page.tsx` and then trusting the action is a hole: the action is a different entry point. Proxy redirects are the same class of mistake.

**Q210: Why did Next.js rename `middleware.ts` to `proxy.ts`?**

Mental model: "Middleware" sounded like Express middleware: a stack of app logic on every request. People poured authorisation, logging, and business rules into it. Next 16 names the file for what it is: a **proxy** at the network boundary. The old name is deprecated. This programme uses `proxy.ts` only.

Example: FlowOps `flowops/web/proxy.ts` exports `proxy`, not `middleware`.

Failure / tradeoff: Copying a 2024 blog post that creates `middleware.ts` fights the pin and the mental model. Delete it if a template added one.

**Q211: What should Proxy do, and what must it not become?**

Mental model: Proxy may rewrite, redirect, attach headers, and touch cookies **before** render. It should stay coarse and fast (session cookie present? send `/` to `/enter`). It must not become the authorisation layer, a second Express, a database client, or the onboarding state machine. Authorisation still belongs in Server Actions and route handlers. Server Actions that a matcher skips are not protected by Proxy.

Example: FlowOps Proxy may set `x-request-id` and redirect `/` when the session cookie is missing. It must not mark onboarding complete or load workflows.

Failure / tradeoff: A matcher that excludes a path also skips Proxy for Server Actions on that path. Defence in depth means the action still authorises.

## Retro

- Built:
- Built without help:
- Still unclear:
- Bug / incident:
- Tomorrow's first ten minutes: add `loading.tsx` beside `workflows/page.tsx`

## If you missed this day

Resume with this day folder. Do not skip ahead.
