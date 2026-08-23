# Mini-project: Email Automation Builder

intended weekday: Wednesday

Time box: 60 to 75 minutes. Stop at pass criteria. Appearance can be plain.

## Scenario

A volunteer groups inbound mail: New email (trigger), Filter, Send message, Delay. They drag from a palette or they use a keyboard shortcut because the trackpad is broken.

Store it in `frontend-labs/week-12-email-automation/`. `@xyflow/react` v12.

## Must work

- Palette listing the four types with a text description of each.
- Drag from palette onto the canvas. Drop position uses `screenToFlowPosition` (zoom in before you trust it).
- Click a node to select it. Selected node is visually distinct **and** shown as text outside the canvas.
- Delete requires a selection. Disabled or ignored when nothing is selected, with visible feedback.
- Keyboard: a shortcut or a button that opens a dialog to add a node of a chosen type without dragging.
- Unsupported connection (for example Delay → New email if you forbid it) shows a message. Do not fail silently.

## Pass criteria

- [ ] Drop is still in the right place after zoom.
- [ ] Selected node is identifiable without colour alone.
- [ ] Keyboard path can add a node.
- [ ] Palette items describe their purpose in text.
- [ ] Empty canvas shows an instruction, not a blank grey rectangle only.

## Constraints

- No FlowOps imports.
- No configuration forms beyond a type label.
- No server.

## Out of scope

- Publishing.
- Onboarding.
- Pixel-perfect palette.

## Next

Open [main-integration.md](main-integration.md).
