# Day 7 feedback

intended weekday: Sunday

Attempt all five weekly questions before reading these final two answers. Saturday's feedback contains the first three.

## Model answers

**Q099: What signs indicate that a type assertion is hiding a design problem?**

Mental model: Assertions appear when the types and the values disagree. Common signs: `as Product[]` on `response.json()`, `as any` to call a function, `!` after `querySelector`, a comment that says "trust me", or a union you flatten because a boolean flag exploded.

Example: The planted `loadProducts` and today's `getCatalogue` both asserted a JSON body. Product Explorer's API module should have no such line after Thursday. If you still need `as` after a Zod `safeParse` success, you are asserting `result.data`: that is a narrower, honest case.

Failure / tradeoff: Deleting every assertion without adding a check does not make the application safe; it only makes `tsc` noisy. Replace the assertion with `unknown` plus a parse, or with a discriminant the compiler can follow.

**Q100: How would you type an API whose success and error bodies differ?**

Mental model: Do not type the JSON as `Product[] | ErrorShape` without a tag you can test. Prefer: check `response.ok` first; parse the success body with a success schema; parse the error body with an error schema; return a discriminated union (`{ ok: true; products: Product[] } | { ok: false; error: AppError }`). HTTP 500 HTML must not go through the product schema.

Example: Product Explorer maps non-OK responses to `{ status: "error", message }` and maps OK-but-invalid JSON to a format error. Today's practical module should not return `{ products: any[] }` for both a 200 catalogue and a 404 page.

Failure / tradeoff: A single `interface ApiResponse { products?: Product[]; error?: string }` allows both fields, neither field, and a spinner on top. Two schemas and a discriminant cost a few lines and match reality.

(Q096 to Q098 answers are in day-06 feedback.)

## Weekly retrospective

- What can I now build without a tutorial?
- Which concept can I explain with a project example and failure mode?
- Where did time exceed the plan?
- Was the cause knowledge, setup, debugging, scope, perfectionism, or fatigue?
- Which unfinished item blocks next week?
- What can move to Recovery or Optional?
- What is next week's first 20-minute action?
- Did I protect sleep and Sunday rest?

## Weekly score

- Learning gate, 0 to 10:
- Main-project gate, 0 to 10:
- Interview gate, 0 to 10:
- Debugging evidence, 0 to 10:
- Schedule sustainability, 0 to 10:

Use [recovery.md](../../00-orientation/recovery.md) if two weeks are Red or the same delay pattern appears three times.
