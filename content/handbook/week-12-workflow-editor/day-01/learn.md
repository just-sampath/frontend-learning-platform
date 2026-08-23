# Day 1: Graph model and validation

intended weekday: Monday

## Time

60 to 75 minutes. Stop when the timer ends.

## The idea

A **workflow** is a directed graph: **nodes** (steps) and **edges** (arrows from one step to the next). The product cares about that data. A drawing library is optional.

**Adjacency** is the neighbour list: for each node id, the ids it points to. You build it from edges. Traversal (walk the list from a start node, mark visited) is how you find what can actually run.

A **disconnected** node is one that a walk from a start node never reaches. A node with no incoming edge is not automatically disconnected: a **trigger** is a start, so it has no incoming edge on purpose.

A **cycle** is a walk that returns to a node already on the current path. Before you write cycle code, the product must decide what a cycle means. FlowOps this week: cycles are invalid. You report them. You do not invent a loop runner.

A **validation result** is a list of issues. Each issue names a code, the node ids, and what to do next. Several issues can be true at once. A boolean `isValid` alone is not enough.

Write this logic as TypeScript functions. Tests should call those functions. The canvas does not exist yet.

## Wrong model

"The boxes on the canvas *are* the workflow, so validation means asking the drawing library what is connected."

The library can lie, lag, or be missing in a test. The document is the workflow.

## Tasks

1. Read: [TypeScript: narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html) (20 min). Spend the last minutes on **discriminated unions**. A node `type` field should work like `kind` on a shape.
2. Read: [TypeScript: generics](https://www.typescriptlang.org/docs/handbook/2/generics.html) (10 min). You need enough to type `Map<string, string[]>` and a small `walk` helper. Stop before the deep utility types.
3. Experiment in a throwaway `frontend-labs/week-12-graph-scratch/` file (20 min). No React. No `@xyflow/react`.
   - Three nodes `A`, `B`, `C`. Edges `A → B` only.
   - Build an adjacency map.
   - Walk from `A`. Write the unvisited id.
   - Add `B → A`. Write whether that is a cycle, and what FlowOps should do with it (report; do not execute).
4. Write without looking: node versus edge, adjacency, how a disconnected node is found, why cycle handling is a product decision.

## Know for sure

- Graph, node, edge
- Adjacency list
- Traversal from start nodes
- Disconnected versus start
- Cycle as a product rule, not a clever loop
- Validation returns many issues

## Interview questions (attempt before feedback.md)

- **Q221:** How would you represent a workflow graph in TypeScript?
- **Q222:** How can disconnected nodes be detected?
- **Q223:** What product decision is required before implementing cycle handling?

## Next

Open [mini-project.md](mini-project.md) in this folder.
