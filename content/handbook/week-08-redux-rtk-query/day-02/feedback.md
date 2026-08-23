# Day 2 feedback

intended weekday: Tuesday

Attempt every question closed book before reading these answers.

## Model answers

**Q144: Trace a Redux dispatch from click to rerender.**

Mental model: A store holds state, UI dispatches action objects describing events, reducers calculate next state, and subscribers read selected data.

Example: In IssueOps, configure IssueOps store and implement the approved client-only slices. Use that change to demonstrate the behaviour, then identify the file or boundary that owns it.

Failure or tradeoff: Putting every value in one store duplicates ownership and creates updates that are difficult to trace.

Check that the answer also covers: dispatch action, middleware/reducer, new state, selector subscription, React render.

**Q145: Why can Redux Toolkit reducers look mutating?**

Mental model: configureStore combines reducers and middleware. createSlice generates action creators and reducer logic while Immer safely translates mutating syntax into immutable updates.

Example: In IssueOps, configure IssueOps store and implement the approved client-only slices. Use that change to demonstrate the behaviour, then identify the file or boundary that owns it.

Failure or tradeoff: Putting every value in one store duplicates ownership and creates updates that are difficult to trace.

Check that the answer also covers: Immer draft, immutable result, only inside reducer.

**Q146: What makes an action name useful?**

Mental model: A store holds state, UI dispatches action objects describing events, reducers calculate next state, and subscribers read selected data.

Example: In IssueOps, configure IssueOps store and implement the approved client-only slices. Use that change to demonstrate the behaviour, then identify the file or boundary that owns it.

Failure or tradeoff: Memorising the term is not enough. Use the running project to show the observable failure, the evidence that identifies it, and the smallest correct fix.

Check that the answer also covers: domain event/past tense, DevTools narrative, not setter implementation.

## Daily retrospective

- What did I finish?
- What can I now do without help?
- What still feels unclear?
- Which bug took the most time, and what evidence exposed it?
- Did I exceed the learning or mini-project time box? Why?
- What is tomorrow's first 20-minute action?

Topic-specific prompt: Does the DevTools action history explain a user story, or only show generic setValue actions?

## Score

Score understanding, implementation, debugging, and explanation from 0 to 2. A total below 6 out of 8 triggers the Yellow recovery rule in [../../00-orientation/recovery.md](../../00-orientation/recovery.md).
