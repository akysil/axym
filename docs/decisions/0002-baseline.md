# Use written conventions as the baseline

Accepted 2026-12-18

[ParserBench](https://github.com/akysil/parserbench/blob/99a77676977db73277434ad3ac84da98086697a0/docs/conventions.md) and [Cactory](https://github.com/akysil/cactory/blob/cd31aaf0cea35de74e67555c7662f9c7466a514c/docs/conventions.md) agree on unit boundaries. ParserBench's `configs/csvParse` exposes its entry and keeps its connector internal. Cactory's `agent` also exposes a step. Both fit a selective barrel. Keep Cactory's extra prompt role local.

Adopt the [common rules](../conventions.md). Make import grouping and declaration order explicit for consistent reviews. Allow externally required file and export forms so tool entry points remain usable. These additions refine the written baseline. Existing violations do not create exceptions.
