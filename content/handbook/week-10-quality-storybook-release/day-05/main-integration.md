# Main project: today's slice

intended weekday: Friday

Project: IssueOps (phase 4 of 4)

## Add

1. Run `npm install -D @axe-core/playwright@4`. Complete a keyboard walkthrough of login, list, filters, create, edit, and any dialog (delete confirm or similar). Write the notes in `WEBKIT_NOTES.md` or `PERFORMANCE.md` as listed below: keyboard notes may live at the top of `WEBKIT_NOTES.md`.
2. Contrast check on text, badges, and errors. Colour is not the only status signal.
3. Automated axe pass on the issue form and the list. Critical violations are defects.
4. React Profiler: record while typing a filter or opening the list. One paragraph in `issueops/PERFORMANCE.md`: what committed, duration, whether memoisation would have helped. Include `vite build` asset sizes.
5. Playwright projects: **WebKit**, **Firefox**, and **Microsoft Edge** (`channel: 'msedge'` if Edge is installed, otherwise Chromium and say so). Run the day-4 journeys on WebKit at least once.
6. `issueops/WEBKIT_NOTES.md`: WebKit versus Chromium for the app shell, date inputs if you have them, flex overflow, and the `100vh` incident. If the shell uses `100vh`, change it to `svh` / `dvh` / `lvh`. No magic pixel subtraction.
7. Search for `console.log` of access tokens, passwords, authorization headers, or private claims. Remove them. Search for `dangerouslySetInnerHTML` on issue fields; do not add it.

Incident: the fixture at [safari-100vh.html](../../fixtures/safari-100vh.html). Reproduce in Playwright WebKit (day-5 learn). Apply the same lesson to IssueOps.

## Done when

- [ ] Keyboard notes exist.
- [ ] Profiler paragraph and bundle sizes exist.
- [ ] `WEBKIT_NOTES.md` exists and names WebKit as the Windows Safari stand-in.
- [ ] Journeys ran in WebKit and Firefox (Edge or Chromium as the third).
- [ ] No sensitive values in logs.
- [ ] No new product features.

## Do not

- Install Safari.app or require a Mac.
- Hide a viewport bug with `overflow: hidden` on `body`.
- Memo every component because the profiler existed.
- Replace native date inputs with a custom widget.

## Next

Attempt Q192 to Q195 closed book, write the incident note, then open [feedback.md](feedback.md).
