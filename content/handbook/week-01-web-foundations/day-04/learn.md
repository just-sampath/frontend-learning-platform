# Day 4: Layout with the box model and Flexbox

intended weekday: Thursday

## Time

Spend 60 to 75 minutes here. Stop reading when the timer ends and run the experiments.

## Outcome

Today converts meaningful content into deliberate card and navigation layouts without hiding the mechanics behind a library.

### Box model and sizing

Every element has content, padding, border, and margin. box-sizing: border-box makes declared width include padding and border.

Why it matters today: Most spacing and overflow bugs are box-model misunderstandings.

Read: [Box model and sizing](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Box_model)

### Flexbox

Flexbox lays items along one main axis and one cross axis. flex-grow, flex-shrink, flex-basis, gap, alignment, and wrapping control distribution.

Why it matters today: It is the default tool for navigation bars, button rows, cards, and aligned form actions.

Read: [Flexbox](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Flexbox)

### CSS custom properties and tokens

Custom properties store reusable values such as colors, spacing, radii, and shadows. Semantic tokens describe intent such as --color-danger rather than a raw shade.

Why it matters today: Tokens reduce inconsistent styling and prepare the learner for component-library themes.

Read: [CSS custom properties and tokens](https://developer.mozilla.org/en-US/docs/Web/CSS/Using_CSS_custom_properties)

## Experiments

1. Calculate the rendered width of one card using content, padding, and border. Confirm it in DevTools.
2. Build a Flexbox row, lengthen one card, and observe grow, shrink, wrapping, and `min-width` behaviour.
3. Replace three repeated spacing values with named CSS custom properties.

## Wrong model to avoid

"I need to understand every option before I can build the small version."

You need the model, one working example, and one diagnosed failure. The mini-project supplies the next repetition.

## Know for sure

- Calculate an element's rendered width and set a predictable global box-sizing rule.
- Predict the effect of justify-content versus align-items and explain why a child shrinks or overflows.
- Create a small `:root` token set and use semantic names in components.

## Interview questions

Attempt these aloud before opening `feedback.md`.

- **Q010:** What are the main and cross axes in Flexbox?
- **Q011:** Why can a flex child overflow even when its parent has available layout rules?
- **Q012:** What makes a good design-token name?

## Next

Open [mini-project.md](mini-project.md).
