# codal

## 0.1.0

### Minor Changes

- 22bfd47: Add `codal/tsconfig.json` with strict checks, erasable syntax, ES2022, `module: "Preserve"` and `noEmit: true`.
- d936703: Introduce versioned TypeScript engineering, testing and contribution rules with a guide to exact version pins and local extensions.
- a758b54: Call `eslintConfig()` from `codal/eslint`. Install the ESLint and TypeScript peers. Use `eslint --fix` for formatting.

  ESLint skips root `coverage/`, `dist/`, `CHANGELOG.md` and `package-lock.json`. Add patterns or restore a default pattern with `!` in `ignores`. Pass local flat configs in `overrides`. JSONC, tsconfig, jsconfig and VS Code settings allow comments and trailing commas.

- f6732ce: Use `vitestConfig` from `codal/vitest` with matching versions of `vitest` and `@vitest/coverage-v8`. It enables globals, isolates files and fails on unexpected console errors. Before each test, Vitest restores spies, resets mocks and removes environment and global stubs. Shared setup runs before local setup.

  All four V8 coverage thresholds default to 100%, including untested TypeScript under `src/`. Use `mergeConfig` to add patterns or replace `test.coverage.include` to omit `src/`.

### Patch Changes

- 925817b: Clarify that the ESLint configuration handles formatting. Configure Prettier through ESLint without a separate file or package export.
- 1c8a1f1: Use the rules and examples included in the pinned package without needing access to other projects.
- dc53772: Clarify local tool entry point exceptions and show the Vitest preset as a named export.
