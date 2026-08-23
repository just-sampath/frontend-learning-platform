# Day 2 feedback

intended weekday: Tuesday

Attempt every question closed book before reading these answers.

## Model answers

**Q024: Why should positive tabindex usually be avoided?**

Mental model: Interactive elements need a logical tab order, visible focus, and expected keyboard behaviour. tabindex should rarely be positive.

Example: In AdminKit, apply a complete focus, keyboard, zoom, and contrast pass to the AdminKit dashboard shell. Use that change to demonstrate the behaviour, then identify the file or boundary that owns it.

Failure or tradeoff: A clean automated report does not prove that focus order, activation, zoom, and meaning work for a person.

Check that the answer also covers: artificial order, maintenance, DOM order.

**Q025: What is the difference between focus and focus-visible?**

Mental model: Interactive elements need a logical tab order, visible focus, and expected keyboard behaviour. tabindex should rarely be positive.

Example: In AdminKit, apply a complete focus, keyboard, zoom, and contrast pass to the AdminKit dashboard shell. Use that change to demonstrate the behaviour, then identify the file or boundary that owns it.

Failure or tradeoff: A clean automated report does not prove that focus order, activation, zoom, and meaning work for a person.

Check that the answer also covers: actual focused element, heuristic for visible indicator, do not remove accessibility.

**Q026: Why can a page pass an automated scan and still be inaccessible?**

Mental model: Accessible UI works with keyboard, zoom, high contrast, and assistive technology. Semantic HTML and native controls come before ARIA.

Example: In AdminKit, apply a complete focus, keyboard, zoom, and contrast pass to the AdminKit dashboard shell. Use that change to demonstrate the behaviour, then identify the file or boundary that owns it.

Failure or tradeoff: A clean automated report does not prove that focus order, activation, zoom, and meaning work for a person.

Check that the answer also covers: limited rule coverage, interaction/meaning, manual keyboard/zoom/screen reader.

## Daily retrospective

- What did I finish?
- What can I now do without help?
- What still feels unclear?
- Which bug took the most time, and what evidence exposed it?
- Did I exceed the learning or mini-project time box? Why?
- What is tomorrow's first 20-minute action?

Topic-specific prompt: What accessibility defect was invisible until you stopped using the mouse?

## Score

Score understanding, implementation, debugging, and explanation from 0 to 2. A total below 6 out of 8 triggers the Yellow recovery rule in [../../00-orientation/recovery.md](../../00-orientation/recovery.md).
