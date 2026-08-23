# Day 5: On-call packet and AI review

intended weekday: Friday

## Time

60 to 75 minutes. Stop when the timer ends.

## The idea

**On-call** here is a solo drill. A monitoring event arrives with a **release id**, a route, breadcrumbs, and a mapped frame. Your job is the loop: reproduce, find it in monitoring, fix the cause, add a regression, write a **postmortem** (symptom, reproduction, wrong assumption, cause, fix, prevention).

The packet lives at [on-call-packet.md](../../fixtures/on-call-packet.md). Do not "fix" the fixture file. Reproduce the crash in FlowOps (or a local production build of the same code path). If day 1 already stopped `run.status` from throwing, temporarily restore the crashing line on a branch so you can still walk the loop, then keep the guarded badge and a test.

**AI** may implement a **bounded** task this week, only after today's mini-project has already shown the idea. A bounded task is written before the model runs: goal, context, constraints, non-goals, acceptance, verification. You read every changed file. Code you cannot explain is rejected. Unexplained accepted code becomes Monday work and **slides the calendar** (see Sunday).

**Implementer versus reviewer** means two passes. The implementer produces a diff. The reviewer sees the diff, not the implementer's chat. If you have only one tool, start a **new** conversation with the diff and the task, or review it yourself with the fixture's defect list closed. Do not let the same prompt mark its own homework.

A **hallucinated assumption** is a change that looks like production code but rests on a fact this repo does not have (a library you never installed, a dependency array "fix" that restarts an interval every tick, a global store "because Redux is cleaner").

The stale-closure fixture is [stale-closure-pr.md](../../fixtures/stale-closure-pr.md). Read it. Mark the defects **before** any model sees it.

## Wrong model

"If the tests pass, the AI was right. On-call means asking the model to 'fix prod' with the stack as the only context."

Tests can be weak. The packet is the context. Your review is the gate.

## Tasks

1. Read: [On-call packet](../../fixtures/on-call-packet.md) (10 min). Write a reproduction plan of five lines: URL, action, expected crash, which breadcrumb you will look for, which secret must be absent.
2. Read: [Stale-closure PR](../../fixtures/stale-closure-pr.md) (10 min). Write the three defects in your notes without looking at a model.
3. Experiment (25 min), no FlowOps changes yet:
   - Copy `Tick` into `frontend-labs/week-14-scratch/Tick.tsx`.
   - Predict what `count` does after a few seconds (`0, 1, 1, 1…` or similar). Run it. Confirm.
   - Write a task spec for a repair: goal, context, constraints ("do not fix by putting `count` in the effect deps"), non-goals, acceptance, verification (test that the interval is cleared; functional update).
   - Do not send the spec yet. That is the mini-project.
4. Write without looking: what makes a task bounded; how a reviewer catches a plausible wrong fix; what belongs in `AI_LOG.md`.

## Know for sure

- Release id + breadcrumbs as a search
- Postmortem shape
- Bounded AI task
- Implementer versus reviewer
- Verification commands
- Hallucinated assumption
- Stale closure in an interval

## Interview questions (attempt before feedback.md)

- **Q273:** What makes a software task suitable for an AI coding agent?
- **Q274:** How can a reviewer detect a plausible but incorrect AI change?
- **Q275:** What should be recorded in an AI engineering log?

Also complete the planted review on [stale-closure-pr.md](../../fixtures/stale-closure-pr.md) and the incident write-up for [on-call-packet.md](../../fixtures/on-call-packet.md) (the write-up lands in `INCIDENT.md` during the main slice).

## Next

Open [mini-project.md](mini-project.md) in this folder.

## Primary reference

Use [Sentry: Releases](https://docs.sentry.io/product/releases/) to verify what a release identifier contributes to an incident investigation.
