# Main project: today's slice

intended weekday: Wednesday

Project: Product Explorer (phase 3 of 3)

## Add

1. Replace boolean combinations (`isLoading`, `hasError`, leftover `data`) with a `RequestState` discriminated union: `idle`, `loading`, `success`, `error`.
2. Put the type in `src/ui/requestState.ts` (or import it from `productTypes.ts` if you prefer one domain file). Success holds products. Error holds a useful category or message (network versus empty versus "not yet parsed" can wait until Thursday).
3. Render with an exhaustive `switch` on the discriminant. Idle, loading, success, and error must each have a visible path.
4. Delete the old boolean flags. Do not leave them "for compatibility".

## Done when

- [ ] `RequestState` cannot be success and error at the same time.
- [ ] Renderers do not read `data` except on the success variant.
- [ ] Loading and error still match week-4 behaviour.
- [ ] `tsc` fails if you add a new status and forget the switch (prove it once, then undo, or keep a `never` default).

## Do not

- Keep `isLoading` beside the union.
- Put fetch calls inside the renderer modules.
- Add Zod today.

## Next

Attempt Q087 to Q089 closed book, then open [feedback.md](feedback.md).
