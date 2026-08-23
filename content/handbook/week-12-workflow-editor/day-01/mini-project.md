# Mini-project: Approval Chain Validator

intended weekday: Monday

Time box: 60 to 75 minutes. Stop at pass criteria. Appearance can be plain.

## Scenario

A neighbourhood association records who must approve a spending request: treasurer, chair, then two signatories. Someone pastes a JSON chain. The page must say whether that chain can run, and why not, without drawing boxes.

Store it in `frontend-labs/week-12-approval-chain/`.

## Must work

- Accept a JSON document with `nodes` and `edges` (typed in TypeScript, parsed with Zod or a guarded parse).
- Identify start nodes (type `start` or a missing incoming edge: pick one rule and write it down).
- Report missing start.
- Report disconnected steps by id.
- Report missing configuration (empty `role` or empty `label` is enough).
- Report an unsupported cycle, with the node ids on the loop.
- Show **all** current issues together, not the first one only.
- Each message says how to recover ("Connect node `n3` to a start" beats "invalid graph").

## Pass criteria

- [ ] Validation is a pure function. The page calls it. Tests call the same function.
- [ ] At least one traversal is implemented and covered by a test.
- [ ] Disconnected nodes are reported by id.
- [ ] Cycle behaviour is explicit in a comment at the top of the validator: reject, do not execute.
- [ ] Multiple issues can appear in one result.
- [ ] No import of `@xyflow/react` or `reactflow`.

## Constraints

- TypeScript. Vitest for the validator.
- No canvas library.
- No FlowOps imports. This lab stays in `frontend-labs`.

## Out of scope

- Drawing the chain.
- Saving to a server.
- Undo.

## Next

Open [main-integration.md](main-integration.md).
