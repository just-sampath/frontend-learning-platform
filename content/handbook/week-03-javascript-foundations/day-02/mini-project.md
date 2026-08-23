# Mini-project: Counter and tax factory

intended weekday: Tuesday

Time box: 60 to 75 minutes. Stop at pass criteria. Appearance can be plain.

## Scenario

A workshop page must prove that two independent counters do not share their hidden count, and that a tax function created with one rate keeps that rate after the factory has returned.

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
