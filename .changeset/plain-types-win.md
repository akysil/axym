---
'axym': major
---

ESLint now checks that object types use `type`. Keep `interface` to extend another type or to add to a library's type or a global one. Convert the rest by hand, combining interfaces that share a name first:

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

Move interfaces that add to global types into a `.d.ts` file or `declare global`. Interfaces there and in `declare module` or a namespace aren't checked.

If you pass your own selectors to `no-restricted-syntax`, they replace this check. Add its selector to yours to keep both:

```js
'no-restricted-syntax': ['error', 'WithStatement', 'TSInterfaceDeclaration[extends.length=0]:not(TSModuleBlock TSInterfaceDeclaration)'],
```
