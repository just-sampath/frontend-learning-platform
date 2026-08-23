# Day 1: Setup and the first valid webpage

intended weekday: Monday

## Time

Spend 60 to 75 minutes here. Stop reading when the timer ends and run the experiments.

## Outcome

A beginner must understand the tools and file locations before learning syntax. Today removes the hidden assumptions behind every later command.

### Workspace and file paths

A workspace is the project folder. A path is the address of a file inside it. Relative paths start from the current file or folder; absolute paths start from the filesystem root.

Why it matters today: Beginners lose hours by editing the wrong file, running commands in the wrong folder, or linking to an incorrect path.

Read: [Workspace and file paths](https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Environment_setup/Dealing_with_files)

### Editor, browser, and source file roles

The editor changes source files, the browser renders and runs them, and the terminal starts tools. Saving a file does not automatically mean the browser loaded the new version.

Why it matters today: Knowing which tool owns a problem prevents random debugging.

Read: [Editor, browser, and source file roles](https://code.visualstudio.com/docs/getstarted/getting-started)

### HTML document structure

doctype, html, head, metadata, and body form the browser-readable document. The head describes the page; the body contains visible content.

Why it matters today: A correct document gives browsers, search engines, and assistive technology a stable base.

Read: [HTML document structure](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Basic_HTML_syntax)

## Experiments

1. Create `learning/frontend-labs/week-01-profile-card/` and verify the active folder before creating files.
2. Build a valid `index.html`, open it directly in the browser, then change the title and confirm which browser surface changes.
3. Break one relative image path on purpose. Use DevTools to find the failed path before repairing it.

## Wrong model to avoid

"I need to understand every option before I can build the small version."

You need the model, one working example, and one diagnosed failure. The mini-project supplies the next repetition.

## Know for sure

- Be able to create, rename, move, and locate a file; explain the difference between ./assets/logo.svg and /assets/logo.svg.
- Identify whether a failure belongs to source code, the development server, or the browser.
- Create a valid page with language, character encoding, viewport metadata, title, and one visible landmark.

## Interview questions

Attempt these aloud before opening `feedback.md`.

- **Q001:** What happens between saving index.html and seeing it in the browser?
- **Q002:** What is the difference between a relative and absolute path?
- **Q003:** What belongs in head versus body?

## Next

Open [mini-project.md](mini-project.md).
