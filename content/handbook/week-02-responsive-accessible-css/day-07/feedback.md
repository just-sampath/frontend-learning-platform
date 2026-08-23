# Day 7 feedback

intended weekday: Sunday

Attempt all five weekly questions before reading these final two answers. Saturday's feedback contains the first three.

## Model answers

**Q039: How do Flexbox and Grid differ, and where does AdminKit use each?**

Mental model: Responsive interfaces adapt to available space using flexible sizing, intrinsic layout, media queries, and content-driven breakpoints.

Example: AdminKit uses Flexbox inside navigation and card rows, while the responsive KPI area uses Grid when rows and columns both matter.

Failure or tradeoff: A layout tuned only to the sample viewport usually fails when text grows, zoom changes, or a card has more content.

Check that the answer also covers: one versus two axes, specific project examples, intrinsic sizing.

**Q040: Show how Git history supports the AdminKit milestone.**

Mental model: Git records snapshots called commits. status shows changes, diff shows content changes, add selects changes, and commit records them locally.

Example: The AdminKit history separates the users screen, settings form, and accessibility fixes so each diff has one reason to exist.

Failure or tradeoff: Memorising the term is not enough. Use the running project to show the observable failure, the evidence that identifies it, and the smallest correct fix.

Check that the answer also covers: small commits, diff inspection, clean tree, recoverability, README.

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
