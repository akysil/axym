# Vitest configuration

[vitestConfig](vitestConfig.ts) returns the shared test defaults with [local overrides and coverage sources](../docs/consumption.md#vitest) applied. Vitest runs [setup](setup.ts) before each test file to fail on unexpected console errors.

```text
setup → vitestConfig → index
```
