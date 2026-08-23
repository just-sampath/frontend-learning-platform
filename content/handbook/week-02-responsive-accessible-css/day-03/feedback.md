# Day 3 feedback

intended weekday: Wednesday

Attempt every question closed book before reading these answers.

## Model answers

**Q027: Why can CSS visual reordering create an accessibility problem?**

Mental model: Accessible UI works with keyboard, zoom, high contrast, and assistive technology. Semantic HTML and native controls come before ARIA.

Example: In AdminKit, build users.html and its shared responsive card/status system. Use that change to demonstrate the behaviour, then identify the file or boundary that owns it.

Failure or tradeoff: A clean automated report does not prove that focus order, activation, zoom, and meaning work for a person.

Check that the answer also covers: reading/focus order stays DOM-based, mismatch, prefer semantic source order.

**Q028: How do autocomplete attributes help form users?**

Mental model: form groups controls for submission. input type, select, textarea, button, fieldset, and legend provide browser behaviour before JavaScript.

Example: In AdminKit, build users.html and its shared responsive card/status system. Use that change to demonstrate the behaviour, then identify the file or boundary that owns it.

Failure or tradeoff: Memorising the term is not enough. Use the running project to show the observable failure, the evidence that identifies it, and the smallest correct fix.

Check that the answer also covers: browser/assistive autofill, correct tokens, not validation.

**Q029: How would you design a card grid for unknown content length?**

Mental model: Responsive interfaces adapt to available space using flexible sizing, intrinsic layout, media queries, and content-driven breakpoints.

Example: The AdminKit KPI region changes column count with available space; the inner action row remains a one-axis Flexbox layout.

Failure or tradeoff: A layout tuned only to the sample viewport usually fails when text grows, zoom changes, or a card has more content.

Check that the answer also covers: intrinsic sizing, no fixed height, minmax/auto-fit, wrapping.

## Daily retrospective

- What did I finish?
- What can I now do without help?
- What still feels unclear?
- Which bug took the most time, and what evidence exposed it?
- Did I exceed the learning or mini-project time box? Why?
- What is tomorrow's first 20-minute action?

Topic-specific prompt: Did your layout work because of content-aware rules or because your sample data happened to be short?

## Score

Score understanding, implementation, debugging, and explanation from 0 to 2. A total below 6 out of 8 triggers the Yellow recovery rule in [../../00-orientation/recovery.md](../../00-orientation/recovery.md).
