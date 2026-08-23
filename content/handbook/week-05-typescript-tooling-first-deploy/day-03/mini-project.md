# Mini-project: File Upload Queue

intended weekday: Wednesday

Time box: 60 to 75 minutes. Stop at pass criteria. Appearance can be plain.

## Scenario

A receptionist queues files for a document store. Each file is in exactly one state. Buttons must match that state.

States:

- Queued
- Uploading, with a progress percentage
- Succeeded, with a URL
- Failed, with a message
- Cancelled

Store in `frontend-labs/week-05-upload-queue/`.

## Picture the finished result

Show queued files as a vertical list. Every row keeps the filename on the left, its state in the middle, and only legal actions on the right. An uploading row adds a labelled progress value. A succeeded row shows its URL. A failed row shows the message and Retry. Cancelled files have no Start action unless your transition rules explicitly allow it.

```text
┌ File upload queue ──────────────────────────────────┐
│ invoice.pdf   Queued                     [Start] [Cancel]
│ photo.jpg     Uploading  45%  [████░░░░]          [Cancel]
│ notes.txt     Failed: connection lost             [Retry]
│ report.pdf    Succeeded  /files/report.pdf               │
│ draft.docx    Cancelled                                  │
└────────────────────────────────────────────────────┘
```

Study the relationship between process and status in the [Material progress indicator guidance](https://m3.material.io/components/progress-indicators/overview). The reducer must remain the single owner of legal state transitions.

## Must work

- A discriminated union (a shared tag such as `state` or `status`)
- Progress exists only on the uploading variant
- URL exists only on the succeeded variant
- Visible list of files
- Controls that match legal transitions only: start from queued, cancel from queued or uploading, retry from failed. Do not show "retry" on success.
- A reducer: `(queue, action) => nextQueue`. Fake the upload with a timer or a button that sets progress; no real network required
- An exhaustive render switch

Simulate two files. One succeeds. One fails. One can be cancelled.

## Pass criteria

- [ ] A file cannot be succeeded and failed in the same object.
- [ ] Progress is not on the success or error variants.
- [ ] Success URL is not on the queued variant.
- [ ] Every state is rendered (exhaustive switch or equivalent).
- [ ] Illegal transitions leave state unchanged (or are impossible to click).
- [ ] At least three reducer cases have a small test or a logged assertion (success, failure, cancellation).
- [ ] `npx tsc --noEmit` succeeds with `strict` true.

## Constraints

- TypeScript 7.0, `strict` true.
- Vanilla TypeScript. No React.
- No real file upload API.

## Out of scope

- Drag and drop polish
- Multi-megabyte progress from a server
- Sharing types with Product Explorer

## Next

Open [main-integration.md](main-integration.md).
