# Working in this repository

- Follow [conventions](docs/conventions.md), [testing](docs/testing.md) and [contributing](docs/contributing.md).
- Keep ADRs in [docs/decisions/](docs/decisions/).
- Apply Conventional Commits to individual commits on this repository’s branches too.
- Pass [local verification](README.md#local-verification) before review. Follow the [release procedure](RELEASING.md) for changesets and version PRs.
- Respect the [release constraints](docs/decisions/0001-package.md#release-constraints).
- In package source, only the file backing `./prettier` may deviate from [file naming](docs/conventions.md#files-and-names) and [named exports](docs/conventions.md#imports-and-barrels). Record its exact path here in #8. A barrel cannot forward the [required export](docs/consumption.md#prettier) with `export *`. Remove this exception if a data file suffices or the loader accepts a named export.
- For root configuration files, follow the [local exception process](docs/contributing.md#conflicts-and-changes) when adopting each tool.
