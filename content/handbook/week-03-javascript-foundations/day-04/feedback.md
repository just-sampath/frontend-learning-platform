# Day 4 feedback

intended weekday: Thursday

Attempt questions closed book first.

## Model answers

**Q048: When is `Map` preferable to a plain object?**

Mental model: A plain object is a record with known field names. A `Map` is a dictionary you build as you go. `Map` keys can be any value, stay in insertion order, and do not collide with inherited names such as `toString`.

Example: Grouping library books by genre in the mini-project: `Map` from genre string to an array of books. You do not know the genres until you walk the list.

Failure / tradeoff: JSON does not serialise a `Map` as a map. A product record (`id`, `name`, `price`) should stay a plain object. Using `Map` for a fixed shape makes field access noisier (`.get("name")`).

**Q049: What problem does `Set` solve?**

Mental model: A `Set` holds unique values. Adding an existing value does nothing. `.has` is membership. It is the right tool for "unique authors" or "unique categories".

Example: `uniqueCategories(products)` in Product Explorer, or unique authors in the library catalogue. Both walk the list once and let `Set` drop duplicates.

Failure / tradeoff: Objects compare by identity. Two objects with the same fields are two entries. For value uniqueness you must choose a key (author string, product id), not dump whole objects into a `Set` and hope.

**Q050: Why can calling `sort` create an unexpected mutation?**

Mental model: `sort` reorders the array in place and returns that same array. Callers who thought they received a copy have changed the source. Tests that share a fixture then see the new order.

Example: The day-5 planted file `sort-without-copy.js` returns `list.sort(...)`. After one "price ascending" call, the original catalogue order is gone.

Failure / tradeoff: Copying with `[...list]` is shallow. Item objects are still shared, which is what you want for ids. Forgetting the copy is worse than the extra array. Some engines also have `toSorted`; this week you write the copy so the mutation stays visible in your head.

## Retro

- Built:
- Built without help:
- Still unclear:
- Bug / incident:
- Tomorrow's first ten minutes: write the click / timeout / promise order on paper before opening learn.md

## If you missed this day

Resume with this day folder. Do not skip ahead.
