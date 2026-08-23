# Mini-project: Accessible Checkout Details

intended weekday: Wednesday

Time box: 75 minutes. The hard stop is 100 minutes. Meet the pass criteria before styling beyond readability.

## Scenario

Create a responsive checkout-details page for shipping and delivery choices, without payment processing.

Keep it in a separate `frontend-labs/` folder. This is a complete small product, not a code snippet and not part of the main project.

## Picture the finished result

The form reads in checkout order: recipient, address, delivery, then order summary. On a narrow screen, every field and the summary are one column. On a wider screen, related short fields may share a row and the summary may sit to the side, but the HTML reading order still puts it after the form details. Errors appear at the top and beside the field that needs attention.

```text
┌ Checkout details ─────────────┬───────────────┐
│ There is a problem            │ Order summary │
│ • Enter a postal code         │ Desk lamp     │
│                               │ £28.00         │
│ Recipient [                ]  │ Delivery £4.00 │
│ Address   [                ]  │ Total £32.00   │
│ City [          ] Post [   ]  └───────────────┘
│ Delivery ( ) Standard ( ) Next day            │
│ [Continue]                                      │
└─────────────────────────────────────────────────┘
```

Study the placement rules in the [GOV.UK error summary guidance](https://design-system.service.gov.uk/components/error-summary/). Apply the relationship between summary, link, and field error without copying its visual branding.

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
