# Day 2: Events, bubbling, and delegation

intended weekday: Tuesday

## Time

60 to 75 minutes. Stop when the timer ends.

## The idea

An **event** is the browser telling you that something happened: a click, a key, a submit. You listen with `addEventListener`.

**Bubbling** means the event starts on the innermost node (`event.target`: the node that was actually clicked) and travels up through ancestors. Each ancestor with a listener for that type can run.

**`event.currentTarget`** is the node whose listener is running. If the listener is on the list, `currentTarget` is the list even when `target` is a nested icon or a `span` inside a button.

**Delegation** is one listener on a parent that handles clicks for children that exist now and children you create later. You read a `data-action` (or similar) on the clicked control, and a `data-product-id` on the row. New rows work without a new `addEventListener` call.

Buttons already handle Enter and Space. A `div` with a click listener does not. Use a `button` for favourite, delete, and retry.

`event.preventDefault()` stops the browser's default (a submit reload, a link navigation) when your listener is doing that job instead.

## Wrong model

"I will attach a click listener to every card when I create it."

That works until the list re-renders, the node is replaced, and the listener is gone: or until you have two hundred cards. One listener on the list is the default for a changing list.

## Tasks

1. Read: [MDN: introduction to events](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Events) (15 min).
2. Read: [MDN: event bubbling](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Event_bubbling) (15 min).
3. Experiment in yesterday's scratch page or a new one (20 min):
   - A `div#list` containing a `button` that contains a `span` (an "icon"). One `click` listener on `#list` only. Log `event.target.tagName` and `event.currentTarget.id`. Click the span, then the button padding, then the list background.
   - Add a second button with `document.createElement` after the listener is attached. Click it. Confirm the same listener still runs.
   - Inside the listener, `const button = event.target.closest('button');` then read `button?.dataset.action`. Clicking the span should still find the button.
   - Tab to the button and press Enter and Space. Note that a `div tabindex="0"` with a click listener is not the same: Space may scroll the page.
4. Write without looking: bubbling; `target` versus `currentTarget`; why one parent listener covers new rows.

## Know for sure

- Bubbling
- `event.target` versus `event.currentTarget`
- Delegation and `closest`
- New nodes inherit the parent's listener
- Keyboard behaviour of `button` versus `div`

## Interview questions (attempt before feedback.md)

- **Q062:** What is event bubbling?
- **Q063:** How does event delegation help dynamically created elements?
- **Q064:** What is the difference between `event.target` and `event.currentTarget`?

## Next

Open [mini-project.md](mini-project.md) in this folder.
