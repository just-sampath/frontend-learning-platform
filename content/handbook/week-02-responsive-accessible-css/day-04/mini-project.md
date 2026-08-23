# Mini-project: CSS Bug Clinic

intended weekday: Thursday

Time box: 75 minutes. The hard stop is 100 minutes. Meet the pass criteria before styling beyond readability.

## Scenario

Repair a supplied or self-created news dashboard containing ten named CSS defects and document the cause of each.

Keep it in a separate `frontend-labs/` folder. This is a complete small product, not a code snippet and not part of the main project.

## Must work

- Include at least one specificity conflict, overflow, collapsed margin, flex min-width, stacking, focus, grid sizing, long-word, missing asset, and mobile-width defect
- Reproduce every defect before changing code
- Record observed evidence, root cause, minimal fix, and verification
- Use DevTools rule toggling and computed styles
- Keep before and after screenshots for three defects

## Boundary cases to trigger

- Defect appears only near a breakpoint
- Browser cache shows stale CSS
- A fix repairs one view but breaks another

## Constraints

- No !important fixes
- Change one variable at a time
- Do not rewrite the page to avoid diagnosis

## Suggested files

- `css-bug-clinic/index.html`
- `css-bug-clinic/broken.css`
- `css-bug-clinic/fixed.css`
- `css-bug-clinic/BUG_REPORT.md`

## Do not build

- JavaScript bugs
- Cross-browser polyfills
- Pixel-perfect redesign

## Pass criteria

- [ ] Every item under Must work is visible in one demonstration.
- [ ] Every listed boundary case was deliberately triggered.
- [ ] The console, terminal, typecheck, or tests show no unexplained failure.
- [ ] You can name the file that owns each piece of data, behaviour, and presentation.
- [ ] You can change one requirement without copying a replacement solution.

## Next

Open [main-integration.md](main-integration.md).
