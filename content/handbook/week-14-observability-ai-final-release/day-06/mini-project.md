# Saturday release audit

intended weekday: Saturday

There is no separate product. Use the release audit as the practical gate. Re-run the [on-call packet](../../fixtures/on-call-packet.md) and [stale-closure review](../../fixtures/stale-closure-pr.md) after the release candidate is built.

- [ ] Test the onboarding-to-success journey.
- [ ] Interrupt and resume a stream without duplicate logs.
- [ ] Verify session-expiry or authentication recovery while editing.
- [ ] Capture one monitored error and resolve it to source.
- [ ] Record remaining limits without disguising them as production scale.
