# Main project: today's slice

intended weekday: Tuesday

Project: FlowOps (phase 2 of 4)

## Add

1. In `flowops/web`, run `npm install @reduxjs/toolkit@2 react-redux@9 @xyflow/react@12`. RTK Query is not used here. Do not install `reactflow`, Zustand, or a second state stack.
2. Import `@xyflow/react/dist/style.css` once.
3. Create `editorSlice.ts` with Redux Toolkit `createSlice`. Editor state owns domain nodes, edges, selected ID, dirty status, and bounded history metadata. Configure typed store hooks at the existing client-provider boundary. Actions today: nodes/edges changed, node selected, edge connected. Do not add Zustand because a tutorial used it.
4. Write `mapToFlow.ts` that turns domain nodes/edges into React Flow nodes/edges. Mapping lives here, not inside `validateWorkflow.ts`.
5. Add `WorkflowCanvas.tsx` as a Client Component. Parent height must be real (`dvh` is allowed for a full-height pane).
6. Add custom components for `trigger`, `action`, `condition`, `delay`, and `end`. End is terminal and has no source handle. Use named condition handles (`true` / `false`). If you are behind (see recovery.md), ship trigger, action, and end first; list condition and delay as README limitations.
7. Wire `onNodesChange` / `onEdgesChange` / `onConnect` so moves and connections update the reducer. Display the selected node id somewhere readable.
8. Keep `validateWorkflow` callable on the reducer's nodes and edges with no canvas import.

This is the first FlowOps canvas. Type it. Do not paste a generated editor.

## Done when

- [ ] The workflow detail route shows a canvas with at least two seeded domain nodes you can drag.
- [ ] Connecting them stores an edge in the reducer.
- [ ] Selected id is visible outside the canvas.
- [ ] `validateWorkflow.test.ts` still does not import `@xyflow/react`.

## Do not

- Put configuration forms on the node (the drawer is day 4).
- Persist `reactFlowInstance.toObject()`.
- Wrap Mantine `Button` in a custom `AppButton` "for later".

## Next

Attempt Q224 to Q226 closed book, then open [feedback.md](feedback.md).
