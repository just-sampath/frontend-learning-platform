# Day 7 feedback

intended weekday: Sunday

Attempt all five weekly questions before reading these final two answers. Saturday's feedback contains the first three.

## Model answers

**Q279: Review an AI-generated refactor that moves all state into one global store.**

Mental model: A store is for shared client cache and a few pieces of client session. It is not a drawer for every checkbox. FlowOps already has owners: URL for route and workflow id, server data for the list, editor store for nodes/edges/selection, React Hook Form for node configuration, persisted onboarding (dynamic, not a shared cache), stream controller for connection status, event reducer for run state, local state for dialogs.

Example: Putting log follow-mode and the configuration form's keystrokes into the same global store as workflow nodes. Selection changes would re-render the form; typing would re-render the canvas. Week 12 kept those separate on purpose.

Failure / tradeoff: One store looks "clean" in a diagram and destroys time-travel as a debug story, because every keystroke is now a global action. Filters that belong in the URL become unshareable. The AI will claim this matches Redux Toolkit. IssueOps uses RTK Query for **server** cache, and still keeps filters in the URL.

**Q280: What evidence shows that an AI-assisted change is trustworthy?**

Mental model: A written bounded task, a diff you read, a reviewer pass that is not the implementer chat, verification you ran, tests that failed on the seed and passed after, and every accepted line explained in your words.

Example: Friday's `Tick` repair: functional update, interval cleared on unmount, `count` not in the deps, `flowops/AI_CHANGELOG.md` with a rejected dependency-array fix. The on-call badge fix with a missing-run story that would have crashed.

Failure / tradeoff: Green CI on tests the model also wrote, plus a README the model also wrote, is one party talking to itself. If you cannot explain a hunk on Sunday, it is not evidence; it is Monday work.

(Q276 to Q278 answers are in [day-06 feedback](../day-06/feedback.md).)

## Weekly retrospective

- What can I now build without a tutorial?
- Which concept can I explain with a project example and failure mode?
- Where did time exceed the plan?
- Was the cause knowledge, setup, debugging, scope, perfectionism, or fatigue?
- Which unfinished item blocks next week?
- What can move to Recovery or Optional?
- What is next week's first 20-minute action?
- Did I protect sleep and Sunday rest?

## Weekly score

- Learning gate, 0 to 10:
- Main-project gate, 0 to 10:
- Interview gate, 0 to 10:
- Debugging evidence, 0 to 10:
- Schedule sustainability, 0 to 10:

Use [recovery.md](../../00-orientation/recovery.md) if two weeks are Red or the same delay pattern appears three times.
