# Mini-project: Delivery status catalogue

intended weekday: Monday

Time box: 60 to 75 minutes. Stop at pass criteria. Appearance can be plain.

## Scenario

A neighbourhood courier desk needs a component catalogue for delivery UI. Dispatchers will open Storybook to see failed, empty, and delayed states without a backend.

Store it in `frontend-labs/week-14-delivery-status/`. Vite 8, React 19.2, TypeScript 7.0, Mantine 9, Storybook 10.4.

## Picture the finished result

Storybook is the product screen for this lab. The sidebar lists the five delivery components. The canvas shows one component at a time in named states, including long text, empty, delayed, and failed. Each story should look like a realistic piece of a courier desk, not an isolated coloured rectangle with placeholder text.

```text
┌ Storybook ───────────────────────────────────────────┐
│ Delivery UI     │ Canvas: DeliveryCard / Failed     │
│ StatusBadge     │ ┌ Recipient: Asha Rao ─────────┐ │
│ DeliveryCard    │ │ 14 Market Road              │ │
│ EmptyState      │ │ Status: Failed              │ │
│ FailedAlert     │ │ Could not reach the depot.  │ │
│ TimelineItem    │ │ [Retry lookup]              │ │
│                 │ └──────────────────────────────┘ │
└────────────────────────────────────────────────────┘
```

Use the [official Storybook interface](https://storybook.js.org/) to understand catalogue, story name, and canvas. Build only the delivery components and states listed below.

## Must work

Build product components and stories for:

- `DeliveryStatusBadge`: at least `pending`, `in-transit`, `delivered`, `failed`
- `DeliveryCard`: recipient, address, status, a timestamp
- `EmptyDeliveryState`: no deliveries yet
- `FailedDeliveryAlert`: failed delivery with a visible recovery action (a real `button`)
- `DeliveryTimelineItem`: one step, including a long location name

Stories must include, where the component can show them: normal, loading, empty, error, and long-content.

## Pass criteria

- [ ] Storybook boots and lists every component above.
- [ ] Mantine theme is applied through a preview decorator.
- [ ] No story fetches the network.
- [ ] Failed and empty states are readable without colour alone.
- [ ] A long address or name does not overflow the story canvas horizontally at about 320px.
- [ ] Props stay small: status unions and display fields, not a whole "app store".
- [ ] There is no story whose only purpose is a Mantine primitive.

## Constraints

- Storybook 10.4. Record the exact installed patch in today's feedback.
- Components render from args/fixtures only.
- British English copy in the UI strings.

## Out of scope

- Interaction `play` functions (tomorrow)
- Accessibility CI (tomorrow)
- Sentry
- FlowOps files

## Next

Open [main-integration.md](main-integration.md).
