# Day 4 feedback

intended weekday: Thursday

Attempt questions closed book first.

## Model answers

**Q090: Why cannot a TypeScript interface validate a network response at runtime?**

Mental model: Types are erased. The compiler uses them, then writes JavaScript that does not contain `interface Product`. The browser runs that JavaScript. A network body is a string that `JSON.parse` turns into unknown values. No leftover type is there to inspect it.

Example: Compiling `erase.ts` showed no `Product` in the `.js` output. `as Product[]` on `response.json()` in a fake load still returned `{ id: 1 }` with no `price`.

Failure / tradeoff: Annotating `fetch` as `Promise<Product[]>` makes the rest of the app look safe and moves the crash into a card renderer. That is a later, worse failure.

**Q091: Where should network-response validation occur?**

Mental model: At the trust boundary, in the API module, before domain queries and before the DOM. `productsApi` fetches, checks `response.ok`, reads JSON as `unknown`, and parses with the schema. Query functions then receive `Product[]`.

Example: Product Explorer `productSchema.ts` used from `productsApi.ts`. The currency board parsed fixtures before it painted rates.

Failure / tradeoff: Parsing in every renderer duplicates rules and lets one screen skip the check. Parsing too early in a shared cache without an error path can fail the whole app for one bad field.

**Q092: How should an application present malformed server data?**

Mental model: The user needs a recoverable error: something went wrong with the catalogue data, try again later. The developer needs diagnostic detail (which field failed). Those are different messages. Use the error variant of `RequestState`, not a spinner and not a blank list that looks empty.

Example: Product Explorer's error view after a Zod failure, versus a calm "rates unavailable" on the currency board while `console` shows the Zod issues.

Failure / tradeoff: Dumping `error.issues` onto a merchandiser is noisy and can leak field names they do not need. Swallowing the failure and showing `[]` looks like a shop with no products.

## Retro

- Built:
- Built without help:
- Still unclear:
- Bug / incident:
- Tomorrow's first ten minutes: open day-05 `learn.md` (strict null and assertions)

## If you missed this day

Resume with this day folder. Do not skip ahead.
