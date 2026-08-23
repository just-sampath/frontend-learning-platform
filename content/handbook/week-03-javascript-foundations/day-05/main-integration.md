# Main project: today's slice

intended weekday: Friday

Project: Product Explorer (phase 1 of 3)

## Add

1. Expand `src/data/products.js` to at least 18 products. Every product needs `id`, `name`, `category`, `price`, `stock`, and `description`. At least two omit the optional `rating`.
2. In `index.html`, add labelled search, category, and sort controls, a result summary, a Clear filters button, and a product-list container. Add `<script type="module" src="./src/main.js"></script>`.
3. In `src/ui/renderProducts.js`, export a renderer that creates product cards with DOM methods and `textContent`. It also owns the zero-results message.
4. In `src/main.js`, keep one in-memory `filterState`. On each stable control event, run search, category filter, and sort in a documented order, then call the renderer. Clear filters resets both controls and state.
5. In `src/styles/app.css`, add a readable responsive card grid. Reuse the layout and focus rules learned in Weeks 1 and 2.
6. Copy [sort-without-copy.js](../../fixtures/sort-without-copy.js) into `frontend-labs/`, repair the copy, and confirm Product Explorer already copies before sorting.

## Done when

- [ ] At least 18 products render from the data module without repeated product HTML.
- [ ] Mixed-case search, category, and sort work together.
- [ ] Result count and zero-results state are derived from the same final list.
- [ ] Clear filters resets the controls and visible results.
- [ ] Product names and descriptions are inserted as text, not HTML.
- [ ] The planted sort defect is repaired without changing the supplied fixture.

## Do not

- Call `fetch`, read the URL, persist favourites, or add pagination.
- Put filter or sort rules in the renderer.
- Add React or TypeScript.

## Next

Questions Q051 to Q053, planted bug notes, then [feedback.md](feedback.md).
