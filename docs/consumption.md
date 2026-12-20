# Consuming the standard

The package is unpublished. Replace the hypothetical `1.2.3` and `v1.2.3` together with an actual release and its tag.

## Pin one version

```sh
npm install --save-dev --save-exact @akysil/standards@1.2.3
```

Install ESLint and TypeScript within the ranges in [peerDependencies](../package.json). Commit the exact dependency, lockfile, local configuration and agent references together. Each project upgrades independently. Review the changelog, apply migrations and run local checks before merging an upgrade. Revert that change together to roll back.

## Version policy

One version covers the rules, examples and tooling. Judge impact on a compliant consumer, including a consumer that follows only the written rules.

| Bump  | Change                                                        |
| ----- | ------------------------------------------------------------- |
| Patch | Clarification or compatible fix                               |
| Minor | Optional capability, such as a new opt-in tool                |
| Major | Breaks a compliant consumer, including a newly mandatory rule |

## Compose local settings

Use the package defaults first. Local settings supply project details and apply [reviewed exceptions](contributing.md#conflicts-and-changes).

The examples assume a [local exception](contributing.md#conflicts-and-changes) to [file naming](conventions.md#files-and-names) and [named exports](conventions.md#imports-and-barrels) for `eslint.config.mjs` and `vitest.config.ts`. Their loaders read a default export. Record the exact paths in the consuming project and remove the exception when the loaders accept named exports. Ordinary units still use named exports.

### TypeScript

Extend the strict compiler defaults in `tsconfig.json`. The preset also checks switch fallthrough, overrides, return paths and index signature access. Choose the runtime, module resolution, inputs, emit and library checking locally. Override individual checks in `compilerOptions`.

```json
{
    "compilerOptions": { "module": "NodeNext", "noEmit": true, "skipLibCheck": true, "target": "ES2022" },
    "extends": "@akysil/standards/tsconfig.json",
    "include": ["src", "*.ts"]
}
```

### ESLint

Use the shared defaults in `eslint.config.mjs`.

```js
import { eslintConfig } from '@akysil/standards/eslint';

export default eslintConfig();
```

The package includes rules, parsers and formatting for TypeScript, CSS, HTML, JSON, Markdown and YAML. Include linted TypeScript files in your `tsconfig.json`. Add JavaScript rules locally.

ESLint skips root `coverage/`, `dist/`, `CHANGELOG.md` and `package-lock.json`. Local `ignores` follow the defaults. Prefix a default pattern with `!` to restore it. ESLint applies `overrides` last.

```js
import { eslintConfig } from '@akysil/standards/eslint';

export default eslintConfig({
    ignores: ['generated.json', '!dist/'],
    overrides: [{ files: ['scripts/**/*.ts'], rules: { 'no-console': 'off' } }],
});
```

Files matching `tsconfig*.json`, `jsconfig*.json`, `.vscode/*.json` or `*.jsonc` allow comments and trailing commas. ESLint removes trailing commas from `.json` files with `--fix`.

Use explicit values for YAML mappings, such as `pull_request: {}` in GitHub Actions workflows.

Run `eslint .` to check and `eslint . --fix` to apply fixes. The `prettier/prettier` rule uses `usePrettierrc: false`. Files listed in `.prettierignore` still skip formatting.

### Vitest

Install matching versions of `vitest` and `@vitest/coverage-v8` when testing. Both are optional for projects using only the other tools. Use `vitestConfig` in `vitest.config.ts`. Full runs enforce the [coverage defaults](testing.md#coverage). For focused or watch runs, use `--coverage.enabled=false` to avoid applying project thresholds to partial results.

```ts
export { vitestConfig as default } from '@akysil/standards/vitest';
```

Use `mergeConfig` from `vitest/config` to override one threshold, such as `test.coverage.thresholds.branches`. Other thresholds remain at 100%. Arrays append, so pass only local setup files.

The preset enables globals and restores spies before each test. For tests that use globals without imports, include `vitest/globals` in the project’s `compilerOptions.types`. Shared setup turns `console.error` into a thrown error. With Vitest’s default file isolation, setup runs once per test file, in list order so local setup can refine the handler. Spy on it for expected errors. Keep other [cleanup](testing.md#isolation) with the tests.

To add `lib/`, use `mergeConfig(vitestConfig, { test: { coverage: { include: ['lib/**/*.ts'] } } })`. To exclude `src/` entirely, replace the list.

```ts
import { vitestConfig } from '@akysil/standards/vitest';

const { test } = vitestConfig;

export default {
    ...vitestConfig,
    test: { ...test, coverage: { ...test.coverage, include: ['lib/**/*.ts'] } },
};
```

## Agent instructions

Keep `AGENTS.md` at the consumer root. In this example, the last line is a local rule.

```md
Follow the [installed standard](node_modules/@akysil/standards/docs/) for conventions, testing and contributing.
If unavailable, use the [tag matching the exact package pin](https://github.com/akysil/standard/tree/v1.2.3/docs).
Keep sample inputs in the unit’s `examples/` folder.
```

Local commands, permissions, operational policy and extensions remain authoritative in their scope. The pinned written standard governs shared rules and takes precedence over existing patterns. An extension adds a role without changing the shared rules. Handle conflicts through [the exception process](contributing.md#conflicts-and-changes).

If neither source is accessible, report the missing version and access problem. Never substitute a moving branch. Defer managed Markdown copies until direct access proves unreliable.
