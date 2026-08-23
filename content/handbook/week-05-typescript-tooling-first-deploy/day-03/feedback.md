# Day 3 feedback

intended weekday: Wednesday

Attempt questions closed book first.

## Model answers

**Q087: Why can multiple boolean flags create invalid combinations?**

Mental model: Each boolean is independent. Two of them describe four combinations. Three describe eight. Several of those combinations are nonsense (`isLoading` and `hasError` both true, or both false while `data` is still yesterday's list).

Example: Product Explorer before today's slice could, in principle, show a spinner over an error over a list. The upload queue cannot be `succeeded` and `failed` on one file if those are two variants of one union.

Failure / tradeoff: Independent flags are quick to add (`isRetrying`, `isStale`). Each flag multiplies the state space. Prefer a new union member over a new boolean.

**Q088: What makes a union discriminated?**

Mental model: Every object in the union shares a field with a **literal** type (`status: "loading"` versus `status: "error"`). Checking that field narrows the rest of the object, including which extra fields exist.

Example: `{ status: "success"; data: Product[] } | { status: "error"; message: string }`. After `state.status === "success"`, `state.data` is in scope. The upload item's `progress` exists only when `state === "uploading"`.

Failure / tradeoff: A union of `Product | string | null` has no shared tag. You can still narrow it with `typeof`, but you do not get field-level exhaustiveness the same way. Prefer a tag for application state.

**Q089: How can an exhaustive check help during future changes?**

Mental model: After every known case, the leftover value has type `never`. If a teammate (or future you) adds `"empty"` to the union, the `never` assignment fails until the new case is handled.

Example: Product Explorer's request renderer with a `never` default. Adding `"empty"` as a first-class state would break the switch until you draw an empty view. The upload queue's render switch should fail the same way if you add `"paused"`.

Failure / tradeoff: A `default` that returns `""` and swallows the leftover compiles forever and hides the new status. Exhaustiveness is only as good as the `never` check.

## Retro

- Built:
- Built without help:
- Still unclear:
- Bug / incident:
- Tomorrow's first ten minutes: open day-04 `learn.md` (type erasure and Zod)

## If you missed this day

Resume with this day folder. Do not skip ahead.
