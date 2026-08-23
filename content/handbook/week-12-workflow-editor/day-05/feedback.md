# Day 5 feedback

intended weekday: Friday

Attempt questions closed book first.

## Model answers

**Q233: What data should be persisted for a workflow editor?**

Mental model: Persist the domain document you can validate: `version`, `id`, `name`, `status`, nodes (`id`, `type`, `position`, `configuration`), edges (`id`, `source`, `target`, optional handle and label). Selection, dragging flags, and library internals stay in memory.

Example: FlowOps `persistence.ts` writes that document through the save-draft action. Positions round-trip so nodes do not stack at the origin.

Failure / tradeoff: Omitting `version` makes tomorrow's schema change indistinguishable from corruption. Persisting selection surprises the next visitor of a shared draft.

**Q234: Why should publishing be separate from saving a draft?**

Mental model: A draft is work in progress. It may be disconnected or missing configuration. Publish is a product claim: this graph is allowed to run. Different verbs, different guards, different `status`.

Example: FlowOps Save stores an invalid delay node. Publish stays blocked until `validateWorkflow` is empty, then `status` becomes `published`.

Failure / tradeoff: Auto-publishing on save either blocks all saving or ships broken graphs into week 13's runner. A third "scheduled" status can wait; you do not need it this week.

**Q235: Why must you persist domain JSON, not React Flow internals?**

Mental model: `toObject()` is a view snapshot (nodes as the library sees them, viewport, internals). Your schema does not own those fields. Load must `Zod.parse`. Unknown keys and missing `version` are malformed, not "close enough".

Example: The planted snippet `localStorage.setItem("workflow", JSON.stringify(reactFlowInstance.toObject()))`. FlowOps instead serialises `WorkflowDocument`.

Failure / tradeoff: Internals change between `@xyflow/react` minors. A stored viewport can be restored later as a nicety, but it is not the document, and it must not be required to load.

## Planted review notes

Your comments on `handbook/fixtures/persist-react-flow-internals.md` should have named:

- `toObject()` is a view snapshot (positions mixed with internals), not a stable domain document.
- Persist typed nodes, edges, and configuration you own.
- On load, validate with Zod. Reject malformed data.
- `version` belongs on the domain document.

## Retro

- Built:
- Built without help:
- Still unclear:
- Bug / incident:
- Tomorrow's first ten minutes: read [day-06/main-integration.md](../day-06/main-integration.md) acceptance before adding features

## If you missed this day

Resume with this day folder. Do not skip ahead.

## AI review record

- Tool used:
- Bounded task:
- Manual baseline that already passed:
- Proposed files:
- Accepted change and reason:
- Rejected change and reason:
- Test that failed before and passed after:
- Can I recreate the accepted change without the tool?
