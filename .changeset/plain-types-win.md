---
'axym': major
---

ESLint now checks that object types use `type`. Keep `interface` to extend another type or to add to a library's type or a global one. Convert the rest by hand, combining interfaces that merge first. If other projects may add to an exported interface, converting it breaks them:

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

Move interfaces that add to global types into a `.d.ts` file or, in a file with imports or exports, `declare global`. Interfaces there and in `declare module` or a namespace aren't checked.

If you pass your own selectors to `no-restricted-syntax`, they replace this check. To keep both, follow your setting with an override that adds the check outside declaration files:

```js
{
    files: ['**/*.{ts,tsx,mts,cts}'],
    ignores: ['**/*.d.{ts,mts,cts}'],
    rules: {
        'no-restricted-syntax': [
            'error',
            'WithStatement', // Your selectors
            'TSInterfaceDeclaration[extends.length=0]:not(TSModuleBlock TSInterfaceDeclaration)',
        ],
    },
},
```
