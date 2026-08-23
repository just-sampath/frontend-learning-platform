# Mini-project: Market Basket

intended weekday: Tuesday

Time box: 60 to 75 minutes. Stop at pass criteria. Appearance can be plain.

## Scenario

A stall holder adds fruit to a basket. Three products, quantities, a total, and a button that adds five of whichever row is focused or selected.

## Picture the finished result

Show three product rows and a basket summary. Each row has the fruit name, unit price, quantity, and controls for remove one, add one, and add five. The selected or focused row can be identified with text as well as focus styling. Line totals sit near their rows and the grand total sits at the bottom.

```text
┌ Market basket ─────────────────────────────────┐
│ Apples   ₹30 each   [−] 2 [+] [+5]    ₹60     │
│ Bananas  ₹12 each   [−] 5 [+] [+5]    ₹60     │
│ Oranges  ₹25 each   [−] 0 [+] [+5]     ₹0     │
│                                                │
│ Selected row: Bananas                          │
│ Total: ₹120                                    │
└────────────────────────────────────────────────┘
```

Use the [GOV.UK table guidance](https://design-system.service.gov.uk/components/table/) to study alignment of labels and numeric values. The React state update rules remain the focus, so a list layout is also acceptable.

## Must work

- Three products with id, name, and unit price, held in a const array
- Basket state: product id → quantity (or an array of lines). Your choice, as long as you do not mutate product objects
- Add one, remove one, add five
- Add-five uses the **functional** form of the state setter so five clicks-worth of updates land even if they are queued together
- Quantity cannot go below zero
- Line totals and the grand total are calculated during render, not stored

Store it in `frontend-labs/week-06-market-basket/`. Pins: Vite 8, React 19.2, TypeScript 7.0.

## Pass criteria

- [ ] Add-five increases the chosen product by five, not by one.
- [ ] Functional updates are used whenever the next quantity depends on the previous quantity.
- [ ] Product objects are not mutated.
- [ ] Totals are derived.
- [ ] Negative quantities are impossible.
- [ ] You can predict the `quantity` value logged at the start of an add-five handler (the snapshot).

## Constraints

- Vite 8, React 19.2, TypeScript 7.0.
- No reducer yet unless you already know it; `useState` is the point.
- No backend.

## Out of scope

- Checkout, stock levels, persistence

## Next

Open [main-integration.md](main-integration.md).
