# Project Portfolio and Continuity

## Why five main projects

A complete beginner needs smaller architecture before a flagship. The projects grow by dependency and preserve different evidence instead of repeatedly rewriting one app into the newest framework.

| Project | Weeks | Product depth | Primary skills | Final state |
| --- | --- | --- | --- | --- |
| AdminKit | 1 to 2 | Small static operations product | Semantic HTML, CSS, responsive, accessibility, DevTools, Git | Local three-page release candidate |
| Product Explorer | 3 to 5 | Browser catalogue | JavaScript, DOM, async, URL, storage, TypeScript, Zod, tests, deployment | Public typed static app |
| Task Board | 6 | Focused local React product | Render model, state, effects, reducer, persistence, RTL | Complete local React fundamentals proof |
| IssueOps | 7 to 10 | Production-style issue tracker | Mantine, routing, forms, Redux, RTK Query, MSW, Express/JWT, testing, Storybook, CI | Deployed full-stack case study |
| FlowOps | 11 to 14 | Flagship workflow platform | Next.js, onboarding, React Flow, streaming, virtualisation, monitoring, AI, incidents | Observable deployed flagship |

## Milestone ownership and no-duplication map

### Week 1: AdminKit, Milestone 1: semantic dashboard foundation

New scope owned only here:

- AK-01
- AK-02
- AK-03
- AK-04
- AK-05
- AK-06

Handoff: Week 2 inherits this exact one-page baseline and adds responsive behaviour, accessibility refinement, two more pages, and local Git history. Do not implement those features now.

### Week 2: AdminKit, Milestone 2: responsive multi-page local release

New scope owned only here:

- AK-07
- AK-08
- AK-09
- AK-10
- AK-11
- AK-12

Handoff: AdminKit is complete after Week 2. Preserve it as a static HTML/CSS case study. Week 3 starts a separate Product Explorer project and does not convert AdminKit to JavaScript or React.

### Week 3: Product Explorer, Milestone 1: local catalogue and synchronous interaction

New scope owned only here:

- PE-01
- PE-02
- PE-03
- PE-04
- PE-05
- PE-06

Handoff: Week 4 inherits the synchronous app and replaces the local import boundary with asynchronous loading, then adds debounce, cancellation, URL state, and favourites. Do not add them in Week 3.

### Week 4: Product Explorer, Milestone 2: asynchronous catalogue and browser-owned state

New scope owned only here:

- PE-07
- PE-08
- PE-09
- PE-10
- PE-11
- PE-12

Handoff: Week 5 inherits this browser-complete JavaScript application, migrates it to Vite and strict TypeScript, adds Zod and tests, then performs the course's first deployment.

### Week 5: Product Explorer, Milestone 3: typed, tested, and deployed release

New scope owned only here:

- PE-13
- PE-14
- PE-15
- PE-16
- PE-17
- PE-18

Handoff: Product Explorer is complete. Week 6 starts a separate React Task Board instead of rewriting Product Explorer. Keep this project as evidence of browser and TypeScript fundamentals.

### Week 6: Task Board, Complete standalone React application

New scope owned only here:

- TB-01
- TB-02
- TB-03
- TB-04
- TB-05
- TB-06

Handoff: Task Board is complete in Week 6 and remains a small proof of React fundamentals. Week 7 starts a separate IssueOps product where routing, Mantine, and production forms are justified.

### Week 7: IssueOps, Milestone 1: routed product shell and validated issue workflow

New scope owned only here:

- IO-01
- IO-02
- IO-03
- IO-04
- IO-05
- IO-06

Handoff: Week 8 inherits the same routes, components, and MSW contract, replaces the plain fetch client with RTK Query, and introduces justified Redux client state. Do not build the API cache now.

### Week 8: IssueOps, Milestone 2: traceable client state and production-style API cache

New scope owned only here:

- IO-07
- IO-08
- IO-09
- IO-10
- IO-11
- IO-12

Handoff: Week 9 inherits the API contract and replaces MSW for core flows with an in-memory Express server and JWT. MSW remains for tests and selected failure scenarios.

### Week 9: IssueOps, Milestone 3: real in-memory API and authenticated integration

New scope owned only here:

- IO-13
- IO-14
- IO-15
- IO-16
- IO-17
- IO-18

Handoff: Week 10 inherits the integrated product and focuses on tests, Storybook, accessibility, performance, CI, deployment, and documentation. It does not expand backend scope.

### Week 10: IssueOps, Milestone 4: production-quality release and handoff

New scope owned only here:

- IO-19
- IO-20
- IO-21
- IO-22
- IO-23
- IO-24

Handoff: IssueOps is complete after Week 10. Weeks 11 through 14 build a separate Next.js flagship, FlowOps, and reuse the same engineering discipline without changing IssueOps scope.

### Week 11: FlowOps, Milestone 1: application shell, data boundaries, and resumable onboarding

New scope owned only here:

- FO-01
- FO-02
- FO-03
- FO-04
- FO-05
- FO-06

Handoff: Week 12 inherits the /workflows/new handoff and builds the editor. It may mark the editor step complete only when a valid workflow is published; overall onboarding remains incomplete until Week 13 run success.

### Week 12: FlowOps, Milestone 2: accessible, validated, persistent workflow editor

New scope owned only here:

- FO-07
- FO-08
- FO-09
- FO-10
- FO-11
- FO-12

Handoff: Week 13 inherits a published valid workflow and adds execution, SSE transport, reconnection, ordered event reduction, cancellation, and virtualised logs. Editor scope is frozen after Week 12.

### Week 13: FlowOps, Milestone 3: resilient live workflow execution

New scope owned only here:

- FO-13
- FO-14
- FO-15
- FO-16
- FO-17
- FO-18

Handoff: Week 14 freezes FlowOps feature scope and adds Storybook, monitoring, source maps, Web Vitals evidence, AI-assisted maintenance, incident drills, final release, and interview defence.

### Week 14: FlowOps, Milestone 4: observable, documented, deployed flagship

New scope owned only here:

- FO-19
- FO-20
- FO-21
- FO-22
- FO-23
- FO-24

Handoff: The 14-week build curriculum is complete. Future work uses the maintenance and interview-loop guidance rather than adding broad new libraries or features.

## Main-project rules

1. The week-level project document is the source of truth.
2. Inherited scope is tested, not reimplemented.
3. Daily integration documents name only that day's required slice.
4. Saturday finishes the current IDs and does not pull next week's feature forward.
5. If a later requirement reveals an earlier defect, repair the defect and record it; do not redesign the entire earlier milestone.
6. A continuing project keeps one repository and clean milestone tags or commits.
7. A completed project is preserved as evidence. Do not rewrite Product Explorer in React or AdminKit in Next.js.

## Evidence expected from every main project

- Clear product user and problem
- Complete required journey
- Loading, empty, error, invalid, and boundary states appropriate to scope
- Responsive and keyboard evidence
- File ownership and state/data flow explanation
- At least one real debugging story
- Tests and build from the week they are introduced
- README with setup, scope, architecture, limitations, and demo
- Deployment only when the roadmap teaches and requires it

## Bridge and resume-highlight features

The advanced features are concentrated in FlowOps rather than repeated everywhere:

- Resumable onboarding tied to product activation
- Accessible visual workflow editor
- Redux-backed serialisable editor state and bounded undo/redo
- Runtime graph validation and versioned draft migration
- SSE progress/log streaming with reconnect, deduplication, ordering, cancellation, and bounded retention
- Measured virtualised logs
- Product-specific Storybook with interactions and accessibility checks
- Source-mapped monitoring with privacy redaction
- Web Vitals and interaction performance evidence
- Controlled AI-assisted change and incident record

Depth means each feature includes state, failure modes, accessibility, tests, performance, observability, documentation, and tradeoffs. It does not mean adding another unrelated feature.
