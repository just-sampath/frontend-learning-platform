# Day 2 feedback

intended weekday: Tuesday

Attempt questions closed book first.

## Model answers

**Q062: What is event bubbling?**

Mental model: After the event runs on the target node, it travels up through ancestors. A listener on a parent can therefore see clicks that happened on a child.

Example: A click on the star `span` inside a Product Explorer favourite button bubbles to the button, then to the list container where the delegated listener sits.

Failure / tradeoff: `stopPropagation()` hides the event from parents. That can break delegation you added later. Prefer checking `closest` over stopping every bubble.

**Q063: How does event delegation help dynamically created elements?**

Mental model: The parent already has the listener. New children do not need their own. When the click bubbles, you read data attributes from the row that exists at click time.

Example: Adding a movie row in the watchlist, or re-rendering product cards after a filter, does not call `addEventListener` again. The list listener still runs.

Failure / tradeoff: The listener must ignore clicks that are not actions (background of the list). If you replace the list **container** node itself, the old listener is gone: replace contents, not the element you bound to, or bind again on the new container once.

**Q064: What is the difference between `event.target` and `event.currentTarget`?**

Mental model: `target` is the node that originated the event (the `span`, the icon, the text node's parent element). `currentTarget` is the node whose listener is running (the list, if that is where you attached it).

Example: In the scratch experiment, clicking the inner `span` logged `SPAN` for `target` and `list` for `currentTarget`. `closest('[data-action]')` walks from `target` up to the button.

Failure / tradeoff: Reading `target.id` and expecting the card id fails when the user clicks an inner node that has no id. Walk up.

## Retro

- Built:
- Built without help:
- Still unclear:
- Bug / incident:
- Tomorrow's first ten minutes: open day-03 `learn.md` (`fetch` does not reject on 404)

## If you missed this day

Resume with this day folder. Do not skip ahead.
