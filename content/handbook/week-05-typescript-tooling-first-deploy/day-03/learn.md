# Day 3: Discriminated unions and impossible states

intended weekday: Wednesday

## Time

60 to 75 minutes. Stop when the timer ends.

## The idea

Two booleans can be true at the same time. `isLoading` and `hasError` plus a leftover `data` field can describe a page that is loading, failed, and successful together. That combination is an **impossible state** you still have to handle, because the type allows it.

A **discriminated union** (also called a tagged union) is a union of objects that share one field, the **discriminant**, with different literal values:

```ts
type RequestState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: Product[] }
  | { status: "error"; message: string };
```

When `status` is `"success"`, `data` exists. When `status` is `"error"`, `message` exists. You cannot hold both. Narrow with `switch (state.status)`.

**Exhaustive** means every member is handled. After the last real case, assign the leftover to `never`. If someone adds `"empty"` to the union later, that assignment fails at compile time. That failure is a gift.

A **reducer** is a function `(state, action) => nextState`. It does not touch the DOM. It returns the next value. Invalid transitions return the current state (or a typed error), they do not invent a new flag combination.

Continue in `frontend-labs/week-05-scratch/` with TypeScript 7.0.

## Wrong model

"`isLoading`, `hasError`, and `data` can sit side by side; the UI will know which to trust."

The UI will guess. The type should make the illegal combination unsayable.

## Tasks

1. Read: [Discriminated unions](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#discriminated-unions) (15 min). This is a section of the Narrowing chapter from Monday.
2. Read: [The never type](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#the-never-type) (10 min).
3. Experiment (25 min):
   - Model a request with `let isLoading = true; let hasError = true; let data: Product[] | null = [];`. Write a `label()` that has to decide which of the three wins. Notice there is no honest answer.
   - Rewrite it as the `RequestState` union above (a tiny `Product` type is enough). Write `label(state: RequestState)` with a `switch`. In `"success"` read `data`. In `"error"` read `message`. Try to read `data` on the error branch and watch `tsc` refuse.
   - Add a `default` branch: `const exhausted: never = state;`. Then add `{ status: "empty" }` to the union. Confirm `tsc` fails until you handle `"empty"` or remove it.
4. Write without looking: what a discriminant is; why two booleans are dangerous; what `never` is for in a switch.

## Know for sure

- Impossible state
- Discriminant
- Exhaustiveness
- `never` in a switch
- Reducer as a pure state function

## Interview questions (attempt before feedback.md)

- **Q087:** Why can multiple boolean flags create invalid combinations?
- **Q088:** What makes a union discriminated?
- **Q089:** How can an exhaustive check help during future changes?

## Next

Open [mini-project.md](mini-project.md) in this folder.
