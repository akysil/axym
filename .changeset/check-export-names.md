---
axym: major
---

ESLint now checks that each named export matches its file name exactly, as the conventions already ask. Files with extra dots in their name, such as `total.test.ts`, are skipped. Rename mismatched exports or files, and move extra exports to their own files:

```ts
// Before: total.ts
export function sum(items: number[]): number {
    return items.reduce((result, item) => result + item, 0);
}

// After: total.ts
export function total(items: number[]): number {
    return items.reduce((result, item) => result + item, 0);
}
```

Where a framework dictates other names, turn the check off for those files:

```js
export default eslintConfig({
    overrides: [{ files: ['app/**/route.ts'], rules: { 'axym/match-file-name': 'off' } }],
});
```
