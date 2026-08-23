# AdminKit: Milestone 1: semantic dashboard foundation

## Product and user

AdminKit is a small operations dashboard for a support manager who checks daily workload and recent activity.

Maya, a support manager, needs a fast overview before the morning stand-up.

## Problem this milestone solves

The raw information exists as disconnected numbers and rows. The interface must turn it into a meaningful, navigable document before responsiveness or interactivity is added.

## Picture the finished result

Open the page at a normal laptop width. A slim header sits at the top with the AdminKit name and a few navigation links. The main content starts with the page title and a short sentence for Maya. Four small KPI cards come next. Below them, the recent activity table takes most of the width and the queue health card sits beside it. The footer closes the document.

Nothing moves in this milestone. The KPI cards, activity rows, and progress values are realistic sample content written in HTML. If CSS is disabled, the same reading order should still make sense.

Use this as the screen map:

```text
┌ AdminKit                         Overview  Users  Settings ┐
├────────────────────────────────────────────────────────────┤
│ Daily support overview                                    │
│ What Maya needs before the morning stand-up               │
│                                                            │
│ Open tickets │ First response │ Satisfaction │ Backlog     │
│      42      │     18 min     │     94%      │   +6       │
│                                                            │
│ Recent activity                         Queue health        │
│ Ticket   Customer   Category   Status   Billing      8/12  │
│ #1842    Acme       Login      Open     Technical   11/15  │
│ #1841    North Co   Billing    Waiting  General      4/10  │
├────────────────────────────────────────────────────────────┤
│ Support operations dashboard                              │
└────────────────────────────────────────────────────────────┘
```

Study the overall page hierarchy in the [official Next.js dashboard example](https://nextjs.org/learn/dashboard-app). Look at the relationship between navigation, summary cards, and the main data area. Do not copy its code, colours, or sidebar. AdminKit has the smaller scope shown above.

## Inherited baseline

- [ ] Nothing. This is a new project.

## Scope owned by this week

- [ ] AK-01 Create one dashboard page with a skip link, header, primary navigation, main landmark, and footer.
- [ ] AK-02 Add four KPI cards for open tickets, first-response time, satisfaction, and backlog change.
- [ ] AK-03 Add a recent-activity table with caption, column headers, five realistic rows, and status text.
- [ ] AK-04 Add a queue-health card with a heading, short explanation, and three labelled progress values.
- [ ] AK-05 Create reusable CSS tokens for colour, type, spacing, border, radius, and shadow.
- [ ] AK-06 Use the box model and Flexbox for card interiors and navigation alignment.

## Screens

- index.html: dashboard overview only

## Domain objects

- KPI: label, value, change text, trend meaning
- Activity: ticket ID, customer, category, updated time, status
- Queue: name, current count, target count

## Required states and boundaries

- [ ] Normal KPI value
- [ ] Positive and negative trend shown with text, not colour alone
- [ ] Empty activity message documented but not yet interactive
- [ ] Long customer and category text must wrap or truncate without hiding meaning

## File ownership

- `adminkit/index.html`: owns document structure and content
- `adminkit/styles/tokens.css`: owns reusable custom properties
- `adminkit/styles/base.css`: owns reset, typography, and element defaults
- `adminkit/styles/dashboard.css`: owns dashboard-specific layout and component classes
- `adminkit/assets/`: owns local icons or images with documented licences

Before editing a file, say its responsibility aloud. Split a file when it owns unrelated reasons to change.

## Quality bar

- [ ] Logical heading order
- [ ] Native landmarks
- [ ] No div or span used as a fake control
- [ ] No horizontal page scroll at the chosen desktop viewport
- [ ] No unexplained CSS declarations copied from a template

## Acceptance

- [ ] Page is understandable with CSS disabled
- [ ] Tab first reaches the skip link and then meaningful links
- [ ] Every section has a useful heading
- [ ] KPI and status meanings do not depend on colour
- [ ] DevTools shows no missing local assets
- [ ] Learner can explain which stylesheet owns any chosen rule

## Out of scope

- Responsive breakpoints
- Additional pages
- Theme switch
- JavaScript
- Chart library
- Deployment

## Demonstration

1. Open index.html locally
2. Use the skip link
3. Explain the landmark and heading structure
4. Inspect one card's box model
5. Show one token being reused

## Handoff

Week 2 inherits this exact one-page baseline and adds responsive behaviour, accessibility refinement, two more pages, and local Git history. Do not implement those features now.
