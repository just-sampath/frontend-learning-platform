# Mini-project: CSS Bug Clinic

intended weekday: Thursday

Time box: 75 minutes. The hard stop is 100 minutes. Meet the pass criteria before styling beyond readability.

## Scenario

Repair a supplied or self-created news dashboard containing ten named CSS defects and document the cause of each.

Keep it in a separate `frontend-labs/` folder. This is a complete small product, not a code snippet and not part of the main project.

## Picture the finished result

Build a small news dashboard that looks believable before you break it. A header sits above a lead story, a row of smaller story cards, and a compact sidebar. The ten defects should be visible in this interface: clipped text, unwanted page scroll, hidden focus, a layer covering a control, and other named failures. Keep a short repair log beside the code.

```text
Broken page                         Repaired page
┌ News dashboard ─────────┐         ┌ News dashboard ─────────┐
│ Lead story text overfl...│         │ Lead story wraps safely │
│ [card][card]────→ scroll │         │ [card] [card]           │
│ menu hidden under image │         │ menu above image         │
│ focus cannot be seen    │         │ focus ring visible       │
└─────────────────────────┘         └──────────────────────────┘

Repair log: defect | evidence | cause | fix | verification
```

Use the failure examples and layout principles in [Responsive web design basics](https://web.dev/articles/responsive-web-design-basics) to help inspect overflow and sizing. The required defect list below is the source of truth.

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
