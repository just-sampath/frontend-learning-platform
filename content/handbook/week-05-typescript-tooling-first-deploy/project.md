# Product Explorer: Milestone 3: typed, tested, and deployed release

## Product and user

Product Explorer becomes the first public portfolio release, but the product behaviour remains intentionally bounded.

Arun gets the same catalogue experience; the engineering goal is safer change, verified boundaries, and a reproducible release.

## Problem this milestone solves

Compile-time types cannot validate JSON or storage, migration can hide implicit any and unsafe assertions, and deployment can differ from the dev server.

## Picture the finished result

The visible product should still look like the Week 4 catalogue. This milestone is about trust behind that screen: typed product data, validated external input, clear failure states, tests, and a public build. Do not redesign the page simply because the toolchain changed.

A reviewer should be able to open the deployed URL, search or filter the catalogue, trigger a documented error fixture, recover with Retry, and refresh a shareable URL without losing its filters. Development diagnostics may be plain text and should not become a second dashboard.

```text
Public screen                              Evidence beside the app
┌ Product Explorer ───────────────────┐    README
│ Search and filters                  │    ├ local setup
│ Status or result count              │    ├ test commands
│ Typed product card grid             │    ├ deployment URL
│ Empty and error recovery            │    └ design decisions
└─────────────────────────────────────┘
```

Revisit the [MDN card layout recipe](https://developer.mozilla.org/en-US/docs/Web/CSS/How_to/Layout_cookbook/Card). Study the consistency of a repeated card when content lengths differ. Keep the existing Product Explorer layout and improve its reliability rather than adding new screens.

## Inherited baseline

- [ ] PE-01 through PE-12 are complete and behaviourally frozen
- [ ] The existing JavaScript modules define responsibilities to preserve
- [ ] Known failure and race scenarios are already documented

## Scope owned by this week

- [ ] PE-13 Move Product Explorer into a Vite project and document dev, build, and preview commands.
- [ ] PE-14 Enable strict TypeScript and type domain models, state unions, functions, DOM queries, and event handlers without any.
- [ ] PE-15 Parse remote product data, URL input, and stored favourites from unknown using Zod schemas or explicit guards.
- [ ] PE-16 Model remote UI as a discriminated union with exhaustive rendering.
- [ ] PE-17 Add Vitest coverage for filter/sort rules, URL parsing, storage recovery, and one schema failure.
- [ ] PE-18 Build, preview, deploy to one static host, verify the public URL, and document rollback/redeploy steps.

## Screens

- Existing single Product Explorer screen with unchanged user-facing scope
- Optional diagnostics section available only in development is not required

## Domain objects

- ProductSchema and Product
- FilterState
- FavouriteStorageSchemaV1
- RemoteState discriminated union
- AppError safe error variants

## Required states and boundaries

- [ ] All Week 4 states
- [ ] Schema-invalid product payload
- [ ] Invalid stored version
- [ ] Production asset loading
- [ ] Direct public URL load
- [ ] Production retry

## Starter TypeScript 7 configuration

Use this as the migration baseline. `allowJs` is temporary while files move one at a time. Remove it on Friday when no JavaScript source twin remains.

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "rootDir": "src",
    "types": ["vite/client"],
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "allowJs": true,
    "checkJs": false,
    "noEmit": true
  },
  "include": ["src"]
}
```

TypeScript 7 defaults are stricter than older tutorials. Keep `rootDir` and `types` explicit. This course uses the `tsc` executable and does not add a plugin that imports the TypeScript compiler API.

## File ownership

- `product-explorer/src/domain/productTypes.ts`: trusted domain types
- `product-explorer/src/schemas/productSchema.ts`: remote parsing
- `product-explorer/src/schemas/favouritesSchema.ts`: storage parsing
- `product-explorer/src/api/productsApi.ts`: unknown response to parsed domain
- `product-explorer/public/data/`: static runtime fixtures copied into the production build
- `product-explorer/src/state/remoteState.ts`: discriminated union
- `product-explorer/src/**/*.test.ts`: co-located focused tests
- `product-explorer/vite.config.ts and package.json`: tool commands
- `product-explorer/DEPLOYMENT.md`: release and verification

Before editing a file, say its responsibility aloud. Split a file when it owns unrelated reasons to change.

## Quality bar

- [ ] strict true
- [ ] no any
- [ ] no non-null assertion used to silence an unproven DOM query
- [ ] unknown at external boundaries
- [ ] exhaustive switches
- [ ] deterministic tests
- [ ] production build checked before deploy
- [ ] no secret browser variables

## Acceptance

- [ ] npm run typecheck passes
- [ ] npm test passes
- [ ] npm run build passes
- [ ] npm run preview reproduces the production output
- [ ] Invalid remote and stored data cannot enter trusted state
- [ ] Public URL passes the documented smoke test
- [ ] Deployment did not begin before local build and preview passed

## Out of scope

- React rewrite
- Server
- Authentication
- Analytics
- CI
- Custom domain

## Demonstration

1. Show a compiler error prevented during migration
2. Force Zod rejection and recovery
3. Run tests
4. Build and preview
5. Open the public release and deep-link with filters
6. Explain deployment inputs and output

## Handoff

Product Explorer is complete. Week 6 starts a separate React Task Board instead of rewriting Product Explorer. Keep this project as evidence of browser and TypeScript fundamentals.

## First deployment

This is the first public deployment in the course. Run typecheck, tests, build, and local preview first. Deploy the generated `dist/` folder using one static host. Verify direct loading, assets, malformed-data handling, and the same user journey used locally. Record the build command, output directory, public URL, and one deployment-specific defect.
