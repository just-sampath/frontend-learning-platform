# Day 6 feedback

intended weekday: Saturday

Attempt the questions before reading the answers.

## Model answers

**Q156: Classify every major IssueOps state value and justify its owner.**

Mental model: Local state owns one component area, URL state owns shareable navigation, form state owns edits, Redux owns complex cross-feature client state, and RTK Query owns remote cache.

Example: In IssueOps, an open popover is local, filters live in the URL, an edited issue uses React Hook Form, recent issue IDs can live in a Redux slice, and issue records stay in RTK Query.

Failure or tradeoff: Putting every value in one store duplicates ownership and creates updates that are difficult to trace.

Check that the answer also covers: local, URL, RHF, Redux slice, RTK Query.

**Q157: Explain Redux Toolkit from dispatch through selector rerender.**

Mental model: configureStore combines reducers and middleware. createSlice generates action creators and reducer logic while Immer safely translates mutating syntax into immutable updates.

Example: Use the IssueOps milestone as the concrete case. Demonstrate the behaviour in the running product, then identify the file or boundary that owns it.

Failure or tradeoff: Putting every value in one store duplicates ownership and creates updates that are difficult to trace.

Check that the answer also covers: action, middleware, slice reducer/Immer, store, subscription.

**Q158: Compare createAsyncThunk and RTK Query for API data.**

Mental model: createAsyncThunk dispatches pending, fulfilled, and rejected actions for general asynchronous work; you design the state, deduplication, cache, and invalidation. RTK Query is purpose-built for server resources and supplies those data-fetching behaviours.

Example: IssueOps uses RTK Query for issue endpoints because list, detail, invalidation, deduplication, and request state belong together. A one-off export workflow with no reusable cache could still use createAsyncThunk.

Failure or tradeoff: Using a thunk for reusable server resources can recreate cache keys, request deduplication, invalidation, and request status by hand. Using RTK Query for a non-request workflow can be equally awkward.

Check that the answer also covers: general async, cache/invalidation, boilerplate, chosen path.

## Milestone record

- Demonstrated journey:
- Requirement that took longest:
- Defect reproduced:
- Evidence used:
- Root cause:
- Regression check:
- Scope deliberately left out:
- Focused time:
