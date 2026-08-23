# Day 6 feedback

intended weekday: Saturday

Attempt the questions before reading the answers.

## Model answers

**Q236: Design the state architecture of a visual workflow editor.**

Mental model: Split by owner. URL holds the workflow id. The editor reducer holds nodes, edges, selection, and unsaved. React Hook Form holds the open configuration draft. `validateWorkflow(document)` is a pure function of the document; badges derive from it. Persistence maps the document in and out. React Flow is a view: it receives mapped nodes/edges and emits change commands. Onboarding progress is a separate persisted machine; it *reads* validation, it does not own nodes.

Example: FlowOps `editorReducer` + `NodeConfigurationPanel` + `workflowDocumentSchema` on save. Canvas is a Client Component. Validator has no React import.

Failure / tradeoff: One giant `useState` of React Flow nodes makes tests need a DOM. Two selection states drift. Putting form values into the reducer on each keystroke destroys dirty/cancel.

**Q237: Explain how you would validate graph reachability and configuration.**

Mental model: Build adjacency. Find triggers. Walk, mark visited. Unvisited nodes are disconnected. Detect cycles on the current path (or reject back-edges in a DAG colouring). Then, for each node, parse configuration with the Zod schema for that `type`. Collect every issue with codes, messages, and node ids. Run this on the domain document, in tests, and before publish.

Example: Monday fixtures in `validateWorkflow.test.ts`: valid linear, disconnected, cyclic, missing trigger, missing configuration.

Failure / tradeoff: Relying on `isValidConnection` only catches what the user tried to draw, not a loaded document. Stopping at the first error hides the rest of the repair list.

**Q238: How would you support undo and redo without implementing it now?**

Mental model: Treat editor changes as commands (add node, move, connect, update configuration, delete). The reducer applies a command to domain state. Undo is a stack of inverse commands, or a stack of domain snapshots. Do not snapshot `toObject()`. Do not store React component instances.

Example: Today's `editorReducer` actions are already named commands. A later `past` / `future` array of documents would replay them. You leave the stack out this week on purpose.

Failure / tradeoff: Snapshotting on every pointer move explodes memory. Grouping a drag into one command needs `onNodeDragStop`, not `onNodesChange` for each pixel. History of invalid drafts is fine; history of library internals is not.

## Milestone record

- Demonstrated journey:
- Requirement that took longest:
- Defect reproduced:
- Evidence used:
- Root cause:
- Regression check:
- Scope deliberately left out:
- Focused time:
