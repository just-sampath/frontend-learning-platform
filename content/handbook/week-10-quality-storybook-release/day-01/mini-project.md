# Mini-project: Shopping basket rules

intended weekday: Monday

Time box: 60 to 75 minutes. Stop at pass criteria. Appearance can be plain.

## Scenario

A neighbourhood shop needs basket maths it can trust. The UI can be a `pre` block of JSON. The rules cannot be hidden inside a click handler.

## Picture the finished result

The product can be a plain evidence page. A small command area adds an item, changes quantity, removes it, and applies a coupon. Under it, print the calculated basket as readable JSON or labelled rows. Beside each attempted rule, show accepted or rejected. The test output is part of the finished result.

```text
┌ Shopping basket rules ────────────────────────┐
│ Item [Tea] Price pence [240] Qty [2] [Add]   │
│ Coupon [SAVE10] [Apply]                       │
│                                               │
│ Subtotal 480                                  │
│ Discount 48                                   │
│ Total 432                                     │
│                                               │
│ Rejected: quantity must be a positive integer │
└───────────────────────────────────────────────┘
Tests: 12 passed
```

Use the key and value order in the [GOV.UK summary list](https://design-system.service.gov.uk/components/summary-list/) if you render labelled totals. The pure rules and their tests are the primary deliverable.

## Must work

- Add an item (id, name, unit price in pence, quantity)
- Change quantity
- Remove an item
- Apply one coupon: `SAVE10` takes 10% off the subtotal, unknown codes rejected
- Reject quantity `0`, negative, and non-integers
- Calculate subtotal and total
- Empty basket total is `0`

Store in `frontend-labs/week-10-basket-rules/`. Vitest **4.1.x**. TypeScript **7.0**.

## Pass criteria

- [ ] Rules live in pure functions. Tests import those functions, not a React tree.
- [ ] Tests are named after behaviour.
- [ ] Empty basket and invalid quantity are covered.
- [ ] Unknown coupon is covered.
- [ ] Tests do not read private fields or mock the functions under test.
- [ ] You introduce one defect (for example allowing quantity `0`) and a test fails, then you revert.

## Constraints

- No network.
- No component library.
- No snapshot of a whole object you do not understand.

## Out of scope

- Payments
- Persistence
- A designed shopfront

## Next

Open [main-integration.md](main-integration.md).
