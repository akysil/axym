# @akysil/standards

Versioned engineering guidance for TypeScript projects. Unpublished. The package ships [TypeScript defaults](docs/consumption.md#typescript), [ESLint configuration](docs/consumption.md#eslint), [Vitest defaults](docs/consumption.md#vitest) and [Markdown, including versioned decision records](docs/). Find the documents under the `@akysil/standards/docs/*.md` subpaths.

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

Rebuild after editing the ESLint configuration. ESLint loads the compiled package export. TypeScript extends the JSON directly.

`npm run check` runs type-checking, linting and package checks. Use `npm run lint -- --fix` for formatting.

Before review, also rehearse the version PR in a disposable checkout as described in the repository’s `RELEASING.md`.

[Architecture and release constraints](docs/decisions/0001-package.md) · [MIT license](LICENSE) · [Changelog](CHANGELOG.md)
