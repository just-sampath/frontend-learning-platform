# Day 1 feedback

intended weekday: Monday

Attempt questions closed book first.

## Model answers

**Q121: How do you decide whether state should be local, URL, form, server, or ephemeral?**

Mental model: Ask who needs it after refresh, who owns the source of truth, and whether it is a draft. Local is one component. URL is shareable and restorable. Form is an in-progress edit. Server data is remote. Ephemeral can disappear without lying to the user.

Example: IssueOps search, status, priority, sort, and page go in the URL. The create-form title goes in React Hook Form. Issue records are fetched in the page this week. A delete-confirm dialog is local.

Failure / tradeoff: Search in `useState` dies on refresh. Issue records copied into global state this week will drift from the next fetch. Putting keystrokes in a store fights the form library.

**Q122: What makes an acceptance criterion testable?**

Mental model: A person who was not in your head can watch the UI (or a test) and say pass or fail. It names the action, the visible result, and the failure case.

Example: "Given a list with mixed priorities, choosing High writes `priority=high` into the URL and hides Low rows" is testable. "The filters should be intuitive" is not.

Failure / tradeoff: Vague criteria hide unfinished work until demo day. Over-precise pixel criteria waste the week on polish.

**Q123: Why can organising by feature be useful?**

Mental model: Files that change for the same product reason should live together. An issue field change touches types, schema, form, and API: not four unrelated dump folders.

Example: `features/issues/` holds `types/issue.ts`, `schemas/issueSchema.ts`, `components/IssueForm.tsx`, and `api/issuesApi.ts`.

Failure / tradeoff: A `helpers` folder becomes a magnet. Feature folders that wrap every Mantine primitive (`MyButton`) are the opposite mistake: a fake boundary with no domain meaning.

## Retro

- Built:
- Built without help:
- Still unclear:
- Bug / incident:
- Tomorrow's first ten minutes: open day-02 `learn.md` (routes and search params)

## If you missed this day

Resume with this day folder. Do not skip ahead.
