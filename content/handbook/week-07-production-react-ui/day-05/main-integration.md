# Main project: today's slice

intended weekday: Friday

Project: IssueOps (phase 1 of 4)

## PM request

Open [wrap-every-input.md](../../fixtures/wrap-every-input.md). It may be wrong.

Write a counter-proposal in [feedback.md](feedback.md) **before you build**. Then build the correct slice below, not the request.

## Add

1. Run `npm install @mantine/core@9.5 @mantine/hooks@9.5` and `npm install -D postcss postcss-preset-mantine postcss-simple-vars`. Then follow the [Mantine Vite guide](https://mantine.dev/guides/vite/) for the PostCSS file and `@mantine/core/styles.css` import.
2. `src/app/theme.ts`: `createTheme` with primary colour, font, default radius. No ad-hoc hex in pages.
3. `src/app/providers.tsx`: `MantineProvider` (and the router if it is not already in `src/main.tsx`). Colour scheme is Mantine's (`defaultColorScheme` plus a header control).
4. `AppShellLayout`: header, navbar links to list and create, burger on small screens. `AppShell.Main` already renders `main`: do not wrap pages in a second `<main>`.
5. One `AppErrorBoundary` around the shell content. Fallback with a retry (reset error state). A fetch 500 must still use the page's error UI, not this boundary.
6. `IssueStatusBadge`: maps status to label + colour. This wrap is allowed.
7. Put Mantine inputs on `IssueForm` through React Hook Form `Controller`. Visible labels, error text on the control.
8. If the navbar is full height, prefer `dvh` over `100vh` for any custom min-height you add.

## Done when

- [ ] Counter-proposal is written in `feedback.md`.
- [ ] There is no `MyInput`, `MySelect`, `MyTextarea`, or `MyButton`.
- [ ] Theme tokens exist. AppShell navigates. Badge shows status in text and colour.
- [ ] Throwing in a dev-only render path shows the boundary. A failed `listIssues` does not.

## Do not

- Wrap every Mantine primitive "in case we switch libraries."
- Put issue records into Mantine context.
- Add Redux to hold the colour scheme.

## Next

Questions Q131 to Q135, then [feedback.md](feedback.md) (model answers after your attempt and your counter-proposal).
