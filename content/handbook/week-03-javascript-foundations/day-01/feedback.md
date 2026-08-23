# Day 1 feedback

intended weekday: Monday

Attempt questions closed book first.

## Model answers

**Q041: What is the difference between primitive and reference values?**

Mental model: A primitive lives in the variable box (`string`, `number`, `boolean`, `null`, `undefined`, `symbol`, `bigint`). An object lives elsewhere; the box holds an arrow to it. Copying a primitive copies the value. Copying an object copies the arrow.

Example: Two variables pointing at the same frozen product in `data/products.js` still share one object. A number `price` copied into `copy` is independent.

Failure / tradeoff: `{ ...product }` copies one level. A nested object inside would still be shared. Freezing the product catches field assignment; it does not copy.

**Q042: What is the difference between `===` and `==`?**

Mental model: `===` compares type and value with no conversion. `==` coerces first, then compares. Objects compare by identity (same arrow), not by matching fields.

Example: `"" == 0` is `true`; `"" === 0` is `false`. Two products with the same `name` are not `===` unless they are the same object.

Failure / tradeoff: `==` looks shorter and hides bugs (`0 == false`). `===` still has a hole: `NaN === NaN` is `false`. Prefer `===` and Number.isNaN when you need to detect `NaN`.

**Q043: How do `null` and `undefined` differ?**

Mental model: `undefined` is the language's "not set": missing argument, missing property, unassigned `let`. `null` is a value you assign to mean "empty on purpose".

Example: A product with no `rating` field reads `product.rating === undefined`. You would set `selectedProduct = null` when nothing is selected (week 4 detail). Do not store `undefined` in the fixture on purpose; omit the field.

Failure / tradeoff: `null == undefined` is `true`, so a loose check cannot tell them apart. `null === undefined` is `false`. Mixing both in one field makes every `if` harder.

## Retro

- Built:
- Built without help:
- Still unclear:
- Bug / incident:
- Tomorrow's first ten minutes: open day-02 `learn.md` and write one function in scratch.js

## If you missed this day

Resume with this day folder. Do not skip ahead.
