# Day 4: Systematic CSS debugging

intended weekday: Thursday

## Time

Spend 60 to 75 minutes here. Stop reading when the timer ends and run the experiments.

## Outcome

A production-capable developer must find layout causes quickly. Today intentionally breaks CSS and repairs it from evidence.

### CSS debugging with DevTools

Computed styles show the final value, the Styles panel shows winning and overridden rules, and the box-model view shows dimensions.

Why it matters today: Experienced developers diagnose the cascade and layout instead of randomly changing CSS.

Read: [CSS debugging with DevTools](https://developer.chrome.com/docs/devtools/css)

### Cascade, inheritance, and specificity

When rules conflict, origin, importance, cascade layer, specificity, and source order decide the winner. Some properties inherit from ancestors.

Why it matters today: Without this model, beginners add increasingly strong selectors and create fragile CSS.

Read: [Cascade, inheritance, and specificity](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Handling_conflicts)

### Box model and sizing

Every element has content, padding, border, and margin. box-sizing: border-box makes declared width include padding and border.

Why it matters today: Most spacing and overflow bugs are box-model misunderstandings.

Read: [Box model and sizing](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Box_model)

## Experiments

1. Plant one cascade defect, one overflow defect, and one Flexbox `min-width` defect.
2. For each defect, record symptom, evidence, hypothesis, one change, and regression check.
3. Run the same page in Chromium and Firefox or Playwright WebKit and record a real difference or a clean result.

## Wrong model to avoid

"I need to understand every option before I can build the small version."

You need the model, one working example, and one diagnosed failure. The mini-project supplies the next repetition.

## Know for sure

- Find a rule's source file, identify a crossed-out declaration, and explain the computed value.
- Use DevTools to explain why a rule lost and fix it without !important.
- Calculate an element's rendered width and set a predictable global box-sizing rule.

## Interview questions

Attempt these aloud before opening `feedback.md`.

- **Q030:** What evidence distinguishes a cascade bug from a layout bug?
- **Q031:** Why is !important usually a poor first fix?
- **Q032:** Describe a disciplined frontend debugging loop.

## Next

Open [mini-project.md](mini-project.md).
