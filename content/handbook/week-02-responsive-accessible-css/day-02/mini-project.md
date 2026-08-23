# Mini-project: Accessible Account Preferences

intended weekday: Tuesday

Time box: 75 minutes. The hard stop is 100 minutes. Meet the pass criteria before styling beyond readability.

## Scenario

Build a preference page where a user can choose communication channels and privacy options without a mouse.

Keep it in a separate `frontend-labs/` folder. This is a complete small product, not a code snippet and not part of the main project.

## Picture the finished result

Treat this as a settings page, not a survey. The page title is followed by two or three named groups such as Notifications, Contact method, and Privacy. Each checkbox sits to the left of its label. Radio buttons appear only where one choice is allowed. Help and validation text stays next to the group it belongs to.

```text
┌ Account preferences ───────────────┐
│ Notifications                     │
│ [ ] Product updates               │
│ [ ] Security alerts               │
│                                   │
│ Preferred contact                 │
│ ( ) Email  ( ) SMS  ( ) None      │
│ Choose one option.                 │
│                                   │
│ Privacy                           │
│ [ ] Show my profile to the team   │
│                                   │
│ [Save preferences]                │
│ Preferences saved.                │
└───────────────────────────────────┘
```

Use the [GOV.UK checkbox guidance](https://design-system.service.gov.uk/components/checkboxes/) to study control placement, labels, and hints. Keep your own content and test the full page with a keyboard and zoom.

## Must work

- Use grouped checkboxes and radio buttons with fieldset and legend
- Include clear help text and a validation example
- Create visible focus-visible styling with sufficient contrast
- Support keyboard-only completion and 200% zoom
- Add a skip link and live-looking status message as ordinary text, without unnecessary ARIA

## Boundary cases to trigger

- Long translated label
- Error message wraps
- User zooms to 200%
- High-contrast preference

## Constraints

- No custom switch component
- No positive tabindex
- No outline: none without replacement

## Suggested files

- `account-preferences/index.html`
- `account-preferences/styles.css`
- `account-preferences/ACCESSIBILITY.md`

## Do not build

- Saving preferences
- Toast
- Custom focus trap

## Pass criteria

- [ ] Every item under Must work is visible in one demonstration.
- [ ] Every listed boundary case was deliberately triggered.
- [ ] The console, terminal, typecheck, or tests show no unexplained failure.
- [ ] You can name the file that owns each piece of data, behaviour, and presentation.
- [ ] You can change one requirement without copying a replacement solution.

## Next

Open [main-integration.md](main-integration.md).
