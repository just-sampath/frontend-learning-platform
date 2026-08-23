# Day 1 feedback

intended weekday: Monday

Attempt questions closed book first.

## Model answers

**Q181: Which parts of IssueOps are best suited to unit tests?**

Mental model: Unit tests fit pure rules with no DOM and no network: parse URL filters, allow-listed sort, status-transition tables, error-shape mapping, hand-written slice reducers. They run in milliseconds and name the rule.

Example: `parseIssueSearchParams('?status=open&page=2')` returns a typed object. `canTransition('open', 'done')` is false if that jump is illegal in your table.

Failure / tradeoff: Unit-testing `IssueList` internals or the return shape of `useGetIssuesQuery` misses what the user sees and breaks when you rename a field. Push those checks to component, MSW, or Playwright layers.

**Q182: What makes a test a regression test?**

Mental model: A regression test locks a behaviour you already lost once, or a rule you refuse to lose. It must fail if the defect returns. Name the behaviour, not "bugfix".

Example: After you allowed quantity `0` in the basket lab and a test failed, that test is now a regression test. In IssueOps, a 409 illegal-transition mapper that used to drop the issue off the list gets a test that keeps the old status.

Failure / tradeoff: Copying the implementation into the expect (`toHaveBeenCalledWith` on a private helper) does not protect the user-visible rule. The next refactor deletes the helper and the test dies without catching the bug.

**Q183: Why can a high coverage percentage still provide weak confidence?**

Mental model: Coverage counts lines executed, not behaviours proven. A test can run a function and assert nothing useful. Always-true mocks, snapshots of noise, and untested branches still raise the number.

Example: An IssueOps report at 90% that never submits `IssueForm` with a 409, never expires a session, and never opens WebKit.

Failure / tradeoff: Chasing 100% spends time on trivial getters and still misses journeys. Use coverage to find forgotten files, then write a behaviour test for the hole.

## Retro

- Built:
- Built without help:
- Still unclear:
- Bug / incident:
- Tomorrow's first ten minutes: open day-02 `learn.md` (role and label queries)

## If you missed this day

Resume with this day folder. Do not skip ahead.
