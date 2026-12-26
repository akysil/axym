# Consuming the standard

## Pin one version

Choose an exact dev dependency or a compatible range in `package.json`. Both use a committed `package-lock.json` to keep [tooling and guidance together](decisions/0004-consumption.md). Versions below are illustrative.

```sh
npm install --save-dev --save-exact axym@1.2.3
```

For a range, use `"axym": "^1.2.3"` in `devDependencies` and run `npm install`. Install ESLint and TypeScript within the ranges in [peerDependencies](../package.json).

### Verify the fallback tag

The range tells npm which versions it may select. The locked version determines which [documentation tag](#agent-instructions) to use, even before installation.

The command and agent example assume `package-lock.json` uses `lockfileVersion` 2 or later and Axym is installed at the repository root. For a workspace with its own nested installation, use its path relative to the lockfile in both places, e.g. `packages["apps/web/node_modules/axym"].version`.

```sh
node -p '"v" + require("./package-lock.json").packages["node_modules/axym"].version'
```

Open the [fallback documentation](#agent-instructions) at the printed tag. If `AGENTS.md` links directly to a release, check that its tag matches the output. Run `npm ci` and confirm that `npm ls axym --depth=0` reports the same version without the `v` prefix. For a workspace, pass `--workspace apps/web` to `npm ls` and check the link in that workspace’s instructions. Commit the dependency, lockfile, local configuration and agent instructions together.

### Upgrade and roll back

Each project upgrades independently. For example, if `npm update axym` moves the locked version from `1.2.3` to `1.2.4` within `^1.2.3`, leave `package.json` unchanged. The fallback tag becomes `v1.2.4`. If you keep a direct link such as `https://github.com/akysil/axym/tree/v1.2.3/docs` in `AGENTS.md`, replace `v1.2.3` with `v1.2.4` in the same change as the lockfile.

Review the changelog, apply migrations, [verify the fallback tag](#verify-the-fallback-tag) and run local checks before merging. To roll back, revert the entire change, including the lockfile and any link update, then repeat verification and local checks.

## Version policy

One version covers the rules, examples and tooling. Judge impact on a compliant consumer, including a consumer that follows only the written rules.

| Bump  | Change                                                        |
| ----- | ------------------------------------------------------------- |
| Patch | Clarification or compatible fix                               |
| Minor | Optional capability, such as a new opt-in tool                |
| Major | Breaks a compliant consumer, including a newly mandatory rule |

## Compose local settings

Use the package defaults first. Local settings supply project details and apply [reviewed exceptions](contributing.md#conflicts-and-changes).

### TypeScript

In `tsconfig.json`, extend the shared defaults for strict type-checking with erasable syntax, ES2022 and preserved modules.

```json
{
    "extends": "axym/tsconfig.json"
}
```

Override individual options in `compilerOptions`. Set `noEmit` to `false` when the compiler must produce output. Use `module: "NodeNext"` for Node.js module resolution.

The peer range covers TypeScript 5.9 and 6.0. When moving to 6.0, set the options whose [defaults changed](https://devblogs.microsoft.com/typescript/announcing-typescript-6-0/) if your project relied on them:

- `types` is now empty. List the packages that supply globals, e.g. `["node"]` for Node.js.
- `rootDir` is now the folder containing `tsconfig.json`. Set it to `"src"` to keep emitting `dist/index.js` rather than `dist/src/index.js`.

### ESLint

Use the shared defaults in `eslint.config.mjs`.

```js
import { eslintConfig } from 'axym/eslint';

// ESLint finds this file by name and loads its default export.
export default eslintConfig();
```

The package includes rules, parsers and formatting for TypeScript, CSS, HTML, JSON, Markdown and YAML. Include linted TypeScript files in your `tsconfig.json`. Add JavaScript rules locally.

Add local settings with `ignores` and `overrides`. Use `!` to lint a file skipped by default.

```js
import { eslintConfig } from 'axym/eslint';

// ESLint finds this file by name and loads its default export.
export default eslintConfig({
    ignores: ['generated.json', '!CHANGELOG.md'],
    overrides: [{ files: ['scripts/**/*.ts'], rules: { 'no-console': 'off' } }],
});
```

Files matching `tsconfig*.json`, `jsconfig*.json`, `.vscode/*.json` or `*.jsonc` allow comments and trailing commas. ESLint removes trailing commas from `.json` files with `--fix`.

Use explicit values for YAML mappings, such as `pull_request: {}` in GitHub Actions workflows.

Run `eslint .` to check and `eslint . --fix` to apply fixes. The `prettier/prettier` rule uses `usePrettierrc: false`. Files listed in `.prettierignore` still skip formatting.

### Vitest

Install matching versions of `vitest` and `@vitest/coverage-v8` when testing. Both are optional for projects using only the other tools. Use `vitestConfig` in `vitest.config.ts`. Full runs use V8 and enforce the [coverage defaults](testing.md#coverage). For focused or watch runs, use `--coverage.enabled=false` to avoid applying project thresholds to partial results.

```ts
import { vitestConfig } from 'axym/vitest';

// Vitest finds this file by name and loads its default export.
export default vitestConfig();
```

Pass local settings in `overrides`. They merge into the defaults with Vitest’s `mergeConfig`, so overriding one threshold keeps the others at 100%. Arrays append, so pass only local setup files. To change the coverage scope, pass `sources`, which replaces the default `src/` pattern.

```ts
import { vitestConfig } from 'axym/vitest';

// Vitest finds this file by name and loads its default export.
export default vitestConfig({
    overrides: { test: { coverage: { thresholds: { branches: 90 } }, setupFiles: ['./setup.ts'] } },
    sources: ['lib/**/*.ts'],
});
```

Some frameworks run Vitest through their own builder. The preset still supplies the setup and thresholds, but the builder may control the coverage scope and test file patterns. For example, Angular measures bundled files, so `sources` alone reports 0%. Call `vitestConfig()` without `sources` and set the scope in the `test` target of `angular.json`:

```json
{
    "builder": "@angular/build:unit-test",
    "options": {
        "coverageExclude": ["src/main.ts"],
        "coverageInclude": ["src/**/*.ts"],
        "runnerConfig": "vitest.config.ts"
    }
}
```

Confirm that the run fails when you add an untested file.

For global test APIs, add `vitest/globals` to `compilerOptions.types`, e.g. `["node", "vitest/globals"]` for Node.js. Vitest isolates files and runs shared setup before local setup. Shared setup throws on `console.error`. Spy on it for expected errors.

Set up per-test stubs in `beforeEach`, after [automatic cleanup](testing.md#isolation).

## Agent instructions

Keep `AGENTS.md` at the consumer root. For a nested installation, adapt the installed documentation link and [lockfile path](#verify-the-fallback-tag) to the workspace. In this example, the last line is a local rule.

```md
Follow the [installed standard](node_modules/axym/docs/) for conventions, testing and contributing.
If unavailable, read `packages["node_modules/axym"].version` from `package-lock.json` as VERSION.
Use `https://github.com/akysil/axym/tree/v<VERSION>/docs` with that value.
If the version or its docs are unavailable, report the problem. Never substitute a moving branch.
Keep sample inputs in the unit’s `examples/` folder.
```

Local commands, permissions, operational policy and extensions remain authoritative in their scope. The written standard for the locked version governs shared rules and takes precedence over existing patterns. An extension adds a role without changing the shared rules. Handle conflicts through [the exception process](contributing.md#conflicts-and-changes).

Defer managed Markdown copies until direct access proves unreliable.

## Adopt in an existing project

Adopt in two PRs, so reviewers can tell configuration from code changes.

1. **Setup** — [Pin a version](#pin-one-version), [compose local settings](#compose-local-settings) and add [agent instructions](#agent-instructions). Replace the configuration and written conventions the standard covers, keeping only project-specific ones. Commit the result of `eslint . --fix` separately. Where checks still fail, add temporary [exceptions](contributing.md#conflicts-and-changes), such as a rule override for the affected files or a lower coverage threshold. Each lasts until the migration removes it.
2. **Migration** — Bring the code in line with the [conventions](conventions.md) and [testing rules](testing.md) without changing behavior. Checks don't cover every rule, so review the code against both documents. Remove the temporary exceptions as you go. If the change is too large to review, propose a split first.

In each PR, report the check results and every remaining exception.
