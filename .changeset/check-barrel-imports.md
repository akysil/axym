---
axym: major
---

ESLint now checks that imports go through a folder's `index.ts` when it has one, as the conventions already ask. Code inside the folder must not import that `index.ts`:

```ts
// Before: main.ts
import { render } from './render/render';

// After: main.ts
import { render } from './render';
```

Where a project can't follow this yet, turn off `axym/import-through-barrel` for the affected files.
