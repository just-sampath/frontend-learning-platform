# Deployment Guide

## Why deployment does not appear in Week 1

A Week 1 static page can be uploaded, but a complete beginner would be following host-specific clicks without understanding source, development server, build, generated output, environment configuration, or release verification. The first required deployment is Week 5 after Node, npm, Vite, TypeScript, tests, build, and preview are taught.

## First deployment, Week 5

1. Confirm a clean checkpoint.
2. Install from the committed lockfile.
3. Run typecheck and tests.
4. Run the production build.
5. Serve the generated output with preview.
6. Verify assets, URL parameters, refresh, failure state, and Console.
7. Configure one static host with the documented build command and output directory.
8. Deploy.
9. Repeat the smoke test on the public URL.
10. Record host settings, release date, URL, redeploy, and rollback.

Use the current official [Vite static deployment guide](https://vite.dev/guide/static-deploy.html) rather than copying old host screenshots.

## SPA deployment, IssueOps

IssueOps has separate frontend and Express services. The release must account for:

- Frontend build and SPA direct-route fallback
- API runtime and server-only JWT secret
- Frontend public API base URL
- API CORS allowlist containing the exact frontend origin
- Health endpoint
- Demo data reset and limitations
- E2E or smoke data strategy

The handbook does not force one vendor because pricing, limits, and availability change. Choose a compatible current host, document the decision, and verify the real environment.

## Next.js and streaming deployment, FlowOps

FlowOps has a Next.js web service and a long-lived Express runner. The web service authorises same-origin requests and proxies event bytes without buffering; the runner owns timers, bounded history, resume, and cancellation. Both selected hosts must support that boundary. Before choosing:

- [ ] Check long-lived response support, timeout, and buffering on the Express host and every proxy between it and the browser.
- [ ] Check Node versus edge runtime limits for used packages.
- [ ] Check source-map upload and release environment support.
- [ ] Check environment-variable visibility and secret handling.
- [ ] Check direct routes, server rendering, and error boundaries.
- [ ] Keep the internal runner origin and runner key server-only; define a release-like local fallback if the chosen hosts cannot maintain the required stream.

Do not falsely call a local-only stream publicly deployed. State the host limitation and show a reproducible release-like local demo if a free host blocks long-lived streaming.

## Environment rules

- Any value shipped to browser code is public.
- Server secrets stay in the server host configuration.
- Validate required server variables at startup.
- Use example environment files with fake names and descriptions, not real values.
- Do not log JWTs, monitoring credentials, or raw workflow configurations.

## Universal post-release smoke

- [ ] Home or entry route loads in a fresh private window.
- [ ] A nested route loads directly.
- [ ] No production Console error or missing asset appears.
- [ ] API requests use the intended origin and status.
- [ ] Critical create or update journey works.
- [ ] Expected failure or forbidden state is handled.
- [ ] Refresh preserves or restores the documented state.
- [ ] Monitoring release and source maps are correct when applicable.
- [ ] Rollback or redeploy instructions are available.

## Deployment is not completion by itself

A public URL does not prove production quality. Keep build commands, smoke evidence, accessibility, tests, failure states, observability, and known limitations with the project.
