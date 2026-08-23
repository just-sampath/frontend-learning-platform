# FlowOps: Milestone 4: observable, documented, deployed flagship

## Product and user

FlowOps becomes the flagship proof of advanced frontend capability: onboarding, Next.js boundaries, workflow editing, live streaming, virtualised logs, quality, and observable release.

Devika's critical create-publish-run-inspect journey must be reviewable, measurable, and diagnosable after deployment.

## Problem this milestone solves

Complex code alone is not evidence of production skill. The final milestone must expose difficult states, protect privacy, link errors to releases, demonstrate measured performance, and show disciplined change and incident handling.

## Picture the finished result

The flagship is the complete FlowOps journey, not a new screen. A reviewer can start on the landing page, finish onboarding, create and validate a workflow, publish it, start a run, watch live progress, inspect a long log, and recover from a planned failure. Every route uses the same restrained shell and the same language for status.

The release also has evidence outside the product. Storybook displays important components and failure states. Monitoring shows a named release, useful context, and scrubbed data. Architecture, incident, performance, AI review, and runbook documents explain decisions without pretending the build was flawless.

```text
FlowOps product journey                         Release evidence
Landing → Onboarding → Workflows                Storybook states
                    ↓                           Monitoring issue
              Editor → Publish                  Performance notes
                    ↓                           Incident record
               Live run and logs                Runbook and README
```

Study the information order in [Sentry's Issue Details documentation](https://docs.sentry.io/product/issues/issue-details/): impact first, then evidence and context. Use that principle for FlowOps monitoring and incident material. The final acceptance list below defines the product, not the reference.

## Inherited baseline

- [ ] FO-01 through FO-18 are complete and feature-frozen
- [ ] IssueOps already taught Storybook basics, testing, CI, and deployment
- [ ] FlowOps has documented editor and streaming failure matrices

## Release-tool sequence

- Monday, from `flowops/web/`: `npm create storybook@latest --features docs test a11y`. Confirm the setup selects `@storybook/nextjs-vite` and Storybook 10.4.
- Tuesday: if the wizard omitted them, run `npx storybook add @storybook/addon-vitest` and `npx storybook add @storybook/addon-a11y`.
- Wednesday: use `npx @sentry/wizard@latest -i nextjs` only if a Sentry project is available; otherwise implement the documented local monitoring adapter.

Review and commit every generated diff. Do not bypass a dependency conflict with `--force`.

## Scope owned by this week

- [ ] FO-19 Add FlowOps Storybook stories for onboarding, workflow nodes, configuration, validation, editor actions, run status, connection status, and virtual log rows across critical states.
- [ ] FO-20 Add interaction and automated accessibility checks for selected stories and run them in CI.
- [ ] FO-21 Configure client and server monitoring with release identifiers, source maps, route and operation context, safe workflow/run IDs, breadcrumbs, and sensitive-data redaction.
- [ ] FO-22 Capture and diagnose one controlled deployed error, then record an incident from detection through verified fix and preventive action.
- [ ] FO-23 Measure Core Web Vitals plus one editor and one run-log interaction, implement only evidence-backed repairs, and document budgets and results.
- [ ] FO-24 Use one AI tool for a bounded bug/refactor with plan, diff review, tests, security check, and changelog; finish CI, deployment, architecture, ADRs, runbook, case study, and interview defence.

## Screens

- All existing FlowOps routes
- FlowOps Storybook
- Monitoring issue and release view
- Deployed flagship
- Architecture, incident, performance, AI review, and runbook documents

## Domain objects

- Story catalogue and provider fixtures
- Monitoring context/redaction policy
- Release ID and source-map artifact
- Web Vitals and interaction budgets
- Incident timeline/root cause
- AI change record
- Architecture and ADR set

## Required states and boundaries

- [ ] Onboarding first/resume/invalid/activated
- [ ] Editor blank/invalid/valid/dirty/migration error/permission
- [ ] Run connecting/reconnecting/failed/cancelled/completed
- [ ] Log long/empty/filtered/50k
- [ ] Controlled monitored error
- [ ] Source-mapped stack
- [ ] Slow interaction baseline
- [ ] AI patch rejected or amended based on review

## File ownership

- `flowops/web/.storybook/`: providers, router, store, and MSW or fixture setup
- `flowops/web/src/**/*.stories.tsx`: product state stories
- `flowops/web/src/observability/`: monitoring setup, context, redaction
- `flowops/OBSERVABILITY.md`: signals and privacy
- `flowops/PERFORMANCE.md`: vitals and interactions
- `flowops/INCIDENT.md`: controlled failure
- `flowops/AI_CHANGELOG.md`: bounded AI work
- `flowops/README.md`: setup, demo, evidence index, and limitations summary
- `flowops/ARCHITECTURE.md`: system boundaries and data flow
- `flowops/EVENT_CONTRACT.md`: versioned run-event vocabulary, ordering, and resume rules
- `flowops/TESTING.md`: risk matrix and commands
- `flowops/SECURITY.md`: session, runner key, CSRF, redaction, and known limits
- `flowops/LIMITATIONS.md`: durability, scale, hosting, and product exclusions
- `flowops/ADR/`: Next data, Redux editor, SSE, virtualisation decisions
- `flowops/RUNBOOK.md`: release, smoke, rollback, incidents
- `flowops/CASE_STUDY.md`: problem, decisions, evidence, limitations

Before editing a file, say its responsibility aloud. Split a file when it owns unrelated reasons to change.

## Quality bar

- [ ] Stories represent product risk
- [ ] Monitoring excludes tokens and sensitive node configuration
- [ ] Source map resolves authored source
- [ ] Release context correct
- [ ] Web Vitals distinguished from lab traces
- [ ] AI diff is untrusted until reviewed
- [ ] CI is clean
- [ ] Deployment smoke includes editor and stream
- [ ] Every architecture claim backed by code or evidence

## Acceptance

- [ ] All six scope items above pass
- [ ] Feature scope stayed frozen
- [ ] Critical Storybook checks pass in CI
- [ ] A controlled deployed error is source-mapped to correct code
- [ ] Redaction test proves sensitive values excluded
- [ ] Performance evidence contains comparable scenarios and budgets
- [ ] AI change is fully reviewed and explainable
- [ ] Public editor and run smoke pass or hosting limitation has an honest reproducible fallback
- [ ] Architecture can be defended for 30 minutes without notes

## Out of scope

- Any new product feature
- Real automation engine
- Database
- Multi-tenant security
- AI-generated workflow
- Perfect Lighthouse score
- 100% coverage
- DSA

## Demonstration

1. Open Storybook hard states
2. Run interaction and a11y checks
3. Trigger controlled error and locate source-mapped report
4. Show redaction
5. Compare performance evidence
6. Explain AI diff review
7. Run public create-publish-run flow
8. Defend architecture and tradeoffs

## Handoff

The 14-week build curriculum is complete. Future work uses the maintenance and interview-loop guidance rather than adding broad new libraries or features.

## Final release requirements

- [ ] Unit, component, Storybook interaction, accessibility, and critical Playwright journeys pass.
- [ ] Onboarding resumes and completes only after a successful first run.
- [ ] Workflow create, configure, validate, publish, run, interrupt, reconnect, cancel, and retry journeys are demonstrable.
- [ ] Monitoring events resolve to authored source through the correct release and source maps.
- [ ] README, ARCHITECTURE, EVENT_CONTRACT, TESTING, INCIDENT, PERFORMANCE, SECURITY, and LIMITATIONS documents match the implementation.
- [ ] The demo shows one failure and recovery path, not only the happy path.
- [ ] No new UI kit, query library, node type, analytics dashboard, or backend database is added.
