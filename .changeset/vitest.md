---
'@akysil/standards': minor
---

Use `vitestConfig` from `@akysil/standards/vitest` with matching versions of `vitest` and `@vitest/coverage-v8`. It enables globals, restores spies and fails on unexpected console errors. Shared setup runs before local setup.

All four coverage thresholds default to 100%, including untested TypeScript under `src/`. Use `mergeConfig` to add patterns or replace `test.coverage.include` to omit `src/`.
