# Day 5 feedback

intended weekday: Friday

Attempt every question closed book before reading these answers.

## Model answers

**Q033: What is the difference between the working tree, staging area, and a commit?**

Mental model: The working tree contains current file changes, the staging area selects the exact snapshot for the next commit, and a commit records that staged snapshot in repository history. `git status` and both forms of `git diff` show the boundaries.

Example: The AdminKit history separates the users screen, settings form, and accessibility fixes so each diff has one reason to exist.

Failure or tradeoff: Memorising the term is not enough. Use the running project to show the observable failure, the evidence that identifies it, and the smallest correct fix.

Check that the answer also covers: three states, add, commit, status/diff.

**Q034: What makes a commit useful to a reviewer?**

Mental model: Git records snapshots called commits. status shows changes, diff shows content changes, add selects changes, and commit records them locally.

Example: The AdminKit history separates the users screen, settings form, and accessibility fixes so each diff has one reason to exist.

Failure or tradeoff: Memorising the term is not enough. Use the running project to show the observable failure, the evidence that identifies it, and the smallest correct fix.

Check that the answer also covers: focused change, meaningful message, passes relevant checks, no unrelated files.

**Q035: Why is AdminKit intentionally not deployed in Week 2?**

Mental model: Scope follows dependency order. The current milestone proves local structure, accessibility, and explainability; deployment starts only after the learner understands tooling, builds, preview, and release checks.

Example: AdminKit remains local in Week 2 because package scripts, production builds, preview servers, and release checks arrive in Week 5. The current acceptance target is a correct local product and readable Git history.

Failure or tradeoff: Pulling deployment or later libraries forward displaces the local correctness and debugging evidence the next milestone assumes.

Check that the answer also covers: deployment prerequisites, build lifecycle not learned, local quality target, avoid cargo-cult steps.

## Daily retrospective

- What did I finish?
- What can I now do without help?
- What still feels unclear?
- Which bug took the most time, and what evidence exposed it?
- Did I exceed the learning or mini-project time box? Why?
- What is tomorrow's first 20-minute action?

Topic-specific prompt: Could another person understand the change history without you narrating it?

## Score

Score understanding, implementation, debugging, and explanation from 0 to 2. A total below 6 out of 8 triggers the Yellow recovery rule in [../../00-orientation/recovery.md](../../00-orientation/recovery.md).
