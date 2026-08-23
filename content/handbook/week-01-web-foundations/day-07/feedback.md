# Day 7 feedback

intended weekday: Sunday

Attempt all five weekly questions before reading these final two answers. Saturday's feedback contains the first three.

## Model answers

**Q019: How would you verify a static page is keyboard usable?**

Mental model: Interactive elements need a logical tab order, visible focus, and expected keyboard behaviour. tabindex should rarely be positive.

Example: Start at the address bar, press Tab through AdminKit, activate controls with the keyboard, use the skip link, and confirm that focus is always visible and follows the DOM order.

Failure or tradeoff: A clean automated report does not prove that focus order, activation, zoom, and meaning work for a person.

Check that the answer also covers: tab order, focus visibility, native controls, activation, skip link.

**Q020: What did you deliberately defer from Week 1 and why?**

Mental model: Scope follows dependency order. The current milestone proves local structure, accessibility, and explainability; deployment starts only after the learner understands tooling, builds, preview, and release checks.

Example: Week 1 stops at a local semantic page with basic CSS and keyboard checks. Responsive work, JavaScript behaviour, tooling, and deployment stay in later weeks because their prerequisites have not been taught yet.

Failure or tradeoff: Pulling deployment or later libraries forward displaces the local correctness and debugging evidence the next milestone assumes.

Check that the answer also covers: responsive, JavaScript, deployment, prerequisite order, quality over breadth.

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
