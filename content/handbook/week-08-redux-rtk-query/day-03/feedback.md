# Day 3 feedback

intended weekday: Wednesday

Attempt every question closed book before reading these answers.

## Model answers

**Q147: Why normalise entity state?**

Mental model: Selectors read or derive store data. Normalised state stores entities by ID and relationships separately. Memoisation helps only when repeated computation is actually expensive or reference stability matters.

Example: In IssueOps, add IssueOps selectors, bounded recent-ID behaviour, and draft integration without creating duplicated server data. Use that change to demonstrate the behaviour, then identify the file or boundary that owns it.

Failure or tradeoff: Putting every value in one store duplicates ownership and creates updates that are difficult to trace.

Check that the answer also covers: single entity copy, ID relationships, targeted update, tradeoff.

**Q148: When is selector memoisation useful?**

Mental model: Selectors read or derive store data. Normalised state stores entities by ID and relationships separately. Memoisation helps only when repeated computation is actually expensive or reference stability matters.

Example: In IssueOps, add IssueOps selectors, bounded recent-ID behaviour, and draft integration without creating duplicated server data. Use that change to demonstrate the behaviour, then identify the file or boundary that owns it.

Failure or tradeoff: Memorising the term is not enough. Use the running project to show the observable failure, the evidence that identifies it, and the smallest correct fix.

Check that the answer also covers: expensive/reused derivation or reference stability, inputs, measure, not automatic.

**Q149: How does createAsyncThunk differ from RTK Query?**

Mental model: createAsyncThunk dispatches pending, fulfilled, and rejected actions for general asynchronous work; you design the state, deduplication, cache, and invalidation. RTK Query is purpose-built for server resources and supplies those data-fetching behaviours.

Example: IssueOps uses RTK Query for issue endpoints because list, detail, invalidation, deduplication, and request state belong together. A one-off export workflow with no reusable cache could still use createAsyncThunk.

Failure or tradeoff: Using a thunk for reusable server resources can recreate cache keys, request deduplication, invalidation, and request status by hand. Using RTK Query for a non-request workflow can be equally awkward.

Check that the answer also covers: general async lifecycle, manual state/cache, RTKQ purpose-built fetching/cache.

## Daily retrospective

- What did I finish?
- What can I now do without help?
- What still feels unclear?
- Which bug took the most time, and what evidence exposed it?
- Did I exceed the learning or mini-project time box? Why?
- What is tomorrow's first 20-minute action?

Topic-specific prompt: Did Redux state store any object that could be represented as an ID referencing another owner?

## Score

Score understanding, implementation, debugging, and explanation from 0 to 2. A total below 6 out of 8 triggers the Yellow recovery rule in [../../00-orientation/recovery.md](../../00-orientation/recovery.md).
