---
axym: patch
---

Skip generated `.changeset/` entries in ESLint, including prerelease entries. Quoted strings in fenced code and scoped package names in new entries no longer fail formatting. Other files there, such as `README.md` and `AGENTS.md`, are still checked. To keep checking entries, add `!.changeset/**/*.md` to `ignores`.
