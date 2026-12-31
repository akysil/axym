---
'axym': major
---

Remove KaTeX and the vulnerable minimatch dependency from consumer installs.

ESLint rejects duplicate registrations of axym’s Markdown and TSDoc plugins. Remove the plugin imports and registrations from overrides for files axym already covers.

```diff
-import markdown from '@eslint/markdown';
-import tsdoc from 'eslint-plugin-tsdoc';

-    { files: ['**/*.md'], plugins: { markdown }, rules: { 'markdown/no-html': 'error' } },
-    { files: ['**/*.ts'], plugins: { tsdoc }, rules: { 'tsdoc/syntax': 'warn' } },
+    { files: ['**/*.md'], rules: { 'markdown/no-html': 'error' } },
+    { files: ['**/*.ts'], rules: { 'tsdoc/syntax': 'warn' } },
```
