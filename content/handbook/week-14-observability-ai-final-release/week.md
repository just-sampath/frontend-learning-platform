# Week 14: Storybook, Monitoring, Web Vitals, AI-Assisted Engineering, and Final Defence

Main project: **FlowOps**

Milestone: **Milestone 4: observable, documented, deployed flagship**

## Outcome

Freeze feature scope and prove operational ownership: isolate product states in Storybook, capture diagnosable errors with source maps and redaction, measure Core Web Vitals and editor/run interactions, use AI through controlled diffs, run an incident drill, release, and defend the architecture.

## Prerequisites

- [ ] FlowOps editor and streaming milestones pass
- [ ] Can run all critical failure scenarios
- [ ] Storybook basics and release discipline were learned in Week 10

## Tools used

- Storybook
- Sentry or an equivalent monitoring service
- source maps and releases
- Web Vitals and browser profiling
- Claude Code, Cursor, or Codex under one review workflow
- CI and hosting

## Not used this week

- New product features
- AI workflow generator
- database
- multi-user collaboration
- job-search mechanics
- DSA

## Daily map

| Day | Learning | Mini-project | Main-project slice |
|---|---|---|---|
| Day 1, Monday | Product states in Storybook | Delivery status catalogue | From `flowops/web/`, run `npm create storybook@latest --features docs test a11y`. Confirm it installs Storybook 10.4 with `@storybook/nextjs-vite`. Preview must wrap stories in the existing Mantine 9 provider and theme. Record the exact patch in the README and do not add a Mantine gallery. |
| Day 2, Tuesday | Interaction tests, accessibility, CI | Accessible booking dialog stories | Install and configure `@storybook/addon-vitest` and `@storybook/addon-a11y` in `flowops/web` if day 1 did not. |
| Day 3, Wednesday | Monitoring, source maps, and secrets | Crash reporting demo | Client and server Sentry init in `flowops/web` (wizard or manual). Same DSN pattern as the mini-project. If you cannot use Sentry, write `shared/monitoring` so it still records a redacted event you can inspect, and say so in the README. |
| Day 4, Thursday | Measure before you memo | Slow contact list | Profile **one** of these, not both unless the first is already fast: |
| Day 5, Friday | On-call packet and AI review | AI-assisted incident repair | Close the packet in on-call-packet.md: |
| Day 6, Saturday | Milestone integration and demonstration | No separate mini-project | Complete the weekly milestone |
| Day 7, Sunday | Retrieval, retrospective, and planning | No mini-project | No feature work |

## Time

- Monday to Friday: 4 to 6 focused hours
- Saturday: 8 to 10 focused hours on the main milestone
- Sunday: 60 to 90 minutes, then stop

## Weekly gate

The five weekly questions are Q276 to Q280. Attempt them on Sunday after demonstrating the milestone. The practical gate is Saturday's milestone, not a second Sunday project.

Read [project.md](project.md), then open only today's folder.

## Final release work

Saturday includes a release audit, a 90-minute no-AI coding gate, final documentation, a five to seven-minute demo, and the FlowOps architecture defence. No new product feature is allowed.
