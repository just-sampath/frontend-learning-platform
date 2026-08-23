# Mini-project: Till tax calculator

intended weekday: Monday

Time box: 60 to 75 minutes. Stop at pass criteria. Appearance can be plain.

## Scenario

A shop assistant types a net amount and a tax rate. The till must show tax and gross. The original ticket object must stay untouched so a reprint still shows what was typed.

## Picture the finished result

Use a tiny till screen with two inputs and one Calculate button. The result area shows net, tax, and gross as labelled values. Under it, add a proof panel that prints the input object before the function call, the returned object, and the original input after the call. The two original-input blocks should match exactly.

```text
┌ Till tax calculator ───────────────┐
│ Net amount [20.00]  Tax rate [20] │
│ [Calculate]                       │
│                                   │
│ Net £20.00   Tax £4.00   Gross £24.00
│                                   │
│ Before  { net: 20, taxRate: 0.2 } │
│ Result  { net: 20, tax: 4, gross: 24 }
│ After   { net: 20, taxRate: 0.2 } │
└───────────────────────────────────┘
```

Study the key and value rhythm in the [GOV.UK summary list](https://design-system.service.gov.uk/components/summary-list/). Plain `pre` output is also acceptable. The visual proof of immutability matters more than styling.

## Must work

- One function that accepts an input object such as `{ net: 20, taxRate: 0.2 }`
- Returns a **new** object that includes `net`, `tax`, and `gross`
- Does not assign to the input object's fields
- A small page or Node script that prints:
  - the input object **before** the call
  - the returned object
  - the input object **after** the call
- Those two "input" printouts must match
- Invalid numbers (`net` missing, `taxRate` not a number, negative net) produce a visible failure message, not a silent `NaN`

Store it in `frontend-labs/week-03-price-tax/`.

## Pass criteria

- [ ] After a successful call, the input object's `net` and `taxRate` are unchanged.
- [ ] A second call with the same input returns the same `tax` and `gross`.
- [ ] You can show a case that would have failed if the function did `input.gross = ...`.
- [ ] Failure input is named on the page or in the log (not only a thrown error you never print).

## Constraints

- JavaScript only (a tiny HTML page is allowed if you want to click a button).
- No libraries.
- No `fetch`.

## Out of scope

- Real currency rounding rules beyond two decimal places if you choose to round
- A product catalogue
- Saving tickets

## Next

Open [main-integration.md](main-integration.md).
