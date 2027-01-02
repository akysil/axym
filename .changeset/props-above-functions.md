---
'axym': major
---

Declare the type of a function's destructured parameter directly above the function. Name it `Props` for an exported function and after the function otherwise, e.g. `FormatProps` for `format`. ESLint now checks this. Move and rename the types by hand:

```ts
// Before
export function getText({ boxes }: { boxes: TextBox[] }): string {
    return boxes.map(({ text }) => text).join(' ');
}
```

```ts
// After
type Props = { boxes: TextBox[] };
export function getText({ boxes }: Props): string {
    return boxes.map(({ text }) => text).join(' ');
}
```

Overloaded functions and types that are imported, exported or used elsewhere can stay as they are.
