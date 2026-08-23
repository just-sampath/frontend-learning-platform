# Main project: today's slice

intended weekday: Friday

Project: FlowOps (phase 4 of 4)

## Add

Close the packet in [on-call-packet.md](../../fixtures/on-call-packet.md):

1. Reproduce `Cannot read properties of undefined (reading 'status')` on `/workflows/[workflowId]` after the breadcrumb path (select node → save config → `/runs/new` → `POST /runs` 201 → `RunStatusBadge` render). If the badge no longer throws, restore the crashing read on a branch long enough to capture the event, then keep the fix.
2. Find the event through monitoring using release `flowops@0.13.4` (or the release you actually shipped) and the breadcrumbs. Save a redacted screenshot or the payload in `flowops/INCIDENT.md`.
3. Fix the badge so a missing `run` is a named UI state, not a throw. Fix callers that rendered it without a run.
4. Regression: a Storybook **missing run** / failure story that would have crashed, and/or a component test. Prefer the story if you already added it on day 1: make it assert the safe copy.
5. Confirm the event does not contain the session cookie, CSRF token, or node configuration secrets. If it does, that is part of the incident: scrub, redeploy, say so in the postmortem.
6. Write `flowops/INCIDENT.md`: symptom, reproduction, wrong assumption, cause, fix, prevention.
7. After the manual reproduction and missing-run regression baseline exist, use one of Claude Code, Cursor, or Codex for one bounded maintenance proposal: either strengthen the missing-run regression or check the incident document against the captured evidence. Review the diff or proposal in a fresh context. Record tool, task, accepted and rejected changes, and verification in `flowops/AI_CHANGELOG.md`. Add a pointer to the self-contained lab log. Do not delegate incident diagnosis or the security decision.

## Done when

- [ ] The badge does not throw when `run` is missing.
- [ ] Monitoring (or the local redacted payload) showed the mapped frame and breadcrumbs.
- [ ] Regression story or test exists.
- [ ] `flowops/INCIDENT.md` is complete.
- [ ] `flowops/AI_CHANGELOG.md` has implementer and independent reviewer records for the required bounded maintenance proposal, plus a pointer to the lab log.
- [ ] No new product feature beyond the missing-run state.

## Do not

- Mark the incident closed because "Sentry has an AI fix button".
- Log the session cookie to help reproduction.
- Merge unexplained AI.

## Next

Attempt Q273 to Q275 closed book, planted review, then open [feedback.md](feedback.md).
