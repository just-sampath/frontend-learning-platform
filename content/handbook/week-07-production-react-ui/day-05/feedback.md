# Day 5 feedback

intended weekday: Friday

Attempt questions closed book first.

## Model answers

**Q131: What problems should a UI component library solve?**

Mental model: It should give consistent visuals, keyboard behaviour, labelled controls, overlays (modal, menu), and tokens (space, colour, type). It should not decide your URL, your server cache, or your domain unions.

Example: IssueOps uses Mantine 9 for AppShell, TextInput, Select, Table, and Modal. Status meaning lives in `IssueStatusBadge` and `issue.ts`, not in Mantine.

Failure / tradeoff: Rebuilding those primitives costs accessibility. Letting the library own server state hides the cache problem you are supposed to feel this week.

**Q132: Why is wrapping every library component usually unhelpful?**

Mental model: A pass-through `MyInput` does not add a business rule. It adds a file you must update on every Mantine release, and it sits between React Hook Form and the real control.

Example: The PM request asked for `MyInput` around every `TextInput`. The correct IssueOps form uses `Controller` → `TextInput` directly. `IssueStatusBadge` is the wrap that earns its keep: it maps `open | in_progress | done`.

Failure / tradeoff: A future library swap still touches every screen. You now swap `MyInput` *and* the internals. Wrap at domain boundaries, not at the design-system border.

**Q133: What can an error boundary catch, and what can it not catch?**

Mental model: It catches errors thrown while rendering a child (and in lifecycle / constructors of class children). It then shows fallback UI. It does not catch event handlers, async `fetch` / `setTimeout`, server rendering, or errors thrown inside the boundary itself.

Example: `AppErrorBoundary` around IssueOps pages. A component that does `throw new Error('boom')` during render shows the fallback. A failed `GET /api/issues` is `res.ok === false` and must use the list error state.

Failure / tradeoff: Treating every red screen as a boundary miss leads people to throw inside `useEffect` and wonder why the fallback never appears. Request state and boundaries are different tools.

**Q134: What should a Mantine theme contain?**

Mental model: Shared tokens and component defaults: colours, primary colour, font family, spacing, radius, maybe default props. The theme is the design decision. Pages consume CSS variables, they do not invent hex.

Example: IssueOps `src/app/theme.ts` sets `primaryColor`, `fontFamily`, `defaultRadius`. Colour scheme (light / dark / auto) is the provider, not a Redux slice.

Failure / tradeoff: A huge theme that restyles every component up front fights Mantine upgrades. An empty theme plus scattered `style={{ color: '#...' }}` is not a system.

**Q135: How do you keep form submit from firing twice?**

Mental model: Treat submit as in-flight state. Disable the control (and ignore extra clicks) while `formState.isSubmitting` is true, or while your own `saving` flag is true. The server should still be idempotent, but the UI must not double-POST.

Example: IssueOps create button: `disabled={isSubmitting}`. The day-3 workshop form used the same flag around the fake 409 delay.

Failure / tradeoff: Debouncing the click can still send two requests if the first has not set state yet. Disable from the submit handler's start, not after `await`.

## If the PM request was wrong

The request to wrap every `TextInput`, `Select`, `Textarea`, and `Button` in `My*` components is wrong.

Counter-proposal you should have written, in your own words:

- Mantine already is the shared primitive layer. A pass-through wrapper does not make a later swap cheap.
- React Hook Form needs the real control (`register` or `Controller`). `MyInput` will grow `forwardRef` and prop omissions until it *is* Mantine.
- Wrap when the component adds domain meaning. `IssueStatusBadge` maps a status union. That is one wrapper, not four.

Then you built: theme, providers, AppShell, badge, error boundary, form fields via `Controller`.

## Retro

- Built:
- Built without help:
- Still unclear:
- Bug / incident:
- Tomorrow's first ten minutes: read day-06 `learn.md` and the milestone checklist

## If you missed this day

Resume with this day folder. Do not skip ahead.
