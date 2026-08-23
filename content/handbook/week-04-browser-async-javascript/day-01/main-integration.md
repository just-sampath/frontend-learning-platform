# Main project: today's slice

intended weekday: Monday

Project: Product Explorer (phase 2 of 3)

## Add

1. Confirm Product Explorer runs under a local static server with `src/main.js` as a module. If week 3 used a `<pre>` dump, leave the query functions in place; you will replace the dump.
2. Create `src/ui/productCard.js`. It receives one product object and returns a DOM element (an `article` or `li`). Set name, category, and price with `textContent`. Set `data-product-id` to the product's id. Do not fetch. Do not read the URL.
3. Create `src/ui/productList.js`. It receives an array of products and a container node. It paints cards into that container. If the array is empty, show an empty message in the container (this is "no rows", not "the network failed").
4. In `index.html`, add a labelled region for the list (`<ul>` or `<div id="product-list">` inside `main`).
5. From `main.js`, call your week-3 query functions on the in-memory fixtures and pass the result to `productList`. No `fetch` today.

## Done when

- [ ] Reloading the page shows product cards from fixtures.
- [ ] Each card has `data-product-id`.
- [ ] A product name that includes `&` or `<` still looks like text.
- [ ] You can point at `productCard.js` and say it never calls `fetch`.

## Do not

- Fetch JSON yet (day 3).
- Attach one click listener per card for favourites (day 2).
- Put markup strings for user-facing names through `innerHTML`.

## Next

Attempt Q061, Q073, and Q074 closed book, then open [feedback.md](feedback.md).
