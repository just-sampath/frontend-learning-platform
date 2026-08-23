# Main project: today's slice

intended weekday: Thursday

Project: FlowOps (phase 4 of 4)

## Add

1. Profile **one** of these, not both unless the first is already fast:
   - Selecting a node on the editor canvas (does the whole graph re-render? does the configuration form remount?)
   - Scrolling or following the virtual log (does follow mode layout the world? does a filter rerun on every event?)
2. Inspect bundle contribution of the heavy libraries (`@xyflow/react`, Mantine, Sentry) with a Next bundle analyser, or by reading production client chunk sizes. Write the numbers. Do not delete Sentry to "win" the graph.
3. Apply **one** justified optimisation that matches the cause you named.
4. Record in `flowops/PERFORMANCE.md`: route or interaction, tool, before, change, after, and whether this was load (LCP) or interaction (INP). Mention Strict Mode if you measured in development.

## Done when

- [ ] `PERFORMANCE.md` has comparable before and after numbers on the same scenario.
- [ ] The change is one sentence you can defend: "I did X because the Profiler showed Y."
- [ ] Behaviour is unchanged (selection still selects; logs still follow until the user scrolls up).
- [ ] No new product feature.

## Do not

- Sprinkle `memo` on the tree until the Profiler looks empty.
- Raise a performance "budget" you did not measure.
- Replace `dvh` / `svh` issues with magic pixel heights if you happen to touch layout. Viewport units stay `dvh` / `svh` / `lvh`.

## Next

Attempt Q270 to Q272 closed book, then open [feedback.md](feedback.md).
