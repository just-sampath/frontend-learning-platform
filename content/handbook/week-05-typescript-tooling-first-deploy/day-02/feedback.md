# Day 2 feedback

intended weekday: Tuesday

Attempt questions closed book first.

## Model answers

**Q084: What problem do generics solve?**

Mental model: A generic keeps a relationship between input and output. The function works for many types without falling back to `any` and without copying the same function for `Product` and `Employee`.

Example: `first<T>(items: T[])` on a `Product[]` is `Product | undefined`. A directory `pick` helper that returns `T[K]` still knows you picked a `string` name, not a mystery value.

Failure / tradeoff: If you only ever have `Product[]`, a `Product`-specific function is enough. A generic you do not understand is a new way to hide `any`.

**Q085: How does `keyof` make property access safer?**

Mental model: `keyof T` is the union of T's keys. Combined with `K extends keyof T`, `obj[key]` is a known property. A misspelt key fails at compile time.

Example: Sorting Product Explorer by `ProductSortField` or `keyof Pick<Product, "name" | "price" | "rating">` rejects `"naem"`. The directory table rejected `"salary"` if that key was not on the row.

Failure / tradeoff: `keyof T` includes every key, including ones you must not sort by (`id` as a random string, or a nested object). You often want a smaller union, not the full `keyof`.

**Q086: When can a generic abstraction make code worse?**

Mental model: A generic is worse when the domain set is small, the constraints are long, and a named union would read in one line. Abstraction that saves two copies and costs everyone a decode is a net loss.

Example: Product Explorer sortable fields are a handful of names. `type ProductSortField = "name" | "price" | "rating"` beats a reusable `sortBy<T, K extends keyof T & string>` used once.

Failure / tradeoff: Duplicating comparators can drift (price and rating handle `null` differently by accident). Duplicate until the third copy, then extract a helper that still mentions the missing-value policy.

## Retro

- Built:
- Built without help:
- Still unclear:
- Bug / incident:
- Tomorrow's first ten minutes: open day-03 `learn.md` (discriminated unions)

## If you missed this day

Resume with this day folder. Do not skip ahead.
