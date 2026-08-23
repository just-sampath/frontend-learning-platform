# Day 1: Types, unions, unknown and narrowing

intended weekday: Monday

## Time

60 to 75 minutes. Stop when the timer ends.

## The idea

TypeScript is JavaScript plus labels the compiler checks **before** the code runs.

A **type** describes what a value is allowed to be: `string`, `number`, `{ id: string }`. A **type alias** (`type Product = { ... }`) names a shape so you can reuse it. An **interface** also names an object shape. For this programme, use `type` for unions (`"idle" | "loading"`) and for Product-shaped objects. Either works for a single object; unions need `type`.

A **union** (`A | B`) means one of several possibilities, not all of them at once.

`any` turns the checker off. You can read any property and the compiler stays quiet. `unknown` means "I do not know yet." You must **narrow** it before you read fields.

**Narrowing** is proving which member of a union you have. `typeof value === "string"`, an equality check on a status field, and `Array.isArray` are narrowing. After the check, TypeScript treats the value as that member.

Types are labels for the compiler. They are not a lock on data that arrives later from a server. Tomorrow and Thursday go further. Today: stop using `any` as a shortcut, and prove a union member before you touch it.

Work in a throwaway folder `frontend-labs/week-05-scratch/`. Install TypeScript 7.0 (`npm install -D typescript@7`). Copy the `compilerOptions` from [project.md](../project.md). Do not copy `"include": ["src"]` here: this folder has no `src`. TypeScript 7.0 errors if you run `tsc scratch.ts` while a `tsconfig.json` is present; run `npx tsc --noEmit` with no extra filenames.

## Wrong model

"`any` is still a type, so the compiler will catch mistakes."

`any` is an escape hatch. Once a value is `any`, mistakes flow into the rest of the file.

## Tasks

1. Read: [TypeScript Handbook: Everyday Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html) (20 min). Read primitives, object types, unions, type aliases, and the `unknown` / `any` notes. You can skim enums.
2. Read: [TypeScript Handbook: Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html) (15 min). Stop after truthiness, `typeof`, and equality narrowing if time is short. Discriminated unions are Wednesday.
3. Experiment in `scratch.ts` (20 min):
   - Write `function dumpAny(value: any) { console.log(value.name.toUpperCase()); }`. Confirm `npx tsc --noEmit` accepts `dumpAny(42)`.
   - Write `function dumpUnknown(value: unknown) { console.log(value.name.toUpperCase()); }`. Confirm `npx tsc --noEmit` rejects it. Narrow with `typeof value === "object" && value !== null && "name" in value` (and a `typeof` check on `name`) until it compiles.
   - Write `type Flag = "on" | "off"`. Write a function that takes `Flag` and returns a string. Call it with `"on"`. Then try `"yes"` and read the error.
   - Annotate `JSON.parse('{"id":"p1"}')` as `unknown`, not as a Product. Try to read `.price`. Watch the error. That error is the point.
4. Write in your notes, without looking: `unknown` versus `any`; what a union means; one narrowing check you used.

## Know for sure

- Type alias versus interface (unions need `type`)
- Union
- Optional properties (`?`)
- `unknown` versus `any`
- Narrowing

## Interview questions (attempt before feedback.md)

- **Q081:** What is the difference between `unknown` and `any`?
- **Q082:** How does TypeScript narrow a union?
- **Q083:** When would you use a union instead of a boolean flag?

## Next

Open [mini-project.md](mini-project.md) in this folder.
