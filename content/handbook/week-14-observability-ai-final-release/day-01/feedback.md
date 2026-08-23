# Day 1 feedback

intended weekday: Monday

Attempt questions closed book first.

## Model answers

**Q261: What value does Storybook provide beyond a component demo page?**

Mental model: A story is a reproducible product state with named inputs. It is a debug fixture, a review surface, and later a test. A demo page only shows whatever the running app happens to have in memory.

Example: The `Failed` story on `DeliveryStatusBadge` in today's mini-project, or FlowOps `StreamConnectionBanner` in the reconnecting state, without starting Express.

Failure / tradeoff: A catalogue that only shows the happy path hides the states you will be paged about. Stories that fetch live data are not reproducible.

**Q262: Which components should not be added to a project Storybook?**

Mental model: Skip library primitives that the vendor already documents, one-off page orchestrators that cannot render without the whole app, and wrappers that add no domain meaning.

Example: A story for Mantine `Button` in the scratch app was the rejected extra. FlowOps still stories `RunStatusBadge`, because "failed" and "missing run" are product states.

Failure / tradeoff: Wrapping every Mantine input and cataloguing the wrapper doubles maintenance and still fails to show a disconnected stream.

**Q263: How do stories improve debugging and collaboration?**

Mental model: Anyone can open a named state without reproducing the whole journey. Args make the inputs visible. A failing story is a failing contract.

Example: An interviewer opens `WorkflowValidationSummary / DisconnectedNode` instead of asking you to draw an invalid graph live.

Failure / tradeoff: Stories that secretly depend on cookies, current time, or a running runner will be green on your machine and blank on the next one.

## Retro

- Built:
- Built without help:
- Still unclear:
- Bug / incident:
- Tomorrow's first ten minutes: open day-02 `learn.md` and yesterday's booking-shaped scratch if you kept one

## If you missed this day

Resume with this day folder. Do not skip ahead.
