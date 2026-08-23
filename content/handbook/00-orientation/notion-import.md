# Import into Notion

## Recommended import

1. Download the final handbook ZIP.
2. In Notion on desktop or the web, open **Settings**, choose **Import**, then choose **Text & Markdown**.
3. Upload the ZIP. Keeping the single handbook folder at the archive root gives Notion the best chance of preserving the hierarchy.
4. Wait for the import to finish before moving pages.
5. Open the imported handbook, then favourite `00-orientation/start-here.md` or its imported page.

Notion supports Markdown files and zipped folders. See [Import data into Notion](https://www.notion.com/help/import-data-into-notion).

## Expected hierarchy

- One handbook parent
- `00-orientation` with the operating guides
- `fixtures` with planted defects and incident evidence
- Fourteen week parents at the top level
- `week.md` and `project.md` inside each week
- Seven day parents inside each week
- `learn.md`, `mini-project.md`, `main-integration.md`, and `feedback.md` inside each day

Notion may turn filesystem folders into parent pages. Numeric prefixes preserve the intended order.

## After import

1. Collapse future weeks.
2. Open only the current week's `week.md`, `project.md`, and today's folder.
3. Keep `progress-tracker.md` near the top if it helps. Do not spend course time designing a Notion system.
4. Keep source code in Git repositories. Notion holds the plan and written feedback, not the application code.

## If the ZIP import fails

1. Check the workspace import-size limit. Notion documents common limits in [Common Notion error messages](https://www.notion.com/help/notion-error-messages).
2. Unzip the archive.
3. Import `README.md` and `00-orientation` first.
4. Zip and import Weeks 1 to 4, 5 to 8, 9 to 12, and 13 to 14 as four batches.
5. Import `fixtures` once, then move the batch parents under one handbook parent.

## Import limitations

Notion states that Markdown anchor links do not import. This handbook does not depend on anchors. Relative Markdown links may remain ordinary links instead of becoming Notion page relations, so navigate by hierarchy and page search if a link does not resolve after import.

Do not import hundreds of files as a flat selection unless the ZIP route and batch route both fail.
