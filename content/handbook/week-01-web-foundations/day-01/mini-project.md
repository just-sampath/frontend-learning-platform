# Mini-project: Local Profile Card

intended weekday: Monday

Time box: 75 minutes. The hard stop is 100 minutes. Meet the pass criteria before styling beyond readability.

## Scenario

Create a one-page profile for a fictional junior designer that can be opened directly in a browser and understood without styling.

Keep it in a separate `frontend-labs/` folder. This is a complete small product, not a code snippet and not part of the main project.

## Picture the finished result

Think of a compact profile sheet, not a social network. The person's image and name appear first, followed by the role and biography. Skills sit under their own heading as a short list. The contact link is the final useful action. Keep the content in one centred column so it is easy to read when the file opens.

```text
┌──────────────────────────────┐
│          [portrait]          │
│ Asha Rao                     │
│ Junior product designer      │
│                              │
│ About                        │
│ Two short paragraphs...      │
│                              │
│ Skills                       │
│ • Research  • Figma  • HTML  │
│                              │
│ Contact Asha                 │
└──────────────────────────────┘
```

Use the [MDN card layout recipe](https://developer.mozilla.org/en-US/docs/Web/CSS/How_to/Layout_cookbook/Card) to see how a simple card keeps its sections distinct. Your page can be plainer. The semantic document and working relative image path matter more than polish.

## Must work

- Include name, role, short biography, skills list, contact link, and one decorative or informative image
- Use a valid document head with title, language, character encoding, and viewport metadata
- Use one main landmark and a logical h1/h2 outline
- Use a relative asset path and verify it in DevTools
- Add a tiny stylesheet only for readable width, font, and spacing

## Boundary cases to trigger

- Image fails to load
- Biography becomes two paragraphs
- Contact address is long

## Constraints

- No framework or copied template
- All files stay inside one profile-card folder
- The page must work by opening index.html

## Suggested files

- `profile-card/index.html`
- `profile-card/styles.css`
- `profile-card/assets/avatar.svg`

## Do not build

- Navigation menu
- Animation
- Public hosting

## Pass criteria

- [ ] Every item under Must work is visible in one demonstration.
- [ ] Every listed boundary case was deliberately triggered.
- [ ] The console, terminal, typecheck, or tests show no unexplained failure.
- [ ] You can name the file that owns each piece of data, behaviour, and presentation.
- [ ] You can change one requirement without copying a replacement solution.

## Next

Open [main-integration.md](main-integration.md).
