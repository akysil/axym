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
| Minor | Optional capability, such as a selectable preset              |
| Major | Breaks a compliant consumer, including a newly mandatory rule |

## Compose local settings

Use the package defaults first. Local settings supply project details and apply [reviewed exceptions](contributing.md#conflicts-and-changes). Keep paths and ignores in the project.

The examples assume a [local exception](contributing.md#conflicts-and-changes) to [file naming](conventions.md#files-and-names) and [named exports](conventions.md#imports-and-barrels) for `eslint.config.mjs` and `vitest.config.ts`. Their loaders read a default export. Record the exact paths in the consuming project and remove the exception when the loaders accept named exports. Ordinary units still use named exports.

### TypeScript

Extend the strict compiler defaults in `tsconfig.json`. The preset also checks switch fallthrough, overrides, return paths and index signature access. Choose the runtime, module resolution, inputs, emit and library checking locally. Override individual checks in `compilerOptions`.

```json
{
    "extends": "@akysil/standards/tsconfig.json",
    "compilerOptions": { "module": "NodeNext", "outDir": "dist", "target": "ES2022" },
    "include": ["src"]
}
```

### ESLint

Select flat presets in `eslint.config.mjs`. The package owns their plugins and parsers. Place local rule overrides after the presets they refine. Architectural checks are deferred.

```js
import { jsonConfig, typescriptConfig } from '@akysil/standards/eslint';
import { defineConfig, globalIgnores } from 'eslint/config';

export default defineConfig([
    globalIgnores(['dist/', 'package-lock.json']),
    typescriptConfig,
    jsonConfig,
    { files: ['src/**/*.ts'], rules: { 'no-warning-comments': 'error' } },
]);
```

Choose `typescriptConfig` (including Vitest rules for `*.test` files), `cssConfig`, `htmlConfig`, `jsonConfig`, `markdownConfig` or `ymlConfig` (both YAML extensions). Include TypeScript files in the local project for type-aware rules. Keep exclusions and environment exceptions such as empty GitHub Actions triggers local.

Each preset runs Prettier through the `prettier/prettier` rule with `usePrettierrc: false`. Keep formatting options and overrides in ESLint. Run `eslint .` to check and `eslint . --fix` to apply fixes. Use ESLint for fixes on save.

### Vitest

Install the optional Vitest peer when testing. Merge shared defaults in `vitest.config.ts`. The package resolves its own setup. Append only local setup so the shared file appears once. Keep test selection, environment, coverage and thresholds local.

The preset enables globals and restores spies before each test. For tests that use globals without imports, include `vitest/globals` in the project’s `compilerOptions.types`. Shared setup turns `console.error` into a thrown error. With Vitest’s default file isolation, setup runs once per test file, in list order so local setup can refine the handler. Spy on it for expected errors. Keep other [cleanup](testing.md#isolation) with the tests.

```ts
import { vitestConfig } from '@akysil/standards/vitest';
import { mergeConfig } from 'vitest/config';

export default mergeConfig(vitestConfig, {
    test: { environment: 'node', include: ['src/**/*.test.ts'], setupFiles: ['./vitest.setup.ts'] },
});
```

## Agent instructions

Keep `AGENTS.md` at the consumer root. Link to the [self-contained standard](decisions/0007-independence.md) at the pinned version. In this example, the project adds its own rule for storing sample inputs alongside the pinned guidance.

```md
Follow the [installed standard](node_modules/@akysil/standards/docs/) for conventions, testing and contributing.
If unavailable, use the [tag matching the exact package pin](https://github.com/akysil/standard/tree/v1.2.3/docs).
Keep sample inputs in the unit’s `examples/` folder.
```

Local commands, permissions, operational policy and extensions remain authoritative in their scope. The pinned written standard governs shared rules and takes precedence over existing patterns. An extension adds a role without changing the shared rules. Handle conflicts through [the exception process](contributing.md#conflicts-and-changes).

If neither source is accessible, report the missing version and access problem. Never substitute a moving branch. Defer managed Markdown copies until direct access proves unreliable.
