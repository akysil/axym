# Rely on the installed docs

Accepted 2026-12-26. Supersedes the tag fallback in [ADR 0004](0004-consumption.md).

The fallback made each agent read the locked version and build a GitHub link, and each upgrade verify it. The link also failed for an agent whose sandbox blocked network access. Installing dependencies restores the locked docs, as for any missing package, so [agent instructions](../consumption.md#agent-instructions) need no fallback.
