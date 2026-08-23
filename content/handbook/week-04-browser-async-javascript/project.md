# Product Explorer: Milestone 2: asynchronous catalogue and browser-owned state

## Product and user

Product Explorer now behaves like a network-backed catalogue while remaining a small browser application.

Arun wants shareable filters, saved favourites, and clear feedback when product data is slow, empty, or unavailable.

## Problem this milestone solves

Async responses can arrive late or fail, browser state can become corrupt, and shareable filters should survive reload and navigation without duplicate sources of truth.

## Picture the finished result

The page keeps the same catalogue shape from Week 3, but it now communicates that data may take time or fail. The controls remain at the top. Directly below them is one stable status region for loading, errors, retry, or the result count. Product cards include a favourite control, and the current filters can be represented in the URL.

Do not place every state on screen at once. A normal result shows the grid. A loading state keeps the page frame steady and replaces the result area with honest progress. An error shows a short message and Retry. A no-results state explains that the request worked but no product matched.

```text
┌ Product Explorer ──────────────────────────────────────────┐
│ [Search             ] [Category ▾] [Sort ▾]                │
│                                                            │
│ Loading products...                                        │
│                     or                                     │
│ Could not load products. [Retry]                            │
│                     or                                     │
│ 6 products shown                                            │
│ ┌ Product card                         Favourite: ☆ ┐       │
│ └───────────────────────────────────────────────────┘       │
└────────────────────────────────────────────────────────────┘
```

Study the state changes in the [Material progress indicator guidance](https://m3.material.io/components/progress-indicators/overview). The useful idea is that progress belongs near the content being loaded. Product Explorer does not need Material styling or a component library.

## Inherited baseline

- [ ] PE-01 through PE-06 are complete and must remain
- [ ] Existing domain functions, renderer boundaries, controls, and local dataset define the contract
- [ ] Product markup must still come from data

## Scope owned by this week

- [ ] PE-07 Load products asynchronously from a JSON endpoint or served products.json and validate the basic array shape manually.
- [ ] PE-08 Represent initial loading, refresh loading, success, empty catalogue, HTTP error, parse error, and retry.
- [ ] PE-09 Debounce text search and cancel the previous remote search or simulated request so stale results cannot win.
- [ ] PE-10 Make query, category, sort, and page URL parameters the source of truth and support Back/Forward navigation.
- [ ] PE-11 Add favourites stored by product ID in versioned localStorage with defensive parsing and recovery.
- [ ] PE-12 Use Network, Console, and breakpoints to document and repair one request race or failure.

## Screens

- index.html: existing catalogue with async status region, retry, shareable filters, and favourite controls

## Domain objects

- RemoteState: idle/loading/success/error with relevant data
- FilterState from URL: query, category, sort, page
- FavouriteStorageV1: version and productIds
- Request ownership: query and request token or AbortController

## Required states and boundaries

- [ ] Initial loading
- [ ] Background refresh
- [ ] HTTP failure
- [ ] Invalid JSON or unexpected shape
- [ ] Zero catalogue records
- [ ] Zero filtered results
- [ ] Cancelled request
- [ ] Corrupt stored favourites
- [ ] Back/Forward navigation

## File ownership

- `product-explorer/data/fallback-products.json`: served catalogue fallback
- `product-explorer/src/api/productsApi.js`: fetch, status check, parsing, cancellation
- `product-explorer/src/state/urlState.js`: parse and write URL state
- `product-explorer/src/state/favouritesStorage.js`: versioned serialisation and recovery
- `product-explorer/src/ui/requestState.js`: loading, error, retry, and empty regions
- `product-explorer/src/main.js`: request ownership and orchestration

Before editing a file, say its responsibility aloud. Split a file when it owns unrelated reasons to change.

## Quality bar

- [ ] response.ok checked
- [ ] Abort is not shown as user-facing failure
- [ ] Latest request owns result
- [ ] URL and controls stay synchronised
- [ ] Storage parsed with try/catch and version check
- [ ] No secrets stored
- [ ] One render pipeline remains

## Acceptance

- [ ] Slow network visibly shows loading
- [ ] Failed request gives retry without reload
- [ ] Rapid searches never show an older query after a newer one
- [ ] Copied URL restores filters in a new tab
- [ ] Back/Forward updates controls and results
- [ ] Corrupt storage recovers without crash
- [ ] No TypeScript or deployment is attempted

## Out of scope

- TypeScript
- Zod
- React
- Server-side pagination
- Authentication
- Deployment

## Demonstration

1. Throttle and reload
2. Force a 500 or missing JSON and retry
3. Type two queries rapidly and show cancellation
4. Copy a filtered URL
5. Corrupt favourites storage and recover
6. Show the documented race repair

## Handoff

Week 5 inherits this browser-complete JavaScript application, migrates it to Vite and strict TypeScript, adds Zod and tests, then performs the course's first deployment.
