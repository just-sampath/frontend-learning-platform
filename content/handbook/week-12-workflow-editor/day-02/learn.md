# Day 2: Controlled canvas and custom nodes

intended weekday: Tuesday

## Time

60 to 75 minutes. Stop when the timer ends.

## The idea

**React Flow** (`@xyflow/react` v12) draws nodes and edges you already own. **Controlled** means your React state holds the arrays, and the library calls you when the user drags or connects. You apply those changes (`applyNodeChanges`, `applyEdgeChanges`, `addEdge`) and set state. The library does not keep a private copy you cannot persist.

A **custom node** is a React component registered in a `nodeTypes` map. A **handle** is the port a connection starts or ends on (`Handle` from `@xyflow/react`). Condition nodes need named source handles so "true" and "false" stay distinct.

**Stable ids** are created when the node or edge is born (`crypto.randomUUID()` is fine) and then left alone. Ids that change on every render remount the node, drop selection, and orphan edges.

Install `@xyflow/react@12`. The old npm name `reactflow` is a different package. Import `@xyflow/react/dist/style.css`. The canvas parent must have a width and a height.

`nodeTypes` must be a stable object (module scope, or `useMemo` with an empty dependency list). A new `nodeTypes` object every render remounts every custom node.

Do not ask an assistant to generate this first canvas. Type the controlled state and one custom node yourself.

## Wrong model

"I drop `<ReactFlow />` on the page and read whatever it drew when I need to save."

If the app does not own nodes and edges, you cannot validate, undo later, or serialise a document you understand.

## Tasks

1. Read: [React Flow: Quick Start](https://reactflow.dev/learn) (20 min). Copy the idea of `useState` + `applyNodeChanges` / `applyEdgeChanges`, not a template full of extra features. Confirm the install command is `npm install @xyflow/react`.
2. Read: [React Flow: custom nodes](https://reactflow.dev/learn/customization/custom-nodes) (15 min). Note `Handle` and `nodeTypes`.
3. Experiment in throwaway `frontend-labs/week-12-two-node-canvas/` (20 min). Vite 8, React 19.2, `@xyflow/react` v12.
   - Two nodes, one edge, controlled state.
   - Drag a node. Log the stored `position` from *your* state, not from the DOM.
   - Recreate `nodeTypes` inside the component on purpose, then move it outside. Notice remounts in a `useEffect` log on the custom node.
4. Write without looking: controlled versus uncontrolled canvas, custom node, why ids must be stable.

## Know for sure

- `@xyflow/react` v12, not `reactflow`
- Controlled nodes and edges
- `applyNodeChanges` / `applyEdgeChanges` / `addEdge`
- Custom node + `Handle`
- Stable `id` and stable `nodeTypes`
- Domain model versus view (positions you store versus library internals)

## Interview questions (attempt before feedback.md)

- **Q224:** Why keep React Flow nodes in controlled application state?
- **Q225:** What is the difference between the workflow domain model and its canvas presentation?
- **Q226:** What problems result from unstable node IDs?

## Next

Open [mini-project.md](mini-project.md) in this folder.
