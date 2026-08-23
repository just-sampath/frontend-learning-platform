# Day 5 feedback

intended weekday: Friday

Attempt questions closed book first.

## Model answers

**Q214: Why is onboarding more than a sequence of modal screens?**

Mental model: Onboarding is durable product state. It has statuses, allowed transitions, persistence, resume, skip, restart, and a definition of **activation** that is a real outcome in the product. Modals are one presentation. If the only model is "which modal is open", refresh, deep links, and metrics all lie.

Example: FlowOps stores `status`, `currentStep`, `completedSteps`, `workspaceName`, `goal`, and `templateId`. The welcome screen is a view of that record. Week 13 sets `completed` only after `run.completed`.

Failure / tradeoff: Four modals with local `useState` look finished in a demo and forget the user after a refresh. A completion flag on the first Skip makes activation numbers look healthy and leaves an empty workspace.

**Q215: What should happen when a user deep-links into a future onboarding step?**

Mental model: Treat the URL as a request, not as truth. Load persisted progress. If the requested step is not allowed, redirect to the first incomplete allowed step. Do not silently write later steps as complete. Revisit of an already-finished earlier step is allowed.

Example: Progress is `in_progress` with only `welcome` done. `/onboarding/template` redirects to `/onboarding/workspace` (or welcome if workspace is the next missing piece). `/onboarding/welcome` may still render.

Failure / tradeoff: Honouring every deep link lets someone "finish" onboarding without a workspace name. Blocking even past steps makes it impossible to edit the workspace name.

## If the PM request was wrong

The request was: complete onboarding when they click Skip on step 1, so the activation number looks good this week.

Counter-proposal you should have written:

- Skip stores `status: 'skipped'` and keeps answers empty or partial. It is an exit, not activation.
- `completed` waits for a published workflow run that reaches `run.completed` (week 13). Failure of a run does not complete onboarding either.
- This week the activation number is not a KPI you fake. Report `skipped` and `in_progress` as themselves.
- If leadership needs a weekly figure, report "entered onboarding" and "chose a template", not "activated".

Then you still built persist, resume, skip, restart, and guards: without writing `completed`.

## Retro

- Built:
- Built without help:
- Still unclear:
- Bug / incident:
- Tomorrow's first ten minutes: refresh FlowOps and confirm the onboarding step returns

## If you missed this day

Resume with this day folder. Do not skip ahead.
