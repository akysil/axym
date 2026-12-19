# ESLint presets

[Select presets](../docs/consumption.md#eslint) through the barrel. Each preset extends [the same formatting rule](formatting.ts).

```text
formatting → language presets → index
```

The TypeScript preset uses `@typescript-eslint/member-ordering` for alphabetical order within class member groups. It disables that rule for interfaces and type literals because alphabetical ordering conflicts with Perfectionist’s natural order. Perfectionist sorts interfaces, type literals and objects naturally and destructured keys alphabetically.

The type-aware throw rule covers literal throws. The preset keeps the Prettier plugin’s recommended exclusions for unsafe arrow fixes.
