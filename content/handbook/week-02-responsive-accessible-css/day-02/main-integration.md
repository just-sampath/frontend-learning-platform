# Main project: today's slice

intended weekday: Tuesday

Project: AdminKit

## Add

Apply a complete focus, keyboard, zoom, and contrast pass to the AdminKit dashboard shell.

| File | Responsibility |
|---|---|
| `adminkit/styles/base.css` | focus-visible, link, control, and reduced-motion-safe defaults |
| `adminkit/styles/tokens.css` | focus ring and contrast-safe semantic colours |
| `adminkit/index.html` | skip-link and current-page semantics corrections only |
| `adminkit/QA.md` | keyboard and 200% zoom results |

## Done when

- [ ] Focus sequence matches reading order
- [ ] Focus remains visible on every action
- [ ] Colour is never the only status signal
- [ ] At 200% zoom no action is lost

## Keep for later

- Automated accessibility tooling
- Screen-reader certification
- Modal focus management

Do not pull a later requirement into today because the file is already open.
