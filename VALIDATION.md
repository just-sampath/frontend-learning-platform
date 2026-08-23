# Release validation

Validation date: 23 August 2026

## Release boundary

The repository contains the complete 14-week Markdown handbook and the checked-in runtime JSON contains all 14 weeks. Running `npm run content:build` regenerates that runtime data without changing the React source.

Two-week sample-path digest:

```text
sha256:6fc25ebaada0eac0671a28a9d4b688301adaa110f3c1ed350f81257f9bc20943
```

Checked-in full-curriculum digest:

```text
sha256:6292e1413b64e5b4a13c3a9227d047c41eb68eebbcc91c84829b1c302a3b18a5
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
- Five Vitest files passed with 34 parser, unit, and integration tests.
- The Vitest workers explicitly disable Node's experimental global Web Storage so JSDOM owns `localStorage` consistently across supported Node versions.
- The production Vite build passed with React 19.2.7.
- The production dependency audit reported zero vulnerabilities.
- A clean `npm ci` completed from the committed lockfile.

Production build sizes from the final build:

| Asset | Raw | Gzip |
|---|---:|---:|
| JavaScript | 464.93 kB | 137.92 kB |
| CSS | 29.28 kB | 6.71 kB |
| HTML | 0.58 kB | 0.35 kB |

## Browser checks

Eight Playwright checks passed across desktop Chromium and a Pixel 7 viewport. They covered:

- Onboarding and its explicit completion rule
- First-incomplete-day routing
- Active-stage persistence after reload
- Locked future days
- Review-stage completion controls
- Roadmap, projects, interview, guides, and settings navigation
- Progress export
- Horizontal page overflow on primary pages

Axe scans reported no serious or critical WCAG violations on onboarding, Today, the review stage, Roadmap, Projects, Interview, Guides, and Settings. The review loop caught and fixed a low-contrast week-rail label and an unlabeled progress-file input.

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

At every size, the test completed onboarding; moved through all four daily stages; used checklists and reflections; opened Roadmap, a week overview, project requirements, Projects, Interview, Guides, a guide document, and Settings; completed Day 1; and reached Day 2. It also asserted that the page and primary navigation did not overflow horizontally. Eighty viewport screenshots were reviewed as contact sheets and at full size.

This pass found and repaired four responsive defects:

- The three-column working layout collapsed too early at common scaled-laptop widths.
- A daily-map table widened the root page on compact screens instead of staying inside its own scroll container.
- The five primary destinations did not all fit at the narrowest width.
- Long pages could retain the previous page's vertical position after hash-route navigation.

## Interface review

- Onboarding, daily learning, daily review, Roadmap, week overview, project requirements, Projects, Interview, guide reading, and Settings screenshots were reviewed at every viewport in the responsive matrix.
- The interface uses progressive disclosure so only one daily stage is open at a time.
- Completed days remain available in read-only review mode.
- The design has no gradients, glass effects, glow, floating decorative shapes, marketing hero, emoji, or ornamental animation.
- The Impeccable design detector returned no findings for `src` and `index.html`.
- A copy scan found no curly quotes, em dashes, or common promotional filler in the application and project documentation.

## Deployment check

The GitHub Pages workflow installs from the lockfile, generates all 14 weeks, validates content, typechecks, runs unit and browser tests, builds the site, uploads `dist`, and deploys it. Relative Vite asset paths and hash routes allow the build to run under a repository subpath.
