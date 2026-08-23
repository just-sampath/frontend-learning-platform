# Main project: today's slice

intended weekday: Wednesday

Project: Product Explorer (phase 2 of 3)

## Add

1. Copy the Week 3 fixture products into `data/fallback-products.json`. Confirm the served URL returns JSON.
2. Create `src/api/productsApi.js`. It fetches the file, checks `response.ok`, parses JSON, and validates the minimum shape: an array whose items have string `id` and `name`, plus numeric `price`. Return the array or throw a safe error. Zod waits for Week 5.
3. Create `src/ui/requestState.js` with visible loading, empty, and error painters. Error includes a Retry button. Empty and error must use different copy.
4. In `main.js`, paint loading, call the API, run the Week 3 query functions, then paint products. Retry calls the same load function. Keep the favourite Set and delegated listener from Day 2.
5. Create one malformed JSON fixture and one wrong-shape fixture for manual boundary checks.

## Done when

- [ ] Normal load renders cards from served JSON.
- [ ] A missing file produces error and Retry.
- [ ] Invalid JSON and a wrong-shape array produce error, not an empty list or crash.
- [ ] A valid empty array produces the empty state.
- [ ] `productsApi.js` contains no DOM writes.

## Do not

- Debounce or abort yet.
- Put `fetch` inside a card or renderer.
- Swallow failures with an empty catch.

## Next

Attempt Q065 to Q067 closed book, then open [feedback.md](feedback.md).
