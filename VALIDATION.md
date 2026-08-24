# Release validation

Validation date: 23 August 2026

## Release boundary

The repository contains the complete 14-week Markdown handbook and the checked-in runtime JSON contains all 14 weeks. Running `npm run content:build` regenerates that runtime data without changing the React source.

Two-week sample-path digest:

```text
sha256:ca5192b453be7f33b21ee33615914de4a8099ef9ba5d2ee81e1d2d3e25b3d8b0
```

Checked-in full-curriculum digest:

```text
sha256:d03e4a4edc2903ca3fc4b851209a360ced79bae6aa14946b018ac7e951ac6d8e
```

## Content compiler

| Check | Sample path | Checked-in full curriculum |
|---|---:|---:|
| Weeks | 2 | 14 |
| Days | 14 | 98 |
| Daily documents | 56 | 392 |
| Weekday mini-projects | 10 | 70 |
| Interview questions | 40 | 280 |
| Referenced fixtures | 2 | 15 |
| Orientation documents | 17 | 17 |

The checked-in full JSON passed exact check mode. The two-week sample path and complete source use the same parser, Zod schemas, ID checks, link resolution, fixture selection, and staging validation.

The final full-source run found and repaired three input defects before it passed:

- Missing weekday metadata in 15 Week 4 documents
- An escaped table delimiter that hid one Week 12 daily-map row
- A repeated Week 14 scope reference that looked like a second scope declaration

## Automated code checks

- Strict TypeScript project checks passed.
- Seven Vitest files passed with 43 parser, unit, and integration tests.
- The Vitest workers explicitly disable Node's experimental global Web Storage so JSDOM owns `localStorage` consistently across supported Node versions.
- The production Vite build passed with React 19.2.7.
- The Playwright runner discovered all 12 desktop/mobile project cases without configuration or compilation errors.

Production build sizes from the final build:

| Asset | Raw | Gzip |
|---|---:|---:|
| JavaScript | 491.23 kB | 145.33 kB |
| CSS | 47.65 kB | 9.73 kB |
| HTML | 0.65 kB | 0.38 kB |

## Browser checks

The browser suite covers:

- Onboarding and its explicit completion rule
- First-incomplete-day routing
- Active-stage persistence after reload
- Locked future days
- Review-stage completion controls
- Roadmap, projects, interview, guides, and settings navigation
- List-to-chart Roadmap switching
- Future week and future day previews without exposing future work controls
- The removal of the former Roadmap row action
- Progress export
- Learner profile persistence and backward-compatible progress loading
- Dated completion activity, current and best streak calculations, and a 52-week calendar
- Accessible text equivalents for the activity grid
- Current-week day states, project milestone links, and the completed-curriculum state
- Shareable SVG summary export and favicon packaging
- Horizontal page overflow on primary pages

Axe scans run on onboarding, Today, the review stage, both Roadmap layouts, Projects, Interview, Guides, Summary, and Settings. The deployment workflow treats any serious or critical finding as a failure.

An additional production-build flow passed at eight explicit CSS viewport sizes:

| Class | Viewport |
|---|---:|
| Compact | 390 x 844 |
| Compact tall | 412 x 891 |
| Compact wide | 420 x 933 |
| Slate portrait | 800 x 1280 |
| Slate landscape | 1280 x 800 |
| Scaled workspace | 1280 x 720 |
| Balanced workspace | 1536 x 864 |
| Wide workspace | 1920 x 950 |

At every size, the test completes onboarding; moves through all four daily stages; uses checklists and reflections; checks both Roadmap layouts; inspects a locked Week 2 day; visits a week overview, project requirements, Projects, Interview, Guides, a guide document, and Settings; completes Day 1; reaches Day 2; and opens a populated Summary. It also asserts that the page and primary navigation do not overflow horizontally.

This pass found and repaired four responsive defects:

- The three-column working layout collapsed too early at common scaled-laptop widths.
- A daily-map table widened the root page on compact screens instead of staying inside its own scroll container.
- The six primary destinations did not all fit at the narrowest width.
- Long pages could retain the previous page's vertical position after hash-route navigation.

## Current interface review

- The list and chart share one selected-week state, use semantic buttons, and keep a labelled day-preview region available in either layout.
- The chart uses an alternating connected path on larger screens and a single-sided path below the compact breakpoint.
- Day controls keep usable touch heights, and the narrowest layout contains its seven-day picker with local horizontal scrolling when needed.
- The Roadmap is included in whole-page overflow assertions at all eight viewport widths.
- The interface uses progressive disclosure so only one daily stage is open at a time.
- Completed days remain available in read-only review mode.
- The Summary counts only closed curriculum days, keeps undated older completions in the course total without inventing calendar history, and stores new dates in the existing versioned backup.
- The Summary presents the next unfinished day before statistics and history, explains its activity rules on demand, and keeps export tools at the end of the page.
- The current-week section shows all seven day states beside the main project and exact milestone, with direct links to the week plan and requirements.
- The activity calendar uses local dates, visible month and weekday labels, a text equivalent, and local horizontal scrolling on narrow screens.
- The learner can edit a name and target role, then export a standalone SVG that contains no notes or reflection text.
- The design has no gradients, glass effects, glow, floating decorative shapes, marketing hero, emoji, or ornamental animation.

The local release gate passed content validation, strict TypeScript, all 43 Vitest checks, Playwright suite discovery, and the production build. The generated SVG summary and favicon were rendered and inspected at full size. A browser executable was not available in this workspace for re-running the updated screenshot matrix, so the GitHub Pages job remains the final browser and Axe gate before deployment.

## Deployment check

The GitHub Pages workflow installs from the lockfile, generates all 14 weeks, validates content, typechecks, runs unit and browser tests, builds the site, uploads `dist`, and deploys it. Relative Vite asset paths and hash routes allow the build to run under a repository subpath.
