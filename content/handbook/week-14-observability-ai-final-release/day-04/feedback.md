# Day 4 feedback

intended weekday: Thursday

Attempt questions closed book first.

## Model answers

**Q270: How would you investigate unnecessary React renders?**

Mental model: Reproduce the interaction. Record it in the React Profiler and look at who rendered and whether props actually changed. Confirm on the Performance panel that the main thread is spending time in that render, not in layout or the network. Then change the cause.

Example: Search keypress on the contact-list mini-project re-running a heavy filter in the parent, or FlowOps node selection re-rendering every custom node because selection lived in the same object as node data.

Failure / tradeoff: Adding `console.log` in every component without a Profiler recording produces folklore, not a number.

**Q271: Why can memoisation make an application worse?**

Mental model: Memo compares previous and next props on every render. That work is wasted when identities always change (inline objects, inline functions). A memo in the wrong place also preserves a **stale** value, which is a bug. Blanket memo hides the real cost.

Example: `React.memo` on every contact row while the parent still does an O(n) expensive filter on each keypress: rows skip paint, the parent still janks. Or `useCallback` with `count` in the dependency array, which is Friday's stale-interval cousin.

Failure / tradeoff: A quiet Profiler after 40 memos is not a faster product. You now have two problems: the original work, and a forest of comparison functions.

**Q272: What is the difference between load performance and interaction performance?**

Mental model: Load is getting the first useful pixels (LCP, bundle parse, TTFB). Interaction is responding after the user acts (INP, long tasks on the main thread). A tiny bundle can still jank on each log line. A heavy bundle can still feel fine after it loads.

Example: FlowOps shipping `@xyflow/react` affects load of the editor route. Follow-mode on a 10k log is interaction. `PERFORMANCE.md` must say which one you measured.

Failure / tradeoff: Optimising LCP with a code split when the complaint was "typing in config is slow" will not change INP. A transition or deferred value may keep the input responsive, but it does not remove expensive work. Conversely, memoising a hot component does not reduce an oversized initial chunk.

## Retro

- Built:
- Built without help:
- Still unclear:
- Bug / incident:
- Tomorrow's first ten minutes: read [on-call-packet.md](../../fixtures/on-call-packet.md) once, no code yet

## If you missed this day

Resume with this day folder. Do not skip ahead.
