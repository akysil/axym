# Bundle the Markdown plugin

Accepted 2026-12-31.

Bundle `@eslint/markdown` 9 so the build can omit the unused KaTeX renderer. Version 7 avoids KaTeX but misses broken fragments in link definitions, rejects links to HTML headings and adds a table column check.

A consumer’s `npm audit` cannot see bundled dependencies. Their fixes reach consumers only through an axym release.
