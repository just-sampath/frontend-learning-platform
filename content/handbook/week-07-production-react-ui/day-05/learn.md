# Day 5: Mantine, wrapping, and error boundaries

intended weekday: Friday

## Time

60 to 75 minutes. Stop when the timer ends.

## The idea

**Mantine** is a React UI library (this programme pins **9.x**). It gives you labelled inputs, a responsive **AppShell**, focus behaviour, and a **theme** (tokens: colour, spacing, radius, font). It does not own issues, URLs, or fetch.

A **provider** is a component that puts values into React context for the tree below. `MantineProvider` must wrap the app once. Put it in `src/app/providers.tsx` with the router. Import `@mantine/core/styles.css`.

**Wrap a library component** only when you add *domain meaning*. `IssueStatusBadge` maps `open | in_progress | done` to colour and label. `MyInput` that forwards props to `TextInput` adds a layer you must keep forever and teaches nothing.

An **error boundary** is a class component with `getDerivedStateFromError` / `componentDidCatch`. It catches **render** errors in its children and shows fallback UI. It does **not** catch event-handler errors, `fetch` failures, or errors inside itself. Network failures stay in your request-state UI.

If you set a full-height shell yourself, use `dvh` / `svh` / `lvh`, not `100vh`.

Today's `main-integration.md` includes a **PM request** that may be wrong. Read it. Write a counter-proposal in `feedback.md` *before* you build.

## Wrong model

"If we wrap every Mantine component now, swapping libraries later will be a one-file change."

You will wrap the library's bugs *and* its updates. The swap still touches every screen. You will also fight React Hook Form, which needs the real input.

## Tasks

1. Read: [Mantine: getting started](https://mantine.dev/getting-started/) (10 min) and the Vite notes on that page / [Vite guide](https://mantine.dev/guides/vite/) (5 min).
2. Read: [Theme object](https://mantine.dev/theming/theme-object/) (10 min) and [AppShell](https://mantine.dev/core/app-shell/) (10 min).
3. Read: [React: catching rendering errors with an error boundary](https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary) (10 min).
4. Experiment (20 min):
   - A tiny Mantine app: `MantineProvider`, `createTheme` with a `primaryColor`, `AppShell` with header and navbar, burger on small widths.
   - A button that **throws during render** when a toggle is on. Catch it with your own `ErrorBoundary` class. Confirm a click-handler `throw` still escapes.
   - Do **not** create `MyButton`.
5. Write without looking: what the theme contains; when wrapping is justified; what an error boundary cannot catch.

## Know for sure

- `MantineProvider` + `createTheme`
- AppShell header / navbar / main (`AppShell.Main` is already `main`: do not nest another `<main>`)
- Colour scheme belongs to Mantine
- Wrap domain, not primitives
- Error boundary vs request-state error
- React 19.2 + Mantine 9

## Interview questions (attempt before feedback.md)

- **Q131:** What problems should a UI component library solve?
- **Q132:** Why is wrapping every library component usually unhelpful?
- **Q133:** What can an error boundary catch, and what can it not catch?
- **Q134:** What should a Mantine theme contain?
- **Q135:** How do you keep form submit from firing twice?

Also write the PM counter-proposal (see main-integration) in today's feedback **before** you implement the shell.

## Next

Open [mini-project.md](mini-project.md) in this folder.
