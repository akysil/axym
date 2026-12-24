---
'axym': major
---

Call `vitestConfig()` from `axym/vitest`. It was an object and is now a function that accepts `overrides` and `sources`.

```ts
// Before
export { vitestConfig as default } from 'axym/vitest';

// After
import { vitestConfig } from 'axym/vitest';

// Vitest finds this file by name and loads its default export.
export default vitestConfig();
```

Replace `mergeConfig(vitestConfig, local)` with `vitestConfig({ overrides: local })`. If you spread the object to replace `test.coverage.include`, pass the patterns in `sources` instead.
