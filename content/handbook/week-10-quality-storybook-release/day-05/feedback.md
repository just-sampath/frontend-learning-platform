# Day 5 feedback

intended weekday: Friday

Attempt questions closed book first.

## Model answers

**Q192: What accessibility problems cannot be proven absent by an automated scanner?**

Mental model: axe finds missing names, some contrast of specified colours, and duplicate ids. It cannot tell whether heading order makes sense as a story, whether error text is understandable, whether a keyboard trap is intended, or whether focus returns to the right control.

Example: Issue form passes axe and still had a Save `div` until you tabbed. Or a red-only error on a status badge with no text.

Failure / tradeoff: A green axe report is a floor, not a ship decision. Keyboard and one honest read of the copy still required.

**Q193: How should focus behave when a modal closes?**

Mental model: Opening a dialog moves focus inside it (first meaningful control or the title). Tab stays in the dialog. Escape or the close control returns focus to the control that opened it.

Example: IssueOps delete confirm. Tab never hits the table behind. After Cancel, focus is back on Delete.

Failure / tradeoff: Focus dumped on `body` sends keyboard users to the top. A missing trap lets Tab edit the dimmed page.

**Q194: Why should performance optimisation begin with measurement?**

Mental model: Guessing "memo everything" adds complexity and can make renders worse. Profiler and a bundle report tell you whether the list, the query, or the JS payload is the cost.

Example: Issue table feels slow. Profiler shows each filter keystroke re-rendering AppShell because search state lives too high. Memo on `IssueStatusBadge` would not have shown that. `PERFORMANCE.md` records the commit duration and the `vite build` sizes.

Failure / tradeoff: Blind `React.memo` and extra context splitting are hard to undo and may not move the number you care about.

**Q195: How do you use Playwright WebKit as a Safari stand-in on Windows?**

Mental model: Playwright downloads a WebKit engine. It is not Safari.app. You do not need a Mac. Install the binary, add a WebKit project (and an iPhone device descriptor when the bug is mobile chrome), run the same journeys, record layout differences.

Example: `npx playwright install webkit` then `npx playwright test --project=webkit`. For the incident: `npx playwright open --browser=webkit --device="iPhone 13"` on `safari-100vh.html`. `100vh` hides the footer; `dvh` / `svh` does not.

Failure / tradeoff: Playwright WebKit is latest WebKit, not shipping iOS Safari in every detail (real toolbar, notch, text size). It is the required stand-in on Windows. Optional cloud Safari if you already have it. Closest-to-Safari is still not a reason to skip WebKit locally.

## Planted review / incident notes

Write: symptom, reproduction, wrong assumption, cause, fix, prevention for the `100vh` shell.

Expected shape:

- **Symptom:** Footer sits under mobile browser chrome; the date field may be awkward to reach. Fine in desktop Chrome.
- **Reproduction:** Playwright WebKit + iPhone device on `handbook/fixtures/safari-100vh.html`. Windows is enough.
- **Wrong assumption:** `100vh` is the visible viewport everywhere. "Safari needs a Mac."
- **Cause:** On mobile WebKit, `vh` is based on a large viewport; dynamic toolbars overlap that box. A flex column of `height: 100vh` plus a 64px footer overflows the visible area.
- **Fix:** `svh` / `dvh` / `lvh` on the shell. Pick `svh` if the footer must remain visible with chrome expanded; `dvh` if the layout should track the visible viewport. Not `calc(100vh - 64px)`.
- **Prevention:** WebKit project in Playwright; `WEBKIT_NOTES.md`; no `100vh` app shells.

The date input is a second observation: native WebKit date UI differs. Record it. Do not rebuild the picker this week.

## Retro

- Built:
- Built without help:
- Still unclear:
- Bug / incident:
- Tomorrow's first ten minutes: confirm Saturday acceptance in [project.md](../project.md)

## If you missed this day

Resume with this day folder. Do not skip ahead.
