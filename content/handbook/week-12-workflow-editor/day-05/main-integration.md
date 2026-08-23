# Main project: today's slice

intended weekday: Friday

Project: FlowOps (phase 2 of 4)

## Add

1. Add current and previous workflow-document Zod schemas. `migrateWorkflowDocument` validates the version 1 fixture, converts it to the current domain shape, validates again, and rejects corrupt or future versions.
2. Map the Redux editor state to domain JSON and back. Save no React Flow internals. Load failure shows a recovery path rather than crashing the route.
3. Save Draft is an authorised Server Action and may store an invalid graph. Publish is a separate authorised action that runs `validateWorkflow` and refuses any issue.
4. Add dirty-state leave protection. A successful save clears dirty; a failed save does not.
5. Seed a new editor from the Week 11 template. Record the onboarding editor step only after required nodes exist, are connected, and validation passes. Overall onboarding stays incomplete.
6. Before AI, make manual tests pass for migration, corrupt data, draft save, and publish refusal. Then ask Claude Code, Cursor, or Codex for one additional migration edge-case test. Review every diff and record accepted and rejected changes in `flowops/AI_CHANGELOG.md`.

## Done when

- [ ] Valid version 1 data migrates; corrupt and future versions recover visibly.
- [ ] Saved JSON contains only the documented domain fields.
- [ ] Invalid drafts save but cannot publish.
- [ ] Refresh restores the last validly parsed draft.
- [ ] The editor onboarding step changes only after a valid required graph.
- [ ] The AI request is bounded to one test and every accepted line is explainable.

## Do not

- Persist `reactFlowInstance.toObject()`.
- Authorise only in `proxy.ts` or trust a client-supplied owner ID.
- Let AI design the editor, migration system, or first working test.

## Next

Questions Q233 to Q235, planted review, AI record, then [feedback.md](feedback.md).
