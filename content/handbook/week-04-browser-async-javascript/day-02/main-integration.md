# Main project: today's slice

intended weekday: Tuesday

Project: Product Explorer (phase 2 of 3)

## Add

1. On each product card, add a favourite **button** with `data-action="favourite"` (the card already has `data-product-id`). Visible text or `aria-label` must say favourite / unfavourite, not colour alone.
2. Keep favourite ids in a `Set` in `main.js` (or a tiny `favourites.js` if you already want that boundary). Do not persist yet (day 5).
3. Attach **one** click listener to the product list container. On favourite, toggle the id in the `Set` and update the button (text or `aria-pressed`) on that card. Prefer updating the one card; replacing the whole list is allowed if that is all you can finish.
4. Re-rendering the list must not require a new listener. Bind the listener once, after the container exists.
5. Confirm Tab reaches the favourite button and Enter/Space toggles it.

## Done when

- [ ] Clicking favourite on two different cards stores two ids in the `Set`.
- [ ] A new render of the list still toggles, with no extra `addEventListener`.
- [ ] Clicking a nested span inside the button still toggles the correct id.
- [ ] The listener is not inside `productCard.js` as a per-card registration.

## Do not

- Fetch.
- Save to `localStorage` yet.
- Use `onclick` attributes in HTML.

## Next

Attempt Q062 to Q064 closed book, then open [feedback.md](feedback.md).
