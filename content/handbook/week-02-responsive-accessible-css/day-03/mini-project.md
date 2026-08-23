# Mini-project: Accessible Checkout Details

intended weekday: Wednesday

Time box: 75 minutes. The hard stop is 100 minutes. Meet the pass criteria before styling beyond readability.

## Scenario

Create a responsive checkout-details page for shipping and delivery choices, without payment processing.

Keep it in a separate `frontend-labs/` folder. This is a complete small product, not a code snippet and not part of the main project.

## Must work

- Collect recipient, address, city, postal code, phone, and delivery option
- Use autocomplete attributes where appropriate
- Lay out fields in one column first and a sensible wider grid later
- Keep errors, help text, and action buttons attached to their fields at every width
- Include an order summary that moves without changing reading order

## Boundary cases to trigger

- Long address
- Postal-code rule fails
- Summary total has many digits
- 320 px viewport

## Constraints

- No card-number collection
- No CSS visual reordering that harms focus order
- No JavaScript

## Suggested files

- `checkout-details/index.html`
- `checkout-details/styles.css`
- `checkout-details/QA.md`

## Do not build

- Payment
- Address lookup
- Submission

## Pass criteria

- [ ] Every item under Must work is visible in one demonstration.
- [ ] Every listed boundary case was deliberately triggered.
- [ ] The console, terminal, typecheck, or tests show no unexplained failure.
- [ ] You can name the file that owns each piece of data, behaviour, and presentation.
- [ ] You can change one requirement without copying a replacement solution.

## Next

Open [main-integration.md](main-integration.md).
