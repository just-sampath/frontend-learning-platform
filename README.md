# Frontend Fieldbook

Frontend Fieldbook is a React companion for the 14-week frontend transition handbook. It turns the Markdown curriculum into a guided daily sequence and keeps progress in the learner's browser.

The Today page always opens the first unfinished day. A date change does not skip work. To close a day, the learner must finish its pass checklist, attempt the assigned interview questions, and write the three core reflection answers.

## What is included

- Three-step onboarding that explains the schedule and completion rule
- Four-part daily flow: learn, mini project, main project, and review
- Interactive pass criteria, interview practice, notes, and retrospectives
- Locked future work with read-only previews for every week and day
- List and connected-chart roadmap layouts with direct day-plan inspection
- Progress summary with the next day, seven-day week status, current project milestone, activity, streaks, and SVG export
- Project milestone requirements, working guides, and fixture viewer
- Versioned local progress with JSON export, import, and reset
- Typed Markdown-to-JSON compiler for any selected set of weeks
- Unit, integration, accessibility, desktop, and mobile browser tests
- GitHub Pages deployment workflow

The checked-in generated data contains the complete 14-week curriculum. The source handbook under `content/handbook/` remains the source of truth.

## Run locally

Use Node.js 24 or newer.

```bash
npm install
npm run dev
```

The development server prints its local address. Progress is saved in local storage for that browser origin.

## Generate all 14 weeks

```bash
npm run content:build
npm run validate
```

The website reads the manifest at runtime, so no React source change is needed when moving from the sample to all 14 weeks. The GitHub Pages workflow runs this generation command before validating and deploying, so every Pages deployment contains the complete curriculum.

To generate a smaller two-week review build locally:

```bash
npm run content:build:sample
npm run validate:sample
```

Run `npm run content:build` again before publishing a local build. GitHub Pages does this automatically in its deployment workflow.

Do not edit generated JSON by hand. Change the handbook or parser, then run the compiler.

## Commands

| Command | Purpose |
|---|---|
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create the production site in `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run content:build` | Generate JSON for all discovered weeks |
| `npm run content:build:sample` | Generate JSON for Weeks 1 and 2 |
| `npm run content:check` | Check the week selection in the current manifest |
| `npm run typecheck` | Run all strict TypeScript projects |
| `npm test` | Run parser, unit, and integration tests |
| `npm run test:e2e` | Run desktop and mobile Playwright checks |
| `npm run validate` | Check current content, types, tests, and build |

The compiler also accepts custom selections:

```bash
node --import tsx scripts/build-content.ts --weeks 1,3-5
node --import tsx scripts/build-content.ts --weeks 1-2 --check
node --import tsx scripts/build-content.ts --weeks 1-2 --dry-run
```

## Repository map

```text
content/handbook/       Markdown source of truth for all 14 weeks
public/data/            Generated runtime JSON
scripts/                Content compiler, schemas, writer, and CLI
src/                    React application source
tests/unit/             Pure logic tests
tests/integration/      React workflow tests
tests/e2e/              Browser, responsive, and accessibility tests
.github/workflows/      GitHub Pages pipeline
```

`DESIGN.md` records the visual and copy constraints used by the interface. `VALIDATION.md` records the tested sample and release checks.

## Roadmap behavior

The Roadmap defaults to a compact list and can switch to a connected chart without losing the selected week. Selecting any week reveals its seven-day plan, including the learning focus, mini project, main-project slice, and interview gate. Future plans can be inspected, but their working pages remain read-only until the learner reaches them.

## GitHub Pages

1. Push the repository to GitHub with the production branch named `main`.
2. Open repository Settings, then Pages.
3. Set the source to GitHub Actions.
4. Push to `main` or run the workflow manually.

The workflow installs dependencies, generates all 14 weeks, validates the generated content, typechecks, runs unit and browser tests, builds the app, and deploys `dist/`. Vite uses relative asset paths and the app uses hash routes, so the same build works at a repository subpath.

## Progress data

The app stores the learner profile and curriculum progress under the versioned key `frontend-fieldbook:progress:v1`. It does not send answers to a server. The learner should export a progress file before clearing site data or changing devices. Summary SVG files are for sharing and cannot restore progress.
