# Main project: today's slice

intended weekday: Friday

Project: Product Explorer (phase 2 of 3)

## Add

1. Create `src/state/favouritesStorage.js`. Save an envelope such as `{ version: 1, productIds: [...] }` under one named key. The module owns the key, version, parsing, shape checks, load, save, and recovery.
2. On startup, convert the loaded ID array into the in-memory favourite Set. Save after each change. Unknown version, corrupt JSON, non-array IDs, or non-string IDs must recover to an empty set without crashing.
3. When search text or category changes, reset page to 1 in the URL and in memory. Sort may retain the page if documented.
4. Apply the stale-fetch incident: abort the prior request, ignore `AbortError`, and optionally guard painting with a request generation number. Reproduce on Slow 3G before claiming the repair.
5. Record symptom, reproduction, wrong assumption, cause, fix, and prevention in today's feedback.

## Done when

- [ ] Refresh restores favourite button state from the versioned envelope.
- [ ] A future version and deliberately corrupt JSON both recover without a crash.
- [ ] Changing search or category from page 4 produces page 1.
- [ ] Fast consecutive searches never paint the older result last.
- [ ] No secret or filtered product array is stored.

## Do not

- Read or write storage outside `favouritesStorage.js`.
- Skip the Slow 3G reproduction.
- Add TypeScript, Zod, React, or deployment.

## Next

Questions Q072 and Q075, incident notes, then [feedback.md](feedback.md).
