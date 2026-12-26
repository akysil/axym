---
axym: major
---

ESLint now checks that imports go through a folder's `index.ts` when it has one, as the conventions already ask. Files inside the folder must import each other directly:

```ts
// Before: main.ts
import { render } from './render/render';

// After: main.ts
import { render } from './render';
```

Where a project can't follow this yet, turn off `axym/import-through-barrel` for the affected files.
