# Mini-project: Support dashboard planner

intended weekday: Monday

Time box: 60 to 75 minutes. Stop at pass criteria. Appearance can be plain.

## Scenario

A support agent needs to find unassigned urgent tickets and open a detail view.

Write the story and the state map **before** you write components. If you coded first, stop and write the map anyway, then match the code to it or record why the code changed the plan.

Store it in `frontend-labs/week-07-support-dashboard/`. Vite + React 19.2 + TypeScript is fine. Copy a week-6 lab setup if that is faster than a fresh scaffold.

## Picture the finished result

The page has a ticket list and a details panel. Urgent and Unassigned filters sit above the list. Selecting a ticket fills the panel with its title, priority, assignee, and description. Before a selection, the panel explains what to do. The written user story and state map live in the repository, not inside the product screen.

```text
┌ Support dashboard ─────────────────────────────────┐
│ [ ] Urgent only   [ ] Unassigned only              │
├────────────────────────┬───────────────────────────┤
│ T-18  Login blocked    │ Select a ticket           │
│ Urgent · Unassigned    │ to see its details.       │
│                        │                           │
│ T-17  Refund question  │ Selected version:         │
│ Normal · Maya          │ Login blocked             │
└────────────────────────┴───────────────────────────┘
```

Study the list and detail information order in [Sentry's issue documentation](https://docs.sentry.io/product/issues/). Keep the visual shell small; the user story, acceptance criteria, and state classification are required evidence.

## Must work

- A written user story with a reason
- Observable acceptance criteria
- A `STATE.md` (or README section) that places each piece of state in local / URL / form / server / ephemeral
- Ticket list from an in-memory array (no fetch required)
- An "urgent" filter and an "unassigned" filter
- A selected-ticket panel
- An empty-selection state
- Filter rules in a function, not inside JSX

You may keep filters in local state for this lab. The map must still **say** that IssueOps will put the equivalent filters in the URL, and why.

## Pass criteria

- [ ] The story exists before, or is honestly dated after, the first component.
- [ ] Acceptance criteria can be ticked by watching the screen.
- [ ] `STATE.md` names a category for list data, filters, selection, and empty UI.
- [ ] Urgent and unassigned filters can be combined.
- [ ] Selecting nothing shows empty selection, not a crash.
- [ ] Filter logic is imported, not copied into the list component.

## Constraints

- No router required.
- No Mantine required.
- No Redux. No Express.

## Out of scope

- Network
- Persistence
- A real ticketing product

## Next

Open [main-integration.md](main-integration.md).
