# Day 5: Accessibility, WebKit, viewport units

intended weekday: Friday

## Time

60 to 75 minutes. Stop when the timer ends.

## The idea

Automated **axe** checks catch missing names, some contrast, and duplicate ids. They cannot prove a form is understandable, that heading order tells a story, or that focus returns to the control that opened a dialog. Keyboard walkthroughs still decide the ship.

When a **modal** (dialog) opens, focus moves inside it. Tab stays inside. Escape or close **restores focus** to the control that opened it. Dumping focus on `body` sends a keyboard user to the top of the page.

**Performance** work starts with a number. The React Profiler and a production `vite build` tell you whether the list, the query, or the JS payload is the cost. Memoising every badge without a measurement is guesswork.

Untrusted issue text must stay as text. `dangerouslySetInnerHTML` is an **XSS** hole unless you have a sanitiser you can defend. Logs must not print passwords, access tokens, credentials, or private claims.

**`100vh`** is not "the visible screen" on mobile WebKit. The dynamic browser chrome sits inside that unit, so a shell of `height: 100vh` plus a footer can hide the footer under the toolbar. The 2026 units are:

- **`svh`**: small viewport: chrome expanded. Use when the footer must remain on-screen.
- **`lvh`**: large viewport: chrome retracted.
- **`dvh`**: dynamic viewport: updates as chrome shows and hides.

Do not subtract magic pixels from `100vh`.

On Windows, **Playwright WebKit** is the Safari stand-in. `npx playwright install webkit`. You do not install Safari.app. You do not need a Mac. Firefox and Microsoft Edge are the other two engines today. WebKit is not identical to shipping iOS Safari; record the gap, do not skip the check.

## Wrong model

"It looks fine in Chrome on a desktop. Safari is a Mac-only problem. `100vh` is full screen."

## Tasks

1. Read: [MDN: viewport-percentage lengths (`svh`, `lvh`, `dvh`)](https://developer.mozilla.org/en-US/docs/Web/CSS/length#viewport-percentage_lengths) (10 min).
2. Read: [ARIA Authoring Practices: dialog (modal) pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/) (15 min). Focus on initial focus, tab cycle, and restore.
3. Read: [OWASP: XSS Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html) (10 min). Skim the HTML rules. React text nodes already escape; raw HTML insertion does not.
4. Experiment (25 min):
   - Copy [safari-100vh.html](../../fixtures/safari-100vh.html) into `frontend-labs/week-10-100vh/`.
   - `npx playwright install webkit firefox`
   - Serve the folder (`npx --yes serve . -p 4179`).
   - Open it with WebKit and an iPhone device: `npx playwright open --browser=webkit --device="iPhone 13" http://127.0.0.1:4179/safari-100vh.html`
   - Also open the same URL in Chrome or Edge on the desktop. Write the difference before you change CSS.
   - Duplicate the file and change `.shell { height: 100dvh; }` and try `100svh`. No `calc(100vh - 64px)`.
   - Type into the date field. Note WebKit's native date control versus Chromium. You are not replacing it with a custom picker this week.
5. Write without looking: what axe cannot prove; dialog focus on close; why measure before memo; how WebKit is installed on Windows; `svh` / `dvh` / `lvh`.

## Know for sure

- Automated versus manual accessibility
- Dialog focus trap and restore
- Profiler before optimisation
- XSS boundary and sensitive logs
- Playwright WebKit on Windows
- `svh` / `dvh` / `lvh` versus `100vh`

## Interview questions (attempt before feedback.md)

- **Q192:** What accessibility problems cannot be proven absent by an automated scanner?
- **Q193:** How should focus behave when a modal closes?
- **Q194:** Why should performance optimisation begin with measurement?
- **Q195:** How do you use Playwright WebKit as a Safari stand-in on Windows?

## Next

Open [mini-project.md](mini-project.md) in this folder.
