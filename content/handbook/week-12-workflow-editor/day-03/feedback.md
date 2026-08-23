# Day 3 feedback

intended weekday: Wednesday

Attempt questions closed book first.

## Model answers

**Q227: Why can raw screen coordinates be wrong when dropping onto a zoomed canvas?**

Mental model: `clientX` / `clientY` are pixels in the viewport. The canvas has a pan and zoom transform. Node positions live in flow space. Without `screenToFlowPosition`, a drop at the pointer is stored at a point that only matches at zoom 1 and pan 0.

Example: Email-automation mini-project zoomed to 2×. A drop at the centre with raw client coordinates appears far down-right of the pointer.

Failure / tradeoff: Subtracting the canvas `getBoundingClientRect()` without dividing by zoom still fails once the user zooms. Always convert with the instance method.

**Q228: How would you make a drag-and-drop editor usable without a mouse?**

Mental model: Every pointer gesture needs a command. Add: a dialog or list of types, confirm, place. Select: a textual list or arrow keys through nodes. Delete and duplicate: buttons and keys that act on the selected id. The canvas is one view, not the only one.

Example: FlowOps `AddNodeDialog` opened from a button and from `n`. `EmptyCanvas` uses the same dialog.

Failure / tradeoff: `tabIndex` on every SVG handle is a trap. A dialog plus a summary list covers creation and review without faking a full canvas in ARIA.

**Q229: Where should selected-node state live?**

Mental model: In the editor store, next to nodes and edges. The canvas highlights that id. The drawer, the duplicate command, and the summary all read it. One writer.

Example: `selectedNodeId` in `editorReducer`. `WorkflowCanvas` maps `selected: node.id === selectedNodeId`.

Failure / tradeoff: Local `useState` inside `TriggerNode` cannot tell the drawer. React Flow's internal selection without mirroring it means the summary and the canvas disagree after a keyboard add.

## Retro

- Built:
- Built without help:
- Still unclear:
- Bug / incident:
- Tomorrow's first ten minutes: pick one node type and write its config fields on paper, then open day-04 `learn.md`

## If you missed this day

Resume with this day folder. Do not skip ahead.
