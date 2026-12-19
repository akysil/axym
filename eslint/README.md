# ESLint presets

[Select presets](../docs/consumption.md#eslint) through the barrel. Each preset extends [the same formatting rule](formatting.ts).

```text
formatting → language presets → index
```

The alphabetical order in `@typescript-eslint/member-ordering` conflicts with natural sorting for interfaces and type literals. Keep member ordering for classes. Let Perfectionist order interfaces, type literals and objects naturally, and destructured keys alphabetically. This avoids competing destructuring fixes. The type-aware throw rule covers literal throws. Keep the Prettier plugin's recommended exclusions for unsafe arrow fixes.
