# Mini-project: Approval Chain Validator

intended weekday: Monday

Time box: 60 to 75 minutes. Stop at pass criteria. Appearance can be plain.

## Scenario

A neighbourhood association records who must approve a spending request: treasurer, chair, then two signatories. Someone pastes a JSON chain. The page must say whether that chain can run, and why not, without drawing boxes.

Store it in `frontend-labs/week-12-approval-chain/`.

## Picture the finished result

This is a validator, not a canvas. Place a JSON textarea or fixture selector on the left and a validation report on the right. A valid chain shows its ordered steps as text. An invalid chain lists every issue together, names the affected node IDs, and gives a recovery action. Never reduce the output to a red Invalid badge.

```text
┌ Approval chain input ───────┐  ┌ Validation report ─────────┐
│ Fixture [Broken chain ▾]   │  │ 3 issues found              │
│ { nodes: ..., edges: ... } │  │ • No start node             │
│                            │  │   Add one start step.        │
│ [Validate chain]           │  │ • n3 is disconnected        │
└────────────────────────────┘  │   Connect n3 to the chain.   │
                                │ • Cycle: n4 → n2 → n4        │
                                └──────────────────────────────┘
```

Use the [GOV.UK error summary guidance](https://design-system.service.gov.uk/components/error-summary/) to study complete, actionable error lists. The graph rules and all-issues-at-once behaviour come from this assignment.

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
