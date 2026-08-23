# Main project: today's slice

intended weekday: Wednesday

Project: FlowOps (phase 2 of 4)

## Add

1. `NodePalette.tsx`: the five FlowOps types as labelled items. Each item has a name and a short purpose. Drag data carries the type string, not a React element.
2. Drop on `WorkflowCanvas` uses `screenToFlowPosition`. Create a domain node with a new stable id, default configuration, and the converted position. Dispatch an add-node action.
3. Selection: clicking a node sets `selectedNodeId` in the reducer. Keep React Flow's selection in sync with that id (controlled `selected` on the mapped node, or a single `onSelectionChange` that writes the reducer: not both fighting).
4. Delete and duplicate commands on the selected node. Duplicate copies type and configuration, new id, offset position, and does not copy edges until the user connects.
5. `AddNodeDialog.tsx`: Mantine `Modal` is allowed; do not wrap it. Keyboard: button in the editor chrome, and a documented shortcut (for example `n` when the canvas is focused). Place the new node at a default flow position if the user did not drop.
6. `EmptyCanvas.tsx` when `nodes.length === 0`. Heading, sentence, button that opens the same dialog.
7. Add bounded undo/redo for graph-changing commands. Keep at most 20 checkpoints. Selection-only actions do not create history; a new graph edit after Undo clears the redo branch. Add labelled buttons and Ctrl/Cmd+Z plus Ctrl/Cmd+Shift+Z.
8. `isValidConnection` (or equivalent) to block self-loops and treating a trigger as a target. Still run `validateWorkflow` after a successful connect. The canvas rule is a courtesy; the module is the truth.

## Done when

- [ ] Zoomed drop lands under the pointer.
- [ ] Keyboard user can add a trigger without dragging.
- [ ] Delete with no selection does not wipe the graph.
- [ ] Empty graph shows the empty state, not an infinite blank pane with no instruction.
- [ ] Undo reverses add, move, connect, delete, and duplicate; redo is bounded and clears after a new edit.

## Do not

- Use raw `clientX` as `position.x`.
- Put selected-node state only inside a custom node with `useState`.
- Skip the dialog because the palette "looks complete".

## Next

Attempt Q227 to Q229 closed book, then open [feedback.md](feedback.md).
