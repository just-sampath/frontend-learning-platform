# Day 2 feedback

intended weekday: Tuesday

Attempt questions closed book first.

## Model answers

**Q224: Why keep React Flow nodes in controlled application state?**

Mental model: The application is the source of truth. The canvas emits change events. You apply them and re-render. Then validation, save, and later undo all read the same arrays.

Example: FlowOps `editorReducer` plus `applyNodeChanges` in `WorkflowCanvas`. A drag writes a new `position` in the reducer.

Failure / tradeoff: Uncontrolled mode is faster to demo and then you cannot serialise a document you own. Reading the instance only at save time hides illegal graphs until too late.

**Q225: What is the difference between the workflow domain model and its canvas presentation?**

Mental model: Domain is the product document: ids, types, configuration, edges, positions you asked to store. Presentation is how React Flow draws that document: internals, measured size, dragging flags, viewport, selection chrome.

Example: `mapToFlow.ts` copies `id`, `type`, `position`, and a small `data` payload into React Flow nodes. `validateWorkflow` never sees those view fields.

Failure / tradeoff: Treating `Node` from `@xyflow/react` as the database means a library upgrade rewrites your files. Dropping position from the domain means every reload piles nodes at `{0,0}`.

**Q226: What problems result from unstable node IDs?**

Mental model: React Flow keys nodes by `id`. Edges point at those ids. Selection is an id. Change the id and the component remounts, the edge dangles, and the config panel points at nothing.

Example: Using `crypto.randomUUID()` on every render of `TriggerNode`, or using the array index as `id` after a sort.

Failure / tradeoff: Human-readable ids (`trigger-1`) are fine if they never collide. Recycling a deleted id too soon can reattach an old edge you meant to drop.

## Retro

- Built:
- Built without help:
- Still unclear:
- Bug / incident:
- Tomorrow's first ten minutes: zoom the canvas and try to drop with raw `clientX` on paper: then open day-03 `learn.md`

## If you missed this day

Resume with this day folder. Do not skip ahead.
