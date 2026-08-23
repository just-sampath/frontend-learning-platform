# Day 3: Responsive forms and the users screen

intended weekday: Wednesday

## Time

Spend 60 to 75 minutes here. Stop reading when the timer ends and run the experiments.

## Outcome

Real admin products combine dense people data and forms, so today practices wrapping, long content, status meaning, and shared component classes.

### CSS Grid

Grid defines rows and columns. minmax, repeat, auto-fit, and gap make two-dimensional layouts responsive without many breakpoints.

Why it matters today: Dashboards, galleries, and settings screens frequently need two-dimensional placement.

Read: [CSS Grid](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Grids)

### Native forms and controls

form groups controls for submission. input type, select, textarea, button, fieldset, and legend provide browser behaviour before JavaScript.

Why it matters today: Production forms work better when native behaviour is preserved rather than rebuilt.

Read: [Native forms and controls](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Your_first_form)

### Labels, help text, and native validation

A label names a control. required, min, max, minlength, pattern, and input types provide constraints. Error text must be understandable and associated with the control.

Why it matters today: Placeholder-only forms and silent invalid states are common accessibility failures.

Read: [Labels, help text, and native validation](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Form_validation)

## Experiments

1. Build a form in one column first, then add a wider Grid without changing the DOM order.
2. Use long names, emails, help text, and validation messages instead of perfect sample content.
3. Check whether autocomplete, labels, errors, and action buttons remain connected at 320 pixels.

## Wrong model to avoid

"I need to understand every option before I can build the small version."

You need the model, one working example, and one diagnosed failure. The mini-project supplies the next repetition.

## Know for sure

- Build a card grid that changes column count from available width without fixed device names.
- Choose correct input types, give every control a name, and make submit behaviour explicit.
- Activate every control by clicking its label and distinguish instructions from validation errors.

## Interview questions

Attempt these aloud before opening `feedback.md`.

- **Q027:** Why can CSS visual reordering create an accessibility problem?
- **Q028:** How do autocomplete attributes help form users?
- **Q029:** How would you design a card grid for unknown content length?

## Next

Open [mini-project.md](mini-project.md).
