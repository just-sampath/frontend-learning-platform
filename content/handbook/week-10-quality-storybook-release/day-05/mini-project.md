# Mini-project: Accessibility clinic

intended weekday: Friday

Time box: 60 to 75 minutes. Stop at pass criteria.

## Scenario

A volunteer admin page shipped with known defects. Repair it. Record what a scanner still cannot see.

Build a page that starts with all of these defects, then repair them in the same folder (keep a `broken.html` copy):

- Buttons that are `div`s with click handlers
- Inputs without labels
- Heading order that skips (`h1` then `h4`)
- `outline: none` with no `:focus-visible` replacement
- An error that is colour-only
- Contrast below WCAG 2.2 for body text on its background
- A dialog that does not trap focus and does not restore it

Store in `frontend-labs/week-10-a11y-clinic/`.

## Pass criteria

- [ ] Every control works with Tab, Shift+Tab, Enter, Space.
- [ ] Form errors are associated with fields (text plus structure, not colour alone).
- [ ] Dialog focus is contained while open and restored on close (a few lines of script are allowed for the trap).
- [ ] Headings and landmarks are logical.
- [ ] An automated scan (axe browser extension, `@axe-core/playwright`, or equivalent) has no critical violations on the repaired page.
- [ ] A short NOTES file lists findings the scanner did not catch (focus restore, heading story, understandable error copy).

## Constraints

- No IssueOps copy-paste.
- No `tabindex` greater than 0.
- Do not "fix" contrast by turning the page into large black text on white only if the broken version used a brand colour: change the tokens so both text and brand remain.

## Out of scope

- A design system
- Screen-reader vendor training

## Next

Open [main-integration.md](main-integration.md).
