# Main project: today's slice

intended weekday: Monday

Project: FlowOps (phase 2 of 4)

## Add

1. Create the editor feature folder listed in [project.md](../project.md).
2. In `types.ts`, define node types `trigger` | `action` | `condition` | `delay` | `end`, a node (`id`, `type`, `position`, `configuration`), an edge (`id`, `source`, `target`, optional `sourceHandle` and `label`), and a workflow document (`id`, `name`, `status`, `version`, `nodes`, `edges`).
3. In `adjacency.ts`, build a neighbour map from edges. Do not walk the canvas.
4. In `validateWorkflow.ts`, return a list of issues. Cover: missing trigger, disconnected node, cycle, missing required configuration. Several issues at once.
5. In `fixtures.ts`, add at least: valid linear, disconnected, cyclic, missing trigger, missing configuration.
6. In `validateWorkflow.test.ts`, assert those fixtures. The test file must not import `@xyflow/react`.
7. Write the cycle product rule in a two-line comment on the validator: FlowOps rejects cycles this week.
8. If FlowOps has no test runner yet: `npm i -D vitest` in `flowops/web`, add `vitest.config.ts` that includes `src/**/*.test.ts`, and an npm script `"test": "vitest"`. Next 16 does not ship this.

Do not mount React Flow today.

## Done when

- [ ] `npm test` (or `npx vitest`) passes for the new tests.
- [ ] A disconnected fixture names the leftover node id in the issue.
- [ ] A cyclic fixture fails with a cycle code, not a crash.
- [ ] `validateWorkflow.ts` has no React import.

## Do not

- Install `reactflow` (the old package name).
- Put validation inside a component.
- Ask an assistant to generate the validator. Type it.

## Next

Attempt Q221 to Q223 closed book, then open [feedback.md](feedback.md).
