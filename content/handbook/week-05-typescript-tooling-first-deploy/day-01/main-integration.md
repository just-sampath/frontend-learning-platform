# Main project: today's slice

intended weekday: Monday

Project: Product Explorer (phase 3 of 3)

## Add

1. In the existing project, install `vite@8` and `typescript@7` as development dependencies. Keep `index.html` at the project root. Add scripts for `dev`, `typecheck`, `build`, and `preview`. This changes local tooling only; do not deploy today.
2. Move `data/fallback-products.json` to `public/data/fallback-products.json`, along with any other served JSON fixture. Keep the fetch URL `/data/fallback-products.json`. Vite copies `public/` into the production output; an arbitrary root `data/` folder is not a dependable build input. Do not import the JSON as trusted TypeScript data because the runtime boundary still matters.
3. Add strict `tsconfig.json` using the compiler options in [project.md](../project.md). Start Vite and confirm the existing Week 4 application still renders before converting modules.
4. Add `src/domain/productTypes.ts` with `Product`, `SortDirection`, and `ProductSortField`. Match the current records, including optional rating.
5. Convert `productQueries.js` to TypeScript, update its imports, and keep the functions pure. Delete the old JavaScript twin after the typed file works.
6. At the API boundary, type parsed JSON as `unknown`. Keep the Week 4 manual guard temporarily. Do not assert `Product[]`.

## Done when

- [ ] `npm run dev` serves the same user journey through Vite 8.
- [ ] `/data/fallback-products.json` loads from `public/data/` in development and after `npm run build` plus preview.
- [ ] `npm run typecheck` runs with `strict` enabled.
- [ ] Query functions use the shared Product type and still pass their current checks.
- [ ] The API boundary remains `unknown` until its guard proves the shape.
- [ ] No public deployment has started.

## Do not

- Convert every file today.
- Add Zod, React, or a new feature.
- Silence migration errors with `any` or an unsafe assertion.

## Next

Attempt Q081 to Q083 closed book, then open [feedback.md](feedback.md).
