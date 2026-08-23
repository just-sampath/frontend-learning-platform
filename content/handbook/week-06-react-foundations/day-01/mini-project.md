# Mini-project: Restaurant Menu

intended weekday: Monday

Time box: 60 to 75 minutes. Stop at pass criteria. Appearance can be plain.

## Scenario

A neighbourhood canteen publishes today's menu on a tablet at the counter. Categories come from a typed in-memory array. Some categories have no dishes yet.

## Picture the finished result

This looks like a tablet menu with one section per category. Each section has a heading and repeated dish rows. A row keeps the dish name and price together, with dietary labels underneath or beside the name. An empty category still has its heading and a quiet message, so it does not disappear from today's menu.

```text
┌ Today's canteen menu ─────────────────────┐
│ Breakfast                                │
│ Masala omelette              ₹90         │
│ Vegetarian                              │
│ Idli and sambar              ₹70         │
│ Vegan · Gluten-free                     │
│                                          │
│ Desserts                                 │
│ No desserts are listed yet.              │
└──────────────────────────────────────────┘
```

Study the repeated content structure in the [Material card guidance](https://m3.material.io/components/cards). You do not need cards or Material styling. Use the reference to see how a component keeps one subject's name, details, and metadata together.

## Must work

- A page component, a category section, a dish row, a dietary badge, and an empty-category message: each as its own component
- Data from a TypeScript array of categories, each with an `id`, a name, and a list of dishes
- Each dish: `id`, name, price, and a list of dietary labels (`vegetarian`, `gluten-free`, or similar)
- Empty categories still render a heading and the empty message
- Prices formatted in the dish component, not by rewriting the source array

Store it in `frontend-labs/week-06-restaurant-menu/`. Scaffold with the Vite React TypeScript template. Pins: Vite 8, React 19.2, TypeScript 7.0.

## Pass criteria

- [ ] Repeated dishes use one component.
- [ ] Components receive explicit typed props.
- [ ] An empty category is visible on purpose.
- [ ] The parent owns the array. Children do not mutate it.
- [ ] Component names describe the canteen, not the CSS.
- [ ] One `h1`. Every dish is in a list (`ul` / `li`), not a pile of `div` elements.

## Constraints

- Vite 8, React 19.2, TypeScript 7.0.
- No router, no Mantine, no Redux.
- No `useState` today. Static data is enough.

## Out of scope

- Ordering, cart, backend
- Images
- Filtering

## Next

Open [main-integration.md](main-integration.md).
