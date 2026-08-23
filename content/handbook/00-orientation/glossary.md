# Beginner Frontend Glossary

Use this page when a daily document uses a term that still feels assumed. Read only the needed entry, then return to the day's example. The glossary is not a second syllabus.

## Accessibility audit

Automated checks catch some detectable issues; keyboard, zoom, focus order, screen-reader meaning, and usability still need manual checks.

Why it matters in this course: A mature engineer knows both the value and limits of automation.

## Accessibility foundations

Accessible UI works with keyboard, zoom, high contrast, and assistive technology. Semantic HTML and native controls come before ARIA.

Why it matters in this course: Accessibility is a routine engineering constraint and appears in current mid-level and senior frontend role expectations.

## AI diff review and verification

An AI-generated patch is an untrusted proposal. Review scope, invariants, security boundaries, tests, dependencies, and unnecessary changes before acceptance.

Why it matters in this course: Confident AI output can compile while violating the product contract.

## API validation and error contracts

The server validates params, query, and body before domain logic. A consistent error envelope contains a machine code, safe message, optional field details, and request ID.

Why it matters in this course: Frontend error handling becomes reliable only when failure shapes are predictable.

## Arrays and objects

Arrays store ordered items; objects store named properties. Destructuring reads values, spread creates shallow copies, and reference values can be shared.

Why it matters in this course: Frontend state and API responses are mostly nested arrays and objects.

## Authentication versus authorisation

Authentication establishes who a caller is. Authorisation decides whether that identity may perform a particular operation.

Why it matters in this course: Hiding a button is UX, not security; the server must enforce permissions.

## Box model and sizing

Every element has content, padding, border, and margin. box-sizing: border-box makes declared width include padding and border.

Why it matters in this course: Most spacing and overflow bugs are box-model misunderstandings.

## Browser DevTools overview

Elements inspects rendered HTML and CSS, Console shows JavaScript output and errors, Network shows requests, and Sources supports breakpoints.

Why it matters in this course: Production frontend work is mostly diagnosis; DevTools is the primary diagnostic instrument.

## Browser events and event handlers

Events report user and browser actions. A handler receives an event object and may read the target, prevent a default action, or update state.

Why it matters in this course: Interactive applications are event-driven.

## Browser storage

localStorage persists strings by origin. Data must be serialised, parsed defensively, versioned when its shape changes, and never treated as secure storage.

Why it matters in this course: Preferences and drafts often survive refresh, while corrupt or stale data must not crash the app.

## Cache tags and invalidation

Queries provide tags and mutations invalidate them so affected data refetches. Broad invalidation is simple but can make unnecessary requests; precise tags need stable IDs.

Why it matters in this course: Stale UI after a mutation is a common production data bug.

## Cascade, inheritance, and specificity

When rules conflict, origin, importance, cascade layer, specificity, and source order decide the winner. Some properties inherit from ancestors.

Why it matters in this course: Without this model, beginners add increasingly strong selectors and create fragile CSS.

## Client-side routing

A router maps URLs to React screens and nested layouts without a full document reload. Route parameters identify resources; navigation should preserve browser history.

Why it matters in this course: Multi-screen production applications need deep links, refresh-safe routes, and not-found handling.

## Component integration tests with RTL and MSW

The component renders with real providers while MSW controls network responses. Tests interact through roles and labels and wait for visible state changes.

Why it matters in this course: This catches wiring, cache, form, and error-state bugs without a real backend.

## Conditionals and control flow

if, else, switch, loops, and early returns decide which work executes. Guard clauses handle invalid cases before the happy path.

Why it matters in this course: Readable branching is the basis of validation, permissions, rendering states, and business rules.

## Connecting CSS and using selectors

A stylesheet is linked from HTML. Selectors choose elements; declarations assign property-value pairs.

Why it matters in this course: Every later layout and component task depends on understanding how a rule reaches an element.

## Continuous integration and release gates

CI runs repeatable checks on a clean machine. A useful gate may include formatting, lint, typecheck, unit/component tests, build, and a small E2E suite.

Why it matters in this course: Local success can hide missing files, environment assumptions, and nondeterministic tests.

## Controlled AI-assisted coding

Claude Code, Cursor, and Codex can inspect, propose, edit, and test code. The engineer remains responsible for scope, architecture, security, and every accepted diff.

Why it matters in this course: AI increases throughput only when the operator can detect plausible but wrong output.

## Core Web Vitals and interaction performance

LCP represents loading, INP responsiveness, and CLS visual stability. Lab traces explain causes; field measurements show real-user outcomes.

Why it matters in this course: Performance claims need a metric, scenario, and evidence rather than vague statements about memoisation.

## CORS and basic API security

The same-origin policy restricts browser reads across origins. CORS response headers selectively relax it. Input limits, secure headers, redaction, and rate limits reduce obvious abuse.

Why it matters in this course: CORS is frequently misdiagnosed, and permissive wildcard fixes can expose data.

## CSS custom properties and tokens

Custom properties store reusable values such as colors, spacing, radii, and shadows. Semantic tokens describe intent such as --color-danger rather than a raw shade.

Why it matters in this course: Tokens reduce inconsistent styling and prepare the learner for component-library themes.

## CSS debugging with DevTools

Computed styles show the final value, the Styles panel shows winning and overridden rules, and the box-model view shows dimensions.

Why it matters in this course: Experienced developers diagnose the cascade and layout instead of randomly changing CSS.

## CSS Grid

Grid defines rows and columns. minmax, repeat, auto-fit, and gap make two-dimensional layouts responsive without many breakpoints.

Why it matters in this course: Dashboards, galleries, and settings screens frequently need two-dimensional placement.

## Custom nodes and configuration panels

A custom node renders domain-specific status and handles. A separate form edits selected-node configuration; the canvas should not own form validation.

Why it matters in this course: This separation keeps visual rendering small and business rules testable.

## Data tables and overflow

Tables describe related rows and columns. caption, th scope, and meaningful headers preserve relationships. Narrow screens may need a labelled scroll region.

Why it matters in this course: Admin products often fail accessibility and responsiveness around dense tabular data.

## Debouncing and request cancellation

Debouncing waits for a quiet period before starting work. AbortController cancels obsolete fetches. They solve different problems and are often used together in search.

Why it matters in this course: Fast typing can otherwise waste requests and let an old response overwrite a new result.

## Discriminated state machines

A status field distinguishes valid state variants such as idle, loading, success, and error, each with only the data it can legally hold.

Why it matters in this course: This removes impossible combinations such as loading true with both data and an error.

## DOM model and element selection

The browser turns HTML into a tree of nodes called the DOM. JavaScript can query, create, change, and remove nodes.

Why it matters in this course: React eventually manages DOM updates, but interviews and debugging still require the underlying browser model.

## Draft persistence and schema migration

A saved draft includes a schema version. Loading parses unknown data, migrates supported older versions, and rejects or recovers from invalid data.

Why it matters in this course: Long-lived production data outlasts current TypeScript definitions.

## Editor, browser, and source file roles

The editor changes source files, the browser renders and runs them, and the terminal starts tools. Saving a file does not automatically mean the browser loaded the new version.

Why it matters in this course: Knowing which tool owns a problem prevents random debugging.

## Effects and external synchronisation

An effect synchronises React with something outside React such as storage, timers, subscriptions, or a network connection. It is not a general place for calculations.

Why it matters in this course: Misused effects create loops, races, and duplicated state.

## End-to-end tests with Playwright

Playwright drives a real browser and can inspect multiple engines, traces, screenshots, and network behaviour.

Why it matters in this course: A small set of critical journey tests gives confidence that routing, frontend, and backend work together.

## Engineering documentation and handoff

A useful README explains purpose, setup, commands, architecture, tradeoffs, testing, deployment, and known limitations. An ADR records a decision, alternatives, and consequences.

Why it matters in this course: A reviewer cannot infer engineering judgement from code alone.

## Environment configuration and deployment

Environment variables configure values that differ between builds or servers. Browser-exposed values are public even if called secrets. A release must be verified on its real URL.

Why it matters in this course: Production failures commonly come from wrong API URLs, routes, CORS, or missing configuration.

## Error boundaries and recovery UI

An error boundary catches rendering errors below it and replaces the failed subtree with recovery UI. It does not catch every async or event-handler error.

Why it matters in this course: One broken widget should not always blank the entire application.

## Error monitoring and useful context

Monitoring groups captured failures and attaches release, route, operation, breadcrumbs, and safe identifiers. It should never collect secrets, tokens, or unnecessary personal data.

Why it matters in this course: A production bug must be observable and diagnosable after it leaves the developer's machine.

## Errors, stack traces, and breakpoints

An error has a message and stack. Breakpoints pause execution so values and call order can be inspected instead of guessed.

Why it matters in this course: Four-year capability is demonstrated by a repeatable diagnosis process.

## Event propagation and delegation

Events travel through capture, target, and bubble phases. Delegation places one handler on a stable ancestor and identifies the originating child.

Why it matters in this course: Delegation handles dynamic lists without one listener per row.

## Express application and routing

Express matches an HTTP method and path to a handler. Routers group related endpoints, and the app can be separated from the listening process for tests.

Why it matters in this course: A small API teaches the contract a frontend consumes without turning the course into backend training.

## Feature-oriented architecture

A feature owns its components, hooks, validation, and tests while shared folders contain genuinely cross-feature primitives. Routes compose features.

Why it matters in this course: Clear ownership prevents giant component folders and circular imports.

## fetch and response handling

fetch returns a promise for a Response. HTTP errors such as 404 do not automatically reject; code must check response.ok or status before parsing.

Why it matters in this course: A happy-path-only fetch produces misleading blank screens and uncaught failures.

## Fetch-based streaming client

fetch exposes a ReadableStream and allows custom headers plus AbortController. The client decodes chunks and parses complete SSE frames while retaining partial data between chunks.

Why it matters in this course: Native EventSource reconnects conveniently but cannot set arbitrary Authorization headers; fetch streaming makes that tradeoff explicit.

## First static deployment

A static host serves the production build output. The deployment has a build command, output directory, environment configuration, and public URL.

Why it matters in this course: A live project is useful only when the learner understands the build and can diagnose differences from local development.

## Flexbox

Flexbox lays items along one main axis and one cross axis. flex-grow, flex-shrink, flex-basis, gap, alignment, and wrapping control distribution.

Why it matters in this course: It is the default tool for navigation bars, button rows, cards, and aligned form actions.

## Frontend API client and error mapping

A client layer sets base configuration, parses the known error envelope, and maps transport failures into domain-safe errors. UI components decide how to present them.

Why it matters in this course: Central policy prevents each component from inventing auth and error behaviour.

## Frontend system design and tradeoffs

Frontend design covers route boundaries, state ownership, API contracts, component layers, performance budgets, accessibility, observability, testing, and release strategy.

Why it matters in this course: Four-year interviews increasingly test decisions and failure modes, not only syntax.

## Functions, parameters, return values, and scope

A function maps inputs to outputs or performs an effect. Scope controls which names are visible. A returned value is different from console output.

Why it matters in this course: Modular frontend code depends on small functions with clear contracts.

## Generics and reusable constraints

A generic preserves a relationship between input and output types. Constraints limit which types are allowed; keyof represents known property names.

Why it matters in this course: Typed utilities and reusable components often need relationships, not a single hard-coded type.

## Git basics

Git records snapshots called commits. status shows changes, diff shows content changes, add selects changes, and commit records them locally.

Why it matters in this course: Even solo work needs recoverable history and explainable milestones.

## Graph validation

Validation checks structural rules such as one start node, reachability, required configuration, allowed connections, cycles, and terminal paths.

Why it matters in this course: A diagram that draws successfully may still be an invalid workflow.

## Headings, lists, links, and images

Headings create an outline, lists group related items, links navigate, and images need useful alternative text when they convey information.

Why it matters in this course: These primitives carry most content and are frequently misused in visually correct but inaccessible interfaces.

## HTML document structure

doctype, html, head, metadata, and body form the browser-readable document. The head describes the page; the body contains visible content.

Why it matters in this course: A correct document gives browsers, search engines, and assistive technology a stable base.

## HTTP requests and responses

A request has a method, URL, headers, and optional body. A response has a status, headers, and body. JSON is a data format, not the protocol itself.

Why it matters in this course: Frontend developers must diagnose contracts and failures across the network boundary.

## Hydration and browser-only APIs

Hydration attaches client behaviour to server-rendered markup. The initial client render must match. window and localStorage do not exist during server rendering.

Why it matters in this course: Mismatch warnings and accidental client-only trees are common Next.js bugs.

## Incident-style debugging

An incident loop detects, triages, reproduces, mitigates, finds root cause, repairs, verifies, and records prevention. Evidence and timestamps separate facts from assumptions.

Why it matters in this course: Ownership of production failures is a strong mid-level signal.

## JavaScript modules

Modules split code into files with explicit exports and imports. A module should have a focused responsibility and a stable public surface.

Why it matters in this course: Feature boundaries and testable utilities begin with sensible modules.

## JavaScript runtime and execution

JavaScript reads source, evaluates statements, creates values, and calls functions. In Node it runs outside the browser; in a page it can use browser APIs.

Why it matters in this course: Separating the language from the browser prevents confusion when APIs such as document are unavailable in Node.

## JSX and components

JSX is syntax transformed into JavaScript element descriptions. Components split the UI by responsibility and start with capital letters.

Why it matters in this course: Good component boundaries make features testable and changeable.

## JWT authentication

A signed JSON Web Token proves that a trusted issuer signed its claims and that they were not modified. It is not encryption and does not prove the claims remain acceptable forever.

Why it matters in this course: Frontend interviews often test the distinction between login, token handling, and authorisation.

## Keyboard interaction and focus

Interactive elements need a logical tab order, visible focus, and expected keyboard behaviour. tabindex should rarely be positive.

Why it matters in this course: A page can look perfect and still be unusable if focus disappears or controls are fake div elements.

## Keys and component identity

React uses element type, position, and key to preserve or reset state. List keys identify stable items across inserts and reorders.

Why it matters in this course: Wrong keys cause input values and local state to appear on the wrong row.

## Labels, help text, and native validation

A label names a control. required, min, max, minlength, pattern, and input types provide constraints. Error text must be understandable and associated with the control.

Why it matters in this course: Placeholder-only forms and silent invalid states are common accessibility failures.

## List virtualisation

A virtualiser renders only visible rows plus overscan while a spacer represents total size. Stable keys and measured row sizes keep scroll position correct.

Why it matters in this course: It allows large logs to remain interactive when normal rendering creates too many DOM nodes.

## Loading, error, and not-found boundaries

loading files provide route-level pending UI, error files provide resettable recovery in a client boundary, and not-found handles absent resources.

Why it matters in this course: Framework boundaries make failure handling consistent when used at the correct segment.

## Loading, error, empty, and success states

Remote data is not simply present or absent. The UI moves through explicit states, and stale data may coexist with a refresh.

Why it matters in this course: Production quality is visible in failure and transition states, not only the screenshot after success.

## Mantine and a component system

Mantine supplies accessible React primitives, layout components, and theming. It does not decide product architecture or business rules.

Why it matters in this course: One UI library accelerates realistic screens without forcing a beginner to compare several competing design systems.

## map, filter, find, some, and reduce

Array methods transform, select, locate, test, or combine items. Their callback and return values define the result.

Why it matters in this course: Lists, filters, summaries, and selectors use these operations continuously.

## Middleware, body parsing, and order

Middleware runs in registration order and can inspect, change, end, or pass a request. express.json parses JSON before handlers read req.body.

Why it matters in this course: Incorrect ordering produces hanging requests, missing bodies, and unhandled errors.

## Mock Service Worker

MSW intercepts network requests at the network layer and returns controlled responses. The app still uses its real HTTP client path.

Why it matters in this course: The same handlers can support development, component tests, and integration tests without mocking implementation details.

## Native forms and controls

form groups controls for submission. input type, select, textarea, button, fieldset, and legend provide browser behaviour before JavaScript.

Why it matters in this course: Production forms work better when native behaviour is preserved rather than rebuilt.

## Next.js App Router and file conventions

Folders under app define route segments. page renders a route, layout wraps descendants, and dynamic folders such as [id] represent route parameters.

Why it matters in this course: The filesystem becomes part of application architecture, so ownership must be understood before features are added.

## Next.js data fetching and cache decisions

Async Server Components can fetch on the server. Each data source needs an explicit freshness decision: static, revalidated, or dynamic. Client-only updates may still use RTK Query.

Why it matters in this course: Current Redux guidance recommends server fetches in async RSCs and RTK Query only for client fetching.

## Next.js Route Handlers

A route.ts file handles HTTP methods with Web Request and Response APIs. It can return JSON or a stream and runs on the server.

Why it matters in this course: Route Handlers let FlowOps provide a small full-stack simulator without adding a database.

## Node, npm, and package.json

Node runs JavaScript tools. npm installs packages and runs named scripts. package.json records project metadata, dependencies, and commands; the lockfile records resolved versions.

Why it matters in this course: Modern frontend projects cannot be operated confidently without understanding their toolchain.

## Onboarding as a state machine

Onboarding has explicit steps, allowed transitions, saved answers, completion rules, and an activation event tied to real product value.

Why it matters in this course: A sequence of decorative modals does not prove the user can complete the product's core job.

## Optimistic updates and rollback

An optimistic update changes cached UI before the server confirms success, keeps an undo patch, and rolls back on failure.

Why it matters in this course: It improves perceived speed but adds concurrency and error-recovery risk.

## Ordering, buffering, and retention

Sequence numbers establish per-run order. A small buffer can wait for missing events, while a retention policy limits memory. Backpressure means a producer can outpace a consumer.

Why it matters in this course: Streaming thousands of entries can freeze or exhaust a browser if every event is retained and rendered naively.

## Performance measurement

The Network, Performance, and React Profiler tools show transfer, main-thread work, commits, and slow interactions. A baseline and repeated scenario come before an optimisation.

Why it matters in this course: Premature memoisation adds complexity without proving user benefit.

## Promises, async, and await

A promise represents future completion or failure. async functions return promises; await pauses that function, not the entire browser.

Why it matters in this course: All API calls and many browser operations depend on this model.

## Props and composition

Props are read-only inputs. Composition passes elements or children so a component can provide structure without knowing all content.

Why it matters in this course: Reusable UI depends on explicit inputs and controlled flexibility.

## React component testing

React Testing Library queries the rendered interface as a user would, then fires interactions and asserts visible behaviour.

Why it matters in this course: Tests should protect user outcomes rather than private component implementation.

## React context

Context makes a value available to descendants without passing it through every intermediate component. It is a transport mechanism, not automatically a full state-management solution.

Why it matters in this course: Themes and stable services fit context; frequently changing large state can create broad rerenders.

## React events and controlled inputs

Handlers are passed as functions. A controlled input receives value from state and reports changes through onChange.

Why it matters in this course: Forms expose state ownership, validation timing, and rerender behaviour clearly.

## React Flow controlled canvas

React Flow renders nodes, edges, handles, viewport controls, and interaction callbacks. In controlled mode the application owns nodes and edges.

Why it matters in this course: Controlled ownership is needed for validation, persistence, undo, and Redux DevTools visibility.

## React Hook Form

React Hook Form manages form registration, submission, errors, touched state, and field arrays with a focused subscription model.

Why it matters in this course: Complex forms otherwise accumulate repetitive handlers and unnecessary rerenders.

## React render model

A React component is a function that describes UI for current props and state. Rendering calculates a tree; committing applies necessary DOM changes.

Why it matters in this course: React becomes predictable when treated as state-driven rendering, not manual DOM mutation.

## Reconnect, event IDs, and idempotency

A reconnect resumes after the last accepted event ID. Duplicate delivery is possible, so the client deduplicates IDs and applies state transitions idempotently.

Why it matters in this course: Real-time systems fail at connection boundaries, not only on the happy path.

## Reducers and custom hooks

A reducer maps current state and an action to next state. A custom hook packages reusable stateful behaviour without sharing state automatically.

Why it matters in this course: Complex transitions become testable and prepare the learner for Redux Toolkit.

## Redux editor state and command history

The editor slice owns the graph, selection, dirty status, and a bounded past/future history. Transient hover and form keystrokes remain local.

Why it matters in this course: This demonstrates deliberate state ownership rather than putting everything in Redux.

## Redux mental model

A store holds state, UI dispatches action objects describing events, reducers calculate next state, and subscribers read selected data.

Why it matters in this course: This event and state model appears in many established React codebases and makes cross-feature changes traceable.

## Redux Toolkit store and slices

configureStore combines reducers and middleware. createSlice generates action creators and reducer logic while Immer safely translates mutating syntax into immutable updates.

Why it matters in this course: Redux Toolkit is the official recommended way to write Redux and removes legacy boilerplate.

## Rendering data into the DOM

Rendering converts application data into visible elements. A predictable render function reads current data and updates one owned region.

Why it matters in this course: Mixing data mutation, DOM lookup, and markup everywhere creates unmaintainable code.

## Responsive design

Responsive interfaces adapt to available space using flexible sizing, intrinsic layout, media queries, and content-driven breakpoints.

Why it matters in this course: A four-year frontend developer is expected to handle phones, tablets, zoom, and narrow containers, not only a laptop screenshot.

## RTK Query queries and mutations

RTK Query defines API endpoints centrally, generates hooks, caches responses, tracks request state, and deduplicates active requests.

Why it matters in this course: It gives this course one coherent Redux-based server-state path instead of adding a competing query library.

## Run-state reducer and cancellation

Run events drive a typed reducer through idle, connecting, running, reconnecting, completed, failed, and cancelled states. Cancellation aborts transport and prevents later updates.

Why it matters in this course: Explicit transitions prevent contradictory flags and late-event bugs.

## Selectors, derived data, and normalisation

Selectors read or derive store data. Normalised state stores entities by ID and relationships separately. Memoisation helps only when repeated computation is actually expensive or reference stability matters.

Why it matters in this course: Large list features become easier to update and reason about when data is not duplicated.

## Semantic HTML and landmarks

Semantic elements such as header, nav, main, section, article, and footer describe purpose, not appearance.

Why it matters in this course: Meaningful structure improves accessibility, maintainability, and interview explanations of the document model.

## Server and Client Components

Server Components run on the server and can fetch data without shipping their component code to the browser. Client Components opt into browser interactivity with use client.

Why it matters in this course: Placing the boundary deliberately controls bundle size, data access, and interactivity.

## Server and request-response lifecycle

A server listens on a port, receives a request, runs handlers, and sends exactly one response. The browser and server are separate processes even on one laptop.

Why it matters in this course: Frontend developers need this boundary to diagnose failed integrations rather than blaming the UI.

## Server-Sent Events protocol

SSE sends UTF-8 text events over a long-lived HTTP response with text/event-stream. Fields can include event, data, id, and retry.

Why it matters in this course: It is a simple fit for one-way progress and log updates from server to browser.

## Source maps and releases

Bundled production code is transformed and minified. Source maps map stack frames back to authored TypeScript. Release identifiers associate errors with deployed artifacts.

Why it matters in this course: Without correct source maps, monitoring often points to unreadable generated code.

## State as a snapshot

State belongs to a mounted component position. A setter schedules another render; it does not change the value in the currently running handler.

Why it matters in this course: Stale reads and batched updates are among the most common React interview and real-world bugs.

## State ownership decision tree

Local state owns one component area, URL state owns shareable navigation, form state owns edits, Redux owns complex cross-feature client state, and RTK Query owns remote cache.

Why it matters in this course: Choosing the right owner is more important than knowing many libraries.

## State structure, lifting, and derivation

State should be minimal, non-duplicated, and owned by the closest common parent that needs to change it. Values calculable during render are derived, not stored.

Why it matters in this course: Duplicated state drifts and causes effect chains.

## Storybook fundamentals

Storybook renders components and product states in isolation. Stories provide named examples for loading, empty, error, long text, permissions, and interactions.

Why it matters in this course: It makes hard-to-reach states reviewable and supports component documentation and tests.

## Storybook interaction and accessibility checks

Stories can run play functions against isolated components, assert visible behaviour, and run automated accessibility rules in the same controlled states.

Why it matters in this course: A component catalogue becomes an executable review surface rather than static screenshots.

## Terminal basics

The terminal runs text commands. The current working directory decides which project a command affects. pwd shows it, ls lists files, and cd changes it.

Why it matters in this course: Node, npm, Git, tests, builds, and development servers are all operated through the terminal.

## Testing strategy and risk

Unit tests protect isolated rules, component tests protect user-visible feature behaviour, contract tests protect boundaries, and end-to-end tests protect a few critical journeys.

Why it matters in this course: Coverage percentage alone does not show whether important risks are protected.

## Type inference, annotations, and object types

Inference derives types from values. Annotations state a contract where inference is insufficient. type and interface can describe object shapes.

Why it matters in this course: Readable domain models reduce invalid states and make refactoring safer.

## Typography and spacing system

Font size, line height, weight, measure, and repeated spacing values create visual hierarchy. rem units scale from the root font size.

Why it matters in this course: Consistent rhythm makes a beginner project look intentional and makes later design tokens easier.

## Unions and narrowing

A union says a value may be one of several types. Checks such as typeof, in, equality, and discriminant fields narrow it before use.

Why it matters in this course: Async UI and domain status are better represented as explicit alternatives than optional-property soup.

## Unit tests with Vitest

A unit test arranges inputs, acts on a focused function, and asserts observable output. Boundary cases matter more than repeating the implementation.

Why it matters in this course: Early tests make TypeScript and business rules concrete before React adds complexity.

## unknown and runtime validation

unknown requires proof before use. A schema validator such as Zod checks a runtime value and returns trusted typed data or structured errors.

Why it matters in this course: API responses, storage, query parameters, and forms cross untrusted boundaries.

## URL state

Search parameters encode shareable, bookmarkable state such as query, page, sort, and filters. The URL should remain the source of truth for values it owns.

Why it matters in this course: Experienced developers distinguish navigational state from private component state.

## Values, variables, and operators

Strings, numbers, booleans, null, undefined, objects, and symbols are value categories. const prevents reassignment of the binding; it does not freeze an object.

Why it matters in this course: Incorrect coercion and mutation cause subtle application bugs.

## Vite development and build lifecycle

The development server transforms modules quickly for local work. The production build creates optimised static assets in an output folder; preview serves that output for checking.

Why it matters in this course: Deployment only makes sense after the learner understands what is being built and served.

## What TypeScript does

TypeScript checks types before runtime and then emits JavaScript. It cannot validate untrusted API data by itself because types are erased.

Why it matters in this course: This distinction prevents false confidence at network and storage boundaries.

## Workflow graph domain model

A graph contains nodes and directed edges. Domain data such as step type and configuration should be separable from canvas position and selection state.

Why it matters in this course: Persisting library-specific UI objects everywhere makes validation and migration difficult.

## Workflow-editor accessibility

Canvas drag-and-drop is not enough. Users need keyboard-operable add, configure, connect, delete, focus, and a textual summary or list alternative.

Why it matters in this course: Complex visual tools expose the limits of library defaults and automated scanners.

## Workspace and file paths

A workspace is the project folder. A path is the address of a file inside it. Relative paths start from the current file or folder; absolute paths start from the filesystem root.

Why it matters in this course: Beginners lose hours by editing the wrong file, running commands in the wrong folder, or linking to an incorrect path.

## Zod form schemas

A Zod schema parses untrusted input and returns typed output or structured issues. A resolver connects that schema to React Hook Form.

Why it matters in this course: One schema can document field rules and prevent TypeScript types from pretending invalid strings are valid domain data.

## React render, reconciliation, and commit

Render calls components to describe the next element tree. Reconciliation compares that description with the previous tree and uses element type plus key to decide which component identity and state survive. Commit applies the resulting DOM and ref changes. Effects run after commit. The useful debugging question is which identity changed and what state or focus was therefore preserved or reset.
