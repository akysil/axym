# @akysil/standards

Versioned engineering guidance for TypeScript projects. Unpublished. The package currently ships [Markdown, including versioned decision records](docs/) under the `@akysil/standards/docs/*.md` subpaths.

- [Engineering conventions](docs/conventions.md)
- [Testing](docs/testing.md)
- [Contributing](docs/contributing.md)
- [Consumption and local extensions](docs/consumption.md)

## Local verification

With Node.js 24 and npm, run from the repository root:

```sh
npm ci
npm run build
npm run check
```

The build packs the current sources. The check type-checks the verification script, inspects a fresh npm pack dry run and checks Markdown export resolution in the source tree.

Before review, also rehearse the version PR in a disposable checkout as described in the repository’s `RELEASING.md`.

[Architecture and release constraints](docs/decisions/0001-package.md) · [MIT license](LICENSE) · [Changelog](CHANGELOG.md)
