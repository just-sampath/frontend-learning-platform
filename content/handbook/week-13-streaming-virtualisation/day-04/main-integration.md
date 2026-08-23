# Main project: today's slice

intended weekday: Thursday

Project: FlowOps (phase 3 of 4)

## Add

1. In `flowops/web`, run `npm install @tanstack/react-virtual@3`. Build `VirtualLogList` with that package. Data lives outside row components. Rows read a log line by index.
2. Filter (severity or node id). Filtering changes `count` passed to `useVirtualizer`.
3. Follow mode and jump to latest. Follow is on only while the user is at the bottom (or has not scrolled away).
4. Dynamic height: `estimateSize` plus measure. Use `dvh`/`svh` for any full-height run pane, not `100vh` magic.
5. Write before/after DOM counts and one timing note in `flowops/docs/virtualisation-measurements.md` (or the README). Use the same method as the mini-project.

## Done when

- [ ] A run with a large log (generate 10 000 lines in the runner or a fixture) does not mount 10 000 DOM rows.
- [ ] Filter, follow, and jump work.
- [ ] Measurements exist in the repo.
- [ ] Scrolling up does not fight the user.

## Do not

- Virtualise the workflow canvas this week.
- Quote a blog's millisecond numbers as if they were yours.
- Wrap Mantine `ScrollArea` in a second custom scroll library "for safety". If you use Mantine 9 `ScrollArea`, give TanStack that element as `getScrollElement`.

## Next

Attempt Q250 to Q252 closed book, then open [feedback.md](feedback.md).
