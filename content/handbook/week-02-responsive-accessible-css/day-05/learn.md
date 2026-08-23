# Day 5: Local Git and the AdminKit release candidate

intended weekday: Friday

## Time

Spend 60 to 75 minutes here. Stop reading when the timer ends and run the experiments.

## Outcome

Git is introduced after the learner has real files and understands them. The milestone is versioned locally, documented, and tested, but still not deployed.

### Git basics

Git records snapshots called commits. status shows changes, diff shows content changes, add selects changes, and commit records them locally.

Why it matters today: Even solo work needs recoverable history and explainable milestones.

Read: [Git basics](https://git-scm.com/docs/gittutorial)

### Browser DevTools overview

Elements inspects rendered HTML and CSS, Console shows JavaScript output and errors, Network shows requests, and Sources supports breakpoints.

Why it matters today: Production frontend work is mostly diagnosis; DevTools is the primary diagnostic instrument.

Read: [Browser DevTools overview](https://developer.chrome.com/docs/devtools/overview)

### Accessibility foundations

Accessible UI works with keyboard, zoom, high contrast, and assistive technology. Semantic HTML and native controls come before ARIA.

Why it matters today: Accessibility is a routine engineering constraint and appears in current mid-level and senior frontend role expectations.

Read: [Accessibility foundations](https://developer.mozilla.org/en-US/docs/Web/Accessibility)

## Experiments

1. Initialise Git inside the project, inspect `status` and `diff`, then create one focused commit.
2. Make two unrelated changes and practise staging only one of them.
3. Read the final log as if it belonged to someone else. Rewrite any message that does not explain intent.

## Wrong model to avoid

"I need to understand every option before I can build the small version."

You need the model, one working example, and one diagnosed failure. The mini-project supplies the next repetition.

## Know for sure

- Create small commits with meaningful messages and inspect a diff before committing.
- Open DevTools, inspect an element, edit one CSS rule temporarily, and find one console message.
- Navigate the page without a mouse, identify landmarks, and explain why ARIA cannot repair the wrong interaction model.

## Interview questions

Attempt these aloud before opening `feedback.md`.

- **Q033:** What is the difference between the working tree, staging area, and a commit?
- **Q034:** What makes a commit useful to a reviewer?
- **Q035:** Why is AdminKit intentionally not deployed in Week 2?

## Next

Open [mini-project.md](mini-project.md).
