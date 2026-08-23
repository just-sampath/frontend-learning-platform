# Day 4: Virtualisation, overscan, follow mode

intended weekday: Thursday

## Time

60 to 75 minutes. Stop when the timer ends.

## The idea

A **virtualised** list renders the rows on screen, plus a small buffer, not all 10 000 log lines. The scroll surface still thinks the full height is there. That is the point: keep scroll math, drop DOM cost.

**Overscan** is how many extra rows you mount above and below the viewport. Too little: blank gaps while scrolling. Too much: you paid for virtualisation and kept a thousand nodes anyway.

Log lines are not one height. A wrapped error is taller than `ok`. **Estimate** a height first so the scrollbar exists, then **measure** the real row when it mounts (`measureElement` in TanStack Virtual 3). Guessing a magic pixel height for every line will drift.

**Follow mode** sticks to the newest line while the user is already at the bottom. If they scroll **up** to read, follow yields. A "jump to latest" control is the explicit way back. A live log that yanks the scrollbar is fighting the reader.

Measure first. Record how many DOM nodes you have before virtualisation, then after. Do not write "it feels faster" in the README.

Pin: `@tanstack/react-virtual` v3. This package only virtualises rows. TanStack Query is not used in this course.

## Wrong model

"I will `display: none` old rows" or "I will keep the last 50 and delete the rest."

Hiding still leaves work in the tree. Deleting history makes resume and audit impossible. Window the **render**, keep the **data**.

## Tasks

1. Read: [TanStack Virtual: introduction](https://tanstack.com/virtual/latest/docs/introduction) (20 min). Note `count`, `getScrollElement`, `estimateSize`, overscan.
2. Skim the React example on that page (10 min). You need the inner spacer whose height is `getTotalSize()`.
3. Experiment (25 min) in a throwaway page:
   - Render 5 000 `<div>` rows in a 400px scroller. In DevTools, count elements (or `document.querySelectorAll` in that scroller). Write the number.
   - Then render the same 5 000 with TanStack Virtual, overscan around 8 to 12. Count again.
   - Scroll to the middle. Confirm only a slice exists in the DOM.
   - Make two rows much taller. Notice estimate versus measured height if you wire `measureElement`; if you do not, write that the scrollbar jumped.

4. Write without looking: what virtualisation keeps versus what it drops; overscan tradeoff; what follow mode does when the user scrolls up.

## Know for sure

- DOM cost of large lists
- Windowing and overscan
- Stable keys (event id, not index)
- Dynamic height needs measure
- Follow yields to the user
- Numbers before claims

## Interview questions (attempt before feedback.md)

- **Q250:** What problem does list virtualisation solve?
- **Q251:** What tradeoff does overscan introduce?
- **Q252:** How should a live log behave when the user scrolls upward?

## Next

Open [mini-project.md](mini-project.md) in this folder.
