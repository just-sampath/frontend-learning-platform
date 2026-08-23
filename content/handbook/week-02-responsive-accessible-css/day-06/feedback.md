# Day 6 feedback

intended weekday: Saturday

Attempt the questions before reading the answers.

## Model answers

**Q036: Design a responsive strategy for an unknown dashboard, starting from content rather than devices.**

Mental model: Responsive interfaces adapt to available space using flexible sizing, intrinsic layout, media queries, and content-driven breakpoints.

Example: Use the AdminKit milestone as the concrete case. Demonstrate the behaviour in the running product, then identify the file or boundary that owns it.

Failure or tradeoff: A layout tuned only to the sample viewport usually fails when text grows, zoom changes, or a card has more content.

Check that the answer also covers: mobile-first, intrinsic layout, failure breakpoints, overflow, test matrix.

**Q037: Walk through a keyboard and zoom audit of AdminKit.**

Mental model: Interactive elements need a logical tab order, visible focus, and expected keyboard behaviour. tabindex should rarely be positive.

Example: Use the AdminKit milestone as the concrete case. Demonstrate the behaviour in the running product, then identify the file or boundary that owns it.

Failure or tradeoff: A clean automated report does not prove that focus order, activation, zoom, and meaning work for a person.

Check that the answer also covers: skip link, tab order, focus, activation, 200% zoom, recorded defects.

**Q038: Explain a CSS defect using DevTools evidence from symptom to root cause.**

Mental model: Computed styles show the final value, the Styles panel shows winning and overridden rules, and the box-model view shows dimensions.

Example: Use the AdminKit milestone as the concrete case. Demonstrate the behaviour in the running product, then identify the file or boundary that owns it.

Failure or tradeoff: Memorising the term is not enough. Use the running project to show the observable failure, the evidence that identifies it, and the smallest correct fix.

Check that the answer also covers: reproduction, computed/matched rules, box/layout, minimal fix, regression.

## Milestone record

- Demonstrated journey:
- Requirement that took longest:
- Defect reproduced:
- Evidence used:
- Root cause:
- Regression check:
- Scope deliberately left out:
- Focused time:
