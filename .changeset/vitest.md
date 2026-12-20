---
'@akysil/standards': minor
---

Use `vitestConfig` from `@akysil/standards/vitest` with matching versions of `vitest` and `@vitest/coverage-v8`. It enables globals, isolates files and fails on unexpected console errors. Before each test, Vitest restores spies, resets mocks and removes environment and global stubs. Shared setup runs before local setup.

All four V8 coverage thresholds default to 100%, including untested TypeScript under `src/`. Use `mergeConfig` to add patterns or replace `test.coverage.include` to omit `src/`.
