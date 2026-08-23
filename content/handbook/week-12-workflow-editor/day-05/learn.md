# Day 5: Domain persistence, publish, onboarding editor step

intended weekday: Friday

## Time

60 to 75 minutes. Stop when the timer ends.

## The idea

**Serialise** means writing the workflow document as JSON you could send to a server. That document is yours: `version`, `id`, `name`, `status`, nodes (`id`, `type`, `position`, `configuration`), edges (`id`, `source`, `target`, `sourceHandle`, `label`). Position belongs because the user placed the node. React Flow internals do not belong.

`reactFlowInstance.toObject()` is a **view snapshot**: positions plus library fields and viewport. It is not a stable domain document. A teammate who saves it to `localStorage` has planted a defect. You will review that fixture today.

A **draft** may be invalid. **Publish** means "this document is allowed to run later". Saving a draft and publishing are different actions. Publish runs `validateWorkflow` and refuses when the issue list is not empty.

**Version** is a field on the document, not a comment in git. Parse the version first. A migration is an explicit pure function from one validated old shape to the current shape. Validate again after migration. Reject malformed or future versions. Do not `JSON.parse` into the reducer and hope.

**Unsaved** means reducer state differs from the last successful save. Warn on leave (`beforeunload` and in-app navigation). After a successful save, clear unsaved.

The onboarding **editor step** is not a tick on a "Next" button. It completes only when the required nodes exist, are connected, and pass validation. The template stored in week 11 seeds the graph. Whole onboarding still does not complete this week (a successful run is week 13). Skip remains skip.

Saving in FlowOps goes through a Server Action (or the pinned Next mutation). Authorise **inside** the action. `proxy.ts` is not that check.

## Wrong model

"Whatever React Flow can dump, I stringify. Publish is a green button on the same path as Save."

You will restore fields you cannot type, and you will execute graphs that fail `validateWorkflow`.

## Tasks

1. Read: [Next.js: mutating data](https://nextjs.org/docs/app/getting-started/mutating-data) (15 min). Server Actions. Authorise inside the action, not only at the button.
2. Read: [Next.js: data security](https://nextjs.org/docs/app/guides/data-security) (10 min). Same pin: Origin checks are not permission checks.
3. Skim: [Zod](https://zod.dev/) (5 min) for parse / error shape on unknown JSON.
4. Experiment in throwaway `frontend-labs/week-12-draft-scratch/` (15 min):
   - Save a small domain object with `version: 1` to `localStorage`.
   - Save a second key using a fake `toObject()` (nodes plus `viewport` plus a made-up `__internal`).
   - Refresh. Parse both with Zod. Write which one failed and why.
5. Add a small version 1 fixture and a pure migration to the current version. Test valid migration, malformed old data, and an unsupported future version.
6. Review [persist-react-flow-internals.md](../../fixtures/persist-react-flow-internals.md). Write comments in today's feedback. Do not merge the snippet.
7. Write without looking: what is persisted, draft versus publish, why `toObject()` is the wrong blob.

## Know for sure

- Domain JSON, not React Flow internals
- `version` on the document; validate old shape, migrate, validate current shape
- Zod parse on load; reject malformed
- Draft may be invalid; publish may not
- Unsaved guard
- Onboarding editor step completes on a valid required graph, not on Skip

## Controlled AI exercise

Do this only after the draft schema, manual migration test, corrupt-data recovery, and publish guard work. Choose one tool: Claude Code, Cursor, or Codex. Give it one bounded request: propose one additional migration edge-case test. State the target files, current behaviour, constraints, non-goals, acceptance checks, and commands. Do not ask it to design the editor or rewrite persistence.

Review the diff file by file. Reject a new dependency, unsafe cast, unrelated refactor, changed public behaviour, or test that never fails against the planted defect. Run the test before and after the proposed repair. Record the prompt, proposal, edits, rejected lines, commands, and your explanation in `flowops/AI_CHANGELOG.md`. If you cannot explain a changed line, revert that line and finish manually.


## Interview questions (attempt before feedback.md)

- **Q233:** What data should be persisted for a workflow editor?
- **Q234:** Why should publishing be separate from saving a draft?
- **Q235:** Why must you persist domain JSON, not React Flow internals?

## Next

Open [mini-project.md](mini-project.md) in this folder.
