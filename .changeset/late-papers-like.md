---
"axym": major
---

In barrels, replace folder-wide re-exports with the names you intend to expose. `axym/match-file-name` now skips `index.ts`.

```ts
// Before
export * from './models';

// After
export type { TextBox } from './models';
```
