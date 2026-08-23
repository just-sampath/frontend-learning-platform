# FlowOps: Milestone 2: accessible, validated, persistent workflow editor

## Product and user

FlowOps gains its core workflow-authoring surface while preserving an accessible non-drag path.

Devika selects a template, adds and configures automation steps, connects them, resolves validation errors, saves a draft, and publishes a valid workflow.

## Problem this milestone solves

A canvas library can render nodes, but product quality depends on a stable domain model, deliberate state ownership, validation, migrations, keyboard alternatives, and recoverable persistence.

## Picture the finished result

The editor has three clear regions. A palette lists the available step types. The centre canvas shows nodes and connections. A configuration panel or drawer edits the selected node. The page header holds the workflow name, save state, validation summary, and publish action.

Dragging is only one path. A keyboard user can add and order the same steps through the list or table editor. Selecting a node connects the canvas and configuration panel: the selected name appears in both places. Validation lists every blocking issue and links or moves focus to the affected item.

```text
┌ Expense approval                 Saved       [Publish] ┐
├──────────────┬──────────────────────────┬───────────────┤
│ Step palette │ Canvas                   │ Configuration │
│ Trigger      │ [Start]                  │ Email step    │
│ Condition    │    │                     │ Recipient     │
│ Email        │ [Approval] → [Email]     │ [          ]  │
│ Delay        │                          │ [Save step]   │
├──────────────┴──────────────────────────┴───────────────┤
│ 2 validation issues   [Open list editor]                │
└─────────────────────────────────────────────────────────┘
```

Use the [official React Flow examples](https://reactflow.dev/examples) to understand nodes, handles, selection, and canvas controls. Do not copy a complete template. The domain model, keyboard alternative, validation, and persistence below are the real assignment.

## Inherited baseline

- [ ] FO-01 through FO-06 are complete
- [ ] Onboarding passes templateId to /workflows/new
- [ ] Overall activation remains incomplete
- [ ] Workflow detail and run routes exist as placeholders

## Dependency sequence

- Monday uses the Vitest 4.1 baseline from Week 11 for pure graph tests.
- Tuesday adds one editor-state stack and one canvas package: `npm install @reduxjs/toolkit@2 react-redux@9 @xyflow/react@12`.
- Thursday adds the existing course form stack: `npm install react-hook-form@7 @hookform/resolvers@5`. Zod 4 is already installed.

Do not add Zustand, another graph library, Mantine Form, or a query library.

## Scope owned by this week

- [ ] FO-07 Define a library-independent workflow domain model for trigger, action, condition, delay, and end nodes plus directed edges.
- [ ] FO-08 Create a controlled React Flow canvas with add, select, connect, move, and delete operations backed by a typed Redux editor slice.
- [ ] FO-09 Create product-specific custom nodes and a RHF/Zod configuration drawer for the selected node.
- [ ] FO-10 Validate one start, required end path, allowed connections, required configuration, reachability, and cycle policy with errors linked to IDs.
- [ ] FO-11 Save versioned drafts, recover corrupt data, migrate one older fixture, and support bounded one-step or small-history undo/redo.
- [ ] FO-12 Allow draft save regardless of validity, allow publish only when valid, update onboarding editorPublished event, and provide keyboard/list alternatives for core operations.

## Screens

- /workflows/new?template=: new editor
- /workflows/[workflowId]/edit: draft editor
- /workflows/[workflowId]: published summary and textual graph
- Validation summary and configuration drawer
- List/table editor alternative

## Domain objects

- Workflow: id, schemaVersion, name, status, nodes, edges, updatedAt
- WorkflowNode domain config separate from XY position
- WorkflowEdge source/target and optional handles
- EditorState: workflow, selection, dirty, history
- ValidationIssue: code, message, nodeId/edgeId
- Draft storage/migration result

## Required states and boundaries

- [ ] Blank new workflow
- [ ] Template-seeded workflow
- [ ] Selected/unselected node
- [ ] Invalid config
- [ ] Invalid edge
- [ ] Cycle
- [ ] Unreachable node
- [ ] Valid publish
- [ ] Dirty draft
- [ ] Corrupt draft
- [ ] Migrated draft
- [ ] Undo/redo limits
- [ ] Keyboard-created connection

## File ownership

- `flowops/web/src/features/editor/domain/workflowTypes.ts`: library-independent model
- `flowops/web/src/features/editor/domain/validateWorkflow.ts`: pure rules
- `flowops/web/src/features/editor/state/editorSlice.ts`: graph, selection, dirty, history
- `flowops/web/src/features/editor/state/selectors.ts`: validity and selected node
- `flowops/web/src/features/editor/canvas/WorkflowCanvas.tsx`: React Flow adapter
- `flowops/web/src/features/editor/canvas/nodes/`: custom visual nodes
- `flowops/web/src/features/editor/forms/NodeConfigurationDrawer.tsx`: RHF/Zod
- `flowops/web/src/features/editor/persistence/`: schemas and migrations
- `flowops/web/src/features/editor/accessibility/WorkflowListEditor.tsx`: non-drag path

Before editing a file, say its responsibility aloud. Split a file when it owns unrelated reasons to change.

## Quality bar

- [ ] No non-serialisable Redux state
- [ ] Canvas presentation separated from domain
- [ ] Reducer actions are domain events
- [ ] Validation is pure
- [ ] Draft save not blocked by invalid graph
- [ ] Publish is blocked with actionable errors
- [ ] Core creation possible without drag
- [ ] AI only after a manual vertical slice

## Acceptance

- [ ] Template selection seeds correct domain graph
- [ ] Canvas operations dispatch typed events
- [ ] Every invalid rule yields actionable linked error
- [ ] Valid workflow publishes and invalid does not
- [ ] Refresh restores draft
- [ ] Corrupt draft recovers
- [ ] One old fixture migrates
- [ ] Undo/redo respects bound
- [ ] Keyboard/list path creates and configures a basic valid workflow
- [ ] Onboarding records editorPublished but not complete

## Out of scope

- Real workflow execution
- Streaming
- Multi-user collaboration
- Auto-layout
- Version branching
- Infinite undo
- Database
- AI-generated workflow feature

## Demonstration

1. Start from onboarding template
2. Add and connect nodes
3. Configure a node
4. Create invalid graph and follow linked errors
5. Save invalid draft
6. Publish valid graph
7. Refresh and migrate fixture
8. Complete core path without pointer drag
9. Show Redux DevTools

## Handoff

Week 13 inherits a published valid workflow and adds execution, SSE transport, reconnection, ordered event reduction, cancellation, and virtualised logs. Editor scope is frozen after Week 12.
