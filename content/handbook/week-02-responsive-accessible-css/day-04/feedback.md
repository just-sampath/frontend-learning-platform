# Day 4 feedback

intended weekday: Thursday

Attempt every question closed book before reading these answers.

## Model answers

**Q030: What evidence distinguishes a cascade bug from a layout bug?**

Mental model: Computed styles show the final value, the Styles panel shows winning and overridden rules, and the box-model view shows dimensions.

Example: In AdminKit, build settings.html, then run an evidence-based CSS defect hunt across all AdminKit pages. Use that change to demonstrate the behaviour, then identify the file or boundary that owns it.

Failure or tradeoff: Adding `!important` may hide the current conflict and make the next override harder.

Check that the answer also covers: matched rule/computed value, box dimensions, overridden declaration, isolate.

**Q031: Why is !important usually a poor first fix?**

Mental model: When rules conflict, origin, importance, cascade layer, specificity, and source order decide the winner. Some properties inherit from ancestors.

Example: In AdminKit, build settings.html, then run an evidence-based CSS defect hunt across all AdminKit pages. Use that change to demonstrate the behaviour, then identify the file or boundary that owns it.

Failure or tradeoff: Memorising the term is not enough. Use the running project to show the observable failure, the evidence that identifies it, and the smallest correct fix.

Check that the answer also covers: raises override cost, hides ownership/specificity issue, exceptions exist.

**Q032: Describe a disciplined frontend debugging loop.**

Mental model: Computed styles show the final value, the Styles panel shows winning and overridden rules, and the box-model view shows dimensions.

Example: In AdminKit, build settings.html, then run an evidence-based CSS defect hunt across all AdminKit pages. Use that change to demonstrate the behaviour, then identify the file or boundary that owns it.

Failure or tradeoff: Memorising the term is not enough. Use the running project to show the observable failure, the evidence that identifies it, and the smallest correct fix.

Check that the answer also covers: reproduce, isolate, inspect, hypothesis, minimal change, verify regression.

## Daily retrospective

- What did I finish?
- What can I now do without help?
- What still feels unclear?
- Which bug took the most time, and what evidence exposed it?
- Did I exceed the learning or mini-project time box? Why?
- What is tomorrow's first 20-minute action?

Topic-specific prompt: How many changes did you make before confirming the first hypothesis, and can that number be reduced tomorrow?

## Score

Score understanding, implementation, debugging, and explanation from 0 to 2. A total below 6 out of 8 triggers the Yellow recovery rule in [../../00-orientation/recovery.md](../../00-orientation/recovery.md).
