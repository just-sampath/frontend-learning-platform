# Main project: today's slice

intended weekday: Thursday

Project: FlowOps (phase 2 of 4)

## Add

1. Run `npm install react-hook-form@7 @hookform/resolvers@5`; Zod 4 is already in the project. Then define configuration unions in `types.ts` if they are still a generic `unknown`. Trigger: event name (required). Action: kind (`email` | `http`) and target. Condition: expression. Delay: duration (positive number) and unit. End: an empty configuration with no editable fields.
2. Zod schemas per type, combined with a discriminated union. Reuse them in the panel and, for configuration issues, from `validateWorkflow`.
3. `NodeConfigurationPanel.tsx` in a Mantine `Drawer`. Open when `selectedNodeId` is set. Fields match the selected type. React Hook Form + Zod resolver. Visible labels. Required fields named in text, not only colour or an asterisk.
4. Save dispatches `updateNodeConfiguration`. Cancel `reset`s to the saved node. Do not write the graph in `useEffect` on each keystroke.
5. If `isDirty` and the user selects another node (or closes the drawer), warn: save, discard, or stay. Stay keeps the current selection and form.
6. Derive a node-error badge from `validateWorkflow` (issue `nodeIds` includes this id). Show it on the custom node and in the drawer heading. Do not store a separate error map.

## Done when

- [ ] Selecting a trigger and an action shows different fields.
- [ ] Invalid target does not land in the reducer.
- [ ] Dirty switch of selection is blocked until the user chooses.
- [ ] A missing event name shows a badge that disappears after a valid save and a re-run of `validateWorkflow`.

## Do not

- Wrap every Mantine `TextInput` in a custom field component "for Storybook later".
- Keep form values in the reducer and in React Hook Form as two sources of truth while typing.
- Mark the node valid because the canvas connection is legal.

## Next

Attempt Q230 to Q232 closed book, then open [feedback.md](feedback.md).
