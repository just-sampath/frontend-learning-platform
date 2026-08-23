# Mini-project: Shipment Status Viewer

intended weekday: Monday

Time box: 60 to 75 minutes. Stop at pass criteria. Appearance can be plain.

## Scenario

A warehouse coordinator pastes a JSON shipment record (or loads a fixture file) and needs to see one honest status.

Statuses:

- Label created: needs `id` and `createdAt`
- In transit: needs `id` and `location`
- Delayed: needs `id` and `reason`
- Delivered: needs `id` and `deliveredAt`
- Invalid shipment data: anything else, including missing fields and unknown status strings

Store in `frontend-labs/week-05-shipment-status/`.

## Picture the finished result

Put the JSON input or fixture selector on the left and the interpreted shipment on the right. The status panel shows the shipment ID, one clear status label, and only the detail that belongs to that status. Invalid data replaces the status panel with a readable error. It must never display a confident delivery state from unverified fields.

```text
┌ Shipment input ──────────┐  ┌ Shipment SH-204 ───────┐
│ Fixture [In transit ▾]  │  │ Status: In transit     │
│ {                       │  │ Current location       │
│   "status": "..."      │  │ Pune sorting centre   │
│ }                       │  └────────────────────────┘
│ [Check shipment]        │
└─────────────────────────┘  Invalid: Cannot read this shipment.
```

Use the [GOV.UK tag guidance](https://design-system.service.gov.uk/components/tag/) to study short, non-interactive status labels. The TypeScript narrowing and honest invalid state are more important than colour.

## Must work

- External input begins as `unknown` (paste, `JSON.parse`, or a fixture loaded as unknown)
- Shipment status is a finite union, not a free string and not a boolean
- Code narrows before it reads status-specific fields
- Each valid status has a visible presentation (plain HTML is enough)
- Invalid values produce a safe error state the coordinator can read
- At least four fixtures: one per valid status, plus one malformed record

## Pass criteria

- [ ] Input is typed `unknown` at the boundary.
- [ ] Status is a union of literal values (or a discriminated union of objects).
- [ ] Status-specific fields are read only after narrowing.
- [ ] A malformed fixture does not throw an uncaught exception out of the viewer.
- [ ] No `as Shipment` (or similar) bypasses the check.
- [ ] `npx tsc --noEmit` succeeds with `strict` true.

## Constraints

- TypeScript 7.0, `strict` true.
- Vanilla TypeScript. Compile with `tsc` and open HTML, or a tiny Vite 8 app.
- No React.
- No Zod yet (that is Thursday). A handwritten type guard or switch is the point.

## Out of scope

- A real courier API
- Maps or tracking animation
- Sharing types with Product Explorer

## Next

Open [main-integration.md](main-integration.md).
