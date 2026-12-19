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
npm run check:consumers
```

Build first and rebuild after editing presets. TypeScript extends the package’s JSON directly. ESLint and Vitest load the compiled exports through package self-references. No published version is required.

`npm run check` runs `npm run typecheck`, `npm run lint`, `npm test` and package checks. Use `npm run lint -- --fix` for formatting. Lint skips generated files and intentionally invalid fixtures. Vitest measures the ESLint configuration.

`npm run check:consumers` installs the built tarball outside the checkout with nested dependencies and the locked tool versions. It runs the compiler, ESLint and Vitest fixtures there. It needs npm registry access or a populated cache. Keep the required document list in `fixtures/consumer.test.ts` current when adding decisions.

Before review, also rehearse the version PR in a disposable checkout as described in the repository’s `RELEASING.md`.

[Architecture and release constraints](docs/decisions/0001-package.md) · [MIT license](LICENSE) · [Changelog](CHANGELOG.md)
