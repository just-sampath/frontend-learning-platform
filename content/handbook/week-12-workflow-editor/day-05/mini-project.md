# Mini-project: Workflow Draft Recovery

intended weekday: Friday

Time box: 60 to 75 minutes. Stop at pass criteria. Appearance can be plain.

## Scenario

A volunteer builds a tiny three-step chain on a break and closes the laptop. The next sitting must restore the draft. A corrupted save must not crash the page. Publish must refuse a disconnected graph.

Store it in `frontend-labs/week-12-draft-recovery/`. A canvas is allowed; the save payload must still be domain JSON. `@xyflow/react` v12 if you draw, or a list UI if you do not.

## Picture the finished result

Show a small three-step chain with a save-state line in the header. Editing changes Saved to Unsaved changes. Save returns it to Saved and records the domain JSON. Publish runs validation and either marks the workflow published or opens a complete issue list. A corrupted stored draft gets a recovery message and a Start fresh action while the page remains usable.

```text
┌ Volunteer workflow        Unsaved changes  [Save] [Publish] ┐
│ [Start] → [Approval] → [Email]                              │
│                                                              │
│ Draft last saved at 10:42                                    │
│                                                              │
│ Recovery version:                                            │
│ This saved draft could not be read. [Start fresh]            │
└──────────────────────────────────────────────────────────────┘
```

Study the visible behaviour in the [React Flow save and restore example](https://reactflow.dev/examples/interaction/save-and-restore). Your saved payload must remain domain JSON, not a raw library snapshot.

## Must work

- Save to `localStorage` (or a JSON download) a document with `version`, nodes, edges, configuration.
- Refresh restores that draft.
- Unsaved changes: edit after save, show a warning, `beforeunload` fires when dirty.
- Successful save clears dirty.
- Publish button runs validation. Invalid graphs stay drafts and list issues.
- Malformed stored JSON (edit the value in DevTools) is rejected with a visible error. The app stays up.
- Do not save `reactFlowInstance.toObject()`. If you use React Flow, map to domain first.

## Pass criteria

- [ ] Saved string contains domain fields you can name, not component instances.
- [ ] `version` is present.
- [ ] Malformed data is rejected.
- [ ] Dirty resets after a successful save.
- [ ] Publish is blocked while issues exist.
- [ ] Refresh restores the last good draft.

## Constraints

- No FlowOps Server Actions in this lab (localStorage is enough).
- Zod (or equivalent) on load.

## Out of scope

- Auth.
- Real publish API.
- Version history of every save.

## Next

Open [main-integration.md](main-integration.md). Then finish the planted review comments in [feedback.md](feedback.md).
