# Mini-project: Workshop registration

intended weekday: Wednesday

Time box: 60 to 75 minutes. Stop at pass criteria. Appearance can be plain.

## Scenario

A workshop needs a registration form. People will submit from a phone. Errors must be readable without colour.

Fields:

- Name
- Email
- Experience level (select)
- Session (select)
- Accessibility requirements (textarea, optional)
- Terms agreement (checkbox, required)

Store in `frontend-labs/week-07-workshop-registration/`.

Use React Hook Form 7, Zod 4, and `@hookform/resolvers`. Native controls are enough. Mantine is optional.

## Must work

- One Zod schema. Form values inferred from it.
- Field errors associated with their controls (`id` + `aria-describedby`, or equivalent).
- A simulated server that rejects one reserved email (for example `taken@example.com`) with a field error after a short delay.
- Submit button disabled while the fake request is in flight.
- A reset that restores the initial values.

## Pass criteria

- [ ] Invalid submit shows field-specific messages, not one blob at the top only.
- [ ] The first invalid field can be found with the keyboard.
- [ ] Error text is tied to its field for assistive technology.
- [ ] A valid submit produces a typed value (log it or show a success region).
- [ ] The reserved email shows a *server* message, distinct from the "invalid email" schema message.
- [ ] Double-clicking submit does not fire two in-flight requests.

## Constraints

- No real backend.
- No Redux.

## Out of scope

- Payment
- Multi-page wizard
- Saving to `localStorage`

## Next

Open [main-integration.md](main-integration.md).
