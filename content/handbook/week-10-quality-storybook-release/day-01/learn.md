# Day 1: Unit tests, behaviour not internals

intended weekday: Monday

## Time

60 to 75 minutes. Stop when the timer ends.

## The idea

A **unit test** runs one rule in isolation: no browser, no network, no Mantine. You **arrange** the input, **act** by calling the function, **assert** the result. Those three words are AAA.

The useful target is **behaviour**. "Reject quantity 0" is a behaviour. "The function named `handleClick` was invoked" is an internal. Internals change when you rename a variable. Behaviour stays when the product stays.

A **regression test** is a behaviour test you keep because the defect already happened, or because you refuse to lose the rule. The name should describe the rule, not "bugfix".

**Coverage** counts lines that ran. It does not count rules you proved. A test can execute a function, assert `true`, and still raise the percentage.

IssueOps already has rules worth this layer: URL query parsing, allow-listed sort, status transitions, HTTP error mapping, and any hand-written Redux slice. RTK Query cache is not a hand-written issues array. Do not test React internals to "cover" a page.

## Wrong model

"If coverage is high, the product is safe."

Coverage is a torch. It shows what you never visited. It does not show that the visit meant anything.

## Tasks

1. Read: [Vitest: getting started](https://vitest.dev/guide/) (15 min). Use Vitest **4.1.x**. Note `describe`, `it` / `test`, and `expect`. You do not mock the function under test.
2. Experiment in `frontend-labs/scratch-week-10-unit/` (30 min):
   - One file `quantity.ts`: `clampQuantity(n)` returns an integer from 1 to 99; anything else is an error result, not a thrown mystery.
   - One file `quantity.test.ts`. Each test named after a behaviour (`rejects zero`, `rejects 3.5`, `accepts 1`). AAA comments or blank lines so the three parts are visible.
   - Run `npx vitest` in that folder. Change `clampQuantity` so `0` is allowed. Confirm one test fails. Put the code back.
   - Write one extra assertion that inspects a private variable if you created one, then delete that test. That was the internals trap.
3. Write without looking: AAA; behaviour vs internals; why a coverage number can lie.

## Know for sure

- Unit test
- Arrange, act, assert
- Behaviour versus implementation
- Regression test
- Coverage is not confidence

## Interview questions (attempt before feedback.md)

- **Q181:** Which parts of IssueOps are best suited to unit tests?
- **Q182:** What makes a test a regression test?
- **Q183:** Why can a high coverage percentage still provide weak confidence?

## Next

Open [mini-project.md](mini-project.md) in this folder.
