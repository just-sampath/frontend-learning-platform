# Day 1: State classification and Context comparison

intended weekday: Monday

## Time

Spend 60 to 75 minutes here. Stop reading when the timer ends and run the experiments.

## Outcome

Redux begins with deciding what does not belong there. A small Context exercise establishes its legitimate role and rerender tradeoffs.

### State ownership decision tree

Local state owns one component area, URL state owns shareable navigation, form state owns edits, Redux owns complex cross-feature client state, and RTK Query owns remote cache.

Why it matters today: Choosing the right owner is more important than knowing many libraries.

Read: [State ownership decision tree](https://redux.js.org/tutorials/essentials/part-2-app-structure)

### React context

Context makes a value available to descendants without passing it through every intermediate component. It is a transport mechanism, not automatically a full state-management solution.

Why it matters today: Themes and stable services fit context; frequently changing large state can create broad rerenders.

Read: [React context](https://react.dev/learn/passing-data-deeply-with-context)

### State structure, lifting, and derivation

State should be minimal, non-duplicated, and owned by the closest common parent that needs to change it. Values calculable during render are derived, not stored.

Why it matters today: Duplicated state drifts and causes effect chains.

Read: [State structure, lifting, and derivation](https://react.dev/learn/choosing-the-state-structure)

## Experiments

1. List every IssueOps state value and classify it as local, URL, form, client, or server state.
2. Build a tiny Context example for a stable preference, then explain why it is not an API cache.
3. Remove one duplicated derived value and calculate it from its source.

## Wrong model to avoid

"I need to understand every option before I can build the small version."

You need the model, one working example, and one diagnosed failure. The mini-project supplies the next repetition.

## Know for sure

- Classify a value before implementing it and avoid copying the same value into two stores.
- Use a narrow provider, expose a custom hook, and explain when composition or props is simpler.
- Remove redundant state and explain why filteredItems usually belongs in a calculation or memo, not another setter.

## Interview questions

Attempt these aloud before opening `feedback.md`.

- **Q141:** How do you choose among local, URL, form, Redux, and server-cache state?
- **Q142:** What is Context, and what is it not?
- **Q143:** Why should state classification happen before library setup?

## Next

Open [mini-project.md](mini-project.md).
