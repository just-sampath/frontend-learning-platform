# Day 2 feedback

intended weekday: Tuesday

Attempt questions closed book first.

## Model answers

**Q044: What is a closure, and where did you use one this week?**

Mental model: A closure is a function that still has access to bindings from the scope where it was created, even after that outer function has returned. It keeps the binding, not a one-off photocopy that can never change.

Example: `makeCounter` in the counter-tax mini-project. Each counter's increment function closes over its own `count`. `withTax(rate)` closes over `rate` and returns a function that still uses it.

Failure / tradeoff: Two callers sharing one closed-over object will see each other's writes. A later-week loop that creates listeners can close over the *same* `let` if you are careless, or over a `var` that does not have per-iteration bindings. Prefer a new binding per factory call.

**Q047: Compare `map`, `filter`, and `reduce`.**

Mental model: All three walk a list and take a function. `map` returns a new array of the same length (one output per item). `filter` returns a new array of items that passed a test. `reduce` returns one accumulated value.

Example: `searchProducts` is a `filter` on names. A list of prices would be a `map` of `product => product.price`. A total price is a `reduce` that adds.

Failure / tradeoff: `reduce` can do anything, including fake `map` and `filter`. Readers then have to decode it. Use `map`/`filter` when that is the intent. None of the three copies nested objects; they reuse the same item references unless you return new objects.

**Q054: Why are pure functions useful?**

Mental model: A pure function's result depends on its inputs. It does not mutate those inputs or reach out to changing globals. You can call it in a test without a page. You can call it twice and trust the same output.

Example: `searchProducts(products, "lamp")` in `src/domain/productQueries.js` should return the same matches every time and leave `products` frozen.

Failure / tradeoff: I/O cannot be pure (`console.log`, DOM, network). Keep that at the edge (`src/main.js`). Pretending a function is pure while it sorts the input array in place is the bug that will fail Friday's fixture.

## Retro

- Built:
- Built without help:
- Still unclear:
- Bug / incident:
- Tomorrow's first ten minutes: open day-03 `learn.md` (what `this` is)

## If you missed this day

Resume with this day folder. Do not skip ahead.
