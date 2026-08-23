# Main project: today's slice

intended weekday: Friday

Project: Product Explorer (phase 3 of 3)

## Add

1. Run `npm run typecheck`. Group errors by domain, API, URL, UI, and orchestration. Repair them in that order and run the app after each group.
2. Remove old JavaScript twins under `src/`. Keep `strict` on. Remove unexplained `any`, non-null assertions, and `as Product[]`.
3. Install `vitest@4.1` as a development dependency and add `"test": "vitest run"`.
4. Convert or add focused tests for filter and sort rules, URL parsing, versioned-storage recovery, and one Zod schema rejection. Test pure modules at their public boundary; do not test implementation details.
5. Run `npm run typecheck`, `npm test`, `npm run build`, and `npm run preview`. Fix local failures before Saturday's deployment gate.

## Done when

- [ ] All four commands exit successfully.
- [ ] A schema test fails if parsing is bypassed.
- [ ] A storage test proves corrupt input recovers safely.
- [ ] No duplicate JavaScript and TypeScript source pair remains.
- [ ] The catalogue still loads, searches, handles malformed data, and preserves URL state.

## Do not

- Weaken TypeScript or skip a failing test to reach deployment.
- Mock the pure function being tested.
- Add CI, React, or a new feature.

## Next

Questions Q093 to Q095, planted review comments, then [feedback.md](feedback.md).
