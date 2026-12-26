# ESLint configuration

[eslintConfig](eslintConfig.ts) combines file-specific rules with [shared formatting](formatting.ts). It appends [local ignores and overrides](../docs/consumption.md#eslint) after the defaults.

```text
formatting → language presets → eslintConfig → index
```

The TypeScript preset uses `@typescript-eslint/member-ordering` for alphabetical order within class member groups. It disables that rule for interfaces and type literals because alphabetical ordering conflicts with Perfectionist’s natural order. Perfectionist sorts interfaces, type literals and objects naturally and destructured keys alphabetically.

The type-aware throw rule covers literal throws. The preset keeps the Prettier plugin’s recommended exclusions for unsafe arrow fixes.

`project-structure/file-composition` checks that exports are [named after their file](../docs/conventions.md#files-and-names). It accepts any casing and misses re-exports and destructured exports. The plugin's type declarations don't resolve under `NodeNext`, so this repository sets `skipLibCheck`.
