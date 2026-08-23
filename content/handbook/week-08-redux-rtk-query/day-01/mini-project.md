# Mini-project: Notification Preference Centre

intended weekday: Monday

Time box: 75 minutes. The hard stop is 100 minutes. Meet the pass criteria before styling beyond readability.

## Scenario

Build a React preference centre using local state for a form, Context for a stable current workspace, URL for the selected tab, and no Redux.

Keep it in a separate `frontend-labs/` folder. This is a complete small product, not a code snippet and not part of the main project.

## Must work

- Classify every state value in a written table
- Use a narrow WorkspaceContext with a custom consumer hook
- Keep dirty form values local
- Keep active tab in search parameters
- Use React Profiler or render counters to observe provider value changes

## Boundary cases to trigger

- Provider missing
- Workspace changes
- Back/Forward tab
- Unsaved form

## Constraints

- No Redux
- No server cache
- Memoise provider value only with measured or clear identity reason

## Suggested files

- `preference-centre/src/WorkspaceContext.tsx`
- `preference-centre/src/PreferenceForm.tsx`
- `preference-centre/src/tabParams.ts`
- `preference-centre/STATE.md`

## Do not build

- API
- Persistence
- Multiple contexts

## Pass criteria

- [ ] Every item under Must work is visible in one demonstration.
- [ ] Every listed boundary case was deliberately triggered.
- [ ] The console, terminal, typecheck, or tests show no unexplained failure.
- [ ] You can name the file that owns each piece of data, behaviour, and presentation.
- [ ] You can change one requirement without copying a replacement solution.

## Next

Open [main-integration.md](main-integration.md).
