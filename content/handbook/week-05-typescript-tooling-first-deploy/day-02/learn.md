# Day 2: Generics, keyof, and when to stop

intended weekday: Tuesday

## Time

60 to 75 minutes. Stop when the timer ends.

## The idea

A **generic** is a type parameter: a placeholder for "whatever this caller passes in." The usual example is an identity or a list helper. `function first<T>(items: T[]): T | undefined` keeps the item type. `first([1, 2])` is `number | undefined`, not `unknown`.

The compiler often **infers** `T` from the argument. You write `<T>` on the function. The caller does not have to write `<number>`.

`keyof T` is the union of T's property names. For `{ name: string; price: number }`, `keyof` is `"name" | "price"`. That stops `sort("naem")` from compiling.

A **constraint** (`K extends keyof T`) limits the placeholder. `K` may only be a key of `T`. Without the constraint, `obj[key]` is unsafe.

Generics are a tool for keeping a relationship. They are not a seniority badge. If Product Explorer only sorts by `"name" | "price" | "rating"`, a six-line `ProductSortField` union is clearer than a twenty-line helper with two type parameters. Duplicate three comparators if the generic is harder to read than the duplication.

Continue in `frontend-labs/week-05-scratch/` with TypeScript 7.0 and `strict` true.

## Wrong model

"A generic helper is always better than a product-specific union."

If the set of keys is small and domain-specific, name the union.

## Tasks

1. Read: [TypeScript Handbook: Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html) (20 min). Read the Hello World, inference, and constraints sections. Skip classes if you are short on time.
2. Read: [TypeScript Handbook: Keyof Type Operator](https://www.typescriptlang.org/docs/handbook/2/keyof-types.html) (10 min).
3. Experiment (20 min):
   - Write `function first<T>(items: T[]): T | undefined`. Call it with a number array and a string array. Hover the results. Confirm they are not `any`.
   - Write `function pick<T, K extends keyof T>(obj: T, key: K): T[K]`. Pick `"price"` from a product-shaped object. Try `pick(product, "cost")` and read the error.
   - Write a second sort API that only accepts `type SortField = "name" | "price"`. Compare it with a fully generic `sortBy<T, K extends keyof T>`. In one sentence, note which you would rather debug in Product Explorer.
4. Write without looking: what a type parameter preserves; what `keyof` produces; one case where a generic is worse.

## Know for sure

- Generic purpose
- Type parameter
- Inference
- Constraint (`extends`)
- `keyof`

## Interview questions (attempt before feedback.md)

- **Q084:** What problem do generics solve?
- **Q085:** How does `keyof` make property access safer?
- **Q086:** When can a generic abstraction make code worse?

## Next

Open [mini-project.md](mini-project.md) in this folder.
