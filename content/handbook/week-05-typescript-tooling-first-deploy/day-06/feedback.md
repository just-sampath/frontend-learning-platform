# Day 6 feedback

intended weekday: Saturday

Attempt the questions before reading the answers.

## Model answers

**Q096: Model a request that can be idle, loading, successful, or failed.**

Mental model: One discriminated union, one discriminant. Idle has no data. Loading has no data. Success holds the products. Error holds a message or category. Those are four variants, not four booleans.

Example: Product Explorer `RequestState` after Wednesday, filled by `productsApi` after Zod parse on Thursday. Success is the only variant a list renderer reads.

Failure / tradeoff: `data: Product[] | null` plus `isLoading` plus `error: string | null` still allows loading-with-data-with-error. A union makes that unsayable. If you need "success but stale", add a variant or a field on success: do not resurrect a boolean pile.

**Q097: Explain compile-time safety versus runtime validation.**

Mental model: Compile-time safety is the compiler refusing code that breaks your types (misspelt sort field, `greet(null)`, a switch that forgot `"error"`). Runtime validation is code that still exists after type erasure, checking live values (Zod on `fetch` JSON). The compiler never sees the server body.

Example: `ProductSortField` catches `"naem"` while you type. `productSchema.safeParse` catches a price sent as `"9.99"`. The fixture pack showed both: queries on parsed data, schema failure on `malformed.json`.

Failure / tradeoff: Compile-time only, and a lying assertion, ships crashes. Runtime only, with `any` everywhere, gives you checks and no editor help. Product Explorer needs both.

**Q098: Compare an interface, a union, and a generic using Product Explorer.**

Mental model: An interface (or a `type` object) names a shape (`Product`). A union names a closed set of cases (`RequestState`, `ProductSortField`). A generic keeps a relationship across callers (`first<T>`, or a sort helper) without collapsing to `any`.

Example: `Product` is a shape. `RequestState` is a union of idle/loading/success/error. A `pick<T, K extends keyof T>` helper is a generic; Product Explorer may still prefer `ProductSortField` if that is clearer.

Failure / tradeoff: Making `Product` a union of unrelated shapes hides the catalogue. Making `RequestState` an interface with optional `data` and `message` brings impossible states back. A generic table engine for one page is noise.

## Milestone record

- Demonstrated journey:
- Requirement that took longest:
- Defect reproduced:
- Evidence used:
- Root cause:
- Regression check:
- Scope deliberately left out:
- Focused time:
