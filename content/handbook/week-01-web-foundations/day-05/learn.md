# Day 5: Static data presentation and local quality gate

intended weekday: Friday

## Time

Spend 60 to 75 minutes here. Stop reading when the timer ends and run the experiments.

## Outcome

The first week ends by proving document structure, table semantics, styling ownership, and debugging, not by rushing to publish an unfinished project.

### Data tables and overflow

Tables describe related rows and columns. caption, th scope, and meaningful headers preserve relationships. Narrow screens may need a labelled scroll region.

Why it matters today: Admin products often fail accessibility and responsiveness around dense tabular data.

Read: [Data tables and overflow](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/HTML_table_accessibility)

### CSS debugging with DevTools

Computed styles show the final value, the Styles panel shows winning and overridden rules, and the box-model view shows dimensions.

Why it matters today: Experienced developers diagnose the cascade and layout instead of randomly changing CSS.

Read: [CSS debugging with DevTools](https://developer.chrome.com/docs/devtools/css)

### Accessibility foundations

Accessible UI works with keyboard, zoom, high contrast, and assistive technology. Semantic HTML and native controls come before ARIA.

Why it matters today: Accessibility is a routine engineering constraint and appears in current mid-level and senior frontend role expectations.

Read: [Accessibility foundations](https://developer.mozilla.org/en-US/docs/Web/Accessibility)

## Experiments

1. Build a small table with a caption and scoped headers, then read it with CSS disabled.
2. Create one specificity conflict. Find the winning rule and source file in DevTools before changing anything.
3. Complete a keyboard pass from the skip link to the last link and record the first defect.

## Wrong model to avoid

"I need to understand every option before I can build the small version."

You need the model, one working example, and one diagnosed failure. The mini-project supplies the next repetition.

## Know for sure

- Build a table with caption and header scope, then make it usable without clipping at a narrow width.
- Find a rule's source file, identify a crossed-out declaration, and explain the computed value.
- Navigate the page without a mouse, identify landmarks, and explain why ARIA cannot repair the wrong interaction model.

## Interview questions

Attempt these aloud before opening `feedback.md`.

- **Q013:** When is a table the correct semantic choice?
- **Q014:** What can an automated accessibility checker not prove?
- **Q015:** How do you debug a CSS rule that appears not to work?

## Next

Open [mini-project.md](mini-project.md).
