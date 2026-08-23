# Day 2: Meaningful content structure

intended weekday: Tuesday

## Time

Spend 60 to 75 minutes here. Stop reading when the timer ends and run the experiments.

## Outcome

Before visual design, the document must communicate hierarchy and navigation to people, browsers, and assistive technology.

### Semantic HTML and landmarks

Semantic elements such as header, nav, main, section, article, and footer describe purpose, not appearance.

Why it matters today: Meaningful structure improves accessibility, maintainability, and interview explanations of the document model.

Read: [Semantic HTML and landmarks](https://developer.mozilla.org/en-US/docs/Glossary/Semantics)

### Headings, lists, links, and images

Headings create an outline, lists group related items, links navigate, and images need useful alternative text when they convey information.

Why it matters today: These primitives carry most content and are frequently misused in visually correct but inaccessible interfaces.

Read: [Headings, lists, links, and images](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Headings_and_paragraphs)

### Connecting CSS and using selectors

A stylesheet is linked from HTML. Selectors choose elements; declarations assign property-value pairs.

Why it matters today: Every later layout and component task depends on understanding how a rule reaches an element.

Read: [Connecting CSS and using selectors](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Getting_started)

## Experiments

1. Create the same content once with generic `div` elements and once with `header`, `nav`, `main`, and `section`. Compare the document outline.
2. Tab through links and explain why a navigation action is a link rather than a button.
3. Add the stylesheet last. Confirm the page still makes sense with CSS disabled.

## Wrong model to avoid

"I need to understand every option before I can build the small version."

You need the model, one working example, and one diagnosed failure. The mini-project supplies the next repetition.

## Know for sure

- Choose elements by meaning and use div only when no semantic element fits.
- Create a logical heading order, descriptive link text, and decide correctly between useful alt text and an empty alt attribute.
- Link one external stylesheet and explain element, class, descendant, and state selectors.

## Interview questions

Attempt these aloud before opening `feedback.md`.

- **Q004:** Why is a nav element better than a generic div with the same styling?
- **Q005:** How does the CSS cascade choose between conflicting declarations?
- **Q006:** When should an image have empty alt text?

## Next

Open [mini-project.md](mini-project.md).
