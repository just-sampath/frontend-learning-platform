# Day 7 feedback

intended weekday: Sunday

Attempt all five weekly questions before reading these final two answers. Saturday's feedback contains the first three.

## Model answers

**Q159: Design cache tags for issue list, issue detail, create, and status update.**

Mental model: List queries provide a LIST tag and relevant issue-ID tags; detail provides its issue ID. Create invalidates LIST. A status update invalidates or patches the affected ID and any list whose visible fields depend on it.

Example: IssueOps gives list queries a LIST tag and detail queries an issue-ID tag so a mutation refreshes only the affected data.

Failure or tradeoff: Invalidating every issue after each mutation wastes requests; omitting the affected list or ID leaves stale UI.

Check that the answer also covers: LIST/ID, query args, invalidation precision, refetch.

**Q160: Debug an optimistic update that fails under rapid clicks.**

Mental model: An optimistic update changes cached UI before the server confirms success, keeps an undo patch, and rolls back on failure.

Example: IssueOps updates a status badge immediately, keeps the RTK Query patch undo handle, and rolls back with an error message if the API rejects the mutation.

Failure or tradeoff: Rapid mutations can apply and undo patches out of order unless the product chooses a concurrency policy.

Check that the answer also covers: reproduce, DevTools actions/cache, concurrency policy, rollback/reconcile, test.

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
