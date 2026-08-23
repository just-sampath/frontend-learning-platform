# Mini-project: Till tax calculator

intended weekday: Monday

Time box: 60 to 75 minutes. Stop at pass criteria. Appearance can be plain.

## Scenario

A shop assistant types a net amount and a tax rate. The till must show tax and gross. The original ticket object must stay untouched so a reprint still shows what was typed.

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
