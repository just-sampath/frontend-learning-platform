# Day 2: Discriminated events, reducer, idempotence

intended weekday: Tuesday

## Time

60 to 75 minutes. Stop when the timer ends.

## The idea

A **discriminated union** is a TypeScript type where a shared field (`type`) tells you which payload is legal. After you check `event.type === "node.completed"`, `nodeId` is required and a goal-scorer field is not.

A **reducer** is a pure function: `(state, event) => nextState`. Same inputs, same output. No timers, no fetches, no DOM. You can replay a list of events and get one run snapshot: status, node map, logs, last sequence.

**Parse** then **reduce**. Parsing asks "is this a `RunEvent`?". Reducing asks "what does this event do to the run?". Mixing those in a React component hides both bugs.

**Idempotent** here means: applying the same event `id` a second time does not change state. Reconnects replay. If `node.completed` for `n1` runs twice, progress must not jump twice.

A **terminal** status is `completed`, `failed`, or `cancelled`. After that, lifecycle events must not reopen the run. Unknown `type` values must not crash the page; skip or record them.

## Wrong model

"Push each event into React state with a special `if` in the component. Replay is a later problem."

Replay is how you test. If the UI is the only place status changes, reconnect will lie.

## Tasks

1. Read: [React: Extracting state logic into a reducer](https://react.dev/learn/extracting-state-logic-into-a-reducer) (20 min). Stay on the idea of a pure function you can call without a component.
2. Read: [TypeScript: Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html) (15 min). Discriminated unions. TypeScript 7.0.
3. Experiment in a throwaway `scratch-reducer.ts` (20 min):
   - A tiny union: `match.started`, `goal` with `{ id, team }`, `match.completed`.
   - Reduce `{ scoreA, scoreB, status, seenIds }`.
   - Apply the same `goal` id twice. Write the two scores. They must match the first application.
   - After `match.completed`, apply another `goal`. The score must not move.

4. Write without looking: parse versus reduce; what "idempotent" means for an event id; three terminal run statuses.

## Know for sure

- Discriminated event union
- Parse then reduce
- Idempotence by event id
- Terminal states
- Replay as the test

## Interview questions (attempt before feedback.md)

- **Q244:** Why is a reducer a useful model for streaming events?
- **Q245:** What makes processing an event idempotent?
- **Q246:** How would you test a complete execution sequence?

## Next

Open [mini-project.md](mini-project.md) in this folder.
