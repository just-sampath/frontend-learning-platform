# Day 2: Redux Toolkit store, slices, actions, and DevTools

intended weekday: Tuesday

## Time

Spend 60 to 75 minutes here. Stop reading when the timer ends and run the experiments.

## Outcome

The learner maps the familiar reducer model to a production store and sees events over time.

### Redux mental model

A store holds state, UI dispatches action objects describing events, reducers calculate next state, and subscribers read selected data.

Why it matters today: This event and state model appears in many established React codebases and makes cross-feature changes traceable.

Read: [Redux mental model](https://redux.js.org/tutorials/essentials/part-1-overview-concepts)

### Redux Toolkit store and slices

configureStore combines reducers and middleware. createSlice generates action creators and reducer logic while Immer safely translates mutating syntax into immutable updates.

Why it matters today: Redux Toolkit is the official recommended way to write Redux and removes legacy boilerplate.

Read: [Redux Toolkit store and slices](https://redux-toolkit.js.org/introduction/why-rtk-is-redux-today)

### State ownership decision tree

Local state owns one component area, URL state owns shareable navigation, form state owns edits, Redux owns complex cross-feature client state, and RTK Query owns remote cache.

Why it matters today: Choosing the right owner is more important than knowing many libraries.

Read: [State ownership decision tree](https://redux.js.org/tutorials/essentials/part-2-app-structure)

## Experiments

1. Create a typed store and one small slice with event-named actions.
2. Dispatch actions while Redux DevTools is open and narrate the state transition.
3. Attempt a nested update inside a Toolkit reducer and inspect the immutable result produced through Immer.

## Wrong model to avoid

"I need to understand every option before I can build the small version."

You need the model, one working example, and one diagnosed failure. The mini-project supplies the next repetition.

## Know for sure

- Explain one complete dispatch-to-render cycle without saying Redux directly changes the UI.
- Create a typed store, slice, dispatch hook, selector hook, and event-named reducers.
- Classify a value before implementing it and avoid copying the same value into two stores.

## Interview questions

Attempt these aloud before opening `feedback.md`.

- **Q144:** Trace a Redux dispatch from click to rerender.
- **Q145:** Why can Redux Toolkit reducers look mutating?
- **Q146:** What makes an action name useful?

## Next

Open [mini-project.md](mini-project.md).
