# Day 3: Forms that work before JavaScript

intended weekday: Wednesday

## Time

Spend 60 to 75 minutes here. Stop reading when the timer ends and run the experiments.

## Outcome

Native controls provide labels, keyboard behaviour, mobile keyboards, submission, and validation that later libraries should preserve.

### Native forms and controls

form groups controls for submission. input type, select, textarea, button, fieldset, and legend provide browser behaviour before JavaScript.

Why it matters today: Production forms work better when native behaviour is preserved rather than rebuilt.

Read: [Native forms and controls](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Your_first_form)

### Labels, help text, and native validation

A label names a control. required, min, max, minlength, pattern, and input types provide constraints. Error text must be understandable and associated with the control.

Why it matters today: Placeholder-only forms and silent invalid states are common accessibility failures.

Read: [Labels, help text, and native validation](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Form_validation)

### Keyboard interaction and focus

Interactive elements need a logical tab order, visible focus, and expected keyboard behaviour. tabindex should rarely be positive.

Why it matters today: A page can look perfect and still be unusable if focus disappears or controls are fake div elements.

Read: [Keyboard interaction and focus](https://developer.mozilla.org/en-US/docs/Web/Accessibility/Guides/Understanding_WCAG/Keyboard)

## Experiments

1. Build a form with labels, names, suitable input types, a fieldset, and explicit button types.
2. Remove one label connection and test clicking the label. Restore it after observing the difference.
3. Submit invalid data and write down what the browser checks before any JavaScript exists.

## Wrong model to avoid

"I need to understand every option before I can build the small version."

You need the model, one working example, and one diagnosed failure. The mini-project supplies the next repetition.

## Know for sure

- Choose correct input types, give every control a name, and make submit behaviour explicit.
- Activate every control by clicking its label and distinguish instructions from validation errors.
- Reach every action with Tab and Shift+Tab, activate it using expected keys, and never remove focus outline without a replacement.

## Interview questions

Attempt these aloud before opening `feedback.md`.

- **Q007:** Why is placeholder text not a substitute for a label?
- **Q008:** What behaviour does a button inside a form have by default?
- **Q009:** How does box-sizing: border-box change width calculation?

## Next

Open [mini-project.md](mini-project.md).
