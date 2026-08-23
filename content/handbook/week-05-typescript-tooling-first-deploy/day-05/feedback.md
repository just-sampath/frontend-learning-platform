# Day 5 feedback

intended weekday: Friday

Attempt questions closed book first.

## Model answers

**Q093: What does a type assertion do at runtime?**

Mental model: Nothing. `as Product[]` is a message to the compiler: "treat this value as that type." Type erasure removes it. The emitted JavaScript is the same as not writing the assertion, except the compiler no longer warns.

Example: The planted `loadProducts` returns `data as Product[]`. After `tsc`, that line is `return data`. The ticket-rescue starter's `raw as Ticket[]` was the same lie.

Failure / tradeoff: Assertions are occasionally honest at a boundary you have **already** checked (`parse` succeeded, then you pass `result.data`). Using them instead of a check hides malformed JSON until a renderer reads `price.toFixed`.

**Q094: Why is strict null checking valuable?**

Mental model: `null` and `undefined` are values that exist at runtime. Strict null checking puts them in the type (`string | null`) so you must branch before calling string methods. Turning it off makes `string` include values that will throw.

Example: Product `rating?: number` cannot call `toFixed` until you handle `undefined`. Ticket `assignee` was `null` on `t3`; `assignee.name` threw until the rescue.

Failure / tradeoff: You write more branches. The alternative is a crash on the first product without a rating. `!` and `as string` undo the benefit.

**Q095: How would you convert a JavaScript application to TypeScript safely?**

Mental model: One boundary at a time, with a working app between steps. Types for the domain, then pure functions, then the trust boundary (unknown + parse), then UI. Keep `strict` on. Do not rename every file first.

Example: Product Explorer this week: `productTypes` → queries → `RequestState` → Zod in `productsApi` → remaining UI → delete leftover `.js`. The ticket list rescue was the same idea on a smaller module.

Failure / tradeoff: A big-bang rename produces a hundred errors with no checkpoint. Turning `strict` off to "get it compiling" trains you to ship `any`. AllowJS for a few days is acceptable; leaving `allowJs` and `any` in the milestone is not.

## Planted review / incident notes

Your comments on `handbook/fixtures/as-product-array.ts` should have named:

- `as Product[]` is erased; it does not check the JSON.
- `response.json()` is not a `Product[]` until something parses it.
- The return type `Promise<Product[]>` advertises a guarantee nobody checked.
- There is no `response.ok` test, so an HTML error page can be "successfully" asserted.
- Malformed fields (`price` as a string, a wrapper object `{ items: [...] }`) will crash later, not here.
- The fix is: unknown JSON → Zod (or equivalent) → `Product[]`, and map failure to an error state.
- Do not copy this pattern into Product Explorer. The fixture file itself says so.

Write the comments as if the author is a colleague, not an enemy.

## Retro

- Built:
- Built without help:
- Still unclear:
- Bug / incident:
- Tomorrow's first ten minutes: confirm Saturday acceptance in day-06 `main-integration.md`

## If you missed this day

Resume with this day folder. Do not skip ahead.
