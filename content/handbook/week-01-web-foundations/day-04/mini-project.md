# Mini-project: SaaS Pricing Comparison

intended weekday: Thursday

Time box: 75 minutes. The hard stop is 100 minutes. Meet the pass criteria before styling beyond readability.

## Scenario

Create a pricing page for a small SaaS product with three plans that remain readable when descriptions differ in length.

Keep it in a separate `frontend-labs/` folder. This is a complete small product, not a code snippet and not part of the main project.

## Must work

- Build three semantic plan cards with name, price, audience, features, and action link
- Use Flexbox for the card row and internal card layout
- Keep action links aligned even when feature counts differ
- Use a shared spacing, colour, radius, and shadow token set
- Inspect and document one flex-grow, flex-shrink, or min-width decision

## Boundary cases to trigger

- One plan has twice as many features
- A price label is very long
- Viewport becomes narrower than the complete row

## Constraints

- No absolute positioning for primary layout
- No fixed card height that clips content
- No !important

## Suggested files

- `pricing-cards/index.html`
- `pricing-cards/styles.css`
- `pricing-cards/NOTES.md`

## Do not build

- Billing toggle
- Responsive breakpoint polish
- Checkout

## Pass criteria

- [ ] Every item under Must work is visible in one demonstration.
- [ ] Every listed boundary case was deliberately triggered.
- [ ] The console, terminal, typecheck, or tests show no unexplained failure.
- [ ] You can name the file that owns each piece of data, behaviour, and presentation.
- [ ] You can change one requirement without copying a replacement solution.

## Next

Open [main-integration.md](main-integration.md).
