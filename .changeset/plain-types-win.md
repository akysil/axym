---
'axym': major
---

ESLint now checks that object types use `type`. Keep `interface` to extend another type or to add to a library's type or a global one. Convert the rest by hand, combining interfaces that merge first:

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
