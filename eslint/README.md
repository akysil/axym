# ESLint presets

[Select presets](../docs/consumption.md#eslint) through the barrel. Each preset extends [the same formatting rule](formatting.ts).

```text
formatting → language presets → index
```

The preset configures `@typescript-eslint/member-ordering` for alphabetical order within class member groups. Disable it for interfaces and type literals to avoid competing with Perfectionist’s natural order. Let Perfectionist order interfaces, type literals and objects naturally, and destructured keys alphabetically. This avoids competing destructuring fixes. The type-aware throw rule covers literal throws. Keep the Prettier plugin's recommended exclusions for unsafe arrow fixes.
