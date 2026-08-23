# Day 4 feedback

intended weekday: Thursday

Attempt every question closed book before reading these answers.

## Model answers

**Q150: What problem does RTK Query solve?**

Mental model: RTK Query defines API endpoints centrally, generates hooks, caches responses, tracks request state, and deduplicates active requests.

Example: In IssueOps, replace the IssueOps plain fetch client with RTK Query while keeping and expanding the existing MSW handlers for the same contracts. Use that change to demonstrate the behaviour, then identify the file or boundary that owns it.

Failure or tradeoff: Copying cached server data into ordinary local state creates a second owner that can become stale.

Check that the answer also covers: fetching/cache, dedupe/lifecycle, generated hooks, invalidation.

**Q151: Why use MSW instead of mocking a generated hook?**

Mental model: MSW intercepts at the HTTP boundary, so the component, store, RTK Query endpoint, serialisation, cache, and error mapping remain real. It controls responses without mocking the generated hook.

Example: IssueOps renders its real RTK Query hooks and store while MSW returns a delayed 500, an empty list, or a validation envelope at the HTTP boundary.

Failure or tradeoff: Mocking a generated hook can make a test pass while request serialisation, providers, middleware, cache updates, and error mapping are broken.

Check that the answer also covers: network boundary, real app path, reuse in dev/tests.

**Q152: What determines an RTK Query cache entry?**

Mental model: An RTK Query cache entry is identified by the endpoint plus its serialised query arguments. Components subscribe to that entry; component identity does not create a separate cache.

Example: IssueOps list requests with different serialised filter arguments occupy different cache entries; two components using the same endpoint and arguments share one entry.

Failure or tradeoff: An unstable or incomplete argument serializer can split equivalent requests or merge different filters into one cache entry.

Check that the answer also covers: endpoint plus serialised arguments, subscription lifetime, not component identity.

## Daily retrospective

- What did I finish?
- What can I now do without help?
- What still feels unclear?
- Which bug took the most time, and what evidence exposed it?
- Did I exceed the learning or mini-project time box? Why?
- What is tomorrow's first 20-minute action?

Topic-specific prompt: Could you replace MSW with a real server without changing the component's data-access API?

## Score

Score understanding, implementation, debugging, and explanation from 0 to 2. A total below 6 out of 8 triggers the Yellow recovery rule in [../../00-orientation/recovery.md](../../00-orientation/recovery.md).
