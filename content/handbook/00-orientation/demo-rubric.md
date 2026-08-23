# Main Project Demo and Capability Rubric

## Ten-minute weekly demo

1. One minute: user and problem
2. Three minutes: complete required journey
3. Two minutes: failure or boundary state
4. Two minutes: architecture and state/data flow
5. One minute: test, accessibility, performance, or release evidence
6. One minute: limitation and next milestone handoff

## Scoring

| Dimension | 0 | 1 | 2 | 3 |
| --- | --- | --- | --- | --- |
| Product | Core fails | Partial path | Required path works | Path and states are polished and explainable |
| Fundamentals | Cannot explain | Names APIs | Explains mechanics | Explains mechanics, tradeoff, and failure |
| Architecture | No ownership | Files separated loosely | Clear owners and boundaries | Can defend alternatives and change impact |
| Quality | No checks | Happy path only | Relevant tests and manual gates | Risk-based evidence and residual limitations |
| Debugging | Random changes | Workaround | Root cause and verification | Incident-quality evidence and prevention |
| Communication | Cannot demonstrate | Needs script | Clear structured demo | Adapts to questions and traces code live |

Maximum: 18. A capable milestone target is 12 or more with no 0. FlowOps final target is 15 or more.

## Evidence that supports advanced capability

- Can explain browser and framework behaviour below the library API.
- Chooses the state owner before writing the state code.
- Models invalid and terminal states explicitly.
- Treats HTTP, storage, URL, and stream data as untrusted.
- Can trace user action through component, state, request, server, response, cache, and render.
- Tests the risk at an appropriate level.
- Uses keyboard, zoom, profiler, Network, traces, and monitoring evidence.
- Can state a rejected alternative without claiming the chosen tool is universally best.
- Documents deployment limitations honestly.
- Reviews AI output as untrusted code.

## Project-specific final demonstrations

### AdminKit

Responsive three-page navigation, form, table strategy, keyboard and zoom audit, CSS debugging example, and Git history.

### Product Explorer

Async loading/failure, request cancellation, URL restoration, corrupt-storage recovery, TypeScript/Zod boundary, tests, build, preview, and public URL.

### Task Board

State snapshot, reducer action flow, derived filters, storage effect, corrupt recovery, component tests, and why no Redux is used.

### IssueOps

Direct routes, URL queue, validated form, Redux/client ownership, RTK Query invalidation and rollback, Express JWT and 401/403, MSW tests, Storybook, E2E, accessibility, performance, CI, and deployment.

### FlowOps

Server/client boundaries, resumable onboarding, accessible graph editing, validation and migration, publish, SSE frame and parser, reconnect/dedup/order/cancel, 50,000-row virtual log evidence, Storybook, source-mapped monitoring, redaction, Web Vitals, AI review, incident, and public release.

## Architecture follow-up prompts

- Which requirement caused this boundary?
- What breaks if this state moves to another owner?
- What is the trust boundary?
- How is failure represented?
- What is persisted and versioned?
- How is the feature tested?
- What evidence justified the performance change?
- What data is excluded from monitoring?
- What changes at ten times the data or traffic?
