---
axym: patch
---

Skip generated `.changeset/*.md` entries in ESLint, except `README.md`. Code samples and scoped package names in new entries no longer fail formatting. To keep checking entries, add `!.changeset/*.md` to `ignores`.
