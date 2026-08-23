# Day 1: Values, equality, null and undefined

intended weekday: Monday

## Time

60 to 75 minutes. Stop when the timer ends.

## The idea

A **value** is the data a program works with. JavaScript has two kinds.

A **primitive** is a single piece of data: `string`, `number`, `boolean`, `null`, `undefined`, `symbol`, `bigint`. The variable box holds the value itself.

A **reference** value is an object (including arrays and functions). The variable box holds an arrow to the object, not a private copy of its insides.

```
Primitive: the box holds the number:

  ┌─────────┐
  │ price   │  7
  └─────────┘

Assigning `let copy = price` copies 7 into a new box.
Changing `copy` leaves `price` at 7.

Reference: the box holds an arrow:

  ┌─────────┐         ┌──────────────────────┐
  │ sticker │ ──────► │ { name: "Park" }     │
  └─────────┘         └──────────────────────┘
  ┌─────────┐                ▲
  │ alias   │ ───────────────┘
  └─────────┘

Assigning `let alias = sticker` copies the arrow.
`alias.name = "River"` also changes `sticker.name`.
```

`===` (**strict equality**) asks: same type, same value? It does not convert types.

`==` (**loose equality**) converts types first. That conversion is **coercion**: turning a value into another type without you writing `Number(...)` or `String(...)`. `"" == 0` is `true`. `"" === 0` is `false`. Use `===` in code you write this week.

`undefined` means "no value was set": a missing argument, a missing property, a variable declared with `let` and not assigned.

`null` means "we set this to empty on purpose".

`null == undefined` is `true` (loose). `null === undefined` is `false`.

## Wrong model

"If two variables print the same, they are the same box."

Two objects with the same fields are still two objects. `===` on objects asks whether the arrows point at the same place.

## Tasks

1. Read: [MDN: storing values in variables](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Variables) (15 min). Focus on types and `const` / `let`.
2. Read: [MDN: equality comparisons and sameness](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Equality_comparisons_and_sameness) (15 min). You can skim `Object.is` after you understand `===` and `==`.
3. Experiment in a throwaway `frontend-labs/week-03-scratch/scratch.js` and run `node scratch.js` (20 min):
   - Create an object. Point a second variable at it. Change a field through the second name. Log the first name.
   - Copy with `{ ...original }`. Change the copy. Log the original.
   - Log these six comparisons: `"" == 0`, `"" === 0`, `0 == false`, `0 === false`, `null == undefined`, `null === undefined`.
   - Write the six results in your notes before you look anything up.
4. Write without looking: primitive vs reference; when `===` and `==` disagree; how `null` differs from `undefined`.

## Know for sure

- Primitive vs reference
- Copying a primitive copies the value
- Copying an object copies the arrow
- `{ ...obj }` is a **shallow** copy: one level of fields, nested objects still shared
- `===` vs `==` (coercion)
- `null` vs `undefined`

## Interview questions (attempt before feedback.md)

- **Q041:** What is the difference between primitive and reference values?
- **Q042:** What is the difference between `===` and `==`?
- **Q043:** How do `null` and `undefined` differ?

## Next

Open [mini-project.md](mini-project.md) in this folder.
