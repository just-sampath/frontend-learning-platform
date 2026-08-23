# Day 1 feedback

intended weekday: Monday

Attempt questions closed book first.

## Model answers

**Q061: What is the difference between `textContent` and inserting raw HTML?**

Mental model: `textContent` writes a string as text nodes. The characters `<` and `&` stay characters. Inserting raw HTML (`innerHTML`, or `insertAdjacentHTML`) parses the string into elements and can run handlers the parser understands.

Example: Product card names go through `textContent` in `productCard.js`. A name `Lamp <floor>` still reads as that title.

Failure / tradeoff: `innerHTML` is faster to type for a static layout you wrote yourself. It is the wrong write for anything that originated outside your file.

**Q073: Why is inserting user-provided text through raw HTML dangerous?**

Mental model: The parser turns some strings into elements and event handlers. A user (or a product record you do not control) can supply an `<img>` with `onerror`, a `<a href="javascript:...">`, or other markup. That is XSS: their text becomes your page's code.

Example: The scratch list that used `innerHTML` and turned the background crimson from an `onerror` attribute. The watchlist title field would do the same if you painted titles that way.

Failure / tradeoff: Sanitising HTML is a library and a policy, not a regex. If you only needed text, skip HTML insertion.

**Q074: How do data attributes connect a DOM node to a domain id?**

Mental model: The visible label is for people. The id is for your program. A `data-*` attribute stores that id on the node. After a click, you read `event.target.closest('[data-product-id]')` (tomorrow) or `element.dataset.productId` and look up the product. You do not parse the heading text.

Example: Each Product Explorer card has `data-product-id="p-18"` matching `product.id`. Favourite code will use that string, not `"Oak desk"`.

Failure / tradeoff: Putting the name in the attribute and treating it as an id breaks when two products share a name, or when the label is translated.

## Retro

- Built:
- Built without help:
- Still unclear:
- Bug / incident:
- Tomorrow's first ten minutes: open day-02 `learn.md` (bubbling and delegation)

## If you missed this day

Resume with this day folder. Do not skip ahead.
