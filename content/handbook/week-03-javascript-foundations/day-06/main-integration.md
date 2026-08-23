# Main project: weekly milestone

intended weekday: Saturday

## Goal

Complete Product Explorer Milestone 1 with a clean synchronous event-to-state-to-render flow.

## Build order

1. Re-read PE-01 through PE-06 and verify the 18-record dataset in `src/data/products.js`.
2. Finish pure query functions in `src/domain/productQueries.js`. Add Node tests for mixed-case search, unknown category, non-mutating sort, missing rating, and zero results.
3. Finish `src/ui/renderProducts.js`. It receives data and a container; it does not read controls or own filter state.
4. Finish the labelled controls and status regions in `index.html`.
5. Keep `filterState`, event listeners, the query pipeline, and render calls in `src/main.js`.
6. Finish responsive CSS, keyboard checks, long-content checks, and the README.
7. Demonstrate search plus category plus sort, zero results, Clear filters, and the planted mutation repair.

## Done when

- [ ] PE-01 through PE-06 pass.
- [ ] Domain tests run without a DOM.
- [ ] Each file has one explainable responsibility.
- [ ] No fetch, storage, URL state, TypeScript, pagination, or deployment exists.
- [ ] The learner can trace control event, state update, pure query, and DOM render in order.

Week 4 owns async loading and browser state. Do not pull it forward.
