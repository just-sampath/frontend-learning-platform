# Day 5 feedback

intended weekday: Friday

Attempt questions closed book first.

## Model answers

**Q273: What makes a software task suitable for an AI coding agent?**

Mental model: The task is bounded. You can state goal, context, constraints, non-goals, acceptance, and verification commands. The idea already exists in a smaller form you built. The diff will be small enough to read.

Example: Repair `Tick` after you watched the stale increment, with a written ban on `count` in the dependency array, and Vitest as verification. Not "make FlowOps production ready".

Failure / tradeoff: An unbounded prompt ("fix the timer") invites a plausible rewrite that restarts the interval every tick or pulls in a library this repo does not use.

**Q274: How can a reviewer detect a plausible but incorrect AI change?**

Mental model: Check behaviour against the defect list, not against fluency. Run the verification you wrote. Look for missing cleanup, dependency-array "fixes" that change timing, tests that assert implementation, and APIs that do not exist in the repo.

Example: An implementer adds `count` to the `useEffect` deps on `Tick`. The interval is cleared and re-created every second. Tests that only check the first increment stay green. The fixture told you to reject that.

Failure / tradeoff: Asking the same chat "does this look good?" is not a second pass. The model will agree with itself.

**Q275: What should be recorded in an AI engineering log?**

Mental model: Enough that a stranger can audit the decision: task spec, tool, prompts, files changed, implementer output, reviewer objections, what you verified by hand, what you rejected, what you accepted and can explain.

Example: `frontend-labs/week-14-ai-incident/AI_LOG.md` with two headings, Implementer and Reviewer, plus the FlowOps log pointer after the badge repair.

Failure / tradeoff: Logging "used Copilot" with no diff is not evidence. It also will not help you on Sunday when you must read the postmortem aloud.

## Planted review / incident notes

**Stale-closure PR**: your comments should have named:

1. Stale `count` inside `setInterval` (missing functional update `setCount(c => c + 1)`).
2. `onTick` used in the effect and omitted from deps, or `onTick` called from that effect at all when a better design avoids it.
3. No test that the interval is cleared (Strict Mode and unmount).
4. Reject a repair that only adds `count` to the dependency array.

**On-call packet**: `INCIDENT.md` should have named:

- Symptom: render crash, `Cannot read properties of undefined (reading 'status')`, route `/workflows/[workflowId]`, `runId` missing.
- Breadcrumbs: `editor.node.select` `n3` → `editor.config.save` → `/runs/new` → `POST /runs` 201 → `RunStatusBadge`.
- Wrong assumption: a run object exists whenever the badge renders.
- Cause: `run.status.toLowerCase()` with `run` undefined; callers rendering the badge with no run.
- Fix: named missing-run UI; callers stop passing nothing.
- Prevention: Storybook / test for the missing-run state; scrub check for cookie, CSRF, node secrets.
- Release: `flowops@0.13.4` (then a new release after the fix).

## Retro

- Built:
- Built without help:
- Still unclear:
- Bug / incident:
- Tomorrow's first ten minutes: confirm `INCIDENT.md`, the lab `AI_LOG.md`, and `flowops/AI_CHANGELOG.md` exist before the milestone list

## If you missed this day

Resume with this day folder. Do not skip ahead.
