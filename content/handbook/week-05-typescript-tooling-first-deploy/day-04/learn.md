# Day 4: Type erasure, Zod, and the trust boundary

intended weekday: Thursday

## Time

60 to 75 minutes. Stop when the timer ends.

## The idea

TypeScript types do not get sent to the browser.

The compiler reads your types, checks your files, then writes JavaScript. In that JavaScript the interfaces are gone, the unions are gone, and the name `Product` is gone. That wiping-away is **type erasure**. Types disappear at runtime. They were never a lock on live data. They were instructions to the compiler.

So this cannot protect you:

```ts
const data: Product[] = await response.json();
```

or:

```ts
return data as Product[];
```

`response.json()` is a value the server chose. The annotation is a hope. After compilation, hope is not in the bundle.

A **trust boundary** is a place data arrives from outside your typed files: `fetch`, `localStorage`, query strings, a JSON file on disk. You do not trust it until **runtime** code inspects it: code that still exists after compilation.

**Zod 4** is a library that describes a shape and checks real values against it. You write a schema. `.parse` throws if the value does not match. `.safeParse` returns a discriminated union: `{ success: true; data } | { success: false; error }`. You can infer the TypeScript type from the schema with `z.infer<typeof schema>`.

Pin Zod **4**. Import:

```ts
import { z } from "zod";
```

A later week may need `zod/v4` for a form resolver. Not this week.

Install `zod@4` in the scratch folder for today's experiment.

## Wrong model

"I typed the fetch return as `Product[]`, so the server cannot lie."

The server did not compile your TypeScript. The browser runs JavaScript. The interface is already gone.

## Tasks

1. Read: [Everyday Types: Type Assertions](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#type-assertions) (10 min). An assertion is the compiler agreeing to believe you. It is still erased.
2. Read: [Zod: defining schemas and parsing](https://zod.dev/) (20 min). Focus on `z.object`, `.parse`, `.safeParse`, and `z.infer`. Skim the rest.
3. Experiment (25 min):
   - Write a `Product` interface and a `discount(p: Product)` function in `erase.ts`. To emit JavaScript, set `"noEmit": false` and `"outDir": "dist"` in this folder's `tsconfig.json` for the experiment. Run `npx tsc` with **no** filename (TypeScript 7.0 refuses `tsc erase.ts` when a `tsconfig.json` exists). Open the `.js` file under `dist`. Confirm the interface is not there. Put `noEmit` back afterwards if you need it.
   - In a second snippet, `JSON.parse('{"id":1}') as Product` and pass it to `discount`. Compile succeeds. Running it misbehaves (`price` is missing). That is erasure plus an assertion.
   - Install Zod 4. Write `const productSchema = z.object({ id: z.string(), price: z.number() })`. `safeParse` the same malformed JSON. Confirm `success` is false. `safeParse` a valid object and hover `result.data`.
4. Write without looking: what type erasure means in one sentence; where a trust boundary is; `parse` versus `safeParse`.

## Know for sure

- Type erasure (types disappear at runtime)
- Trust boundary
- Schema
- `parse` versus `safeParse`
- User-facing error versus diagnostic detail

## Interview questions (attempt before feedback.md)

- **Q090:** Why cannot a TypeScript interface validate a network response at runtime?
- **Q091:** Where should network-response validation occur?
- **Q092:** How should an application present malformed server data?

## Next

Open [mini-project.md](mini-project.md) in this folder.
