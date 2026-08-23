# Day 2 feedback

intended weekday: Tuesday

Attempt every question closed book before reading these answers.

## Model answers

**Q004: Why is a nav element better than a generic div with the same styling?**

Mental model: Semantic elements such as header, nav, main, section, article, and footer describe purpose, not appearance.

Example: In AdminKit, add the semantic AdminKit header, navigation, page title, and section outline. Use that change to demonstrate the behaviour, then identify the file or boundary that owns it.

Failure or tradeoff: Memorising the term is not enough. Use the running project to show the observable failure, the evidence that identifies it, and the smallest correct fix.

Check that the answer also covers: meaning/landmark, assistive navigation, appearance is separate.

**Q005: How does the CSS cascade choose between conflicting declarations?**

Mental model: When rules conflict, origin, importance, cascade layer, specificity, and source order decide the winner. Some properties inherit from ancestors.

Example: In AdminKit, compare a component rule with a later utility rule in DevTools. The Styles panel shows the selector that won, its specificity, and any overridden declaration.

Failure or tradeoff: Adding `!important` may hide the current conflict and make the next override harder.

Check that the answer also covers: origin/importance, specificity, source order, DevTools.

**Q006: When should an image have empty alt text?**

Mental model: Headings create an outline, lists group related items, links navigate, and images need useful alternative text when they convey information.

Example: In AdminKit, add the semantic AdminKit header, navigation, page title, and section outline. Use that change to demonstrate the behaviour, then identify the file or boundary that owns it.

Failure or tradeoff: Memorising the term is not enough. Use the running project to show the observable failure, the evidence that identifies it, and the smallest correct fix.

Check that the answer also covers: decorative/redundant, not missing description, context matters.

## Daily retrospective

- What did I finish?
- What can I now do without help?
- What still feels unclear?
- Which bug took the most time, and what evidence exposed it?
- Did I exceed the learning or mini-project time box? Why?
- What is tomorrow's first 20-minute action?

Topic-specific prompt: Did you choose any HTML element because of how it looked rather than what it meant?

## Score

Score understanding, implementation, debugging, and explanation from 0 to 2. A total below 6 out of 8 triggers the Yellow recovery rule in [../../00-orientation/recovery.md](../../00-orientation/recovery.md).
