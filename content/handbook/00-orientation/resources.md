# Official resources

Use the weekly page to decide what to learn. Use this page to find the official documentation and the versions this programme pins.

Do not attempt to read every link in advance.

Interview answers that depend on Next.js caching, Proxy, or React 19 must match these pins.

## Pinned versions (August 2026)

| Library | Pin | Why |
|---|---|---|
| Node.js | 24.x LTS (22.22+ accepted on an existing machine) | Node 24 is the recommended LTS; React Router 8 requires at least Node 22.22; do not begin on EOL Node 20 |
| Vite | 8.x | Pinned build tool |
| React | **19.2.x** | Mantine 9 needs 19.2+ |
| TypeScript | 7.0.x | Current native compiler; this course uses `tsc`, not the compiler API |
| Next.js | **16.3.x latest patch** | Cache Components and `proxy.ts` |
| Mantine | 9.5.x | Matches React 19.2 |
| React Router | 8.x declarative mode | IssueOps routing |
| React Hook Form | latest 7.x | Forms in IssueOps and FlowOps |
| Zod | 4.x | Use `@hookform/resolvers` with `zod/v4` if needed |
| Redux Toolkit | 2.x | IssueOps store and RTK Query |
| TanStack Virtual | 3.x | FlowOps logs |
| `@xyflow/react` | 12.x | React Flow. Not the old `reactflow` package |
| Express | 5.x | IssueOps and FlowOps APIs |
| Vitest | 4.1.x | Unit and component tests |
| Testing Library | React 16.x | User-facing queries |
| MSW | 2.x | Network mock |
| Playwright | 1.x | End-to-end. Use **WebKit** as the Safari stand-in on Windows |
| Storybook | 10.4.x + `@storybook/addon-vitest` + a11y addon | IssueOps and FlowOps catalogues |
| Sentry | latest Next.js SDK | Week 14 |

If a pin and a live doc disagree, trust the live official page and record the difference in that day's `feedback.md`. Then keep going with the official page.

## Version release pages

- [Node.js release status](https://nodejs.org/en/about/previous-releases)
- [React 19.2](https://react.dev/blog/2025/10/01/react-19-2)
- [TypeScript 7.0](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/)
- [Vite 8](https://vite.dev/blog/announcing-vite8)
- [Next.js 16.3](https://nextjs.org/blog/next-16-3)
- [Storybook 10.4](https://storybook.js.org/blog/storybook-10-4/)
- [Vitest 4.1](https://vitest.dev/blog/vitest-4-1.html)
- [Mantine releases](https://mantine.dev/changelog/all-releases/)

## Core web

- [MDN Learn Web Development](https://developer.mozilla.org/en-US/docs/Learn_web_development)
- [HTML elements](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements)
- [CSS layout](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout)
- [CSS stacking context](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_positioned_layout/Stacking_context)
- [svh, lvh, dvh](https://developer.mozilla.org/en-US/docs/Web/CSS/length#viewport-percentage_lengths)
- [JavaScript guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide)
- [Using Fetch](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)
- [AbortController](https://developer.mozilla.org/en-US/docs/Web/API/AbortController)
- [URLSearchParams](https://developer.mozilla.org/en-US/docs/Web/API/URLSearchParams)
- [Event loop](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Event_loop)
- [Server-Sent Events](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events)

## Accessibility

- [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- [WAI ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/)
- [MDN accessibility](https://developer.mozilla.org/en-US/docs/Web/Accessibility)

## TypeScript

- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html)
- [Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)
- [TypeScript 7.0 announcement](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/)
- [Zod](https://zod.dev/)

## React

- [React Learn](https://react.dev/learn)
- [React versions (pin 19.2)](https://react.dev/versions)
- [State as a snapshot](https://react.dev/learn/state-as-a-snapshot)
- [You Might Not Need an Effect](https://react.dev/learn/you-might-not-need-an-effect)
- [Extracting state logic into a reducer](https://react.dev/learn/extracting-state-logic-into-a-reducer)

## Application libraries

- [Redux Toolkit](https://redux-toolkit.js.org/)
- [RTK Query overview](https://redux-toolkit.js.org/rtk-query/overview)
- [When to use RTK Query](https://redux-toolkit.js.org/rtk-query/comparison)
- [React Router](https://reactrouter.com/)
- [React Hook Form](https://react-hook-form.com/)
- [Mantine](https://mantine.dev/)
- [Mantine with Next.js](https://mantine.dev/guides/next/)
- [Mantine with Storybook](https://mantine.dev/guides/storybook/)

## Express, HTTP, and security

- [Express](https://expressjs.com/)
- [HTTP status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status)
- [OWASP Top 10 2025](https://owasp.org/Top10/2025/)
- [Session Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html): do not store tokens in `localStorage`
- [CSRF Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html): SameSite is not a CSRF token
- [XSS Prevention](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html)

## Testing

- [Vitest](https://vitest.dev/)
- [Testing Library principles](https://testing-library.com/docs/guiding-principles/)
- [Mock Service Worker](https://mswjs.io/)
- [Playwright](https://playwright.dev/)
- [Storybook interaction tests](https://storybook.js.org/docs/writing-tests/interaction-testing)
- [Storybook accessibility tests](https://storybook.js.org/docs/writing-tests/accessibility-testing)

## Next.js (16)

- [App Router](https://nextjs.org/docs/app)
- [Caching (Cache Components)](https://nextjs.org/docs/app/getting-started/caching)
- [Caching (previous model)](https://nextjs.org/docs/app/guides/caching-without-cache-components): only if you hit old articles
- [Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components)
- [Mutating data](https://nextjs.org/docs/app/getting-started/mutating-data)
- [Data security](https://nextjs.org/docs/app/guides/data-security): authorise inside Server Actions
- [proxy.js](https://nextjs.org/docs/app/api-reference/file-conventions/proxy)
- [Error handling](https://nextjs.org/docs/app/getting-started/error-handling)

## Editor, streaming, virtualisation, monitoring

- [React Flow (`@xyflow/react`)](https://reactflow.dev/)
- [Migrate to v12](https://reactflow.dev/learn/troubleshooting/migrate-to-v12)
- [Using Server-Sent Events](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events)
- [TanStack Virtual](https://tanstack.com/virtual/latest)
- [Core Web Vitals](https://web.dev/articles/vitals)
- [Sentry for Next.js](https://docs.sentry.io/platforms/javascript/guides/nextjs/)

## Safari stand-in on Windows

You may not have Safari. Use Playwright's **WebKit** engine as the required stand-in. Firefox or Edge is the second engine. Optional: a cloud browser service if you have one.
