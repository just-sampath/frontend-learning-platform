# Day 1 feedback

intended weekday: Monday

Attempt questions closed book first.

## Model answers

**Q081: What is the difference between `unknown` and `any`?**

Mental model: Both mean "this value is not specified yet." `any` turns checking off, so you can read any property and pass the value anywhere. `unknown` stays unsafe until you narrow it. The compiler refuses property access until you prove the shape.

Example: Product Explorer's `response.json()` should be treated as `unknown`. The shipment mini-project took unknown JSON and narrowed before reading `location`.

Failure / tradeoff: `any` makes a red error go away and lets a malformed catalogue crash later in a renderer. Spreading `any` into typed functions poisons their parameters.

**Q082: How does TypeScript narrow a union?**

Mental model: Narrowing is a runtime check the compiler understands. After `typeof x === "string"`, or after `status === "delivered"`, TypeScript treats the value as that member inside the block. Outside the block, it is still the full union.

Example: A shipment with `status: "delayed"` lets you read `reason` only in that branch. The `"delivered"` branch has `deliveredAt`, not `reason`.

Failure / tradeoff: A check TypeScript cannot follow (a boolean you computed two functions away, without a type predicate) leaves the union wide, and you start reaching for assertions.

**Q083: When would you use a union instead of a boolean flag?**

Mental model: A union lists the legal cases. A boolean only says yes or no, so two flags can be true together (`isLoading` and `hasError`) or false together when you still have leftover data.

Example: Shipment status as `"in-transit" | "delivered"` rather than `isInTransit` plus `isDelivered`. Product Explorer's request status will follow the same idea on Wednesday.

Failure / tradeoff: Booleans look smaller. They hide impossible combinations until a renderer tries to show a spinner and an error at the same time.

## Retro

- Built:
- Built without help:
- Still unclear:
- Bug / incident:
- Tomorrow's first ten minutes: open day-02 `learn.md` (generics and `keyof`)

## If you missed this day

Resume with this day folder. Do not skip ahead.
