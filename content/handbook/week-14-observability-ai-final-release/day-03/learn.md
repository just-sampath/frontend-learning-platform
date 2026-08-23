# Day 3: Monitoring, source maps, and secrets

intended weekday: Wednesday

## Time

60 to 75 minutes. Stop when the timer ends.

## The idea

An **error boundary** is a React component (in Next.js App Router, often `error.tsx` or `global-error.tsx`) that catches **render** errors in its children and shows a recovery UI. It does not catch errors in event handlers, timeouts, or the error boundary itself. Those need `try/catch` or an explicit `captureException`.

**Monitoring** is not `console.error`. A production event needs:

- The **stack**, mapped back to your TypeScript through a **source map** (a file that pairs minified lines with original files)
- A **release id** (for example `flowops@0.13.4`) so you know which deploy threw
- **Context**: route, workflow id, run id, Express **request id**
- **Breadcrumbs**: earlier product actions (`editor.node.select`, `editor.config.save`), not the contents of the node form

**Scrubbing** means removing secrets before the event leaves the process. Session cookies, CSRF tokens, passwords, and node configuration secrets must never be in the payload. A hashed user id is enough. If Session Replay is on, treat it as a recording of the screen: turn it off for this lab unless you can prove inputs are masked.

This programme pins the latest **Sentry** Next.js SDK. `npx @sentry/wizard@latest -i nextjs` is the official install. Next 16.3 still uses `proxy.ts` for the network boundary; Sentry does not replace that, and it does not authorise Server Actions.

Express still exists because the run **runner** is stateful. Give Express requests an id and a duration. When Next talks to Express, forward that id so a client crash and a server log can be tied together.

Unhandled expected failures (a 404, a validation 400) should not all become Sentry issues. Report unexpected exceptions. Do not report "user typed a bad email".

## Wrong model

"`console.error` in production is monitoring. Send the cookie so on-call can impersonate the user."

The cookie is the incident.

## Tasks

1. Read: [Next.js: error handling](https://nextjs.org/docs/app/getting-started/error-handling) (15 min). Note expected errors versus uncaught exceptions, and that `error.tsx` must be a Client Component.
2. Read: [Sentry for Next.js](https://docs.sentry.io/platforms/javascript/guides/nextjs/) (15 min). Skim [source maps](https://docs.sentry.io/platforms/javascript/guides/nextjs/sourcemaps/) enough to know they upload at build time and must not be committed as public assets by accident.
3. Experiment in a throwaway Next.js 16.3 app at `frontend-labs/week-14-scratch-sentry/` (25 min):
   - A page with a button that **sets state** so the next render throws (`Cannot read properties of undefined (reading 'status')` is a good line: it matches Friday's packet).
   - Route `error.tsx` with a retry control.
   - Record a breadcrumb `editor.config.save` before the throw.
   - `beforeSend` (or your local stand-in) that drops `cookie`, `authorization`, `csrf`, `password`, and anything named `secret`. Prove it: attach a fake cookie, throw, inspect the payload. The cookie must be absent.
   - Production build once. Open the minified stack in the browser, then confirm the mapped stack names your source file. If you have no Sentry project, write the payload you would have sent to `monitoring-event.sample.json` and keep the mapped stack from DevTools.
4. Write without looking: what an error boundary catches; why source maps matter; what a breadcrumb is for; three things that must never be sent.

## Know for sure

- Error boundary (render, not click handlers)
- Source map
- Breadcrumb
- Release id
- Scrubbing (cookies, CSRF, tokens, secrets)
- Request id on Express
- Expected error versus crash

## Interview questions (attempt before feedback.md)

- **Q267:** Why are source maps important for production frontend errors?
- **Q268:** What context would help diagnose a failed workflow-editor action?
- **Q269:** What information should never be sent to monitoring?

## Next

Open [mini-project.md](mini-project.md) in this folder.
