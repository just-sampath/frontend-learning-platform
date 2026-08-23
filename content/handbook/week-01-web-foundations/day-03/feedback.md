# Day 3 feedback

intended weekday: Wednesday

Attempt every question closed book before reading these answers.

## Model answers

**Q007: Why is placeholder text not a substitute for a label?**

Mental model: A label names a control. required, min, max, minlength, pattern, and input types provide constraints. Error text must be understandable and associated with the control.

Example: In AdminKit, add the AdminKit settings-preview card as a non-submitting form fragment. Use that change to demonstrate the behaviour, then identify the file or boundary that owns it.

Failure or tradeoff: Placeholder-only fields lose their visible instruction and often lose a dependable accessible name.

Check that the answer also covers: disappears, accessible name, instructions versus value.

**Q008: What behaviour does a button inside a form have by default?**

Mental model: form groups controls for submission. input type, select, textarea, button, fieldset, and legend provide browser behaviour before JavaScript.

Example: In AdminKit, add the AdminKit settings-preview card as a non-submitting form fragment. Use that change to demonstrate the behaviour, then identify the file or boundary that owns it.

Failure or tradeoff: A clickable `div` or the wrong native control can look correct while breaking keyboard behaviour, navigation, or form submission.

Check that the answer also covers: submit default, type attribute, reload/navigation consequence.

**Q009: How does box-sizing: border-box change width calculation?**

Mental model: Every element has content, padding, border, and margin. box-sizing: border-box makes declared width include padding and border.

Example: In AdminKit, add the AdminKit settings-preview card as a non-submitting form fragment. Use that change to demonstrate the behaviour, then identify the file or boundary that owns it.

Failure or tradeoff: Memorising the term is not enough. Use the running project to show the observable failure, the evidence that identifies it, and the smallest correct fix.

Check that the answer also covers: includes padding and border, predictability, content-box contrast.

## Daily retrospective

- What did I finish?
- What can I now do without help?
- What still feels unclear?
- Which bug took the most time, and what evidence exposed it?
- Did I exceed the learning or mini-project time box? Why?
- What is tomorrow's first 20-minute action?

Topic-specific prompt: Could you complete the form using only a keyboard, and what was the first failure you found?

## Score

Score understanding, implementation, debugging, and explanation from 0 to 2. A total below 6 out of 8 triggers the Yellow recovery rule in [../../00-orientation/recovery.md](../../00-orientation/recovery.md).
