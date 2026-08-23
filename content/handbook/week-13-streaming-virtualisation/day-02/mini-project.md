# Mini-project: Match event reducer

intended weekday: Tuesday

Time box: 60 to 75 minutes. Stop at pass criteria. Appearance can be plain.

## Scenario

A football (soccer) board reconstructs a match from a stream of events. The same feed may repeat a goal after a flaky reconnect. A goal after full time must not count.

Store it in `frontend-labs/week-13-match-reducer/`.

## Must work

- Events as a discriminated union: match started, goal, card, substitution, match completed (add one more type if you want)
- Each event has a stable `id` and a `seq`
- Reducer produces score, status, and an event history you can render
- UI (HTML or React 19.2) that can be rebuilt by folding the history
- Vitest tests that replay a full match

## Pass criteria

- [ ] Events form a discriminated union. Unknown `type` does not throw in the reducer.
- [ ] The same event id cannot change the score twice.
- [ ] After the terminal `match.completed` status, a further goal is ignored.
- [ ] Tests replay a complete match (kick-off, at least two goals, full time) and assert the scoreboard.
- [ ] A second test feeds a duplicate id and asserts no extra goal.
- [ ] The visible board matches what the reducer returns. No parallel "score" variable in the component.

## Constraints

- TypeScript 7.0.
- Reducer has no I/O.
- In-memory events only.

## Out of scope

- Live SSE (you may fake a button that dispatches the next event)
- VAR reviews
- FlowOps types copied wholesale

## Next

Open [main-integration.md](main-integration.md).
