---
axym: major
---

ESLint now checks that each export is [named after its file](https://github.com/akysil/axym/blob/main/docs/conventions.md#files-and-names). Rename mismatched exports or files, and move extra exports to their own files. Names with extra dots, such as `total.test.ts`, are skipped. Where a framework dictates other names, turn the check off for those files:

```js
export default eslintConfig({
    overrides: [{ files: ['app/**/route.ts'], rules: { 'project-structure/file-composition': 'off' } }],
});
```
