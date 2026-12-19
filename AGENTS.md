# Working in this repository

- Follow [conventions](docs/conventions.md), [testing](docs/testing.md) and [contributing](docs/contributing.md).
- Keep ADRs in [docs/decisions/](docs/decisions/).
- Apply Conventional Commits to individual commits on this repository’s branches too.
- Pass [local verification](README.md#local-verification) before review. Follow the [release procedure](RELEASING.md) for changesets and version PRs.
- Respect the [release constraints](docs/decisions/0001-package.md#release-constraints).
- For package source, limit the exception to [file naming](docs/conventions.md#files-and-names) and [named exports](docs/conventions.md#imports-and-barrels) to the file backing `./prettier`. Record its exact path here in #8. The [direct loader](docs/consumption.md#prettier) needs a default export, which `export *` omits. Remove the exception if the loader accepts a named export.
- For root configuration files, follow the [local exception process](docs/consumption.md#compose-local-settings) when adopting each tool.
