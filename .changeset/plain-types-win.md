---
'axym': major
---

ESLint now checks that object types use `type`. Keep `interface` to extend another type or to add to a library's or global type. Convert the rest:

```ts
// Before
interface TextBox {
    width: number;
}

// After
type TextBox = {
    width: number;
};
```

A local `no-restricted-syntax` setting replaces this check.
