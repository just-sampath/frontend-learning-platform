# Day 5: Invalidation, optimistic updates, and rollback

intended weekday: Friday

## Time

Spend 60 to 75 minutes here. Stop reading when the timer ends and run the experiments.

## Outcome

The milestone ends with the difficult part of server state: keeping caches coherent when a mutation is fast, concurrent, or rejected.

### Cache tags and invalidation

Queries provide tags and mutations invalidate them so affected data refetches. Broad invalidation is simple but can make unnecessary requests; precise tags need stable IDs.

Why it matters today: Stale UI after a mutation is a common production data bug.

Read: [Cache tags and invalidation](https://redux-toolkit.js.org/rtk-query/usage/automated-refetching)

### Optimistic updates and rollback

An optimistic update changes cached UI before the server confirms success, keeps an undo patch, and rolls back on failure.

Why it matters today: It improves perceived speed but adds concurrency and error-recovery risk.

Read: [Optimistic updates and rollback](https://redux-toolkit.js.org/rtk-query/usage/manual-cache-updates)

### Errors, stack traces, and breakpoints

An error has a message and stack. Breakpoints pause execution so values and call order can be inspected instead of guessed.

Why it matters today: Four-year capability is demonstrated by a repeatable diagnosis process.

Read: [Errors, stack traces, and breakpoints](https://developer.chrome.com/docs/devtools/javascript)

## Experiments

1. Add precise list and entity tags to a query and mutation.
2. Make an optimistic change, force the request to fail, and confirm rollback plus visible feedback.
3. Trigger two rapid mutations and document the concurrency policy instead of hoping the order works.

## Wrong model to avoid

"I need to understand every option before I can build the small version."

You need the model, one working example, and one diagnosed failure. The mini-project supplies the next repetition.

## Know for sure

- Explain which cached query changes after each mutation and why.
- Show pending state, prevent conflicting operations, rollback failure, and reconcile with the server response.
- Reproduce, isolate, inspect evidence, form one hypothesis, change one thing, and verify.

## Interview questions

Attempt these aloud before opening `feedback.md`.

- **Q153:** How do RTK Query tags support invalidation?
- **Q154:** Walk through an optimistic update failure.
- **Q155:** What race can concurrent optimistic mutations create?

## Next

Open [mini-project.md](mini-project.md).
