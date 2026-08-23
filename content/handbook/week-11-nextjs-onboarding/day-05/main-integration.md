# Main project: today's slice

intended weekday: Friday

Project: FlowOps (phase 1 of 4)

## Add

1. Put `OnboardingState`, step IDs, `canEnterStep`, and `applyEvent` in `src/features/onboarding/domain/`. Test legal and illegal transitions without rendering a Stepper.
2. Build Welcome, Workspace, Goal, and Template routes. Each step has its own validation. Store the chosen `templateId` for Week 12.
3. `/onboarding` resumes the next allowed step. `/onboarding/[step]` redirects a future deep link to the next legal step while allowing completed earlier steps to reopen.
4. Keep records in `src/features/onboarding/server/onboardingStore.ts`, a server-only Map keyed by the opaque demo-session ID. The cookie contains only that ID and is httpOnly. It does not contain JSON or user answers.
5. Server Actions in `src/features/onboarding/actions.ts` read the cookie, require a matching server record, validate input, apply one transition, and save. Do not trust a client-supplied user or step status.
6. Implement skip, resume, and restart. Skip stores `skipped`; it never stores `completed`. Editor and first-run steps may exist in the union, but guards refuse them this week.

## Done when

- [ ] Refresh restores the current allowed step and answers.
- [ ] A future Template deep link redirects when only Welcome is complete.
- [ ] DevTools shows an opaque httpOnly cookie, not onboarding JSON.
- [ ] A missing or invented session ID cannot save a step.
- [ ] Restart clears the server record's answers; Skip remains distinct from completion.
- [ ] The PM counter-proposal is written in [feedback.md](feedback.md).

## Do not

- Store onboarding answers in the cookie or browser storage.
- Mark onboarding complete or draw the workflow canvas.
- Put transitions only inside button handlers.

## PM request

Review [complete-onboarding-on-skip.md](../../fixtures/complete-onboarding-on-skip.md) before implementing Skip. Write the counter-proposal first.

## Next

Attempt Q214 to Q215 closed book, then open [feedback.md](feedback.md).
