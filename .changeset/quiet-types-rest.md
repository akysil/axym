---
"axym": major
---

ESLint now checks that imports omit the `type` keyword. Run `eslint . --fix` to remove it:

```ts
// Before
import type { TextBox } from './models';

// After
import { TextBox } from './models';
```

Where a tool needs the keyword, e.g. Node.js running the file without a build, turn off `@typescript-eslint/consistent-type-imports` for the affected files.
