# Mini-project: Workshop Registration Form

intended weekday: Wednesday

Time box: 75 minutes. The hard stop is 100 minutes. Meet the pass criteria before styling beyond readability.

## Scenario

Create a registration page for a weekend workshop where a participant selects a session and provides contact details.

Keep it in a separate `frontend-labs/` folder. This is a complete small product, not a code snippet and not part of the main project.

## Picture the finished result

This is one narrow registration form. Begin with the workshop title and a sentence explaining what happens after submission. Group contact details together, then group session choices. Put help text directly under the field it explains. The agreement and the primary submit action belong at the bottom.

```text
┌ Register for the weekend workshop ┐
│ Contact details                    │
│ Full name                          │
│ [                               ]  │
│ Email                              │
│ [                               ]  │
│ We will send your booking here.    │
│                                    │
│ Choose a session                   │
│ ( ) Saturday  ( ) Sunday           │
│ Experience [Beginner          ▾]   │
│ Dietary notes [                ]   │
│ [ ] I agree to the terms           │
│                                    │
│ [Register]  [Reset]                │
└────────────────────────────────────┘
```

Use the [GOV.UK text input example](https://design-system.service.gov.uk/components/text-input/) to study label, hint, input, and error order. Keep native HTML controls and follow the exact fields required here.

## Must work

- Collect full name, email, phone, session, experience level, dietary notes, and agreement
- Use correct input types, labels, names, required rules, fieldset, and legend
- Include persistent help text for at least two fields
- Provide clear submit and reset or cancel actions with correct button types
- Style normal, focus, valid where useful, and invalid states without hiding the native outline

## Boundary cases to trigger

- Optional notes are blank
- Email format is invalid
- Required agreement is not checked
- A label wraps to two lines

## Constraints

- Do not implement custom JavaScript validation
- Placeholder is not a label
- Tab order follows document order

## Suggested files

- `workshop-form/index.html`
- `workshop-form/styles.css`

## Do not build

- Backend submission
- Multi-step flow
- Password field

## Pass criteria

- [ ] Every item under Must work is visible in one demonstration.
- [ ] Every listed boundary case was deliberately triggered.
- [ ] The console, terminal, typecheck, or tests show no unexplained failure.
- [ ] You can name the file that owns each piece of data, behaviour, and presentation.
- [ ] You can change one requirement without copying a replacement solution.

## Next

Open [main-integration.md](main-integration.md).
