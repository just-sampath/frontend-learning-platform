# Mini-project: IoT Pipeline Canvas

intended weekday: Tuesday

Time box: 60 to 75 minutes. Stop at pass criteria. Appearance can be plain.

## Scenario

A small greenhouse dashboard lets a volunteer wire four steps: Sensor, Filter, Alert, Storage. They need to see the types, connect them, and delete a mistake. There is no server.

Store it in `frontend-labs/week-12-iot-pipeline/`. Vite 8, React 19.2, `@xyflow/react` v12.

## Must work

- Four custom node types: Sensor, Filter, Alert, Storage. Distinct colour or heading text, not colour alone.
- Controlled `nodes` and `edges` in React state.
- Handles that match the type (Sensor is source-only; Storage is target-only; Filter and Alert have both).
- Moving a node updates the stored position.
- Connecting two handles creates an edge with a stable id.
- Delete the selected node (Delete or Backspace is acceptable if you also show a button).
- A line of debug text showing the selected node id.

## Pass criteria

- [ ] Nodes are controlled by application state. Dragging updates that state.
- [ ] Each type has distinct appearance and connection rules.
- [ ] Node ids stay the same after a move.
- [ ] Package is `@xyflow/react`. `package.json` does not list `reactflow`.
- [ ] Stylesheet imported. Canvas parent has width and height.

## Constraints

- No FlowOps imports.
- No configuration drawer today.
- No persistence today.

## Out of scope

- Palette drag-and-drop (tomorrow).
- Publish.
- Undo.

## Next

Open [main-integration.md](main-integration.md).
