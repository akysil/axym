---
'@akysil/standards': minor
---

Merge `vitestConfig` from `@akysil/standards/vitest` for globals, spy restoration and failures on unexpected console errors. Shared setup runs before appended local setup. Coverage defaults to 100% for all four metrics. Install matching versions of `vitest` and `@vitest/coverage-v8`. Coverage includes untested TypeScript under `src/`. Replace `test.coverage.include` for other layouts. The `mergeConfig` helper appends patterns.
