# Day 5: First-run onboarding and the duplicate-events incident

intended weekday: Friday

## Time

60 to 75 minutes. Stop when the timer ends.

## The idea

Onboarding is not a tour of screens. It is proof that the product did a useful thing. For FlowOps, that proof is a **successful run**: the event `run.completed`.

`run.started` means they pressed the button. `run.failed` and `run.cancelled` mean they used the product and did not get a result. **Skip** is still not completion (week 11). The editor step can be valid and the first run can still fail. Completion waits.

Wire onboarding to the same reducer you already have. Do not keep a second "I think it worked" boolean in the stepper.

Today also has an incident. After reconnect, an operator reports the same `node.completed` line twice. Open the fixture. Name the duplicate id and the missing sequence before you patch.

AI may write **one** bounded test after the **manual** path works. The task needs goal, context, constraints, non-goals, acceptance, and verification. You read every changed file. You reject code you cannot explain.

## Wrong model

"They reached the last onboarding step, so mark it complete. Activation will look healthy."

A skipped or failed first run is not activation.

## Tasks

1. Closed-book recall (15 min): SSE frames, idempotence, resume cursor, follow mode. Write four sentences. Check yesterday's feedback only after.
2. Incident (20 min): open [duplicate-events.json](../../fixtures/duplicate-events.json). Without editing FlowOps yet, write: which id repeats, which seq is missing, what the reducer must do with each.
3. Experiment (15 min): feed that `events` array through your `runReducer` (or a copy in a scratch file). Record next state: seen ids, last accepted seq, whether a gap flag is set, how many log rows. If you already "fixed" by skipping gaps silently, the experiment failed.
4. Write without looking: the only event that completes onboarding; why failure must not; what a duplicate id versus a gap requires.

## Know for sure

- Activation event is `run.completed`
- Failure, cancel, skip, and start do not complete onboarding
- Duplicate id is ignored
- Missing seq is surfaced
- AI is a bounded test after a manual path, not the first reducer

## Interview questions (attempt before feedback.md)

- **Q253:** How should onboarding determine that a user received real product value?
- **Q254:** Why can SSE stream on some Next hosts, yet this lab still uses Express?
- **Q255:** What changes when there are multiple backend instances?

Also work the incident in [duplicate-events.json](../../fixtures/duplicate-events.json) (write notes in today's feedback).

## Next

Open [mini-project.md](mini-project.md) in this folder.

## Primary reference

Review [MDN: Using server-sent events](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events) for connection lifecycle and event IDs before closing the incident.
