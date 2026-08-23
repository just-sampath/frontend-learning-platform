# Main project: today's slice

intended weekday: Thursday

Project: Product Explorer (phase 1 of 3)

## Add

1. In `src/domain/productQueries.js`, export:
   - `sortProducts(products, sortKey)`: at least `name`, `price`, `rating`. Always copy first. Never call `.sort` on the argument array.
   - `uniqueCategories(products)`: derive names from the data with a `Set`. Return an array. Do not maintain a second hand-typed category list.
2. **Missing-value policy:** when `sortKey` is `rating`, products with no `rating` go last. Write the policy in `README.md` (three lines is enough).
3. **Stable ids:** confirm each product `id` is a string you invented. After sorting, those ids still match the same names. Sorting must not rewrite ids.
4. Default unknown `sortKey` to a safe behaviour you document (`name` ascending, or a thrown error). Pick one and test it later on day 6.

## Done when

- [ ] Sorting by price does not change `products` order in `data/products.js`.
- [ ] Sorting by rating puts missing ratings last.
- [ ] `uniqueCategories` matches the categories that actually appear.
- [ ] README states the missing-rating policy.

## Do not

- Paginate yet (day 6).
- Debounce, URL, or `fetch`.
- Sort in `src/main.js` with a raw `.sort` on the imported array.

## Next

Questions Q048 to Q050, then [feedback.md](feedback.md).
