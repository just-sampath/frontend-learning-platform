# Main project: today's slice

intended weekday: Monday

Project: FlowOps (phase 1 of 4)

## Add

1. Run the Exact scaffold in [project.md](../project.md): create `flowops/web` with Next.js **16.3.x**, TypeScript, App Router, no Tailwind, and no `src/` directory. Create the sibling `flowops/api/` placeholder. No `middleware.ts`.
2. From `flowops/web/`, run both Web dependencies commands in [project.md](../project.md). Add the Vitest scripts, verify the untouched app, run the documented one-off `--passWithNoTests` check, and commit the lockfile. The normal test script must remain strict.
3. Root `app/layout.tsx`: `lang`, `mantineHtmlProps`, `ColorSchemeScript`, Mantine styles, `MantineProvider` with a theme in `src/theme/theme.ts`.
4. Add a Client Component `AppShellFrame` under `src/shared/components/` that renders Mantine `AppShell` (header, navbar, `main`). Use `dvh` for shell height, not `100vh`. Pass `{children}` through. Keep `app/(shell)/layout.tsx` as a Server Component that renders that frame.
5. Placeholder routes that compile and navigate:
   - `/` (redirect can be a temporary link list today)
   - `/enter`
   - `/onboarding`
   - `/workflows`
   - `/workflows/[workflowId]`
   - `/runs`
6. Each placeholder has one `h1` and a sentence of copy. Workflow detail reads `await params`.
7. Export metadata for the app title **FlowOps**.
8. Add `flowops/api/README.md` with one paragraph: Express starts in week 13 because the run runner is stateful.
9. Add empty README files in `src/features/editor/` and `src/features/runs/` so those folders exist without a canvas.

## Done when

- [ ] `npm run dev` in `flowops/web` shows the shell.
- [ ] Header and nav remain while you move between workflows, a fake workflow id, and runs.
- [ ] Root layout is not `'use client'`.
- [ ] `AppShellFrame` is the client boundary for the chrome, and you can say why.
- [ ] No `middleware.ts` exists in the repo.

## Do not

- Install React Flow or draw a canvas.
- Start an Express server.
- Build onboarding steps.
- Wrap Mantine primitives in `MyButton` / `MyInput`.

## Next

Attempt Q201 to Q203 closed book, then open [feedback.md](feedback.md).
