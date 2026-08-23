# Day 1 feedback

intended weekday: Monday

Attempt every question closed book before reading these answers.

## Model answers

**Q001: What happens between saving index.html and seeing it in the browser?**

Mental model: The editor changes source files, the browser renders and runs them, and the terminal starts tools. Saving a file does not automatically mean the browser loaded the new version.

Example: Save `index.html`, confirm the file changed on disk, refresh the browser, and use the Elements panel to verify that the browser parsed the new markup rather than a stale copy.

Failure or tradeoff: Refreshing the wrong URL or relying on a cached tab can make correct source look broken. Check the loaded file and DOM before rewriting the markup.

Check that the answer also covers: file saved on disk, browser loads/parses document, refresh or dev server, DevTools evidence.

**Q002: What is the difference between a relative and absolute path?**

Mental model: A workspace is the project folder. A path is the address of a file inside it. Relative paths start from the current file or folder; absolute paths start from the filesystem root.

Example: In AdminKit, `styles/base.css` is linked relative to `index.html`; DevTools shows the exact failed URL when that path is wrong.

Failure or tradeoff: Guessing with `../` until an asset appears hides which folder the browser used as the starting point.

Check that the answer also covers: starting point, portability, one concrete example.

**Q003: What belongs in head versus body?**

Mental model: doctype, html, head, metadata, and body form the browser-readable document. The head describes the page; the body contains visible content.

Example: AdminKit keeps the title, character encoding, and viewport metadata in `head`; the dashboard landmarks and content belong in `body`.

Failure or tradeoff: Memorising the term is not enough. Use the running project to show the observable failure, the evidence that identifies it, and the smallest correct fix.

Check that the answer also covers: metadata/resources, visible document content, title and viewport examples.

## Daily retrospective

- What did I finish?
- What can I now do without help?
- What still feels unclear?
- Which bug took the most time, and what evidence exposed it?
- Did I exceed the learning or mini-project time box? Why?
- What is tomorrow's first 20-minute action?

Topic-specific prompt: Which tool or file-path action felt mysterious, and can you now reproduce it without notes?

## Score

Score understanding, implementation, debugging, and explanation from 0 to 2. A total below 6 out of 8 triggers the Yellow recovery rule in [../../00-orientation/recovery.md](../../00-orientation/recovery.md).
