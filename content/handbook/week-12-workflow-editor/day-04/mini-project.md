# Mini-project: Node Configuration Workshop

intended weekday: Thursday

Time box: 60 to 75 minutes. Stop at pass criteria. Appearance can be plain.

## Scenario

A workshop page has four fake node types in a list: HTTP request, Delay, Condition, Email. A drawer edits the selected one. Nothing is drawn on a canvas. The list is the selection UI.

Store it in `frontend-labs/week-12-config-workshop/`.

## Picture the finished result

The page is split between a four-row node list and a configuration drawer or side panel. Selecting a row loads that node's fields. Dirty state appears beside the selected node and near the Save action. Cancel restores the last saved values. Switching rows while dirty opens a focused decision with Save, Discard, and Stay.

```text
┌ Node configuration workshop ─────────────────────────┐
│ HTTP request       Saved │ Configuration: Delay     │
│ Delay          Unsaved   │ Duration in seconds      │
│ Condition          Saved │ [30                  ]   │
│ Email              Saved │                         │
│                           │ Unsaved changes          │
│                           │ [Cancel] [Save]          │
└──────────────────────────────────────────────────────┘

On switch: Save changes?  [Save] [Discard] [Stay]
```

Use the field and error examples in the [Mantine form documentation](https://mantine.dev/form/use-form/) as a visual reference. The form must still use the React Hook Form and Zod structure specified below.

## Must work

- Four Zod schemas, one per type. A discriminated union keyed on `type`.
- Selecting a row loads that row's configuration into React Hook Form via `reset`.
- Save writes only the selected row. Other rows stay untouched.
- Cancel restores the last saved configuration for that row.
- Dirty state is visible in text ("Unsaved changes") as well as any colour.
- Invalid values do not enter the saved list. Save stays blocked or the resolver rejects.
- Switching row while dirty asks save / discard / stay.

## Pass criteria

- [ ] Each type has a distinct schema and distinct fields.
- [ ] Changing selection with a clean form shows the new values, not the previous type's leftovers.
- [ ] Cancel does not keep the half-typed string.
- [ ] Dirty is visible without looking at DevTools.
- [ ] Invalid save does not mutate the saved list.

## Constraints

- React 19.2, React Hook Form 7, Zod 4, Mantine 9 if you want a drawer. No `@xyflow/react` required.
- No FlowOps imports.

## Out of scope

- Real HTTP.
- Graph validation beyond the form schema.
- Persistence.

## Next

Open [main-integration.md](main-integration.md).
