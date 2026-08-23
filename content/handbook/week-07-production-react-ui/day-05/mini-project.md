# Mini-project: Team directory shell

intended weekday: Friday

Time box: 60 to 75 minutes. Stop at pass criteria. Appearance can be plain.

## Scenario

A small company directory: people cards, a search field, a member detail modal, and a colour-scheme control. The point is the shell and the provider, not a HR product.

Store in `frontend-labs/week-07-team-directory/`.

Mantine 9, React 19.2, Vite 8.

## Must work

- `MantineProvider` and a `createTheme` (primary colour, default radius, font family)
- Responsive `AppShell` (header + navbar; burger on small screens)
- Search field using Mantine `TextInput` directly
- Member cards and an empty state when search matches nobody
- A modal with working keyboard dismiss (Escape, focus return: use Mantine `Modal`)
- A notification or inline success text after a dummy "copy email" action
- Status or department shown with text, not colour alone
- No `MyInput` / `MyButton` wrappers

A `DepartmentBadge` that maps a department union to a label is allowed: that is domain meaning.

## Pass criteria

- [ ] Navbar collapses or hides on a narrow viewport and can be opened.
- [ ] Modal traps focus and closes with Escape.
- [ ] Theme values live in one `createTheme` object, not random hex on each card.
- [ ] Library primitives are used directly, except any domain badge you can justify in a comment.
- [ ] Empty search is empty, not an error.
- [ ] Colour is not the only signal for department or status.

## Constraints

- No Redux.
- No IssueOps copy-paste of the whole app.

## Out of scope

- A real people API
- Wrapping Mantine "for the future"

## Next

Open [main-integration.md](main-integration.md). Read the PM request first.
