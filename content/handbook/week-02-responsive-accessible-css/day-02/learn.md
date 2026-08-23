# Day 2: Keyboard, focus, contrast, and zoom

intended weekday: Tuesday

## Time

Spend 60 to 75 minutes here. Stop reading when the timer ends and run the experiments.

## Outcome

Accessibility moves from vocabulary to manual behaviour checks before more screens increase the defect surface.

### Accessibility foundations

Accessible UI works with keyboard, zoom, high contrast, and assistive technology. Semantic HTML and native controls come before ARIA.

Why it matters today: Accessibility is a routine engineering constraint and appears in current mid-level and senior frontend role expectations.

Read: [Accessibility foundations](https://developer.mozilla.org/en-US/docs/Web/Accessibility)

### Keyboard interaction and focus

Interactive elements need a logical tab order, visible focus, and expected keyboard behaviour. tabindex should rarely be positive.

Why it matters today: A page can look perfect and still be unusable if focus disappears or controls are fake div elements.

Read: [Keyboard interaction and focus](https://developer.mozilla.org/en-US/docs/Web/Accessibility/Guides/Understanding_WCAG/Keyboard)

### Responsive design

Responsive interfaces adapt to available space using flexible sizing, intrinsic layout, media queries, and content-driven breakpoints.

Why it matters today: A four-year frontend developer is expected to handle phones, tablets, zoom, and narrow containers, not only a laptop screenshot.

Read: [Responsive design](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design)

## Experiments

1. Complete one page without a mouse at normal zoom and 200 percent zoom.
2. Add `:focus-visible` styling, then test keyboard and pointer input separately.
3. Repair a positive `tabindex` sequence by restoring useful DOM order.

## Wrong model to avoid

"I need to understand every option before I can build the small version."

You need the model, one working example, and one diagnosed failure. The mini-project supplies the next repetition.

## Know for sure

- Navigate the page without a mouse, identify landmarks, and explain why ARIA cannot repair the wrong interaction model.
- Reach every action with Tab and Shift+Tab, activate it using expected keys, and never remove focus outline without a replacement.
- Start mobile-first, avoid horizontal page scroll, and test at several widths and 200% zoom.

## Interview questions

Attempt these aloud before opening `feedback.md`.

- **Q024:** Why should positive tabindex usually be avoided?
- **Q025:** What is the difference between focus and focus-visible?
- **Q026:** Why can a page pass an automated scan and still be inaccessible?

## Next

Open [mini-project.md](mini-project.md).
