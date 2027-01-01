---
"axym": major
---

Omit the `type` keyword from imports unless a tool needs it, e.g. Node.js running the file without a build:

```ts
// Before
import type { TextBox } from './models';

// After
import { TextBox } from './models';
```
