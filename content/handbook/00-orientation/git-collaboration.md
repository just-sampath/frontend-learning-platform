# Git and Collaboration Essentials

## Course scope

Git is not a separate month. It supports recoverability, review, and clear milestones. Week 2 introduces local commits; later projects add branches, pull-request-style review, and CI. Full team-process simulation is not required.

## Local workflow

1. Run `git status`.
2. Inspect `git diff`.
3. Stage only related files.
4. Inspect the staged diff.
5. Commit one coherent change with a meaningful message.
6. Run the relevant gate before marking the work complete.

## Commit guidance

Good messages describe a user-visible capability, a domain change, or a repair:

- `feat: add URL-owned issue filters`
- `fix: roll back failed optimistic status update`
- `test: cover corrupt workflow draft migration`
- `docs: record SSE reconnect policy`

Avoid `changes`, `stuff`, `final`, and giant end-of-week commits.

## Branch and review practice from Week 7

- Create a short-lived branch for a feature or repair.
- Keep the diff limited to one requirement.
- Write a pull-request-style note: problem, change, testing, screenshots, risks, and rollback.
- Review your own diff after a break.
- Check unrelated formatting, generated files, secrets, and unexplained dependencies.

## Collaboration evidence without a team

- Write clear issue or requirement text.
- Use reviewable commits.
- Add ADRs for material decisions.
- Respond to an imagined reviewer concern with evidence.
- Rebase or merge only when you understand the history effect.
- Never rewrite shared history in a real team without agreement.

## Files that should not be committed

- Secrets and real environment files
- Dependency directories
- Generated build output unless a host explicitly requires it
- Editor-local noise
- Monitoring tokens or source-map upload credentials
- User or production data

Commit the package lockfile. It supports reproducible installs.

## Recovery rule

Use Git to preserve a working checkpoint before experiments. Do not use destructive reset commands as a routine debugging technique. Prefer a new branch, a small revert, or a copied reproduction when learning.
