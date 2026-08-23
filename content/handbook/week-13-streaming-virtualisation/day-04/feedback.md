# Day 4 feedback

intended weekday: Thursday

Attempt questions closed book first.

## Model answers

**Q250: What problem does list virtualisation solve?**

Mental model: The cost is DOM and layout, not the JavaScript array. Ten thousand rows means ten thousand boxes to style and position. Virtualisation mounts a window of rows and positions them inside a tall spacer.

Example: FlowOps `VirtualLogList` and the 10k audit log. Data still has 10 000 items. The scroller has tens of nodes, not thousands.

Failure / tradeoff: You now own scroll, focus, and "find in page" limitations. For 30 rows, a real list is clearer.

**Q251: What tradeoff does overscan introduce?**

Mental model: Overscan mounts extra rows off-screen so fast scrolling does not flash empty space. Each extra row is DOM you chose to pay.

Example: Overscan 8 on the audit list looks smooth. Overscan 200 brings back the original cost.

Failure / tradeoff: A tiny overscan on a slow machine shows blanks. A huge overscan makes the measurements lie.

**Q252: How should a live log behave when the user scrolls upward?**

Mental model: They are reading history. Pause follow. Keep appending to the data. Do not move the scrollTop to the end until they jump to latest or return to the bottom.

Example: FollowToggle on the FlowOps run page. The audit mini-project had the same rule.

Failure / tradeoff: Always-follow feels "live" in a demo and is unusable during an incident. Never-follow hides new errors unless the user already lives at the bottom.

## Retro

- Built:
- Built without help:
- Still unclear:
- Bug / incident:
- Tomorrow's first ten minutes: open day-05 `learn.md` and the duplicate-events fixture

## If you missed this day

Resume with this day folder. Do not skip ahead.
