# Mini-project: Responsive Documentation Hub

intended weekday: Friday

Time box: 75 minutes. The hard stop is 100 minutes. Meet the pass criteria before styling beyond readability.

## Scenario

Create a compact documentation home for a fictional API and record its build history in Git.

Keep it in a separate `frontend-labs/` folder. This is a complete small product, not a code snippet and not part of the main project.

## Picture the finished result

The documentation hub has a quiet product header, a contents list, and a main column of articles. On a laptop, contents can sit to the left of the main content. On a phone, contents move above it. A code sample and a status callout should look different from ordinary paragraphs without becoming decorative banners.

```text
┌ Northstar API                 Guides  Reference ┐
├───────────────┬─────────────────────────────────┤
│ Contents      │ Get started                     │
│ Introduction  │ Connect to the API in minutes.  │
│ Authentication│                                 │
│ Errors        │ Status: All systems operational │
│               │                                 │
│               │ GET /v1/orders                  │
│               │ ```                             │
│               │ fetch(...)                      │
└───────────────┴─────────────────────────────────┘
```

Study the centred wrapper and aligned columns in the [MDN grid wrapper recipe](https://developer.mozilla.org/en-US/docs/Web/CSS/How_to/Layout_cookbook/Grid_wrapper). Use the structure as a reference while keeping your own tokens and content.

## Must work

- Include top navigation, side contents, main article list, code sample, and status callout
- Use shared CSS tokens and responsive two-column-to-one-column layout
- Create at least four focused commits
- Use git status and git diff before every commit
- Write a README with purpose, local opening steps, structure, and manual checks

## Boundary cases to trigger

- Long code line
- Narrow viewport
- Uncommitted asset
- Accidental unrelated change

## Constraints

- Local Git is sufficient
- Do not publish or deploy
- No generated files committed

## Suggested files

- `docs-hub/index.html`
- `docs-hub/styles.css`
- `docs-hub/README.md`
- `docs-hub/QA.md`

## Do not build

- Search
- Syntax-highlighting library
- Remote repository

## Pass criteria

- [ ] Every item under Must work is visible in one demonstration.
- [ ] Every listed boundary case was deliberately triggered.
- [ ] The console, terminal, typecheck, or tests show no unexplained failure.
- [ ] You can name the file that owns each piece of data, behaviour, and presentation.
- [ ] You can change one requirement without copying a replacement solution.

## Next

Open [main-integration.md](main-integration.md).
