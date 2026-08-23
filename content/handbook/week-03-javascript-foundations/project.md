# Product Explorer: Milestone 1: local catalogue and synchronous interaction

## Product and user

Product Explorer helps a procurement coordinator browse a local catalogue of office equipment.

Arun needs to find products by text and category and compare price and stock before requesting a purchase.

## Problem this milestone solves

A static list is too slow to scan. The first milestone creates a clear data model and synchronous filtering while teaching separation between data, calculations, DOM rendering, and events.

## Picture the finished result

Product Explorer is a single catalogue page. A heading and result summary come first. A control strip lets the coordinator search, choose a category, and change the sort order. The products appear as repeated cards with the same information in the same places: name, category, price, stock state, and a small action or detail area.

This is a local, synchronous application. The product array is already in the code, so there is no loading spinner or network error. Filtering and sorting should update the summary and card grid immediately. An empty result replaces the grid with one plain explanation and a way to clear the filters.

```text
┌ Product Explorer ──────────────────────────────────────────┐
│ Find equipment for the office                              │
│ [Search products        ] [Category ▾] [Sort: Name ▾]      │
│ 8 products shown                                           │
│                                                            │
│ ┌ Laptop stand ───┐ ┌ Keyboard ──────┐ ┌ Desk lamp ─────┐ │
│ │ Accessories     │ │ Peripherals    │ │ Lighting       │ │
│ │ £42   In stock  │ │ £75   Low stock│ │ £28  In stock  │ │
│ └─────────────────┘ └─────────────────┘ └────────────────┘ │
└────────────────────────────────────────────────────────────┘
```

Use the product-listing example in [MDN's common grid layouts](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Grid_layout/Common_grid_layouts) as a visual reference. Study the repeated card rhythm and wrapping grid. Your logic and data model still need to follow this project's requirements.

## Inherited baseline

- [ ] This is a new project; AdminKit remains separate
- [ ] HTML/CSS accessibility and responsive practices from Weeks 1 and 2 still apply

## Scope owned by this week

- [ ] PE-01 Define at least 18 local products with id, name, category, price, stock, optional rating, and description. At least two products omit rating.
- [ ] PE-02 Render product cards from data rather than duplicating product markup in HTML.
- [ ] PE-03 Add case-insensitive text search and category filtering using synchronous local data.
- [ ] PE-04 Add price sort and a result count derived from the filtered collection.
- [ ] PE-05 Show a useful empty state and a Clear filters action.
- [ ] PE-06 Split product data, pure filter/sort logic, DOM rendering, and application wiring into separate modules.

## Screens

- index.html: catalogue, controls, result summary, and product grid

## Domain objects

- Product: id, name, category, price, stock, optional rating, description
- FilterState: query, category, sort
- Sort: featured, price ascending, price descending, rating descending

## Required states and boundaries

- [ ] All products
- [ ] Filtered results
- [ ] Zero results
- [ ] Out-of-stock product
- [ ] Long name and description
- [ ] Clear filters

## Starting tree

Create this structure during Day 1. Empty files are allowed until the day that owns them.

```text
product-explorer/
  package.json
  index.html
  README.md
  src/
    main.js
    data/products.js
    domain/productQueries.js
    ui/renderProducts.js
    styles/app.css
  tests/productQueries.test.js
```

Day 1 creates the shell and a starter dataset. Day 5 expands the dataset and builds the first visible interaction. Saturday completes the controls, render pipeline, tests, CSS, and documentation.

## File ownership

- `product-explorer/index.html`: static shell and filter controls
- `product-explorer/src/styles/app.css`: page and card styling
- `product-explorer/src/data/products.js`: product records only
- `product-explorer/src/domain/productQueries.js`: pure filter and sort functions
- `product-explorer/src/ui/renderProducts.js`: DOM creation and empty state
- `product-explorer/src/main.js`: state, events, and render orchestration

Before editing a file, say its responsibility aloud. Split a file when it owns unrelated reasons to change.

## Quality bar

- [ ] Pure filter/sort functions
- [ ] No global variables except one explicit app state object if needed
- [ ] One event listener per stable control
- [ ] User content inserted with textContent
- [ ] Stable product IDs used in data attributes
- [ ] Responsive card layout inherited from CSS knowledge

## Acceptance

- [ ] Editing products.js changes visible cards without editing HTML
- [ ] Filter and sort functions run independently of document
- [ ] Combining query, category, and sort is deterministic
- [ ] Clear filters resets controls and results
- [ ] Empty state is visible and keyboard action works
- [ ] No fetch or storage code exists

## Out of scope

- Network fetch
- Debounce
- URL parameters
- Favourites
- Storage
- Pagination
- TypeScript
- Deployment

## Demonstration

1. Search a partial mixed-case term
2. Combine category and price sort
3. Produce and clear zero results
4. Show products.js and pure domain module
5. Explain the event-to-render sequence

## Handoff

Week 4 inherits the synchronous app and replaces the local import boundary with asynchronous loading, then adds debounce, cancellation, URL state, and favourites. Do not add them in Week 3.
