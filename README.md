# @akysil/standards

Versioned engineering guidance for TypeScript projects. Unpublished. The package currently ships [Markdown](docs/) under the `@akysil/standards/docs/*.md` subpaths.

## Local verification

With Node.js 24 and npm, run from the repository root:

```sh
npm ci
npm run build
npm run check
```

The build packs the current sources. The check type-checks the verification script, inspects the tarball inventory and checks Markdown export resolution in the source tree. Rebuild after edits.

[Architecture and release constraints](docs/decisions/0001-package.md) · [MIT license](LICENSE)
