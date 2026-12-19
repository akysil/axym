# Use written conventions as the baseline

Accepted 2026-12-18. Superseded by [ADR 0003](0003-authority.md).

[ParserBench](https://github.com/akysil/parserbench/blob/99a77676977db73277434ad3ac84da98086697a0/docs/conventions.md) and [Cactory](https://github.com/akysil/cactory/blob/cd31aaf0cea35de74e67555c7662f9c7466a514c/docs/conventions.md) agree on unit boundaries. ParserBench's `configs/csvParse` exposes its entry and keeps its connector internal. Cactory's `agent` also exposes a step. Both fit a selective barrel. Keep Cactory's extra prompt role local.

Adopt the [common rules](../conventions.md) with these explicit additions and clarifications:

- Allow early folders to prevent role file collisions. Keep responsibilities local. Named exports and entering through the outermost barrel preserve nested boundaries without self-imports. Both sampled units follow this pattern. Treat deep imports that skip an enclosing barrel as violations during migration. Let each resolver dictate path spelling.
- Both projects use camelCase entries and PascalCase models. Neither exports from source tests. Make these conventions explicit and allow tool-mandated filenames and exports for configuration entry points.
- Both projects configure import grouping and key sorting in `eslintConfig/typescriptConfig.tsx`. Codify the shared order and add a reading order for declarations, illustrated by ParserBench's `configs/csvParse/csvParse.ts` and Cactory's `agent/agent.ts`. Initialization dependencies take priority.
