# Mini-project: Counter and tax factory

intended weekday: Tuesday

Time box: 60 to 75 minutes. Stop at pass criteria. Appearance can be plain.

## Scenario

A workshop page must prove that two independent counters do not share their hidden count, and that a tax function created with one rate keeps that rate after the factory has returned.

## Picture the finished result

Split the page into two small demonstrations. The first has Counter A and Counter B, each with its own value and increment button. The second has two tax examples showing the rate, input price, and gross result. A click in one panel must never alter the other panel's hidden value.

```text
┌ Counter A ─────┐  ┌ Counter B ─────┐
│ Count: 3       │  │ Count: 10      │
│ [Add one]      │  │ [Add one]      │
└────────────────┘  └────────────────┘

┌ Tax factory proof ──────────────────┐
│ Rate 20%  Price £10  Gross £12.00   │
│ Rate 5%   Price £10  Gross £10.50   │
└─────────────────────────────────────┘
```

Use the [Material card guidance](https://m3.material.io/components/cards) only to study how separate subjects can be grouped. The important evidence is independent closure state, not the card styling.

## Must work

- `makeCounter(start)` returns an object (or two functions) that can increment and read a count. The count is not a global.
- Two counters on the page. Clicking "A" does not change "B".
- `withTax(rate)` returns a function `price =>` gross amount. After `withTax` returns, calling the inner function still uses `rate`.
- Visible proof: show the closed-over rate on the page (for example "rate 0.2") next to a calculated gross.
- Two different rates (`withTax(0.2)` and `withTax(0.05)`) must not overwrite each other.

Store in `frontend-labs/week-03-counter-tax/`. Use `type="module"` if you split files.

## Pass criteria

- [ ] Two counters stay independent after several clicks.
- [ ] The count is not stored in a DOM `id` that the incrementer reads back as the source of truth (the closure holds the number; the page only displays it).
- [ ] `withTax(0.2)(10)` and `withTax(0.05)(10)` both work after the factories have returned.
- [ ] You wrote one sentence in a `NOTES.md`: which binding each inner function closed over.

## Constraints

- JavaScript you can explain. No libraries.
- No `fetch`.

## Out of scope

- Product Explorer
- Persistence
- CSS polish

## Next

Open [main-integration.md](main-integration.md).
