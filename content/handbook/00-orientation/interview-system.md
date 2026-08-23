# Interview System

## Scope

This handbook contains 280 frontend questions: fifteen weekday questions and five weekly questions per week. It intentionally excludes DSA and job-search mechanics.

## Daily gate

Answer today's listed questions aloud, closed book, after building. Most days have three; a few have one to five because the questions stay with the topic that teaches them. Score each:

- 0: cannot explain or gives an incorrect model
- 1: partial definition or memorised answer without mechanism
- 2: clear mechanism, tradeoff, project example, and failure or debugging clue

Pass at 70 percent, with no answer remaining 0 after review.

## Weekly gate

Saturday supplies the practical gate through the weekly milestone. On Sunday, demonstrate it without editing and answer five synthesis questions closed book. Pass at 8/10 verbal, a working Saturday core path, one handled failure, and a concrete explanation.

## Answer structure

Use five parts when appropriate:

1. Definition in plain English
2. How it works
3. When and why to use it
4. Tradeoff or rejected alternative
5. Example and failure from a project

For debugging questions, use Symptom, Evidence, Cause, Repair, Regression check.

## Spaced retrieval

- Same day: answer after building
- Next day: retrieve one weakest answer before learning
- Friday: retrieve Monday and Tuesday weak answers
- Sunday: answer the five weekly questions
- Two weeks later: choose five older questions during interview block
- Monthly: run one 45-minute mixed mock

## Practical gate examples

- Add one filter while preserving URL ownership.
- Repair a stale response race.
- Add a Redux slice without copying server data.
- Add a mutation and precise cache invalidation.
- Trace a 403 from UI to Express middleware.
- Add a Next loading or not-found boundary.
- Add a workflow validation rule and linked error.
- Repair a duplicate SSE event bug.
- Measure before and after a rendering change.

## What a capable answer sounds like

It is specific, bounded, and falsifiable. It names the owner of state or behaviour, explains the transition or data flow, states a tradeoff, and includes how failure would be observed. It does not rely on "React handles it," "Redux is for global state," or "we optimise with memo" as complete explanations.

## When an answer is memorised but not understood

Warning signs:

- Cannot change the example
- Cannot predict a boundary case
- Cannot identify where it lives in the project
- Cannot state when not to use it
- Cannot diagnose a failure

Repair with one tiny reproduction and one changed condition, not another long article.

## Weekly mock format from Week 6

1. Five minutes: introduce one project and user problem
2. Fifteen minutes: JavaScript, TypeScript, or React fundamentals
3. Fifteen minutes: state, data, API, or framework architecture
4. Ten minutes: testing, accessibility, or performance
5. Ten minutes: debugging or incident story
6. Five minutes: self-review and missing evidence

## Final 30-minute FlowOps defence

- Route and server/client boundaries
- Onboarding state and activation
- Workflow domain versus React Flow presentation
- Redux editor state and persistence
- SSE contract, reconnect, ordering, cancellation
- Virtualisation evidence and accessibility
- Storybook and test strategy
- Monitoring, source maps, redaction, incident
- Deployment limitations and scale changes

The consolidated questions are in `interview-bank.md`.
