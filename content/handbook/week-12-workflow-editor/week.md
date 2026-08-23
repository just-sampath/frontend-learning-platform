# Week 12: Workflow Editing with React Flow and Redux Toolkit

Main project: **FlowOps**

Milestone: **Milestone 2: accessible, validated, persistent workflow editor**

## Outcome

Build the bridge feature in a controlled order: domain graph first, then canvas, custom nodes, Redux editor state, configuration forms, validation, persistence, publish, and a keyboard/list alternative.

## Prerequisites

- [ ] FlowOps routes and onboarding handoff pass
- [ ] Can model discriminated unions and Redux slices
- [ ] Can build RHF/Zod forms and component tests

## Tools used

- React Flow
- Redux Toolkit
- React Hook Form
- Zod
- Next.js Client Component boundary
- existing Mantine stack

## Not used this week

- Run streaming until Week 13
- Monitoring until Week 14
- Collaborative editing
- Database

## Daily map

| Day | Learning | Mini-project | Main-project slice |
|---|---|---|---|
| Day 1, Monday | Graph model and validation | Approval Chain Validator | Create the editor feature folder listed in project.md. |
| Day 2, Tuesday | Controlled canvas and custom nodes | IoT Pipeline Canvas | In `flowops/web`, run `npm install @reduxjs/toolkit@2 react-redux@9 @xyflow/react@12`. RTK Query is not used here. Do not install `reactflow`, Zustand, or a second state stack. |
| Day 3, Wednesday | Palette, drop, selection, keyboard add | Email Automation Builder | `NodePalette.tsx`: the five FlowOps types as labelled items. Each item has a name and a short purpose. Drag data carries the type string, not a React element. |
| Day 4, Thursday | Discriminated config and dirty forms | Node Configuration Workshop | Run `npm install react-hook-form@7 @hookform/resolvers@5`; Zod 4 is already in the project. Then define configuration unions in `types.ts` if they are still a generic `unknown`. Trigger: event name (required). Action: kind (`email` or `http`) and target. Condition: expression. Delay: duration (positive number) and unit. End: an empty configuration with no editable fields. |
| Day 5, Friday | Domain persistence, publish, onboarding editor step | Workflow Draft Recovery | Add current and previous workflow-document Zod schemas. `migrateWorkflowDocument` validates the version 1 fixture, converts it to the current domain shape, validates again, and rejects corrupt or future versions. |
| Day 6, Saturday | Milestone integration and demonstration | No separate mini-project | Complete the weekly milestone |
| Day 7, Sunday | Retrieval, retrospective, and planning | No mini-project | No feature work |

## Time

- Monday to Friday: 4 to 6 focused hours
- Saturday: 8 to 10 focused hours on the main milestone
- Sunday: 60 to 90 minutes, then stop

## Weekly gate

The five weekly questions are Q236 to Q240. Attempt them on Sunday after demonstrating the milestone. The practical gate is Saturday's milestone, not a second Sunday project.

Read [project.md](project.md), then open only today's folder.
