# Main project: today's slice

intended weekday: Friday

Project: FlowOps (phase 3 of 4)

## Add

1. Onboarding step "Run your first workflow": start the workflow selected in earlier steps (template / published graph from week 12). If onboarding was skipped, start a seeded published workflow. Skip still does not complete onboarding.
2. Show live node status on the graph or a status list, plus the virtualised log.
3. Mark onboarding **complete only** when that run emits `run.completed`. Persist it. Refresh must stay complete.
4. `run.failed` and `run.cancelled` leave onboarding incomplete and offer retry (new run).
5. After completion, show an activation checklist (open editor, start another run, read a log). This is navigation, not a second completion flag.
6. Incident: copy or import [duplicate-events.json](../../fixtures/duplicate-events.json). Replay it through `parseRunEvent` + `runReducer` in a test. Duplicate `e2` must not duplicate UI. Missing seq 3 must be visible. Fix the product if the test fails.
7. AI, only if the manual onboarding path already works: one bounded test (the fixture tape is a good target). Not the first implementation of the stepper.

## Done when

- [ ] A successful first run completes onboarding.
- [ ] A failed first run does not.
- [ ] Cancel does not.
- [ ] Skip still does not (week 11 rule stands).
- [ ] Fixture test names the duplicate id and the gap.
- [ ] Live node status and logs are visible during the first run.

## Do not

- Complete onboarding on `run.started`.
- Complete onboarding because the last stepper screen mounted.
- Let AI generate the onboarding state machine.

## Next

Questions Q253 to Q255, incident notes, then [feedback.md](feedback.md).
