# axym

## 5.0.0

### Major Changes

- 57101a3: Put the main flow first and nested helper functions below it. Move helpers that come first:

  ```ts
  // Before
  export function renderAll({ boxes }: { boxes: TextBox[] }): string[] {
    function render({ text }: TextBox): string {
      return text.trim();
    }

    return boxes.map(render);
  }
  ```

  ```ts
  // After
  export function renderAll({ boxes }: { boxes: TextBox[] }): string[] {
    return boxes.map(render);

    function render({ text }: TextBox): string {
      return text.trim();
    }
  }
  ```

- 698f0a8: ESLint now checks that object types use `type`. Keep `interface` to extend another type or to add to a library's type or a global one. Convert the rest by hand, combining interfaces that merge first:

  ```ts
  // Before
  export interface TextBox {
    width: number;
  }
  ```

  ```ts
  // After
  export type TextBox = {
    width: number;
  };
  ```

  Converting an exported interface breaks projects that add to it.

  Add to global types with `declare global` in a module. Interfaces there, in `declare module`, in a namespace and in `.d.ts`, `.d.mts` and `.d.cts` files aren't checked.

  If you pass your own selectors to `no-restricted-syntax`, they replace this check in the files they cover. To keep both, add this selector to yours, except in those declaration files:

  ```text
  TSInterfaceDeclaration[extends.length=0]:not(TSModuleBlock TSInterfaceDeclaration)
  ```

## 4.0.0

### Major Changes

- 1f5ff64: ESLint now checks that imports omit the `type` keyword. Where a tool needs it, e.g. Node.js running the file without a build, first turn off `@typescript-eslint/consistent-type-imports` for the affected files. Then run `eslint . --fix`:

  ```ts
  // Before
  import type { TextBox } from "./models";

  // After
  import { TextBox } from "./models";
  ```

- 22df13b: Start function names with a verb. Rename functions that don't, along with the files named after them:

  ```ts
  // Before: latest.ts
  export function latest() {}

  // After: getLatest.ts
  export function getLatest() {}
  ```

## 3.0.0

### Major Changes

- ef4d0f8: In barrels, replace folder-wide re-exports with the names you intend to expose. `axym/match-file-name` now skips `index.ts`.

  ```ts
  // Before
  export * from "./models";

  // After
  export type { TextBox } from "./models";
  ```

### Patch Changes

- 8b46722: Clarify how to apply “Every character must earn its place” during review.

## 2.0.0

### Major Changes

- 7d71020: ESLint now checks that imports go through a folder's `index.ts` when it has one, as the conventions already ask. Code inside the folder must not import that `index.ts`:

  ```ts
  // Before: main.ts
  import { render } from "./render/render";

  // After: main.ts
  import { render } from "./render";
  ```

  Where a project can't follow this yet, turn off `axym/import-through-barrel` for the affected files.

- 238a805: ESLint now checks that each named export matches its file name exactly, as the conventions already ask. Files with extra dots in their name, such as `total.test.ts`, are skipped. Rename mismatched exports or files, and move extra exports to their own files:

  ```ts
  // Before: total.ts
  export const sum = 1;

  // After: total.ts
  export const total = 1;
  ```

  Where a framework dictates other names, turn the check off for those files:

  ```js
  export default eslintConfig({
    overrides: [
      { files: ["app/**/route.ts"], rules: { "axym/match-file-name": "off" } },
    ],
  });
  ```

### Patch Changes

- 1d00eef: Explain how to use the Vitest preset when a framework runs the tests, with Angular as the example. Existing projects need no changes.
- 808bc36: Drop the fallback documentation tag and guidance that npm, ESLint or the rest of the docs already cover. In `AGENTS.md`, keep the link to the installed docs and delete the lines that read the version from `package-lock.json`, or any link to a release tag.

## 1.1.2

### Patch Changes

- a16c61d: Skip `.changeset/` in ESLint. Quoted strings in fenced code and scoped package names in new entries no longer fail formatting. To keep checking the folder, add `!.changeset/` to `ignores`.

## 1.1.1

### Patch Changes

- c87e736: Follow the tool where it dictates a file's name or exports, e.g. a default export in `vitest.config.ts`. Projects no longer need to record this as a local exception and can delete existing records.

## 1.1.0

### Minor Changes

- 5daff84: Support TypeScript 6.0 alongside 5.9. Projects on 5.9 need no changes. When moving to 6.0, check the [changed `types` and `rootDir` defaults](https://github.com/akysil/axym/blob/main/docs/consumption.md#typescript).

## 1.0.1

### Patch Changes

- 20740ca: Add steps for adopting axym in an existing project to the consumption guide. Projects already using axym need no changes.

## 1.0.0

### Major Changes

- 1e1fa63: Call `vitestConfig()` from `axym/vitest`. It was an object and is now a function that accepts `overrides` and `sources`.

  ```ts
  // Before
  export { vitestConfig as default } from "axym/vitest";

  // After
  import { vitestConfig } from "axym/vitest";

  // Vitest finds this file by name and loads its default export.
  export default vitestConfig();
  ```

  Replace `mergeConfig(vitestConfig, local)` with `vitestConfig({ overrides: local })`. If you spread the object to replace `test.coverage.include`, pass the patterns in `sources` instead.

### Patch Changes

- 1e1fa63: Record the ESLint and Vitest config file exceptions in a comment above each default export. After adding the comments, delete any separate exception records.

## 0.2.2

### Patch Changes

- bf31076: When using a compatible npm range, derive the fallback documentation tag from `package-lock.json` in `AGENTS.md`. If you link directly to a release, update or revert the link and lockfile together. Existing exact pins need no changes.

## 0.2.1

### Patch Changes

- efed71e: Correct the repository URL and the fallback link for versioned documentation. Use `akysil/axym` in existing agent instructions and keep the tag matching your installed version.
- d914ace: Document automatic npm publication after the version PR merges. Consumer configuration is unchanged.

## 0.2.0

### Minor Changes

- Install `axym` in place of `adogm`. Replace the package prefix in configuration and documentation links, for example `adogm/eslint` becomes `axym/eslint`. The exported settings and subpaths stay the same.

## 0.1.0

### Minor Changes

- 485b865: Add `adogm/tsconfig.json` with strict checks, erasable syntax, ES2022, `module: "Preserve"` and `noEmit: true`.
- e203760: Introduce versioned TypeScript engineering, testing and contribution rules with a guide to exact version pins and local extensions.
- 77848cd: Call `eslintConfig()` from `adogm/eslint`. Install the ESLint and TypeScript peers. Use `eslint --fix` for formatting.

  ESLint skips root `coverage/`, `dist/`, `CHANGELOG.md` and `package-lock.json`. Add patterns or restore a default pattern with `!` in `ignores`. Pass local flat configs in `overrides`. JSONC, tsconfig, jsconfig and VS Code settings allow comments and trailing commas.

- 0ff7948: Use `vitestConfig` from `adogm/vitest` with matching versions of `vitest` and `@vitest/coverage-v8`. It enables globals, isolates files and fails on unexpected console errors. Before each test, Vitest restores spies, resets mocks and removes environment and global stubs. Shared setup runs before local setup.

  All four V8 coverage thresholds default to 100%, including untested TypeScript under `src/`. Use `mergeConfig` to add patterns or replace `test.coverage.include` to omit `src/`.

### Patch Changes

- bba5ee9: Clarify that the ESLint configuration handles formatting. Configure Prettier through ESLint without a separate file or package export.
- 7e134f2: Use the rules and examples included in the pinned package without needing access to other projects.
- 58b8026: Clarify local tool entry point exceptions and show the Vitest preset as a named export.
