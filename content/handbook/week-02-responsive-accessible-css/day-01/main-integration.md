# Main project: today's slice

intended weekday: Monday

Project: AdminKit

## Add

Make the AdminKit dashboard responsive without changing its content model.

| File | Responsibility |
|---|---|
| `adminkit/styles/layout.css` | mobile-first shell, navigation wrapping, page container, and wide breakpoint |
| `adminkit/styles/dashboard.css` | KPI grid, queue layout, and narrow table region |
| `adminkit/index.html` | only wrappers or labels required by the responsive solution |

## Done when

- [ ] 320 px has no page-level horizontal scroll
- [ ] KPI cards move from one to multiple columns based on space
- [ ] No content is removed at narrow widths
- [ ] Table region is labelled if horizontally scrollable

## Keep for later

- users.html
- settings.html
- JavaScript navigation collapse

Do not pull a later requirement into today because the file is already open.
