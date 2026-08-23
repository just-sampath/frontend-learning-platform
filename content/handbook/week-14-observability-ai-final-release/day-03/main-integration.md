# Main project: today's slice

intended weekday: Wednesday

Project: FlowOps (phase 4 of 4)

## Add

1. Client and server Sentry init in `flowops/web` (wizard or manual). Same DSN pattern as the mini-project. If you cannot use Sentry, write `shared/monitoring` so it still records a redacted event you can inspect, and say so in the README.
2. `app/global-error.tsx`. Route-level `error.tsx` on workflow detail and run routes if they are missing. Recovery copy plus retry. Capture the exception.
3. `shared/monitoring/context.ts`: set `workflowId` and `runId` when those exist. Do not set email.
4. `shared/monitoring/breadcrumbs.ts`: product events only: node select, config save, run start, stream reconnect. Values are ids, not configuration secrets.
5. `shared/monitoring/scrub.ts` used from `beforeSend`: drop session cookie, CSRF token, `authorization`, passwords, node config payloads.
6. Release id on events (`flowops@0.13.4` is the id Friday's packet uses; a build env var is better than a hard-coded string long term).
7. Express: request id header (`x-request-id` or your existing name) and duration log. Forward that id from Next when it calls the API. Attach it as monitoring context.
8. Document in the README: expected 4xx validation is not a Sentry issue; unexpected render and 5xx are.

## Done when

- [ ] A deliberate render crash on a workflow route is caught by a boundary.
- [ ] The event you inspect has release, route, and redacted extras.
- [ ] Planting a fake CSRF token in extras does not survive `scrub`.
- [ ] Express logs a request id.
- [ ] No new product feature.

## Do not

- Put tokens in git.
- Send Session Replay of the editor form.
- Report every failed login as a crash.
- Change `proxy.ts` into an authorisation layer "while you are in the config".

## Next

Attempt Q267 to Q269 closed book, then open [feedback.md](feedback.md).
