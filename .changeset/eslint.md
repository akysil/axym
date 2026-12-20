---
'@akysil/standards': minor
---

Call `eslintConfig()` from `@akysil/standards/eslint`. Install the ESLint and TypeScript peers. Use `eslint --fix` for formatting.

ESLint skips root `coverage/`, `dist/`, `CHANGELOG.md` and `package-lock.json`. Add patterns or restore a default pattern with `!` in `ignores`. Pass local flat configs in `overrides`. JSONC, tsconfig, jsconfig and VS Code settings allow comments and trailing commas.
