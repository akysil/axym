---
"axym": major
---

ESLint now checks that imports omit the `type` keyword. Where a tool needs it, e.g. Node.js running the file without a build, first turn off `@typescript-eslint/consistent-type-imports` for the affected files. Then run `eslint . --fix`:

```ts
// Before
import type { TextBox } from './models';

// After
import { TextBox } from './models';
```
