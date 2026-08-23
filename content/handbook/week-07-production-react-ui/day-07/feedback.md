# Day 7 feedback

intended weekday: Sunday

Attempt all five weekly questions before reading these final two answers. Saturday's feedback contains the first three.

## Model answers

**Q139: How would you evaluate Mantine against another UI library?**

Mental model: Compare the jobs you needed: labelled inputs, AppShell, overlays, theme tokens, React 19.2 support, docs, bundle, and how well it sits next to React Hook Form. Do not compare marketing pages.

Example: Mantine 9 gave IssueOps AppShell, TextInput with `error`, Modal, and a colour-scheme provider without building those. A CSS-utility library would have made the form your problem again. A heavier kit that wants you to wrap every input would have conflicted with day 5.

Failure / tradeoff: Switching later is expensive either way. Evaluate on the screens you have (list, form, shell), not on a hypothetical design system. Accessibility behaviour in overlays matters more than matching a Figma kit.

**Q140: How would you prevent IssueOps from turning into one large component?**

Mental model: Pages coordinate. Feature folders hold types, schema, API, and UI. Filters write the URL. The form is one component with two default-value sources. Fetch stays in the page (this week), not inside the table cells. Wrap only domain widgets.

Example: `IssueListPage` reads params, fetches, and renders `IssueFilters`, `IssueListStats`, `IssueTable`, `EmptyState`. `IssueForm` does not fetch the list.

Failure / tradeoff: Splitting too early creates `helpers` and `MyInput`. Splitting too late produces an 800-line page that owns URL, Zod, fetch, and layout. Extract at the boundaries you already named in the state map.

(Q136 to Q138 answers are in day-06 feedback.)

## Weekly retrospective

- What can I now build without a tutorial?
- Which concept can I explain with a project example and failure mode?
- Where did time exceed the plan?
- Was the cause knowledge, setup, debugging, scope, perfectionism, or fatigue?
- Which unfinished item blocks next week?
- What can move to Recovery or Optional?
- What is next week's first 20-minute action?
- Did I protect sleep and Sunday rest?

## Weekly score

- Learning gate, 0 to 10:
- Main-project gate, 0 to 10:
- Interview gate, 0 to 10:
- Debugging evidence, 0 to 10:
- Schedule sustainability, 0 to 10:

Use [recovery.md](../../00-orientation/recovery.md) if two weeks are Red or the same delay pattern appears three times.
