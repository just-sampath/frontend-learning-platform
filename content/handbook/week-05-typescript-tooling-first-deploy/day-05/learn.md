# Day 5: Strict null, assertions, and converting JavaScript

intended weekday: Friday

## Time

60 to 75 minutes. Stop when the timer ends.

## The idea

`strict: true` includes **strict null checks**. `null` and `undefined` are not assignable to `string`. `product.rating.toFixed(1)` is an error if `rating` is `number | undefined`. That error is the compiler catching a crash you would otherwise meet on a product with no rating.

A **type assertion** (`value as Product[]`, or `value as any`) tells the compiler to trust you. At runtime it does **nothing**. It is erased with the rest of the types. If you asserted a lie, the lie ships.

`!` (non-null assertion) is the same family: "this is not null." Also erased. Also a lie if you were wrong.

Convert JavaScript to TypeScript **one boundary at a time**: domain types, then queries, then API, then UI. Run the app after each group. Do not rename twenty files and then face a wall of errors with no working checkpoint.

`never` still matters: it is the type of values that cannot happen. You saw it in Wednesday's exhaustive switch. You will also see it when a function always throws.

This handbook keeps `strict` explicit even though TypeScript 7 defaults it to true. Explicit project policy is easier to review than an assumed default. Follow [project.md](../project.md). Do not turn `strict` off to finish the conversion.

Also do the planted review: [as-product-array.ts](../../fixtures/as-product-array.ts). Write comments as if a colleague opened that pull request. Put the comments in today's feedback retro / planted review notes. Do not copy that pattern into Product Explorer.

## Wrong model

"`as Product[]` is how you type `fetch`."

That is how you silence `fetch`. Validation is how you type `fetch`.

## Tasks

1. Read: [Everyday Types: null and undefined](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#null-and-undefined) (10 min).
2. Read: [Announcing TypeScript 7.0](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/) (10 min). Focus on installation, the new defaults, `rootDir`, `types`, and the lack of a compiler API in 7.0. Skip the performance tables.
3. Experiment (20 min) in `frontend-labs/week-05-scratch/`:
   - `function greet(name: string) { return name.toUpperCase(); }` and `const maybe: string | null = null; greet(maybe);`. Confirm `npx tsc --noEmit` rejects it. Handle `null` with an explicit branch.
   - Assert `null as unknown as string` and pass it to `greet`. Type-check now succeeds. Emit (same `outDir` trick as Thursday) and run the `.js` with `node`. It throws. Write "assertion did nothing at runtime" in your notes.
   - Write `function fail(message: string): never { throw new Error(message); }`. Hover `fail`. Use it in a switch `default`.
4. Planted review (15 min): open [as-product-array.ts](../../fixtures/as-product-array.ts). List every reason this is unsafe. Do not "fix" the fixture file.

## Know for sure

- Strict mode and strict null checks
- What an assertion does at runtime (nothing)
- `never`
- Convert one boundary at a time
- `noImplicitAny`

## Interview questions (attempt before feedback.md)

- **Q093:** What does a type assertion do at runtime?
- **Q094:** Why is strict null checking valuable?
- **Q095:** How would you convert a JavaScript application to TypeScript safely?

Also write review comments for `handbook/fixtures/as-product-array.ts` (paste them into [feedback.md](feedback.md) after you attempt the questions).

## Next

Open [mini-project.md](mini-project.md).
