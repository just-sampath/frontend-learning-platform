# Day 5 feedback

intended weekday: Friday

Attempt every question closed book before reading these answers.

## Model answers

**Q153: How do RTK Query tags support invalidation?**

Mental model: Queries declare the data they provide as tags. Mutations invalidate the smallest affected LIST or entity tags, which marks subscribed cache entries for refetch.

Example: IssueOps gives list queries a LIST tag and detail queries an issue-ID tag so a mutation refreshes only the affected data.

Failure or tradeoff: Invalidating every issue after each mutation wastes requests; omitting the affected list or ID leaves stale UI.

Check that the answer also covers: provide tags, mutation invalidates, ID/list tag, refetch.

**Q154: Walk through an optimistic update failure.**

Mental model: An optimistic update changes cached UI before the server confirms success, keeps an undo patch, and rolls back on failure.

Example: IssueOps updates a status badge immediately, keeps the RTK Query patch undo handle, and rolls back with an error message if the API rejects the mutation.

Failure or tradeoff: Rapid mutations can apply and undo patches out of order unless the product chooses a concurrency policy.

Check that the answer also covers: patch cache, keep undo, request rejects, rollback, user feedback.

**Q155: What race can concurrent optimistic mutations create?**

Mental model: An optimistic update changes cached UI before the server confirms success, keeps an undo patch, and rolls back on failure.

Example: IssueOps updates a status badge immediately, keeps the RTK Query patch undo handle, and rolls back with an error message if the API rejects the mutation.

Failure or tradeoff: Rapid mutations can apply and undo patches out of order unless the product chooses a concurrency policy.

Check that the answer also covers: patch order/undo, last server result, disable/serialize/reconcile policy.

## Daily retrospective

- What did I finish?
- What can I now do without help?
- What still feels unclear?
- Which bug took the most time, and what evidence exposed it?
- Did I exceed the learning or mini-project time box? Why?
- What is tomorrow's first 20-minute action?

Topic-specific prompt: Can you prove the rollback restored both visible UI and cached state, not just one component?

## Score

Score understanding, implementation, debugging, and explanation from 0 to 2. A total below 6 out of 8 triggers the Yellow recovery rule in [../../00-orientation/recovery.md](../../00-orientation/recovery.md).
