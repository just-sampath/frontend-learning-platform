# Day 1: Stories, folders, and state categories

intended weekday: Monday

## Time

60 to 75 minutes. Stop when the timer ends.

## The idea

A **user story** is one slice of behaviour, written from a person's point of view, with a reason: "As a platform engineer, I want to filter the queue by priority, so that I can work the urgent items first."

An **acceptance criterion** is a check a stranger could perform without reading your mind. "The page feels fast" is not one. "Changing priority writes `priority` into the URL and the table shows only matching rows" is one.

A **feature folder** groups the files that change for the same reason. Issue types, the issue form, and the issue API sit under `features/issues/`. They are not scattered through `components/`, `helpers/`, and `misc/`.

**State** is not one bucket. Before you write `useState`, name the category:

- **Local**: one component owns it (a dialog open flag).
- **URL**: refresh and share must keep it (search, filters, page).
- **Form**: a draft the user is editing (React Hook Form, not a pile of `useState`).
- **Server**: the source of truth is elsewhere (issue records). This week you fetch it in the page. You do not cache it yet.
- **Ephemeral**: a toast, a hover, a spinner pulse. It can vanish on refresh.

This week's project will use all five. Mixing them is how a list page becomes one giant component.

## Wrong model

"I will put everything in one React context (or one store) so any component can read it."

That hides who owns the data. Filters then fight the URL. Form keystrokes then fight the form library. Server lists then go stale in two places.

## Tasks

1. Read: [React: Thinking in React](https://react.dev/learn/thinking-in-react) (15 min). Stop after you can name UI, data, and state as separate steps.
2. Read: [React: Choosing the State Structure](https://react.dev/learn/choosing-the-state-structure) (15 min). Focus on "avoid redundant state" and "don't mirror props."
3. Experiment in a throwaway file (20 min):
   - Write eight labels: search text, current page, the issues array, form title, "delete" dialog open, colour scheme, a toast message, the logged-in user (not built this week).
   - Next to each, write local / URL / form / server / ephemeral.
   - Change one label's category and write what breaks (example: search as local state: refresh loses the filter).
4. Write without looking: what a testable acceptance criterion contains; why a feature folder beats `helpers.tsx`; the five state categories.

## Know for sure

- User story
- Observable acceptance criterion
- Feature folder
- Local, URL, form, server, ephemeral state
- Server state is not "a `useState` array we happen to fill from `fetch`" in disguise: this week it *looks* like that, and that is the problem week 8 will name

## Interview questions (attempt before feedback.md)

- **Q121:** How do you decide whether state should be local, URL, form, server, or ephemeral?
- **Q122:** What makes an acceptance criterion testable?
- **Q123:** Why can organising by feature be useful?

## Next

Open [mini-project.md](mini-project.md) in this folder.
