# Day 7 feedback

intended weekday: Sunday

Attempt all five weekly questions before reading these final two answers. Saturday's feedback contains the first three.

## Model answers

**Q059: How would you test a pure query function?**

Mental model: Feed it a known list and a known query. Assert the returned ids (or names). Assert the input list's order and fields are unchanged. No DOM. No network.

Example: `tests/productQueries.test.js`: search `"lamp"`, expect the lamp id, `deepEqual` the original id order after `sortProducts`. Frozen fixtures make accidental assignment throw.

Failure / tradeoff: Asserting full object equality can fail on extra fields you do not care about. Assert ids and a couple of fields. A test that reuses a mutated list from the previous test is not testing the function; it is testing leftover state.

**Q060: How would you divide domain logic from display in a tiny script?**

Mental model: Domain functions take data and return data. Display reads those results and writes to the page (or to `console`). Display does not filter. Domain does not touch the DOM.

Example: `src/domain/productQueries.js` has no `document`. `src/main.js` imports queries, uses constants, and sets `textContent` on list items.

Failure / tradeoff: Mixing `filter` inside a render function works until you want a test or a second screen. Then you copy the rule and the copies drift. A third file of "helpers" with no purpose is the opposite mistake: extract when you have a boundary (test, reuse, or a stable return shape).

(Q056 to Q058 answers are in day-06 feedback.)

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
