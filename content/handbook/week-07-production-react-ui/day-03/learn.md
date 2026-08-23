# Day 3: Forms, Zod, and field errors

intended weekday: Wednesday

## Time

60 to 75 minutes. Stop when the timer ends.

## The idea

**React Hook Form** owns form drafts: values, dirty flags, touched flags, submit, and field errors. You do not need a `useState` per input.

**Zod** is a runtime schema. TypeScript types are erased when the code runs. Zod still checks the values. Infer the form type from the schema (`z.infer<typeof issueSchema>`) so the rules and the type cannot silently disagree.

**Client validation** catches empty titles before the network. It cannot catch "this title already exists on the server."

A **server-field error** is a 409 (or similar) mapped onto a field with `setError('title', { type: 'server', message: '...' })`. It must sit next to that field, announced like any other error (`aria-invalid`, error text tied to the input).

**Create vs edit** is one form, two default-value sources. Empty defaults for create. Loaded issue for edit. Do not fork two almost-identical forms.

**Double submit** is two POSTs from a double click. Disable the submit control while `isSubmitting` is true.

Mantine inputs are controlled components. Wire them with `Controller` (day 5). Today, native inputs with `register` are enough to learn the form library.

## Wrong model

"If the schema passes, the server will accept it."

The schema does not know about other rows. Uniqueness, permissions, and stale data live on the server.

## Tasks

1. Read: [React Hook Form: Get started](https://react-hook-form.com/get-started) (15 min). Include the schema-validation section (`zodResolver`).
2. Read: [Zod](https://zod.dev/) (15 min). Skim objects, enums, and `z.infer`. This programme pins Zod **4**.
3. Read: [setError](https://react-hook-form.com/docs/useform/seterror) (5 min). Then the accessibility notes at the top of [Advanced usage](https://react-hook-form.com/advanced-usage) (5 min).
4. Experiment (20 min):
   - A two-field form (name, email) with `zodResolver`.
   - Submit empty: errors next to fields, first invalid field focused or findable.
   - After a valid client submit, fake a 409 and `setError` on email.
   - Log whether a second click fires while you `await` a 1s delay. Then disable the button with `isSubmitting`.
5. Write without looking: why client checks are not enough; how a 409 becomes a field error; create vs edit defaults.

## Know for sure

- `useForm`, `register` / `Controller`, `handleSubmit`, `formState.errors`, `isSubmitting`
- Zod schema vs TypeScript type
- Client vs server validation
- `setError` for server fields
- One shared form, different `defaultValues`

## Interview questions (attempt before feedback.md)

- **Q127:** Why is client-side validation insufficient by itself?
- **Q128:** How should server validation errors be shown in a form?
- **Q129:** What are the tradeoffs between controlled and uncontrolled inputs?

## Next

Open [mini-project.md](mini-project.md) in this folder.
