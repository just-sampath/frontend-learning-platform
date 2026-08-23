# Mini-project: Deployment onboarding simulator

intended weekday: Friday

Time box: 60 to 75 minutes. Stop at pass criteria. Appearance can be plain.

## Scenario

A tiny host walks a user through their first deployment: start, watch stages, fail once, retry, succeed. Refresh must not lose the step. Completion is the success event, not the click on Start.

Store it in `frontend-labs/week-13-first-deploy/`.

## Must work

- Stepper copy: connect → deploy → done
- A simulated stream of deploy stages (buttons or a small SSE server)
- Failure path with retry that continues the same journey
- Persist progress (`localStorage` is allowed in this mini; FlowOps onboarding already has its own store)
- Complete only when the success event arrives
- After the manual path works, **one** bounded AI task: a Vitest (or equivalent) that asserts failure does not complete. Write the task first.

## Pass criteria

- [ ] Completion comes from the real success event, not from clicking Start or Skip.
- [ ] Failure leaves onboarding incomplete.
- [ ] Retry continues the same journey (not a second unrelated stepper).
- [ ] Refresh restores step and completion flag honestly.
- [ ] The AI task is written with goal, context, constraints, non-goals, acceptance, verification.
- [ ] You read the AI diff. The test fails if you force-complete on failure.

## Constraints

- Manual path first. AI only for the test (or an equivalent small refactor you specified).
- React 19.2 or plain HTML. Keep it small.

## Out of scope

- Real cloud deploy
- Completing on Skip
- Copying FlowOps onboarding wholesale

## Next

Open [main-integration.md](main-integration.md). Then apply the incident to FlowOps.
