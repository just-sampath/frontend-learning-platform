# Codebase guide

Each project has its own repository. Daily mini-projects share one `frontend-labs` repository. Do not convert every older project to the newest framework.

## File ownership

- Data files contain records or fixtures.
- Domain files contain product rules and state transitions.
- Boundary files parse HTTP, storage, URL, or library data.
- UI files render states and collect user intent.
- Entry files connect those responsibilities.

Before editing a file, say what it owns. If the answer contains unrelated reasons to change, split it.

## Project repositories

- `adminkit/`, Weeks 1 and 2
- `product-explorer/`, Weeks 3 to 5
- `react-task-board/`, Week 6
- `issueops/` and `issueops-api/`, Weeks 7 to 10
- `flowops/web/` and `flowops/api/`, Weeks 11 to 14

Each `project.md` lists file ownership. A new project's first daily integration supplies the starter tree or skeleton; continuation weeks list only new files and responsibilities.

## Modular-code check

A module should have a name that states its responsibility, a small public surface, and tests near the rule or boundary they protect. Avoid generic `utils`, `helpers`, `types`, and `components/common` folders until a real shared responsibility exists.
