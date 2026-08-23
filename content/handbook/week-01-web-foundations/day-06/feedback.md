# Day 6 feedback

intended weekday: Saturday

Attempt the questions before reading the answers.

## Model answers

**Q016: Design the semantic outline for an operations dashboard before discussing CSS.**

Mental model: Semantic elements such as header, nav, main, section, article, and footer describe purpose, not appearance.

Example: Use the AdminKit milestone as the concrete case. Demonstrate the behaviour in the running product, then identify the file or boundary that owns it.

Failure or tradeoff: Memorising the term is not enough. Use the running project to show the observable failure, the evidence that identifies it, and the smallest correct fix.

Check that the answer also covers: landmarks, heading hierarchy, navigation, sections, table.

**Q017: Explain the cascade using a real overridden rule from AdminKit.**

Mental model: When rules conflict, origin, importance, cascade layer, specificity, and source order decide the winner. Some properties inherit from ancestors.

Example: In AdminKit, compare a component rule with a later utility rule in DevTools. The Styles panel shows the selector that won, its specificity, and any overridden declaration.

Failure or tradeoff: Adding `!important` may hide the current conflict and make the next override harder.

Check that the answer also covers: selector, specificity/order, DevTools evidence, minimal fix.

**Q018: Walk through the box model of one KPI card.**

Mental model: Every element has content, padding, border, and margin. box-sizing: border-box makes declared width include padding and border.

Example: Use the AdminKit milestone as the concrete case. Demonstrate the behaviour in the running product, then identify the file or boundary that owns it.

Failure or tradeoff: Memorising the term is not enough. Use the running project to show the observable failure, the evidence that identifies it, and the smallest correct fix.

Check that the answer also covers: content, padding, border, margin, border-box.

## Milestone record

- Demonstrated journey:
- Requirement that took longest:
- Defect reproduced:
- Evidence used:
- Root cause:
- Regression check:
- Scope deliberately left out:
- Focused time:
