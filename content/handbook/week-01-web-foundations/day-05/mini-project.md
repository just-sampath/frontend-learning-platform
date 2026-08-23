# Mini-project: Support FAQ and Contact Page

intended weekday: Friday

Time box: 75 minutes. The hard stop is 100 minutes. Meet the pass criteria before styling beyond readability.

## Scenario

Create a help page where customers can scan common questions and find the right contact channel.

Keep it in a separate `frontend-labs/` folder. This is a complete small product, not a code snippet and not part of the main project.

## Picture the finished result

The help page opens with a clear title and a short set of page links. Five questions follow as stacked disclosure rows. A visitor can read every question without opening anything and reveal one answer at a time. Beneath the FAQ, three contact cards explain which channel to use and when it is available.

```text
┌ Help centre ──────────────────────────┐
│ Questions  Contact options            │
│                                      │
│ Frequently asked questions            │
│ ▸ How do I reset my password?         │
│ ▾ Where can I find an invoice?        │
│   Open Billing, then choose Invoices. │
│ ▸ Can I change my plan?               │
│                                      │
│ Email support │ Phone │ Community     │
│ within 1 day  │ 9 to 5│ peer answers │
└──────────────────────────────────────┘
```

Use the [GOV.UK accordion guidance](https://design-system.service.gov.uk/components/accordion/) to study clear question labels and revealed content. Your assignment uses native `details` and `summary`, so do not replace them with a JavaScript component.

## Must work

- Include page navigation, five FAQ items using details and summary, and three contact-channel cards
- Use a table only if presenting hours by day and channel
- Make focus visible and links descriptive
- Provide a no-results or no-hours message as ordinary content
- Run a semantic, keyboard, and CSS ownership review

## Boundary cases to trigger

- FAQ answer contains a list
- Contact address is long
- Business-hours table needs a caption

## Constraints

- No accordion JavaScript
- No ARIA added where native details works
- No colour-only channel status

## Suggested files

- `support-faq/index.html`
- `support-faq/styles.css`
- `support-faq/QA.md`

## Do not build

- Search
- Chat widget
- Deployment

## Pass criteria

- [ ] Every item under Must work is visible in one demonstration.
- [ ] Every listed boundary case was deliberately triggered.
- [ ] The console, terminal, typecheck, or tests show no unexplained failure.
- [ ] You can name the file that owns each piece of data, behaviour, and presentation.
- [ ] You can change one requirement without copying a replacement solution.

## Next

Open [main-integration.md](main-integration.md).
