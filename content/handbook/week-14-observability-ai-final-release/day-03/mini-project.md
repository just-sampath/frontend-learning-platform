# Mini-project: Crash reporting demo

intended weekday: Wednesday

Time box: 60 to 75 minutes. Stop at pass criteria. Appearance can be plain.

## Scenario

A tiny operations console has one route that can crash while rendering a status badge. On-call must see the mapped stack, the route, and an operation id: and must not see the session cookie.

Store it in `frontend-labs/week-14-crash-reporting/`. Next.js **16.3**, React **19.2**, TypeScript **7.0**. Sentry Next.js SDK if you can create a free project; otherwise capture the same event shape locally.

## Picture the finished result

The operations console has a normal status view and one clearly labelled trigger for the demo crash. When rendering fails, the route error boundary replaces the route content with a concise explanation and Retry while the application shell remains present. The monitoring evidence is a separate issue view containing the release, route, operation ID, breadcrumb, and mapped stack, with sensitive fields absent.

```text
Application
┌ Operations console ─────────────┐
│ Service status: Healthy         │
│ [Trigger demo render crash]     │
│                                 │
│ Error: Status could not render. │
│ [Retry]                         │
└─────────────────────────────────┘
               ↓
Monitoring evidence
┌ Render crash ───────────────────┐
│ Release crash-demo@0.1          │
│ Route /status                   │
│ Operation op-1842              │
│ Breadcrumb: status open         │
│ Mapped stack trace              │
└─────────────────────────────────┘
```

Use the information order in [Sentry's Issue Details documentation](https://docs.sentry.io/product/issues/issue-details/) as the reference. Do not include secrets merely to prove that scrubbing works; use planted fake values and verify their absence.

## Must work

- A page that can throw during render (`status` read on `undefined`)
- `error.tsx` recovery with a retry button
- One monitoring event on that crash
- Breadcrumb recorded before the crash (a named product action)
- Route and a fake operation id on the event
- Release identifier (a string you chose, for example `crash-demo@0.1.0`)
- Scrub: no password, no cookie, no CSRF token, no private form value
- One **handled** error captured on purpose (a caught failure you still report), distinct from the render crash

## Pass criteria

- [ ] Retry recovers without a full-app white screen.
- [ ] The event names your source file, not only a minified chunk, on a production build (Sentry source maps or a local mapped stack you saved).
- [ ] Payload includes route and operation id.
- [ ] Payload does not include the secrets you planted as a test.
- [ ] Release id is present.
- [ ] The handled error is visible as a separate event from the render crash.

## Constraints

- Do not commit auth tokens.
- Do not enable Session Replay for this lab.
- Do not log the raw request cookie "for debugging".

## Out of scope

- FlowOps
- Real user emails
- A full observability platform beyond this one event pipeline

## Next

Open [main-integration.md](main-integration.md).
