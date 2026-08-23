# Mini-project: Neighbourhood Café Menu

intended weekday: Tuesday

Time box: 75 minutes. The hard stop is 100 minutes. Meet the pass criteria before styling beyond readability.

## Scenario

Create a readable café menu page for customers comparing drinks and food before visiting.

Keep it in a separate `frontend-labs/` folder. This is a complete small product, not a code snippet and not part of the main project.

## Picture the finished result

The café name and a one-line description sit at the top. Just below, links jump to Coffee, Tea, Food, and Allergens. Each menu section repeats the same pattern: item name, short description, and price. The allergen note and visit or contact link come after the menu, not between products.

```text
┌ Corner Cup ─────────────────────┐
│ Coffee  Tea  Food  Allergens    │
│                                 │
│ Coffee                          │
│ Flat white        £3.20         │
│ Double espresso with milk       │
│ Long black        £2.60         │
│                                 │
│ Tea                             │
│ Masala chai       £3.00         │
│                                 │
│ Allergen information            │
│ [Ask us about ingredients]      │
└─────────────────────────────────┘
```

Study the type hierarchy in the [GOV.UK heading guidance](https://design-system.service.gov.uk/styles/headings/). Do not copy the visual identity. Use the reference to see how headings and body text create a page that can be scanned.

## Must work

- Include header, navigation links to page sections, main content, and footer
- Create sections for coffee, tea, food, and allergen information
- Use headings, description lists or lists, and meaningful prices
- Add one call-to-action link with descriptive text
- Style a readable measure, type hierarchy, and repeated spacing system

## Boundary cases to trigger

- A menu category has no items
- A product name is very long
- An image is decorative rather than informative

## Constraints

- No table used purely for visual alignment
- No inline style attributes
- No heading level selected for font size alone

## Suggested files

- `cafe-menu/index.html`
- `cafe-menu/styles.css`
- `cafe-menu/assets/`

## Do not build

- Ordering flow
- JavaScript filter
- Responsive navigation

## Pass criteria

- [ ] Every item under Must work is visible in one demonstration.
- [ ] Every listed boundary case was deliberately triggered.
- [ ] The console, terminal, typecheck, or tests show no unexplained failure.
- [ ] You can name the file that owns each piece of data, behaviour, and presentation.
- [ ] You can change one requirement without copying a replacement solution.

## Next

Open [main-integration.md](main-integration.md).
