# Day 1: Product states in Storybook

intended weekday: Monday

## Time

60 to 75 minutes. Stop when the timer ends.

## The idea

**Storybook** is a workshop that renders one component at a time, outside the running app. A **story** is a named, reproducible state: "this badge when the run failed", not "the badge on whatever the API returned today".

**Args** are the inputs Storybook feeds the component. In React they are props. Changing args in the Controls panel is how you stress a long workflow name without seeding the database.

A **decorator** wraps every story. FlowOps needs one that provides Mantine 9's `MantineProvider` and the same theme object the app uses. Without it, stories lie about spacing and colour.

A **product component** names a domain state: `RunStatusBadge`, `StreamConnectionBanner`, `WorkflowValidationSummary`. Mantine already documents `Button` and `Badge`. Recreating that catalogue teaches nothing and drifts the moment Mantine ships a new prop.

Stories must not fetch live data. If a component cannot render without a server, the story is pointing at the wrong boundary. Pass fixtures. Name loading, empty, error, and long-content on purpose. Those are the states that break in production and disappear in a happy-path demo.

This programme pins **Storybook 10.4** with `@storybook/addon-vitest`. FlowOps is Next.js 16.3, so the Vite-based framework (`@storybook/nextjs-vite`) is the one that supports that addon. Mini-projects may use Vite 8 + React 19.2 directly.

## Wrong model

"Storybook is a pretty gallery of Mantine buttons."

A gallery of library primitives is a second copy of Mantine's docs. A catalogue of product states is how you debug "failed run" without starting Express.

## Tasks

1. Read: [Storybook: how to write stories](https://storybook.js.org/docs/writing-stories) (20 min). Stop when you can explain CSF: default export (meta) and named exports (stories).
2. Read: [Mantine: usage with Storybook](https://mantine.dev/guides/storybook/) (10 min). Use the current Storybook 10.4 setup shown by the live page. The responsibility remains: wrap stories with `MantineProvider` and the app theme. Write the version mismatch in today's notes if you see it.
3. Experiment in a throwaway Vite 8 + React 19.2 app at `frontend-labs/week-14-scratch/` (25 min):
   - Initialise Storybook with `npm create storybook@latest --features docs test a11y`, confirm `@storybook/nextjs-vite`, and confirm that the installed major is 10.
   - Build a `ParcelBadge` that accepts `status: "in-transit" | "delivered" | "failed"` and a `label` string. Use Mantine 9 for the visual, but the status union is yours.
   - Stories: `Delivered`, `Failed`, `LongLabel` (a label that would wrap).
   - In `.storybook/preview.tsx`, decorate with `MantineProvider`. Confirm the theme actually changes a colour or font.
   - Add one extra story that renders a bare Mantine `Button`. Write one sentence: why this story would be rejected in FlowOps.
4. Write without looking: what a story is, what args are, when a decorator is required, which components do **not** belong in a project Storybook.

## Know for sure

- Story
- Args
- Decorator / provider
- Product component versus library primitive
- Reproducible state (including empty, error, long content)
- Stories do not hit live APIs

## Interview questions (attempt before feedback.md)

- **Q261:** What value does Storybook provide beyond a component demo page?
- **Q262:** Which components should not be added to a project Storybook?
- **Q263:** How do stories improve debugging and collaboration?

## Next

Open [mini-project.md](mini-project.md) in this folder.
