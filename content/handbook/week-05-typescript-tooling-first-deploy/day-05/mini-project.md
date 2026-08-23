# Mini-project: Support Queue Type Rescue

intended weekday: Friday

Time box: 60 to 75 minutes. Stop at pass criteria.

## Scenario

A support lead asked for a tiny ticket list. The first draft is unsafe on purpose. You copy the starter below and rescue it under strict TypeScript 7.0. Runtime behaviour for **valid** tickets must stay the same: open tickets still count as open, a missing assignee still needs a defined policy, summaries still exist.

Store in `frontend-labs/week-05-ticket-rescue/`. Copy the starter into `src/tickets.ts` (or `tickets.ts` at the root). Do not "clean" it before you have a failing `tsc` log.

## Starter (deliberately unsafe)

```ts
// tickets.ts: copy this. It is unsafe on purpose.

export type Ticket = any;

export function loadTickets(raw: any): Ticket[] {
  return raw as Ticket[];
}

export function openTicketCount(tickets: any): any {
  let n: any = 0;
  for (const t of tickets) {
    if (t.status == "open") n++;
    if (t.status == "Open") n++;
  }
  return n;
}

export function assigneeName(ticket: any) {
  return ticket.assignee.name.toUpperCase();
}

export function summarise(ticket: any) {
  if (ticket.status == "done") {
    return { ok: true, id: ticket.id };
  }
  if (ticket.status == "open") {
    return { id: ticket.id, assignee: ticket.assignee };
  }
  return ticket;
}

export const sample: any = [
  { id: "t1", status: "open", assignee: { name: "Sam" } },
  { id: "t2", status: "done", assignee: { name: "Riley" } },
  { id: "t3", status: "open", assignee: null },
  { id: "t4", status: "blocked", assignee: { name: "Jo" } },
];
```

## Picture the finished result

Keep the rescue UI intentionally plain. A Load sample control selects valid or malformed data. The safe ticket list shows ID, summary, status, and the assignee policy. Above it, show the open count. When input is rejected, replace the list with a short boundary error and keep the app running.

```text
┌ Support queue type rescue ─────────────────────────┐
│ Sample [Valid tickets ▾] [Load]                   │
│ Open tickets: 2                                  │
│                                                  │
│ T-101  Login issue       Open     Maya           │
│ T-102  Refund request    Done     Unassigned     │
│ T-103  Export blocked    Open     Arun           │
│                                                  │
│ Invalid version: Ticket data was rejected safely.│
└──────────────────────────────────────────────────┘
```

Use the key and value treatment in the [GOV.UK summary list](https://design-system.service.gov.uk/components/summary-list/) as a readability reference. The real result is strict TypeScript and a checked `unknown` boundary, not a styled dashboard.

## Must work

- Strict `tsc` on the rescued module
- `Ticket` is a real type, not `any`
- Status is a union of string literals (`"open" | "done" | "blocked"` is enough; normalise `"Open"` at the boundary or treat it as invalid)
- `assignee` may be missing or `null`; `assigneeName` must not crash
- `summarise` returns one consistent shape
- `loadTickets` takes `unknown` and checks before returning `Ticket[]` (handwritten guards are enough; Zod is allowed but not required)
- Valid samples still produce the same open count you would have expected from the starter (two open tickets if you accept only lowercase `"open"` after a normalise step, or document the policy)

## Pass criteria

- [ ] `npx tsc --noEmit` succeeds with `strict` true.
- [ ] No unexplained `any` remains.
- [ ] Assertions are gone, or each leftover assertion sits at a verified boundary with a comment that names the check above it.
- [ ] Status values form a union.
- [ ] Null and undefined assignees are handled on purpose.
- [ ] Runtime behaviour for valid data matches the policy you wrote.

## Constraints

- TypeScript 7.0, `strict` true.
- Vanilla TypeScript. No React.
- Do not edit `handbook/fixtures/as-product-array.ts`.

## Out of scope

- A real help-desk API
- CSS polish
- Product Explorer files (that is the main slice)

## Next

Open [main-integration.md](main-integration.md). Then finish the planted review if you have not.
