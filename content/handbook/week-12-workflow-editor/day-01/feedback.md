# Day 1 feedback

intended weekday: Monday

Attempt questions closed book first.

## Model answers

**Q221: How would you represent a workflow graph in TypeScript?**

Mental model: A graph is data: a list of nodes and a list of edges. A node has a stable `id`, a `type`, a position you own, and a configuration object that depends on `type`. An edge has a stable `id`, `source`, `target`, and optional handle or label. The workflow document wraps those lists with `name`, `status`, and `version`.

Example: FlowOps `types.ts`: `trigger` / `action` / `condition` / `delay` / `end` nodes plus edges, not a React element tree.

Failure / tradeoff: Storing nested `children` arrays hides cycles and makes serialisation messy. Storing React Flow's view objects as the document couples you to one library.

**Q222: How can disconnected nodes be detected?**

Mental model: Build adjacency from edges. Collect start nodes (triggers). Walk from every start, marking visited ids. Anything in the node list that was never visited is disconnected. Report those ids.

Example: The approval-chain mini-project with treasurer → chair and a leftover `signatory-2` node. The walk never reaches `signatory-2`.

Failure / tradeoff: Treating "no incoming edge" as disconnected falsely flags every trigger. Treating "no outgoing edge" as an error falsely flags terminal actions.

**Q223: What product decision is required before implementing cycle handling?**

Mental model: Detection is cheap. Meaning is not. The product must say whether a cycle is allowed, rewritten, or rejected. Code cannot guess. FlowOps this week rejects cycles and lists the nodes on the loop.

Example: An edge from an action back to the trigger. `validateWorkflow` returns a cycle issue. There is no runner yet, so "support loops" would be fiction.

Failure / tradeoff: Shipping cycle detection without a rule leaves the UI showing a red badge nobody can explain. Building a loop executor you will not run this month wastes the week.

## Retro

- Built:
- Built without help:
- Still unclear:
- Bug / incident:
- Tomorrow's first ten minutes: open day-02 `learn.md` and confirm `@xyflow/react` v12, not `reactflow`

## If you missed this day

Resume with this day folder. Do not skip ahead.
