# Day 1 feedback

intended weekday: Monday

Attempt questions closed book first.

## Model answers

**Q201: How does the App Router map folders to routes?**

Mental model: Under `app/`, a directory path becomes a URL path. `page.tsx` is the UI for that URL. `layout.tsx` wraps it. Folders in parentheses are route groups: they organise files and do not appear in the URL. Square brackets are dynamic values.

Example: `flowops/web/app/(shell)/workflows/[workflowId]/page.tsx` is `/workflows/wf_123`. The `(shell)` group does not show in the path.

Failure / tradeoff: A folder without `page.tsx` is not a route. Putting the page one directory too high or too low is a 404 that looks like a "Next bug".

**Q202: What is the purpose of a layout?**

Mental model: A layout is shared UI for a segment and its children. It keeps state and DOM for the chrome while the child `page` changes. Nested layouts compose: root → group → feature.

Example: FlowOps root layout owns `html`, Mantine providers, and metadata. `(shell)/layout.tsx` owns AppShell. Onboarding uses a quieter nested layout without the full navbar.

Failure / tradeoff: Putting the workflow title in the shell layout freezes the wrong title on every child. Putting AppShell in every page remounts the chrome on each navigation.

**Q203: When should a route use a dynamic segment?**

Mental model: Use `[param]` when many resources share one UI and the identifier belongs in the URL (workflow, article, run). Use a static folder when there is one page (`/enter`, `/runs` as a list). Search params are for filters and sort, not for the primary record id.

Example: `/workflows/[workflowId]` is a segment. A status filter `?status=draft` is a search param on `/workflows`.

Failure / tradeoff: Encoding the workflow id only in client state means refresh and shareable links lose the record. Encoding filters as extra dynamic folders (`/workflows/draft/wf_123`) explodes the tree.

## Retro

- Built:
- Built without help:
- Still unclear:
- Bug / incident:
- Tomorrow's first ten minutes: open day-02 `learn.md` and find `AppShellFrame`

## If you missed this day

Resume with this day folder. Do not skip ahead.
