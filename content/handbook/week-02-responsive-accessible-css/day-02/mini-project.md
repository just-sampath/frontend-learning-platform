# Mini-project: Accessible Account Preferences

intended weekday: Tuesday

Time box: 75 minutes. The hard stop is 100 minutes. Meet the pass criteria before styling beyond readability.

## Scenario

Build a preference page where a user can choose communication channels and privacy options without a mouse.

Keep it in a separate `frontend-labs/` folder. This is a complete small product, not a code snippet and not part of the main project.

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
