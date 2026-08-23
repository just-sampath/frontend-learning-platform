# Day 3: Palette, drop, selection, keyboard add

intended weekday: Wednesday

## Time

60 to 75 minutes. Stop when the timer ends.

## The idea

A **palette** is a list of node types the user may create. Dragging from the palette uses pointer coordinates. The canvas is panned and zoomed. Those pointer coordinates are **screen space**. Node `position` is **flow space**.

`screenToFlowPosition({ x: event.clientX, y: event.clientY })` on the React Flow instance converts them. Raw `clientX` / `clientY` as `position` puts the node in the wrong place as soon as the user zooms.

**Selection** is which node the rest of the UI is talking about. It lives in the editor reducer next to nodes and edges, and React Flow can highlight it. Two copies that disagree (canvas selected A, drawer editing B) is a defect.

Drag-and-drop is unusable for a keyboard user. An **Add node** dialog (type list, confirm, place at a known flow position) is the required alternative. Delete and duplicate are commands on the selected id, not secret mouse-only gestures.

An **empty canvas** is a state: a heading, a sentence, and a button that opens the same add-node dialog.

`useReactFlow` only works under `ReactFlowProvider`. Put the provider above the canvas and the drop handler that needs the instance.

## Wrong model

"Drop is `onDrop` plus `event.clientX`. Zoom is a visual effect, so coordinates stay the same."

Zoom and pan are a transform. Unconverted coordinates are a bug, not a style issue.

## Tasks

1. Read: [React Flow: the viewport](https://reactflow.dev/learn/concepts/the-viewport) (15 min). You need pan, zoom, and why screen points are not flow points.
2. Read: [React Flow: `useReactFlow`](https://reactflow.dev/api-reference/hooks/use-react-flow) (10 min). Find `screenToFlowPosition`. Skim [accessibility](https://reactflow.dev/learn/advanced-use/accessibility) (5 min) for what the library already labels.
3. Experiment in yesterday's two-node scratch or a copy (20 min):
   - Zoom in. Drop (or simulate a drop) using raw `clientX` / `clientY`. Write where the node appears.
   - Drop again using `screenToFlowPosition`. Write the difference.
   - Tab to the page with the canvas focused. Note what you cannot do without a mouse.
4. Write without looking: screen versus flow coordinates, where selection lives, one keyboard path to add a node.

## Know for sure

- Screen space versus flow space
- `screenToFlowPosition`
- Selection in the editor store
- Commands: add, delete, duplicate
- Keyboard alternative to drag
- Empty canvas as a real state

## Interview questions (attempt before feedback.md)

- **Q227:** Why can raw screen coordinates be wrong when dropping onto a zoomed canvas?
- **Q228:** How would you make a drag-and-drop editor usable without a mouse?
- **Q229:** Where should selected-node state live?

## Next

Open [mini-project.md](mini-project.md) in this folder.
