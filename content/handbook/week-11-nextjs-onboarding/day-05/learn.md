# Day 5: Resumable onboarding

intended weekday: Friday

## Time

60 to 75 minutes. Stop when the timer ends.

## The idea

Onboarding is a **state machine**, not a pile of modals. A state machine names legal statuses and the events that move between them. Illegal combinations (completed + still on welcome; skip that also sets completed) are types you refuse to store.

This week's statuses: `not_started`, `in_progress`, `skipped`, `completed`. You will **not** write `completed` yet. Completion is a product event: a published workflow run that finishes successfully (week 13). Skip means "not now". It is not activation.

Progress must **persist** and **resume**. Refresh returns the current allowed step. **Restart** clears answers and returns to welcome. **Guards** block a deep link into a future step: `/onboarding/template` is not a shortcut around workspace and goal.

Each step owns its validation. The stepper UI (Mantine `Stepper` or routed headings) is a view. Transitions live in functions you can test without the DOM.

Server Actions that save a step authorise inside the action. The httpOnly cookie holds only an opaque session ID; the record stays in the server-only Map. Do not cache this record with `"use cache"`.

## Wrong model

"Onboarding is four screens. Skip on screen one means they are activated."

Skip is a status. Activation is a later run. Mixing them fakes a metric and strands the user with no workspace.

## Tasks

1. Read the bad spec: [complete-onboarding-on-skip.md](../../fixtures/complete-onboarding-on-skip.md) (5 min). Write your counter-proposal in today's `feedback.md` **before** you build FlowOps onboarding.
2. Skim: [Next.js: mutating data](https://nextjs.org/docs/app/getting-started/mutating-data) (10 min) if yesterday's actions still feel unclear. Authorise inside every new action.
3. Experiment on paper and in `frontend-labs/week-11-next-scratch/` (30 min):
   - Draw statuses and arrows: start, next, back, skip, restart. `completed` has no arrow from skip.
   - A tiny module `canEnterStep(progress, requested)` that returns the step you actually allow. Cases: not started + request template → welcome; workspace done + request goal → goal; request editor → still template (editor is week 12).
   - Create an opaque session cookie and store that object in the server-only Map under the session ID. Refresh. Confirm the action can load the same record while client JavaScript still cannot read the httpOnly cookie.
4. Write without looking: why onboarding is more than modals; what a deep link to a future step should do; the difference between skipped and completed.

## Know for sure

- Onboarding state machine
- Persist / resume / skip / restart
- Route guard for future steps
- Skip is not activation
- `completed` waits for a real product event (week 13)
- Per-user, dynamic, never shared cache

## Interview questions (attempt before feedback.md)

- **Q214:** Why is onboarding more than a sequence of modal screens?
- **Q215:** What should happen when a user deep-links into a future onboarding step?

Also write the counter-proposal for the PM request (fixture + today's `main-integration.md`) in [feedback.md](feedback.md) before you code the FlowOps steps.

## Next

Open [mini-project.md](mini-project.md) in this folder.
