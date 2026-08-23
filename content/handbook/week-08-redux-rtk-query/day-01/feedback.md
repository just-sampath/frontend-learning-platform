# Day 1 feedback

intended weekday: Monday

Attempt every question closed book before reading these answers.

## Model answers

**Q141: How do you choose among local, URL, form, Redux, and server-cache state?**

Mental model: Local state owns one component area, URL state owns shareable navigation, form state owns edits, Redux owns complex cross-feature client state, and RTK Query owns remote cache.

Example: In IssueOps, an open popover is local, filters live in the URL, an edited issue uses React Hook Form, recent issue IDs can live in a Redux slice, and issue records stay in RTK Query.

Failure or tradeoff: Putting every value in one store duplicates ownership and creates updates that are difficult to trace.

Check that the answer also covers: scope, persistence/shareability, source, update patterns.

**Q142: What is Context, and what is it not?**

Mental model: Context makes a value available to descendants without passing it through every intermediate component. It is a transport mechanism, not automatically a full state-management solution.

Example: IssueOps can use Context for a stable theme or workspace value, but the issue list remains in RTK Query because it has request and cache behaviour.

Failure or tradeoff: Memorising the term is not enough. Use the running project to show the observable failure, the evidence that identifies it, and the smallest correct fix.

Check that the answer also covers: value transport, provider/consumer, not automatic optimised store, use cases.

**Q143: Why should state classification happen before library setup?**

Mental model: Local state owns one component area, URL state owns shareable navigation, form state owns edits, Redux owns complex cross-feature client state, and RTK Query owns remote cache.

Example: In IssueOps, write IssueOps state ownership decisions before store setup and identify the two justified client slices. Use that change to demonstrate the behaviour, then identify the file or boundary that owns it.

Failure or tradeoff: Putting every value in one store duplicates ownership and creates updates that are difficult to trace.

Check that the answer also covers: avoid dumping everything, ownership, reduce duplication.

## Daily retrospective

- What did I finish?
- What can I now do without help?
- What still feels unclear?
- Which bug took the most time, and what evidence exposed it?
- Did I exceed the learning or mini-project time box? Why?
- What is tomorrow's first 20-minute action?

Topic-specific prompt: Which proposed Redux value did you reject, and where does it belong instead?

## Score

Score understanding, implementation, debugging, and explanation from 0 to 2. A total below 6 out of 8 triggers the Yellow recovery rule in [../../00-orientation/recovery.md](../../00-orientation/recovery.md).
