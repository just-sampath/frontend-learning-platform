# Mini-project: Accessible account form

intended weekday: Tuesday

Time box: 60 to 75 minutes. Stop at pass criteria. Appearance can be plain.

## Scenario

A staff intranet needs a small account form. People will tab through it. A manager will later change the email and hit a "already taken" conflict from the server.

## Picture the finished result

Use a narrow account form with a visible title and one Save action. Client errors sit below their fields after submit. The simulated email conflict appears in the same place as a normal email error. A successful save shows confirmation near the form and does not leave stale errors behind.

```text
┌ Account details ──────────────────────┐
│ Name                                 │
│ [                                  ] │
│ Enter your name.                     │
│ Email                                │
│ [manager@example.com               ] │
│ That email is already in use.        │
│ Password                             │
│ [                                  ] │
│ Use at least 8 characters.           │
│ [Save account]                       │
└──────────────────────────────────────┘
```

Study error placement in the [GOV.UK error message guidance](https://design-system.service.gov.uk/components/error-message/). Tests should prove what a keyboard user experiences, including Enter submission and server conflict.

## Must work

- Name, email, password, Save
- Visible labels on every field
- Client validation: empty name, malformed email, password shorter than 8 characters
- Simulated server conflict on email (409-shaped): show the server string next to email
- Success text after a clean submit
- Keyboard submit (Enter in a field)

Store in `frontend-labs/week-10-account-form/`. React **19.2**, Vite **8**, Vitest, Testing Library, `user-event`. Mantine is optional; native fields are enough.

## Pass criteria

- [ ] Tests find fields by label or role, not by CSS class or `testId` unless a control has no role (document why).
- [ ] Invalid client submit shows errors next to the fields.
- [ ] Correct values reach the submit callback.
- [ ] Server conflict renders on the email field.
- [ ] Tests do not read component state or a mock store.
- [ ] Keyboard submission is covered (`userEvent.keyboard('{Enter}')` or tab-and-enter).

## Constraints

- No real backend.
- No screenshot assertions.
- Do not wrap every input in a custom component "for test ids".

## Out of scope

- Password strength meter
- OAuth
- Mantine theme work

## Next

Open [main-integration.md](main-integration.md).
