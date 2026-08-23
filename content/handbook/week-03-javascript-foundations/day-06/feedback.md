# Day 6 feedback

intended weekday: Saturday

Attempt the questions before reading the answers.

## Model answers

**Q056: Walk through a search from a function call to a returned list (no DOM).**

Mental model: The caller passes the catalogue array and a query string. The function does not touch the DOM. It trims and lower-cases the query, `filter`s products whose names contain that text, and returns a **new** array. The product objects inside may still be the fixture objects; their fields are not assigned.

Example: `searchProducts(products, "lamp")` in `src/domain/productQueries.js`. `src/main.js` later renders whatever came back. The walk-through for the interview stops at the returned array.

Failure / tradeoff: Filtering into a new array still shares object references. A renderer that does `product.price = 0` corrupts the fixture. Freeze plus tests catch that. Searching by mutating a `visible` flag on each product would make every caller share hidden state.

**Q057: Explain the event loop using a timer and a promise.**

Mental model: Synchronous code runs on the call stack. `Promise.resolve().then(fn)` queues a microtask. `setTimeout(fn, 0)` queues a task. When the stack is empty, all microtasks run, then one task.

Example: The Friday mini-project: inside a click, `click-end` logged before `promise-then`, which logged before `timeout-0`. `fakeFetch` resolved on a timer, so its `then` ran after that timeout task, as a microtask of that task.

Failure / tradeoff: "Async" is not a second thread here. A long synchronous loop still blocks clicks and timers.

**Q058: What happens if you mutate a fixture object that other tests also use?**

Mental model: Tests import the same module. Frozen or not, it is one catalogue in memory. Changing `products[0].price` in test A makes test B depend on run order. Failures become "sometimes".

Example: `byPriceAscending` in the planted `sort-without-copy.js` reordered the shared `products` export. A later test that expected Lamp, Chair, Desk would see Chair, Desk, Lamp.

Failure / tradeoff: Copying inside every test is defensive and noisy. Better: freeze production fixtures, copy inside sort/filter helpers, and assert original ids after each query test.

## Milestone record

- Demonstrated journey:
- Requirement that took longest:
- Defect reproduced:
- Evidence used:
- Root cause:
- Regression check:
- Scope deliberately left out:
- Focused time:
