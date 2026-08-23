# Mini-project: Redux Shopping Basket

intended weekday: Tuesday

Time box: 75 minutes. The hard stop is 100 minutes. Meet the pass criteria before styling beyond readability.

## Scenario

Build a basket whose cross-page cart and recently viewed items use Redux Toolkit while product filters stay in the URL.

Keep it in a separate `frontend-labs/` folder. This is a complete small product, not a code snippet and not part of the main project.

## Picture the finished result

Use a simple two-route shop. The product route has URL-owned filters and Add to basket actions. A basket indicator remains in the header as the user moves between routes. The basket page lists quantity, line total, and grand total. A Recently viewed strip proves that cross-route history also lives in the store.

```text
┌ Small shop                    Basket (3) ┐
│ Products  Basket                         │
│ Search [tea ] Category [All ▾]           │
│                                         │
│ Assam tea      ₹240        [Add]         │
│ Green tea      ₹310        [Add]         │
│                                         │
│ Recently viewed: Assam tea, Green tea    │
└─────────────────────────────────────────┘
```

Study the application structure in the [official Redux Toolkit tutorial](https://redux.js.org/tutorials/essentials/part-2-app-structure). The tutorial's counter and feed are references for data flow, not visual templates for this shop.

## Must work

- Configure typed store and hooks
- Create cart and recent-items slices with event-named reducers
- Use selectors for item count and total
- Inspect actions and state changes in Redux DevTools
- Reset store state between tests

## Boundary cases to trigger

- Duplicate add
- Quantity boundary
- Unknown product ID
- Recent list exceeds limit

## Constraints

- No RTK Query yet
- No server data in slice
- No untyped useSelector
- No mutation outside reducers

## Suggested files

- `redux-basket/src/app/store.ts`
- `redux-basket/src/app/hooks.ts`
- `redux-basket/src/features/cart/cartSlice.ts`
- `redux-basket/src/features/cart/selectors.ts`

## Do not build

- Checkout
- Persistence
- API

## Pass criteria

- [ ] Every item under Must work is visible in one demonstration.
- [ ] Every listed boundary case was deliberately triggered.
- [ ] The console, terminal, typecheck, or tests show no unexplained failure.
- [ ] You can name the file that owns each piece of data, behaviour, and presentation.
- [ ] You can change one requirement without copying a replacement solution.

## Next

Open [main-integration.md](main-integration.md).
