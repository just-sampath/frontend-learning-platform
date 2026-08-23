# Day 6 feedback

intended weekday: Saturday

Attempt the questions first.

## Model answers

**Q276: Design a component-system strategy on top of Mantine.**

Mental model: Mantine 9 supplies primitives, layout, and the theme. FlowOps supplies **product** components that map domain states onto those primitives (`RunStatusBadge`, `StreamConnectionBanner`, `WorkflowValidationSummary`). Storybook documents the product states. You do not wrap every `TextInput`.

Example: `IssueStatusBadge` in IssueOps was the same idea. This week `RunStatusBadge` maps run status, including **missing run**, instead of a raw Mantine `Badge` story.

Failure / tradeoff: A `components/ui` folder that re-exports every Mantine component duplicates the library and still leaves "disconnected stream" undocumented.

**Q277: Walk through an error from user action to monitoring report and deployed fix.**

Mental model: User action → breadcrumbs → render or request fails → error boundary or `captureException` → event with release, mapped stack, route, workflow/run/request ids, scrubbed extras → you reproduce, fix, regress, deploy a new release, confirm the id changed.

Example: Packet path: select `n3`, save config, `/runs/new`, `POST /runs` 201, `RunStatusBadge` reads `run.status` when `run` is undefined, source map to `RunStatusBadge.tsx`, missing-run UI, Storybook regression, `flowops@0.13.5` (or whatever you shipped after `0.13.4`).

Failure / tradeoff: Fixing only on localhost without a new release id leaves on-call unable to tell whether production still throws.

**Q278: Explain how you would investigate a performance regression after release.**

Mental model: Confirm the complaint is load or interaction. Compare to `PERFORMANCE.md`. Reproduce. Profiler + Performance panel on that scenario. Check bundle only if load/LCP moved. One change, after numbers, same scenario.

Example: After a FlowOps deploy, "selecting a node stutters". You re-run the editor-selection scenario from Thursday, not a Lighthouse homepage score.

Failure / tradeoff: Shipping blanket `memo` as the regression "fix" can hide the new cause (a larger log, a new subscription) and add stale props.

## Release record

- Release identifier:
- Checks passed:
- Remaining limitation:
- Most important failure demonstrated:
- Monitoring evidence:
- Performance evidence:
- Architecture decision defended:
- Focused time:
