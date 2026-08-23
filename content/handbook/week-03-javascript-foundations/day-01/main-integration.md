# Main project: today's slice

intended weekday: Monday

Project: Product Explorer (phase 1 of 3)

## Add

1. Create the folder tree in [project.md](../project.md).
2. Add `package.json` with `"type": "module"` and a `test` script that runs `node tests/productQueries.test.js` (the test file can be empty or a single `console.log` today).
3. In `src/data/products.js`, export a starter set of 12 to 16 products. This is deliberately smaller than the 18-record Saturday milestone. Every product has `id`, `name`, `category`, `price`. At least two omit `rating`. Use at least three categories. Ids are stable strings, not array indexes.
4. Freeze the array and each product (`Object.freeze`) so a later accidental assignment throws.
5. Add `index.html` with one `h1` and an empty `main`. Link `src/styles/app.css` for readable body text. Do not render the catalogue yet.
6. Add `README.md` with: what the project is, how you will run it later (`npx --yes serve .` and `node tests/productQueries.test.js`), and that the catalogue must not be mutated.
7. Leave `src/domain/productQueries.js` exporting nothing useful yet (an empty module or a comment is enough).

## Done when

- [ ] The folder tree exists.
- [ ] A tiny `count.js` next to `package.json` that imports `products` from `src/data/products.js` and logs `products.length` prints a number between 12 and 16 when you run `node count.js`. Delete `count.js` afterwards.
- [ ] Assigning to a product field in a scratch import throws or is visibly frozen.
- [ ] `index.html` opens (a static server is fine; a blank `main` is expected).

## Do not

- Call `fetch` or load JSON over the network.
- Put products in the URL.
- Build search, sort, or a visible list today.
- Add React or TypeScript.

## Next

Attempt Q041 to Q043 closed book, then open [feedback.md](feedback.md).
