# Interview question bank

This bank contains 280 questions. Each week has fifteen weekday questions and five synthesis questions.

Attempt a question aloud before opening that day's feedback. A useful answer explains the mental model, gives a project example, and names a failure or tradeoff. Repeat weak answers after one day, one week, and one month.

## Week 1: Development setup, semantic HTML, and CSS foundations

- **Q001:** What happens between saving index.html and seeing it in the browser?
- **Q002:** What is the difference between a relative and absolute path?
- **Q003:** What belongs in head versus body?
- **Q004:** Why is a nav element better than a generic div with the same styling?
- **Q005:** How does the CSS cascade choose between conflicting declarations?
- **Q006:** When should an image have empty alt text?
- **Q007:** Why is placeholder text not a substitute for a label?
- **Q008:** What behaviour does a button inside a form have by default?
- **Q009:** How does box-sizing: border-box change width calculation?
- **Q010:** What are the main and cross axes in Flexbox?
- **Q011:** Why can a flex child overflow even when its parent has available layout rules?
- **Q012:** What makes a good design-token name?
- **Q013:** When is a table the correct semantic choice?
- **Q014:** What can an automated accessibility checker not prove?
- **Q015:** How do you debug a CSS rule that appears not to work?
- **Q016:** Design the semantic outline for an operations dashboard before discussing CSS.
- **Q017:** Explain the cascade using a real overridden rule from AdminKit.
- **Q018:** Walk through the box model of one KPI card.
- **Q019:** How would you verify a static page is keyboard usable?
- **Q020:** What did you deliberately defer from Week 1 and why?

## Week 2: Responsive CSS, accessibility, DevTools, and local Git

- **Q021:** What makes a breakpoint content-driven?
- **Q022:** When would you choose Grid over Flexbox?
- **Q023:** What is a responsible narrow-screen strategy for a data table?
- **Q024:** Why should positive tabindex usually be avoided?
- **Q025:** What is the difference between focus and focus-visible?
- **Q026:** Why can a page pass an automated scan and still be inaccessible?
- **Q027:** Why can CSS visual reordering create an accessibility problem?
- **Q028:** How do autocomplete attributes help form users?
- **Q029:** How would you design a card grid for unknown content length?
- **Q030:** What evidence distinguishes a cascade bug from a layout bug?
- **Q031:** Why is !important usually a poor first fix?
- **Q032:** Describe a disciplined frontend debugging loop.
- **Q033:** What is the difference between the working tree, staging area, and a commit?
- **Q034:** What makes a commit useful to a reviewer?
- **Q035:** Why is AdminKit intentionally not deployed in Week 2?
- **Q036:** Design a responsive strategy for an unknown dashboard, starting from content rather than devices.
- **Q037:** Walk through a keyboard and zoom audit of AdminKit.
- **Q038:** Explain a CSS defect using DevTools evidence from symptom to root cause.
- **Q039:** How do Flexbox and Grid differ, and where does AdminKit use each?
- **Q040:** Show how Git history supports the AdminKit milestone.

## Week 3: JavaScript language, modules, and pure data logic

- **Q041:** What is the difference between primitive and reference values?
- **Q042:** What is the difference between `===` and `==`?
- **Q043:** How do `null` and `undefined` differ?
- **Q044:** What is a closure, and where did you use one this week?
- **Q045:** How does `this` get its value in a function call, a method, and an arrow function?
- **Q046:** When would you use a class, and why does Product Explorer stay functional?
- **Q047:** Compare `map`, `filter`, and `reduce`.
- **Q048:** When is `Map` preferable to a plain object?
- **Q049:** What problem does `Set` solve?
- **Q050:** Why can calling `sort` create an unexpected mutation?
- **Q051:** What is the call stack?
- **Q052:** What is the difference between a task (macrotask) and a microtask?
- **Q053:** Predict the log order of a button click, `setTimeout(0)`, and `Promise.resolve`.
- **Q054:** Why are pure functions useful?
- **Q055:** What does an ES module export give you that a script tag does not?
- **Q056:** Walk through a search from a function call to a returned list (no DOM).
- **Q057:** Explain the event loop using a timer and a promise.
- **Q058:** What happens if you mutate a fixture object that other tests also use?
- **Q059:** How would you test a pure query function?
- **Q060:** How would you divide domain logic from display in a tiny script?

## Week 4: Browser APIs, HTTP, and asynchronous JavaScript

- **Q061:** What is the difference between `textContent` and inserting raw HTML?
- **Q062:** What is event bubbling?
- **Q063:** How does event delegation help dynamically created elements?
- **Q064:** What is the difference between `event.target` and `event.currentTarget`?
- **Q065:** Does `fetch` reject for every HTTP error status?
- **Q066:** What is the difference between a rejected promise and a 500 response?
- **Q067:** Why should loading, empty, and error be separate UI states?
- **Q068:** What is the difference between debounce and throttle?
- **Q069:** How can an older request overwrite a newer result?
- **Q070:** Which application state belongs in the URL?
- **Q071:** What does `AbortController` do?
- **Q072:** How do you parse `localStorage` without crashing on corrupt JSON?
- **Q073:** Why is inserting user-provided text through raw HTML dangerous?
- **Q074:** How do data attributes connect a DOM node to a domain id?
- **Q075:** What should happen to the page number when search text changes?
- **Q076:** Walk through a search input event to updated product results.
- **Q077:** Explain the event loop using `fetch` and a timer.
- **Q078:** How would you prevent stale network results from reaching the UI?
- **Q079:** Compare local storage, URL state, and in-memory state.
- **Q080:** How would you divide a vanilla JavaScript application into modules?

## Week 5: TypeScript, runtime validation, tests, and first deployment

- **Q081:** What is the difference between `unknown` and `any`?
- **Q082:** How does TypeScript narrow a union?
- **Q083:** When would you use a union instead of a boolean flag?
- **Q084:** What problem do generics solve?
- **Q085:** How does `keyof` make property access safer?
- **Q086:** When can a generic abstraction make code worse?
- **Q087:** Why can multiple boolean flags create invalid combinations?
- **Q088:** What makes a union discriminated?
- **Q089:** How can an exhaustive check help during future changes?
- **Q090:** Why cannot a TypeScript interface validate a network response at runtime?
- **Q091:** Where should network-response validation occur?
- **Q092:** How should an application present malformed server data?
- **Q093:** What does a type assertion do at runtime?
- **Q094:** Why is strict null checking valuable?
- **Q095:** How would you convert a JavaScript application to TypeScript safely?
- **Q096:** Model a request that can be idle, loading, successful, or failed.
- **Q097:** Explain compile-time safety versus runtime validation.
- **Q098:** Compare an interface, a union, and a generic using Product Explorer.
- **Q099:** What signs indicate that a type assertion is hiding a design problem?
- **Q100:** How would you type an API whose success and error bodies differ?

## Week 6: React foundations and state-driven UI

- **Q101:** What is a React component?
- **Q102:** How does data normally move through a React tree?
- **Q103:** What makes a useful component boundary?
- **Q104:** What causes a React component to render?
- **Q105:** Why can several `setState` calls using the same value produce one effective update?
- **Q106:** When should the functional form of a state setter be used?
- **Q107:** What is a controlled input?
- **Q108:** Why should filtered results usually be derived rather than stored?
- **Q109:** Why are array indexes often poor React keys?
- **Q110:** What is an effect intended to synchronise with?
- **Q111:** What causes a stale closure?
- **Q112:** Give an example of logic that should not be placed in an effect.
- **Q113:** When is `useReducer` preferable to several `useState` calls?
- **Q114:** What properties should a reducer have?
- **Q115:** What is `useRef` for, if it does not cause a render?
- **Q116:** Walk through what React does after a user submits the Task Form.
- **Q117:** Compare props, local state, lifted state, and derived state.
- **Q118:** Explain an effect you removed or avoided, and why.
- **Q119:** How does React use keys while rendering a list?
- **Q120:** Compare `useState`, `useReducer`, a custom hook, and a tiny context.

## Week 7: Production React UI, routing, forms, and Mantine

- **Q121:** How do you decide whether state should be local, URL, form, server, or ephemeral?
- **Q122:** What makes an acceptance criterion testable?
- **Q123:** Why can organising by feature be useful?
- **Q124:** Which UI state should be placed in the URL?
- **Q125:** What is the difference between a route parameter and a search parameter?
- **Q126:** What can go wrong when component state duplicates URL state?
- **Q127:** Why is client-side validation insufficient by itself?
- **Q128:** How should server validation errors be shown in a form?
- **Q129:** What are the tradeoffs between controlled and uncontrolled inputs?
- **Q130:** Why does fetching in two sibling components without a cache hurt?
- **Q131:** What problems should a UI component library solve?
- **Q132:** Why is wrapping every library component usually unhelpful?
- **Q133:** What can an error boundary catch, and what can it not catch?
- **Q134:** What should a Mantine theme contain?
- **Q135:** How do you keep form submit from firing twice?
- **Q136:** Design the state ownership for a filterable issue list.
- **Q137:** Explain what happens when an issue is created against MSW.
- **Q138:** Compare local state, URL state, and form state before a cache library exists.
- **Q139:** How would you evaluate Mantine against another UI library?
- **Q140:** How would you prevent IssueOps from turning into one large component?

## Week 8: Redux Toolkit, RTK Query, and MSW

- **Q141:** How do you choose among local, URL, form, Redux, and server-cache state?
- **Q142:** What is Context, and what is it not?
- **Q143:** Why should state classification happen before library setup?
- **Q144:** Trace a Redux dispatch from click to rerender.
- **Q145:** Why can Redux Toolkit reducers look mutating?
- **Q146:** What makes an action name useful?
- **Q147:** Why normalise entity state?
- **Q148:** When is selector memoisation useful?
- **Q149:** How does createAsyncThunk differ from RTK Query?
- **Q150:** What problem does RTK Query solve?
- **Q151:** Why use MSW instead of mocking a generated hook?
- **Q152:** What determines an RTK Query cache entry?
- **Q153:** How do RTK Query tags support invalidation?
- **Q154:** Walk through an optimistic update failure.
- **Q155:** What race can concurrent optimistic mutations create?
- **Q156:** Classify every major IssueOps state value and justify its owner.
- **Q157:** Explain Redux Toolkit from dispatch through selector rerender.
- **Q158:** Compare createAsyncThunk and RTK Query for API data.
- **Q159:** Design cache tags for issue list, issue detail, create, and status update.
- **Q160:** Debug an optimistic update that fails under rapid clicks.

## Week 9: Express, HTTP contracts, JWT, middleware, and CORS

- **Q161:** What happens during an HTTP request-response cycle?
- **Q162:** Why separate an Express app from app.listen?
- **Q163:** What does express.json do?
- **Q164:** Why does Express middleware order matter?
- **Q165:** What should a frontend-friendly error envelope contain?
- **Q166:** How do 400, 404, 409, and 500 differ?
- **Q167:** What does a JWT signature prove, and what does it not prove?
- **Q168:** How do authentication and authorisation differ?
- **Q169:** Why is hiding an admin button insufficient?
- **Q170:** What is a CORS preflight?
- **Q171:** Why is CORS not an authentication mechanism?
- **Q172:** How should RTK Query handle a 401 versus 403?
- **Q173:** How would you debug a frontend request that returns 500?
- **Q174:** What belongs in an API contract document?
- **Q175:** Why retain MSW after a real server exists?
- **Q176:** Design Express middleware order for IssueOps and justify it.
- **Q177:** Explain JWT login, verification, expiry, and limitations.
- **Q178:** Distinguish 400, 401, 403, 404, 409, and 500 with IssueOps examples.
- **Q179:** Walk through an RTK Query request to Express and back.
- **Q180:** What would have to change before calling this backend production-ready?

## Week 10: Testing, browser quality, accessibility, CI, and IssueOps release

- **Q181:** Which parts of IssueOps are best suited to unit tests?
- **Q182:** What makes a test a regression test?
- **Q183:** Why can a high coverage percentage still provide weak confidence?
- **Q184:** Why does Testing Library recommend queries by role or label?
- **Q185:** What makes a component test too coupled to implementation?
- **Q186:** How would you test a form's server-validation error?
- **Q187:** Why mock at the network layer instead of mocking the query hook?
- **Q188:** How do you keep API integration tests isolated?
- **Q189:** Which behaviours deserve end-to-end tests?
- **Q190:** Why are arbitrary sleeps a source of flaky tests?
- **Q191:** How would you diagnose an end-to-end test that fails only in CI?
- **Q192:** What accessibility problems cannot be proven absent by an automated scanner?
- **Q193:** How should focus behave when a modal closes?
- **Q194:** Why should performance optimisation begin with measurement?
- **Q195:** How do you use Playwright WebKit as a Safari stand-in on Windows?
- **Q196:** Design a balanced test strategy for IssueOps.
- **Q197:** Explain a defect that each test level would be best at finding.
- **Q198:** Walk through an accessibility audit of the issue form.
- **Q199:** How would you investigate a slowly rendering issue table?
- **Q200:** Which production failures would you monitor in IssueOps?

## Week 11: Next.js App Router and resumable onboarding

- **Q201:** How does the App Router map folders to routes?
- **Q202:** What is the purpose of a layout?
- **Q203:** When should a route use a dynamic segment?
- **Q204:** What makes a component require client-side execution?
- **Q205:** What is hydration?
- **Q206:** Why should the client boundary usually be kept small?
- **Q207:** What is `"use cache"` in Next.js 16, and when must you not use it?
- **Q208:** Why can user-specific data be dangerous in a shared cache?
- **Q209:** What is a Server Action, and where must authorisation run?
- **Q210:** Why did Next.js rename `middleware.ts` to `proxy.ts`?
- **Q211:** What should Proxy do, and what must it not become?
- **Q212:** How is a not-found state different from an unexpected error?
- **Q213:** What user experience does streaming HTML enable?
- **Q214:** Why is onboarding more than a sequence of modal screens?
- **Q215:** What should happen when a user deep-links into a future onboarding step?
- **Q216:** Design the server and client boundaries for the FlowOps workflow list.
- **Q217:** Explain how a Next.js route becomes interactive in the browser.
- **Q218:** Compare route loading, route error, and not-found boundaries.
- **Q219:** Design a resumable onboarding data model.
- **Q220:** Why does FlowOps still have a separate Express process if Next can stream?

## Week 12: Workflow editing with React Flow and Redux Toolkit

- **Q221:** How would you represent a workflow graph in TypeScript?
- **Q222:** How can disconnected nodes be detected?
- **Q223:** What product decision is required before implementing cycle handling?
- **Q224:** Why keep React Flow nodes in controlled application state?
- **Q225:** What is the difference between the workflow domain model and its canvas presentation?
- **Q226:** What problems result from unstable node IDs?
- **Q227:** Why can raw screen coordinates be wrong when dropping onto a zoomed canvas?
- **Q228:** How would you make a drag-and-drop editor usable without a mouse?
- **Q229:** Where should selected-node state live?
- **Q230:** Why should form state remain separate from saved node configuration?
- **Q231:** How would you type different configurations for different node types?
- **Q232:** What should happen when selection changes while a configuration form is dirty?
- **Q233:** What data should be persisted for a workflow editor?
- **Q234:** Why should publishing be separate from saving a draft?
- **Q235:** Why must you persist domain JSON, not React Flow internals?
- **Q236:** Design the state architecture of a visual workflow editor.
- **Q237:** Explain how you would validate graph reachability and configuration.
- **Q238:** How would you support undo and redo without implementing it now?
- **Q239:** What accessibility limitations does a canvas editor create?
- **Q240:** What should happen if stored workflow data no longer matches the current schema?

## Week 13: SSE streaming, reconnection, cancellation, and virtualisation

- **Q241:** When is SSE a better fit than polling?
- **Q242:** What information should a resumable stream event contain?
- **Q243:** What cleanup should occur when a streaming client disconnects?
- **Q244:** Why is a reducer a useful model for streaming events?
- **Q245:** What makes processing an event idempotent?
- **Q246:** How would you test a complete execution sequence?
- **Q247:** Why can reconnection produce duplicate events?
- **Q248:** How should a client react to a missing sequence number?
- **Q249:** What is the difference between cancelling a run and closing the browser stream?
- **Q250:** What problem does list virtualisation solve?
- **Q251:** What tradeoff does overscan introduce?
- **Q252:** How should a live log behave when the user scrolls upward?
- **Q253:** How should onboarding determine that a user received real product value?
- **Q254:** Why can SSE stream on some Next hosts, yet this lab still uses Express?
- **Q255:** What changes when there are multiple backend instances?
- **Q256:** Compare polling, long polling, SSE, and WebSockets using FlowOps needs.
- **Q257:** Design reconnection and resumption for a live execution log.
- **Q258:** Explain how FlowOps prevents duplicate or out-of-order state corruption.
- **Q259:** Describe the measurements that justify virtualisation.
- **Q260:** How would the streaming design change across multiple backend instances?

## Week 14: Storybook, monitoring, performance, AI review, and final release

- **Q261:** What value does Storybook provide beyond a component demo page?
- **Q262:** Which components should not be added to a project Storybook?
- **Q263:** How do stories improve debugging and collaboration?
- **Q264:** How is an interaction story different from a static story?
- **Q265:** What accessibility assurance can Storybook automation provide?
- **Q266:** Why should failure states be represented in Storybook?
- **Q267:** Why are source maps important for production frontend errors?
- **Q268:** What context would help diagnose a failed workflow-editor action?
- **Q269:** What information should never be sent to monitoring?
- **Q270:** How would you investigate unnecessary React renders?
- **Q271:** Why can memoisation make an application worse?
- **Q272:** What is the difference between load performance and interaction performance?
- **Q273:** What makes a software task suitable for an AI coding agent?
- **Q274:** How can a reviewer detect a plausible but incorrect AI change?
- **Q275:** What should be recorded in an AI engineering log?
- **Q276:** Design a component-system strategy on top of Mantine.
- **Q277:** Walk through an error from user action to monitoring report and deployed fix.
- **Q278:** Explain how you would investigate a performance regression after release.
- **Q279:** Review an AI-generated refactor that moves all state into one global store.
- **Q280:** What evidence shows that an AI-assisted change is trustworthy?
