# Day 5 feedback

intended weekday: Friday

Attempt every question closed book before reading these answers.

## Model answers

**Q013: When is a table the correct semantic choice?**

Mental model: Tables describe related rows and columns. caption, th scope, and meaningful headers preserve relationships. Narrow screens may need a labelled scroll region.

Example: AdminKit uses a table for recent activity because each ticket row must stay related to the same customer, category, time, and status headers.

Failure or tradeoff: Memorising the term is not enough. Use the running project to show the observable failure, the evidence that identifies it, and the smallest correct fix.

Check that the answer also covers: two-dimensional relationships, not general layout, headers/caption.

**Q014: What can an automated accessibility checker not prove?**

Mental model: Tables describe related rows and columns. caption, th scope, and meaningful headers preserve relationships. Narrow screens may need a labelled scroll region.

Example: In AdminKit, add the AdminKit recent-activity table and complete the Milestone 1 local quality gate. Use that change to demonstrate the behaviour, then identify the file or boundary that owns it.

Failure or tradeoff: A clean automated report does not prove that focus order, activation, zoom, and meaning work for a person.

Check that the answer also covers: usable keyboard flow, correct meaning/context, screen-reader experience, zoom usability.

**Q015: How do you debug a CSS rule that appears not to work?**

Mental model: Computed styles show the final value, the Styles panel shows winning and overridden rules, and the box-model view shows dimensions.

Example: In AdminKit, add the AdminKit recent-activity table and complete the Milestone 1 local quality gate. Use that change to demonstrate the behaviour, then identify the file or boundary that owns it.

Failure or tradeoff: Memorising the term is not enough. Use the running project to show the observable failure, the evidence that identifies it, and the smallest correct fix.

Check that the answer also covers: inspect element, matched/overridden rule, computed value, layout evidence.

## Daily retrospective

- What did I finish?
- What can I now do without help?
- What still feels unclear?
- Which bug took the most time, and what evidence exposed it?
- Did I exceed the learning or mini-project time box? Why?
- What is tomorrow's first 20-minute action?

Topic-specific prompt: What is the weakest AdminKit requirement today, and what exact evidence supports that judgement?

## Score

Score understanding, implementation, debugging, and explanation from 0 to 2. A total below 6 out of 8 triggers the Yellow recovery rule in [../../00-orientation/recovery.md](../../00-orientation/recovery.md).
