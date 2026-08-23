# Day 1 feedback

intended weekday: Monday

Attempt every question closed book before reading these answers.

## Model answers

**Q021: What makes a breakpoint content-driven?**

Mental model: Responsive interfaces adapt to available space using flexible sizing, intrinsic layout, media queries, and content-driven breakpoints.

Example: In AdminKit, make the AdminKit dashboard responsive without changing its content model. Use that change to demonstrate the behaviour, then identify the file or boundary that owns it.

Failure or tradeoff: Memorising the term is not enough. Use the running project to show the observable failure, the evidence that identifies it, and the smallest correct fix.

Check that the answer also covers: layout failure point, not a device model, test around boundary.

**Q022: When would you choose Grid over Flexbox?**

Mental model: Grid defines rows and columns. minmax, repeat, auto-fit, and gap make two-dimensional layouts responsive without many breakpoints.

Example: AdminKit uses Flexbox inside navigation and card rows, while the responsive KPI area uses Grid when rows and columns both matter.

Failure or tradeoff: A layout tuned only to the sample viewport usually fails when text grows, zoom changes, or a card has more content.

Check that the answer also covers: two-dimensional placement, one-dimensional alignment, content example.

**Q023: What is a responsible narrow-screen strategy for a data table?**

Mental model: Tables describe related rows and columns. caption, th scope, and meaningful headers preserve relationships. Narrow screens may need a labelled scroll region.

Example: AdminKit uses a table for recent activity because each ticket row must stay related to the same customer, category, time, and status headers.

Failure or tradeoff: Memorising the term is not enough. Use the running project to show the observable failure, the evidence that identifies it, and the smallest correct fix.

Check that the answer also covers: preserve relationships, labelled overflow, alternative view if needed, no hidden columns without reason.

## Daily retrospective

- What did I finish?
- What can I now do without help?
- What still feels unclear?
- Which bug took the most time, and what evidence exposed it?
- Did I exceed the learning or mini-project time box? Why?
- What is tomorrow's first 20-minute action?

Topic-specific prompt: At which exact width did the layout first fail, and what content caused it?

## Score

Score understanding, implementation, debugging, and explanation from 0 to 2. A total below 6 out of 8 triggers the Yellow recovery rule in [../../00-orientation/recovery.md](../../00-orientation/recovery.md).
