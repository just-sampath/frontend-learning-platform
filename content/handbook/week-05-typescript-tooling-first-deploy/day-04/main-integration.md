# Main project: today's slice

intended weekday: Thursday

Project: Product Explorer (phase 3 of 3)

## Add

1. Add `src/domain/productSchema.ts`. Define a Zod 4 schema for one product and for an array of products. Import with `import { z } from "zod"`.
2. Align `Product` with the schema (`z.infer<typeof productSchema>` re-exported, or a schema that matches `productTypes.ts` field for field).
3. Parse inside `productsApi` (or the module that currently calls `response.json()`). The value you pass to Zod starts as `unknown`.
4. Map schema failure to the error variant of `RequestState`. Do not throw past `main` with a raw Zod blob.
5. Add `public/data/malformed-products.json` (wrong types or missing `id` is enough). Keep a valid fixture as well (`public/data/fallback-products.json` or equivalent).

## Done when

- [ ] Valid catalogue data still renders.
- [ ] Malformed data reaches a recoverable error view, not a blank crash.
- [ ] `as Product[]` is gone from the API module.
- [ ] Network errors and schema failures are distinguishable (message or error category).

## Do not

- Parse in a renderer.
- Log Zod's full issue list as the only user-visible text.
- Fetch a second remote API.

## Next

Attempt Q090 to Q092 closed book, then open [feedback.md](feedback.md).
