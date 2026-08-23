# Day 3 feedback

intended weekday: Wednesday

Attempt questions closed book first.

## Model answers

**Q267: Why are source maps important for production frontend errors?**

Mental model: Production JavaScript is bundled and minified. Without a source map, the stack names a chunk and a column. With a map, the stack names `RunStatusBadge.tsx` and the line that read `run.status`.

Example: The crash-reporting mini-project production build, or Friday's packet mapping to `src/features/runs/components/RunStatusBadge.tsx`.

Failure / tradeoff: Hosting source maps on the public web root shows your source to anyone. Upload them to the monitoring service and keep them off the static site. Losing the auth token in CI means you deploy a release you cannot read.

**Q268: What context would help diagnose a failed workflow-editor action?**

Mental model: You need the release, the route, the workflow id, the run id if any, the Express request id for the API call, and breadcrumbs of product actions. You do not need the user's email or the node secret.

Example: Breadcrumbs `editor.node.select` (`n3`) → `editor.config.save` → navigate to `/runs/new` → `POST /runs` 201, then a render crash on the badge. That path is the on-call packet.

Failure / tradeoff: Dumping the whole Redux/editor store into extras will leak configuration and still hide the one field that was undefined.

**Q269: What information should never be sent to monitoring?**

Mental model: Anything that grants access or is private user or workflow data: session cookie, CSRF token, passwords, API keys, node configuration secrets, raw emails if you only needed a hashed id.

Example: `scrub.ts` dropping `cookie` and a planted CSRF extra in FlowOps; the packet's "sensitive data check".

Failure / tradeoff: On-call asking for the cookie "to reproduce as the user" turns monitoring into credential storage. Reproduce with a test account and the same code path.

## Retro

- Built:
- Built without help:
- Still unclear:
- Bug / incident:
- Tomorrow's first ten minutes: open React Profiler on a FlowOps route once, no changes yet

## If you missed this day

Resume with this day folder. Do not skip ahead.
