# ESLint configuration

[eslintConfig](eslintConfig.ts) combines file-specific rules with [shared formatting](formatting.ts). It appends [local ignores and overrides](../docs/consumption.md#eslint) after the defaults.

```text
formatting → language presets → eslintConfig → index
```

The TypeScript preset uses `@typescript-eslint/member-ordering` for alphabetical order within class member groups. It disables that rule for interfaces and type literals because alphabetical ordering conflicts with Perfectionist’s natural order. Perfectionist sorts interfaces, type literals and objects naturally and destructured keys alphabetically.

The type-aware throw rule covers literal throws. The preset keeps the Prettier plugin’s recommended exclusions for unsafe arrow fixes.

`no-restricted-syntax` checks that [object types use `type`](../docs/conventions.md#object-types). It skips interfaces with `extends`, and every interface in `.d.ts`, `.d.mts` and `.d.cts` files or inside `declare module`, `declare global` or a namespace, whether or not it adds to an existing type.

[matchFileName](rules/matchFileName.ts) checks that named exports are [named after their file](../docs/conventions.md#files-and-names). It skips `index.ts`, default exports, `export *`, dotted namespaces such as `declare namespace A.B` and files with extra dots in their name.

[importThroughBarrel](rules/importThroughBarrel.ts) checks that code outside a folder [imports through its `index.ts`](../docs/conventions.md#imports-and-barrels) and that code inside doesn't. It resolves imports with the project's compiler options, so path aliases work. It skips packages, JSON, `require`, `vi.mock` paths, template literals, files TypeScript can't resolve, such as CSS, and files linted without type information.

[putPropsAboveFunction](rules/putPropsAboveFunction.ts) checks that a `function` declaration with one destructured object parameter has its type [directly above it](../docs/conventions.md#parameters) under the expected name. It skips merged interfaces, type parameters and global types without type arguments, such as `MouseEvent`.
