# Day 1: The DOM, text, and data attributes

intended weekday: Monday

## Time

60 to 75 minutes. Stop when the timer ends.

## The idea

The **DOM** (Document Object Model) is the browser's live tree of the page. HTML is the source text. After the browser parses it, JavaScript talks to **nodes**: elements, text, and attributes.

`document.querySelector` finds one node that already exists. `document.createElement` makes a node that is **not** on the page until you `append` it. Changing the tree is how a vanilla app "renders".

**`textContent`** sets plain text. The browser does not treat `<` as markup. **`innerHTML`** parses a string as HTML and inserts nodes. If that string came from a user, it can become a tag, an image with an `onerror` handler, or other code. That is **XSS** (cross-site scripting): untrusted text runs as code.

A **data attribute** is an HTML attribute named `data-something`. In JavaScript, `element.dataset.productId` reads `data-product-id`. Put the domain id on the node so a later click can find which product you meant without scraping the visible title.

## Wrong model

"`innerHTML` is how you put text on the page."

Text and markup are different jobs. Titles, names, and search strings are text.

## Tasks

1. Read: [MDN: DOM scripting introduction](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/DOM_scripting) (15 min).
2. Read: [MDN: `Node.textContent`](https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent) (10 min). Skim the warning on [Element.innerHTML](https://developer.mozilla.org/en-US/docs/Web/API/Element/innerHTML) if you have time (5 min).
3. Experiment in a throwaway `scratch.html` served from its folder with `npx --yes serve .`, or a single HTML file with an inline script (20 min):
   - An empty `ul` and a text input. On a button click, `createElement('li')`, set `textContent` to the input value, set `data-item-id` to a string you invent, `append` the `li`.
   - Type `Hello <strong>there</strong>` as the input. Confirm the tags show as characters, not bold text.
   - Duplicate the row using `innerHTML = input.value` on a second list. Type `<img src="x" onerror="document.body.style.background='crimson'">`. Notice the page colour change. That is why user text does not go through `innerHTML`.
   - Log `li.dataset.itemId` and `li.getAttribute('data-item-id')`. They should match.
4. Write in your notes, without looking: what the DOM is; when `textContent` is the right write; how a data attribute stores an id.

## Know for sure

- DOM node versus HTML source
- `createElement`, `append`, `querySelector`
- `textContent` versus `innerHTML`
- Data attributes (`data-*` / `dataset`)
- User-provided strings are text, not markup

## Interview questions (attempt before feedback.md)

- **Q061:** What is the difference between `textContent` and inserting raw HTML?
- **Q073:** Why is inserting user-provided text through raw HTML dangerous?
- **Q074:** How do data attributes connect a DOM node to a domain id?

## Next

Open [mini-project.md](mini-project.md) in this folder.
