# On-call packet

Used in week 14 day 5.

You are on call. A monitoring event arrived after a FlowOps deploy.

## Event

- Release: `flowops@0.13.4`
- Environment: production
- Level: error
- Message: `Cannot read properties of undefined (reading 'status')`
- Route: `/workflows/[workflowId]`
- Extra: `workflowId=wf_demo`, `runId` missing
- User: hashed id only (no email)
- Breadcrumbs:
  1. `editor.node.select` nodeId `n3`
  2. `editor.config.save`
  3. `navigation` to `/runs` (start-run from the workflow detail; there is no `/runs/new` route)
  4. `http` POST `/runs` 201
  5. error during render of `RunStatusBadge`

## Source map

The minified frame maps to `src/features/runs/components/RunStatusBadge.tsx` line that does `run.status.toLowerCase()` when `run` is undefined.

## Sensitive data check

The event must not contain the session cookie, CSRF token, or node configuration secrets. If your real Sentry payload would include them, that is part of the incident.

## Your job

1. Reproduce on the deployed app (or a local build with the same code path).
2. Find it through monitoring using release + breadcrumbs.
3. Fix the badge (and any caller that rendered it without a run).
4. Add a regression test or a Storybook failure state.
5. Write a postmortem: symptom, reproduction, wrong assumption, cause, fix, prevention.
6. If you use AI for the repair, log it in `AI_LOG.md` with a separate review pass.
