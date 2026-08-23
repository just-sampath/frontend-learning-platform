# Day 7 feedback

intended weekday: Sunday

Attempt all five weekly questions before reading these final two answers. Saturday's feedback contains the first three.

## Model answers

**Q239: What accessibility limitations does a canvas editor create?**

Mental model: A node canvas is a pan/zoom pointer surface. Positions are visual, not a document outline. Custom nodes, handles, and drag-and-drop do not give you keyboard or screen-reader behaviour for free. The library's built-in labels help a little. They do not replace commands and a textual view.

Example: FlowOps `AddNodeDialog`, visible focus on palette and drawer fields, and `WorkflowSummary` as lists. Delete is a button as well as a key.

Failure / tradeoff: Sprinkling ARIA on the canvas and calling it done. Positive `tabindex` on every handle. Colour-only selected chrome. Drag as the only create path.

**Q240: What should happen if stored workflow data no longer matches the current schema?**

Mental model: Load is a parse, not a cast. Zod (or equivalent) either yields a `WorkflowDocument` or fails. On failure: show recovery, keep the editor from crashing, do not write the blob into the reducer. `version` tells you whether a future migration function can run. Unknown future versions are also a reject until you write that migration.

Example: Day 5 malformed `localStorage` value; FlowOps load path shows an error state instead of mounting half a graph.

Failure / tradeoff: `as WorkflowDocument` after `JSON.parse` will throw later in a mapper. Silently dropping unknown node types hides customer data. Migrations belong in one module, tested with fixtures, not in the canvas.

(Q236 to Q238 answers are in day-06 feedback.)

## Weekly retrospective

- What can I now build without a tutorial?
- Which concept can I explain with a project example and failure mode?
- Where did time exceed the plan?
- Was the cause knowledge, setup, debugging, scope, perfectionism, or fatigue?
- Which unfinished item blocks next week?
- What can move to Recovery or Optional?
- What is next week's first 20-minute action?
- Did I protect sleep and Sunday rest?

## Weekly score

- Learning gate, 0 to 10:
- Main-project gate, 0 to 10:
- Interview gate, 0 to 10:
- Debugging evidence, 0 to 10:
- Schedule sustainability, 0 to 10:

Use [recovery.md](../../00-orientation/recovery.md) if two weeks are Red or the same delay pattern appears three times.
