# LinkedIn Post Editor

Writes LinkedIn posts with bold, italic, script, underline and strikethrough (Unicode characters, since LinkedIn has no formatting), lists and emoji. Everything stays in the browser.

- **Draft** is kept in `localStorage` (`linkedin.draft`) and restored on the next visit; Clear removes it.
- **Lists**: the buttons turn the current or selected lines into a list and back; Enter continues a list, Enter on an empty item ends it.
- **Markdown**: when the text looks like Markdown, "Format it" converts headings, bold, italic, strikethrough, lists and links.
- **Preview** shows where LinkedIn folds the post (about three lines).
- Accented letters have no styled twin: they become a styled letter plus a combining accent.

`unicode.js` holds the text logic (no DOM), tested with `npm test`. `app.js` is the editor. Serve the site root so `/shared/` resolves.
