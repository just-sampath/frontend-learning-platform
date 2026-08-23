# Mini-project: Shopping basket rules

intended weekday: Monday

Time box: 60 to 75 minutes. Stop at pass criteria. Appearance can be plain.

## Scenario

A neighbourhood shop needs basket maths it can trust. The UI can be a `pre` block of JSON. The rules cannot be hidden inside a click handler.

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
