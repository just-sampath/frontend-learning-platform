# Mini-project: AI-assisted incident repair

intended weekday: Friday

Time box: 90 minutes. Keep AI off until the failure and a regression test are recorded. Then use one bounded agent pass.

## Scenario

A small operations console polls the selected service. After the operator switches from Payments to Search, a delayed Payments response overwrites the Search panel. Monitoring points to the wrong release and includes a field that should have been scrubbed. Use the [stale-closure review](../../fixtures/stale-closure-pr.md) and [on-call packet](../../fixtures/on-call-packet.md) as the starting evidence.

Build the repair as a self-contained React and TypeScript lab. Reproduce the stale result manually, write a failing regression test, and prepare a bounded task. Then use one of Claude Code, Cursor, or Codex as the implementer. Review the resulting diff in a fresh context, accept or reject each material change, run the verification, and write a short incident record.

## Must work

- Two services can be selected and each produces a deliberately delayed response.
- Switching services while the first response is pending never paints the old service into the new panel.
- The monitoring payload contains a release ID and operation ID but no planted secret.
- The regression test fails before the repair and passes after it.
- The incident note separates impact, evidence, cause, repair, and prevention.

## Suggested files

- `week-14-ai-incident/src/ServiceStatus.tsx`
- `week-14-ai-incident/src/useServiceStatus.ts`
- `week-14-ai-incident/src/monitoring.ts`
- `week-14-ai-incident/src/ServiceStatus.test.tsx`
- `week-14-ai-incident/INCIDENT.md`
- `week-14-ai-incident/AI_LOG.md`

## Boundary cases

- The first request resolves after the second.
- The component unmounts while a request is pending.
- The monitoring input contains `authorization` or a field named `secret`.
- The release ID is absent.

## Pass criteria

- [ ] The failure is reproduced and the regression test fails before an AI tool is opened.
- [ ] The written task names goal, context, constraints, non-goals, acceptance, and verification.
- [ ] The evidence identifies the stale closure, request owner, and release mismatch.
- [ ] The smallest repair passes the new regression test.
- [ ] The scrubber removes the planted secret without deleting useful operation context.
- [ ] `AI_LOG.md` records tool, prompt, proposed files, reviewer objections, accepted lines, rejected lines, and commands actually run.
- [ ] You can explain and recreate every accepted line without reopening the AI conversation.

## Constraints

- React and TypeScript only
- No AI before manual reproduction and the failing test
- One bounded patch only; no new dependency or broad refactor
- One deliberately delayed local data source

## Out of scope

- New product features
- A monitoring dashboard redesign
- Replacing the project stack
- Copying the complete FlowOps implementation
