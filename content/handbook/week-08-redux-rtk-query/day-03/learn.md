# Day 3: Selectors, normalisation, and common async-thunk code

intended weekday: Wednesday

## Time

Spend 60 to 75 minutes here. Stop reading when the timer ends and run the experiments.

## Outcome

Derived state and entity identity are taught before server caching; createAsyncThunk is recognised for interviews but not used as IssueOps's main fetch path.

### Selectors, derived data, and normalisation

Selectors read or derive store data. Normalised state stores entities by ID and relationships separately. Memoisation helps only when repeated computation is actually expensive or reference stability matters.

Why it matters today: Large list features become easier to update and reason about when data is not duplicated.

Read: [Selectors, derived data, and normalisation](https://redux.js.org/usage/structuring-reducers/normalizing-state-shape)

### State structure, lifting, and derivation

State should be minimal, non-duplicated, and owned by the closest common parent that needs to change it. Values calculable during render are derived, not stored.

Why it matters today: Duplicated state drifts and causes effect chains.

Read: [State structure, lifting, and derivation](https://react.dev/learn/choosing-the-state-structure)

### Reducers and custom hooks

A reducer maps current state and an action to next state. A custom hook packages reusable stateful behaviour without sharing state automatically.

Why it matters today: Complex transitions become testable and prepare the learner for Redux Toolkit.

Read: [Reducers and custom hooks](https://react.dev/learn/extracting-state-logic-into-a-reducer)

## Experiments

1. Normalise a small people and teams dataset using stable IDs.
2. Write selectors for team members and active counts without storing derived arrays.
3. Use one `createAsyncThunk` lab to see pending, fulfilled, and rejected, then state why IssueOps API data will use RTK Query.

## Wrong model to avoid

"I need to understand every option before I can build the small version."

You need the model, one working example, and one diagnosed failure. The mini-project supplies the next repetition.

## Know for sure

- Keep source state minimal, select by ID, and explain when createEntityAdapter helps.
- Remove redundant state and explain why filteredItems usually belongs in a calculation or memo, not another setter.
- Keep reducers pure, use event-named actions, and expose a focused hook API.

## Interview questions

Attempt these aloud before opening `feedback.md`.

- **Q147:** Why normalise entity state?
- **Q148:** When is selector memoisation useful?
- **Q149:** How does createAsyncThunk differ from RTK Query?

## Next

Open [mini-project.md](mini-project.md).
