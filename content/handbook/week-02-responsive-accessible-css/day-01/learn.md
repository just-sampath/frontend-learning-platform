# Day 1: Mobile-first responsive layout

intended weekday: Monday

## Time

Spend 60 to 75 minutes here. Stop reading when the timer ends and run the experiments.

## Outcome

Responsive design is learned before adding more product features so layout defects do not become permanent architecture.

### Responsive design

Responsive interfaces adapt to available space using flexible sizing, intrinsic layout, media queries, and content-driven breakpoints.

Why it matters today: A four-year frontend developer is expected to handle phones, tablets, zoom, and narrow containers, not only a laptop screenshot.

Read: [Responsive design](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design)

### CSS Grid

Grid defines rows and columns. minmax, repeat, auto-fit, and gap make two-dimensional layouts responsive without many breakpoints.

Why it matters today: Dashboards, galleries, and settings screens frequently need two-dimensional placement.

Read: [CSS Grid](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Grids)

### Data tables and overflow

Tables describe related rows and columns. caption, th scope, and meaningful headers preserve relationships. Narrow screens may need a labelled scroll region.

Why it matters today: Admin products often fail accessibility and responsiveness around dense tabular data.

Read: [Data tables and overflow](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/HTML_table_accessibility)

## Experiments

1. Start at 320 CSS pixels and add space until the layout needs another column. Put the breakpoint there.
2. Compare a Flexbox card row with a Grid using `repeat`, `minmax`, and `auto-fit`.
3. Trigger a narrow table overflow and keep the table relationships available instead of hiding columns.

## Wrong model to avoid

"I need to understand every option before I can build the small version."

You need the model, one working example, and one diagnosed failure. The mini-project supplies the next repetition.

## Know for sure

- Start mobile-first, avoid horizontal page scroll, and test at several widths and 200% zoom.
- Build a card grid that changes column count from available width without fixed device names.
- Build a table with caption and header scope, then make it usable without clipping at a narrow width.

## Interview questions

Attempt these aloud before opening `feedback.md`.

- **Q021:** What makes a breakpoint content-driven?
- **Q022:** When would you choose Grid over Flexbox?
- **Q023:** What is a responsible narrow-screen strategy for a data table?

## Next

Open [mini-project.md](mini-project.md).
