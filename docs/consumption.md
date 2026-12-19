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

Use `eslintConfig` in `eslint.config.mjs`. It applies the matching rules to TypeScript, CSS, HTML, JSON, Markdown and YAML files. Files matching `tsconfig*.json`, `jsconfig*.json`, `.vscode/*.json` or `*.jsonc` allow comments. ESLint parses trailing commas in these files and removes them from `.json` files with `--fix`. Add local rules for JavaScript if needed, including for the `.mjs` loader itself. The package supplies the plugins, parsers and formatting options. Include TypeScript files, including root configuration files, in the local project for type-aware checks.

```js
export { eslintConfig as default } from '@akysil/standards/eslint';
```

ESLint skips `coverage/`, `dist/` and `package-lock.json` at the project root. Append local rules or `globalIgnores` after the shared configuration. This example restores `package-lock.json` and skips a generated data file.

```js
import { eslintConfig } from '@akysil/standards/eslint';
import { defineConfig, globalIgnores } from 'eslint/config';

export default defineConfig([eslintConfig, globalIgnores(['!package-lock.json', 'generated.json'])]);
```

Run `eslint .` to check and `eslint . --fix` to apply fixes. Use ESLint for fixes on save. The `prettier/prettier` rule runs with `usePrettierrc: false`.

### Vitest

Install matching versions of `vitest` and `@vitest/coverage-v8` when testing. Both are optional for projects using only the other tools. Use `vitestConfig` in `vitest.config.ts`. Full runs enforce the [coverage defaults](testing.md#coverage). For focused or watch runs, use `--coverage.enabled=false` to avoid applying project thresholds to partial results.

```ts
export { vitestConfig as default } from '@akysil/standards/vitest';
```

Use `mergeConfig` from `vitest/config` to override a single threshold, such as `test.coverage.thresholds.branches`. Other thresholds remain at 100%. It appends arrays, so provide only local setup files and additional coverage patterns.

The preset enables globals and restores spies before each test. For tests that use globals without imports, include `vitest/globals` in the project’s `compilerOptions.types`. Shared setup turns `console.error` into a thrown error. With Vitest’s default file isolation, setup runs once per test file, in list order so local setup can refine the handler. Spy on it for expected errors. Keep other [cleanup](testing.md#isolation) with the tests.

To replace the default `src/` scope with a different source tree, replace the include list explicitly.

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
