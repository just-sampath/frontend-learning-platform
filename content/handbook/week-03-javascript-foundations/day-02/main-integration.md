# Main project: today's slice

intended weekday: Tuesday

Project: Product Explorer (phase 1 of 3)

## Add

1. In `src/domain/productQueries.js`, export pure functions:
   - `searchProducts(products, query)`: case-insensitive match on `name`. Trim the query. An empty query returns a **new** array of all items (same product objects, new array).
   - `filterByCategory(products, category)`: keep that category. A sentinel such as `"all"` (document it) returns a new array of all items. Unknown category returns `[]`.
2. Neither function may push, splice, sort, or assign fields on the arguments.
3. From a Node session or a tiny temporary log in `src/main.js`, call both functions against `data/products.js` and confirm the frozen fixtures still throw if you assign a field.
4. Do not render a list yet unless a `console.log` of names helps you. The page can stay a heading.

## Done when

- [ ] Search for a known fragment returns only matching names.
- [ ] Search is case-insensitive.
- [ ] Filter for one category returns only that category.
- [ ] `products` length and field values are unchanged after the calls.

## Do not

- Sort (day 4).
- Paginate (day 6).
- Read the URL or `fetch`.
- Put query logic in `index.html`.

## Next

Questions Q044, Q047, Q054, then [feedback.md](feedback.md).
