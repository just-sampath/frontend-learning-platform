# Main project: today's slice

intended weekday: Monday

Project: FlowOps (phase 4 of 4)

## Add

1. From `flowops/web/`, run `npm create storybook@latest --features docs test a11y`. Confirm it installs Storybook 10.4 with `@storybook/nextjs-vite`. Preview must wrap stories in the existing Mantine 9 provider and theme. Record the exact patch in the README and do not add a Mantine gallery.
2. Add at least eight product stories from [project.md](../project.md): node, palette item, validation summary, run status badge, stream connection banner, virtual log row, onboarding step shell, empty or execution-failure.
3. Each of those components that has a loading, empty, error, or long-content state must show it as a named story.
4. Stories receive fixtures. They do not call Express, Server Actions, or SSE.
5. Include a `RunStatusBadge` story for a **missing run** (no `run`, or `run` undefined). It must not crash. If the current badge would throw, that is a finding for day 5: still add the story once the component can render the state, or leave a failing story listed in today's notes and do not hide the crash with `try/catch` in the story file.

## Done when

- [ ] `npm run storybook` (or the script the init created) shows eight product components.
- [ ] You can open "failed run", "disconnected stream", and "empty workflows" without starting the API.
- [ ] Preview uses the FlowOps theme, not unstyled HTML.
- [ ] No new node type, route, or onboarding step was added.

## Do not

- Add a Mantine primitive catalogue (`Button`, `TextInput`, `Stack` stories).
- Wrap every Mantine component in `components/ui`.
- Fetch in a story to "make it realistic".

## Next

Attempt Q261 to Q263 closed book, then open [feedback.md](feedback.md).
