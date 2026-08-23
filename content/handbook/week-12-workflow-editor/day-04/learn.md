# Day 4: Discriminated config and dirty forms

intended weekday: Thursday

## Time

60 to 75 minutes. Stop when the timer ends.

## The idea

Each node type needs different fields. A trigger has an event name. An action has a target. A condition has an expression. A delay has a duration. End has no editable configuration but remains an explicit terminal type. That is a **discriminated union**: a shared `type` field that tells TypeScript (and Zod) which configuration shape is legal.

**Form state** is what the user is typing. **Saved configuration** is what the graph currently stores for that node. They are not the same object. React Hook Form holds the form. The reducer holds the saved configuration. Saving copies form values into the node. Cancelling reloads from the node.

**Dirty** means the form no longer matches the saved configuration. If the user selects another node while dirty, warn: save, discard, or stay. Silent replacement is data loss.

**Derived validation badges** come from `validateWorkflow(document)`. If the issue list names this node id, the node and the drawer show a badge. Do not keep a parallel `errorsById` that you forget to update.

Do not put the live form into a `useEffect` that writes the graph on every keystroke. That makes every typo a graph mutation and fights dirty state. Save and cancel are events, not an effect.

Mantine 9 draws the drawer. React Hook Form 7 plus Zod 4 validate the fields. Use `@hookform/resolvers` with `zod/v4` if the resolver needs that import. Do not wrap every `TextInput`.

## Wrong model

"The node *is* the form. `value={node.config.eventName}` on every input, `onChange` writes the graph, selection can change whenever."

You will lose half-edited fields, and the graph will fail validation while the user is still typing.

## Tasks

1. Read: [TypeScript: narrowing, discriminated unions](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#discriminated-unions) (15 min). Re-read that section even if you opened the page on Monday.
2. Read: [React Hook Form: get started](https://react-hook-form.com/get-started) (15 min). Note `defaultValues`, `reset`, and `formState.isDirty`.
3. Read: [Zod](https://zod.dev/) (10 min). Find discriminated unions / object schemas. Stop before the rest of the API catalogue.
4. Experiment in a throwaway form (15 min), no canvas required:
   - Two fake types, two schemas. Changing a select resets fields with `reset`.
   - Edit a field. Log `isDirty`. Switch type without warning once, then add a confirm. Write what you would have lost.
5. Write without looking: why form state is separate, how `type` narrows config, what a dirty selection change must do.

## Know for sure

- Discriminated configuration
- Form state versus saved node configuration
- `reset` on selection change
- Dirty warning
- Derived badges from `validateWorkflow`
- No effect that copies the form into the graph on every keystroke

## Interview questions (attempt before feedback.md)

- **Q230:** Why should form state remain separate from saved node configuration?
- **Q231:** How would you type different configurations for different node types?
- **Q232:** What should happen when selection changes while a configuration form is dirty?

## Next

Open [mini-project.md](mini-project.md) in this folder.
