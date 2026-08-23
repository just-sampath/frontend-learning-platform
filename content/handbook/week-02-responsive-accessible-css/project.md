# AdminKit: Milestone 2: responsive multi-page local release

## Product and user

AdminKit continues as a support-operations dashboard. This milestone makes it usable across viewport sizes and adds user and settings workflows.

Maya now checks the dashboard on a laptop and a narrow tablet, reviews team members, and changes queue preferences.

## Problem this milestone solves

The Week 1 page is meaningful but desktop-only. Dense cards, navigation, forms, and tables must adapt without hiding content or breaking keyboard access.

## Picture the finished result

AdminKit now feels like a small three-page product. On a laptop, the header navigation stays in one row, the KPI cards form a compact grid, and the activity table has enough room to scan. The Users page shows team members as tidy rows or cards. The Settings page is a narrow form with grouped preferences and a clear save action.

On a phone, content becomes one column. The important point is not to shrink the desktop screen. Cards stack, navigation remains usable, long text wraps, and the activity data gets a planned narrow-screen treatment. The document order must remain sensible even when the layout changes.

```text
Laptop
┌ Header and navigation ───────────────┐
│ KPI │ KPI │ KPI │ KPI               │
│ Activity table      │ Queue health   │
└──────────────────────────────────────┘
Users: search-free team list
Settings: grouped fields and Save

Phone
┌ AdminKit                 Menu ┐
├───────────────────────────────┤
│ Daily overview                │
│ KPI                           │
│ KPI                           │
│ KPI                           │
│ Recent activity               │
│ Queue health                  │
└───────────────────────────────┘
```

Read the diagrams in [Responsive web design basics](https://web.dev/articles/responsive-web-design-basics). Study how layout follows available space instead of a named device. Use that idea for AdminKit, but keep the pages and components defined in this milestone.

## Inherited baseline

- [ ] AK-01 through AK-06 from Week 1 are frozen baseline requirements
- [ ] Existing tokens, base styles, dashboard styles, and dashboard content remain
- [ ] Known limitation: no responsive behaviour or additional pages

## Scope owned by this week

- [ ] AK-07 Make dashboard layout work from 320 CSS px through a wide desktop without page-level horizontal scrolling.
- [ ] AK-08 Add users.html with a responsive team grid and clear active, invited, and suspended status text.
- [ ] AK-09 Add settings.html with labelled notification, queue threshold, and profile controls using native form elements.
- [ ] AK-10 Add current-page navigation, visible focus, skip links on every page, and a consistent landmark order.
- [ ] AK-11 Make the activity table usable at narrow widths using a labelled scroll region or documented alternative.
- [ ] AK-12 Create local Git history with small commits and a README containing screenshots, manual test matrix, and known limitations.

## Screens

- index.html: responsive dashboard
- users.html: team member list
- settings.html: preference form

## Domain objects

- User: name, role, email, status, last active
- Notification preference: channel and enabled state
- Queue threshold: queue name and warning count

## Required states and boundaries

- [ ] Navigation current page
- [ ] Team member active, invited, and suspended
- [ ] Long name and email
- [ ] Settings required and optional controls
- [ ] Table overflow at narrow width
- [ ] 200% zoom

## File ownership

- `adminkit/users.html`: users screen markup
- `adminkit/settings.html`: settings screen markup
- `adminkit/styles/layout.css`: shared shell and responsive layout
- `adminkit/styles/components.css`: shared card, badge, form, table, and button classes
- `adminkit/styles/dashboard.css`: dashboard-only differences
- `adminkit/QA.md`: viewport, keyboard, zoom, and browser checks

Before editing a file, say its responsibility aloud. Split a file when it owns unrelated reasons to change.

## Quality bar

- [ ] Mobile-first CSS
- [ ] Content-driven breakpoints
- [ ] No positive tabindex
- [ ] Focus not obscured by sticky UI
- [ ] Minimum usable touch target
- [ ] Manual viewport and zoom matrix
- [ ] No !important

## Acceptance

- [ ] All three pages share the same navigation and style ownership
- [ ] 320 px viewport has no page-level horizontal scroll
- [ ] At 200% zoom content and controls remain usable
- [ ] Every control and link is reachable with visible focus
- [ ] Table content remains discoverable at narrow width
- [ ] Git log tells the milestone story in at least five focused commits
- [ ] No public deployment is required or attempted

## Out of scope

- Hamburger-menu JavaScript
- Form persistence
- Server submission
- Dark-mode toggle
- Deployment

## Demonstration

1. Resize through narrow, medium, and wide widths
2. Complete keyboard navigation on all pages
3. Show table overflow strategy
4. Show a settings validation state
5. Use Git log and diff to explain progress

## Handoff

AdminKit is complete after Week 2. Preserve it as a static HTML/CSS case study. Week 3 starts a separate Product Explorer project and does not convert AdminKit to JavaScript or React.
