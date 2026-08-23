# Day 4 feedback

intended weekday: Thursday

Attempt every question closed book before reading these answers.

## Model answers

**Q010: What are the main and cross axes in Flexbox?**

Mental model: Flexbox lays items along one main axis and one cross axis. flex-grow, flex-shrink, flex-basis, gap, alignment, and wrapping control distribution.

Example: AdminKit uses Flexbox inside navigation and card rows, while the responsive KPI area uses Grid when rows and columns both matter.

Failure or tradeoff: A layout tuned only to the sample viewport usually fails when text grows, zoom changes, or a card has more content.

Check that the answer also covers: depend on flex-direction, justify versus align, example.

**Q011: Why can a flex child overflow even when its parent has available layout rules?**

Mental model: A flex item starts with `min-width: auto`, so its minimum size may be its content size. Long unbreakable content can therefore resist shrinking; `min-width: 0`, wrapping, or an intentional overflow rule lets the item fit.

Example: Give an AdminKit card title a long unbroken value. Inspect the flex item, then compare the result before and after `min-width: 0` or an explicit overflow policy.

Failure or tradeoff: A layout tuned only to the sample viewport usually fails when text grows, zoom changes, or a card has more content.

Check that the answer also covers: min-width auto, unbreakable content, shrink behaviour.

**Q012: What makes a good design-token name?**

Mental model: Custom properties store reusable values such as colors, spacing, radii, and shadows. Semantic tokens describe intent such as --color-danger rather than a raw shade.

Example: Use `--color-danger` for the meaning shared by an error message and a destructive status badge. A name such as `--red-600` describes the current value but not why the token exists.

Failure or tradeoff: Naming a token after its current hex value couples every consumer to one palette and makes later theme or intent changes harder.

Check that the answer also covers: semantic intent, reuse, not tied only to raw colour.

## Daily retrospective

- What did I finish?
- What can I now do without help?
- What still feels unclear?
- Which bug took the most time, and what evidence exposed it?
- Did I exceed the learning or mini-project time box? Why?
- What is tomorrow's first 20-minute action?

Topic-specific prompt: Which layout rule did you understand through DevTools evidence rather than trial and error?

## Score

Score understanding, implementation, debugging, and explanation from 0 to 2. A total below 6 out of 8 triggers the Yellow recovery rule in [../../00-orientation/recovery.md](../../00-orientation/recovery.md).
