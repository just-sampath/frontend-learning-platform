# Day 1: JSX, components, props, and composition

intended weekday: Monday

## Time

60 to 75 minutes. Stop when the timer ends.

## The idea

A **component** is a JavaScript function that returns UI. React calls it. You do not call it as a constructor.

**JSX** is the HTML-looking syntax inside that function. It is not a string. It compiles to function calls. `className` is the DOM `class` attribute. `htmlFor` is the `for` attribute on a label.

A **prop** is an input. The parent passes it. The child reads it. The child does not write back into the object it was given.

**Composition** means a parent renders children: a page owns sections, a section owns items. **One-way data** means values flow down. If a child needs the parent to change something, the parent passes a function. There is no two-way binding in this week.

A useful component boundary names a domain idea (`MenuItem`, `TaskList`), not a CSS box (`BlueDiv`).

This week uses **React 19.2** on **Vite 8** with **TypeScript 7.0**. Confirm those numbers when you scaffold. Do not add a router.

## Wrong model

"A component is a reusable snippet of HTML, so I can change props inside the child to update the page."

Props are a snapshot for this render. Changing them in the child does not notify the parent. The parent owns the data.

## Tasks

1. Read: [React: Your first component](https://react.dev/learn/your-first-component) (15 min).
2. Read: [React: Passing props to a component](https://react.dev/learn/passing-props-to-a-component) (15 min). Skim [React versions](https://react.dev/versions) and confirm the pin is 19.2 (3 min).
3. Experiment in a throwaway Vite app at `frontend-labs/week-06-scratch/` (25 min):
   - Scaffold with `npm create vite@latest week-06-scratch -- --template react-ts`. Check `package.json` for Vite 8, React 19.2, TypeScript 7.0. Bump if the template is older, then `npm install` and `npm run dev`.
   - A `Hello` component with a typed `name` prop, rendered twice with different names.
   - A `Panel` component that takes `title` and `children`. Put `Hello` inside it. That is composition.
   - In `Hello`, try assigning `props.name = "x"`. Note the TypeScript error or the runtime silence. Put the name back under the parent.
4. Write in your notes, without looking: what a component is, what a prop is, which way data moves.

## Know for sure

- JSX
- Component
- Prop
- `children`
- Composition
- One-way data
- Pins: Vite 8, React 19.2, TypeScript 7.0

## Interview questions (attempt before feedback.md)

- **Q101:** What is a React component?
- **Q102:** How does data normally move through a React tree?
- **Q103:** What makes a useful component boundary?

## Next

Open [mini-project.md](mini-project.md) in this folder.
