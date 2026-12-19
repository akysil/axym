# ESLint configuration

[eslintConfig](eslintConfig.ts) combines file-specific rules with [shared formatting](formatting.ts). It ignores `coverage/`, `dist/` and `package-lock.json` at the project root. [Local settings](../docs/consumption.md#eslint) follow the combined configuration.

```text
formatting → language presets → eslintConfig → index
```

The TypeScript preset uses `@typescript-eslint/member-ordering` for alphabetical order within class member groups. It disables that rule for interfaces and type literals because alphabetical ordering conflicts with Perfectionist’s natural order. Perfectionist sorts interfaces, type literals and objects naturally and destructured keys alphabetically.

The type-aware throw rule covers literal throws. The preset keeps the Prettier plugin’s recommended exclusions for unsafe arrow fixes.
