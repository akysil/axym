---
axym: patch
---

Skip generated `.changeset/` entries in ESLint, including prerelease entries. Quoted strings in fenced code and scoped package names in new entries no longer fail formatting. `README.md`, `AGENTS.md`, `CLAUDE.md` and `GEMINI.md` in that folder are still checked. To keep checking entries, add `!.changeset/**/*.md` to `ignores`.
